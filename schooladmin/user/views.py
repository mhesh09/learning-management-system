from django.shortcuts import redirect, render
from django.urls import reverse_lazy
from django.views import View
from django.views.generic import FormView,TemplateView
from django.contrib.auth import authenticate,login,logout
from django.http import HttpResponseRedirect, JsonResponse
from django.views.generic import ListView,DetailView,CreateView,UpdateView
from django.contrib.auth.models import Group
from django.contrib.auth import get_user_model
from schooladmin.permission import IsInstituteAdmin
from schooladmin.utils import DeleteMixin, get_client_ip
from license.models import License
from subject.models import Subject, VideoProgress
from user.forms import DesignationForm, ForgetPasswordEmailForm, ForgetPasswordPasswordForm, LoginForm, SchoolLeaderForm, SchoolLeaderNormalForm, TeacherForm, UserCreateForm, UserUpdateForm
from django.db.models import Q
from schooladmin import email_function as SendEmailFunction
from django.contrib.auth.password_validation import validate_password
from django.contrib import messages
from django.utils import timezone
from django.core.exceptions import ValidationError
from user.models import ActivityLog, Designation, ForgetPassword, InstituteAdmin, SchoolLeader, Teacher, UserSession
from schooladmin.constants import classroom_constant
from django.conf import settings
from django.shortcuts import get_object_or_404
from django.db import transaction
# Create your views here.

User = get_user_model()

class ActivityLogClass:
    def __init__(self,request,**kwargs):
         self.request = request
    
    def create_log(self,**kwargs):
         kwargs.update({
             "institution_admin":get_object_or_404(InstituteAdmin,user=self.request.user),
             "ip_address":get_client_ip(self.request),
             "user_agent":self.request.META.get('HTTP_USER_AGENT', '')
         })
         ActivityLog.objects.create(**kwargs)

class IndexView(TemplateView):
    template_name = "index.html"

    def dispatch(self, request, *args, **kwargs):
        if request.user.is_authenticated:
            return super().dispatch(request, *args, **kwargs)
        else:
            return redirect(reverse_lazy("user:login_view"))

    def get_context_data(self, **kwargs):
        data = super().get_context_data(**kwargs)
        institute_id = self.request.session.get('institute')

        active_license_count = License.objects.filter(institute_id=institute_id,license_status='active').count()
        data["active_license_count"] = active_license_count

        license_list = License.objects.filter(institute_id=institute_id).order_by('-created_at')[:5]
        data["license_list"] = license_list

        teacher_list = Teacher.objects.filter(institution_id=institute_id)
        data["teacher_list"] = teacher_list

        return data

class LoginView(FormView):
    template_name = "registration/login.html"
    form_class = LoginForm
    success_url = reverse_lazy("user:index")

    def form_valid(self, form):
        email = form.cleaned_data["username"].strip().lower()
        password = form.cleaned_data["password"]
        user = authenticate(
        self.request,
        username=email,
        password=password,
        )

        if user is None:
            form.add_error(None, "Invalid email or password.")
            return self.form_invalid(form)
        
        if user.user_type == "S" or user.user_type == "Student"\
              or user.user_type == "SL" or user.user_type == "T":
            logout(self.request)
            return redirect(reverse_lazy("user:login_view"))


        logger = ActivityLogClass(self.request)

        if user is not None:
            login(self.request, user)
            if user.groups.filter(Q(name="institute_admin") | Q(name="admin")).exists():
                admin_user=get_object_or_404(InstituteAdmin,user=self.request.user)
                self.request.session["institute"] = admin_user.institution_id
                self.request.session["user_type"] = "institute_admin"
                logger.create_log(user=user,
                                           event_type="LOGIN",entity_type="LOGIN",
                                           metadata={ 'method': "Correct Credential" },
                                             )

            return HttpResponseRedirect(self.success_url)
        logger.create_log(user=user,
                                           event_type="LOGIN",entity_type="LOGIN",
                                           metadata={ 'method': "Wrong Credential" },
                                             )
        return super().form_valid(form)

def logout_user(request):
    user = request.user
    admin_user=get_object_or_404(InstituteAdmin,user=user)
    logger = ActivityLogClass(request)
    logger.create_log(user=user,event_type="LOGOUT",entity_type="LOGOUT",metadata={ 'method': "Logout" },
    )
    logout(request)
    return redirect(reverse_lazy("user:login_view"))

class TeacherMixin(IsInstituteAdmin):
    model = Teacher
    form_class = UserCreateForm
    paginate_by = 10
    queryset = Teacher.objects.all()
    success_url = reverse_lazy("user:teacher_list")

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context["teacher_form"] = TeacherForm()
        return context

    def get_queryset(self):
        return super().get_queryset().filter(institution_id=self.request.session.get('institute'))

class TeacherList(TeacherMixin, ListView):
    template_name = "teacher/teacher_list.html"

    def get_queryset(self):
        queryset = Teacher.objects.filter(institution_id=self.request.session.get('institute'))
        sorted_value = self.request.GET.get('sort_date',None)
        if sorted_value:
            queryset = queryset.order_by(sorted_value)
        else:
            queryset = queryset.order_by('-created_at')
        class_name = self.request.GET.get('class',None)
        if class_name not in [None,"None"]:
            queryset = queryset.filter(classroom__name=classroom_constant[class_name])
        search_teacher = self.request.GET.get('q',None)
        if search_teacher:
            queryset = queryset.filter(user__full_name__icontains=search_teacher)
        return queryset

class TeacherDetail(TeacherMixin, DetailView):
    template_name = "teacher/teacher_detail.html"

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context["universal_subjects"] = Subject.objects.filter(universal_subject=True)
        context["settings"] = settings
        return context

    def get_object(self,*args):
        return Teacher.objects.get(user_id=self.kwargs['pk'])

class TeacherCreate(TeacherMixin, CreateView):
    template_name = "teacher/teacher_create.html"

    def get_success_url(self):
        return reverse_lazy("user:teacher_detail", kwargs={"pk": self.object.id})
    
    @transaction.atomic
    def form_valid(self, form):
        user = form.save(commit=False)
        raw_password= form.cleaned_data.get("password1")
        email = form.cleaned_data.get("email")
        if email:
            user.email = email.lower()
        user.user_type = "T"
        user.save()
        teacher_group = Group.objects.get(name='teacher')
        user.groups.add(teacher_group)
        
        teacher_form = TeacherForm(self.request.POST)
        
        if not teacher_form.is_valid():
            form.add_error(None,teacher_form.errors)
            return self.form_invalid(form)
        
        teacher = teacher_form.save(commit=False)
        teacher.user = user
        teacher.institution_id = self.request.session.get('institute')
        teacher.save()
        teacher_form.save_m2m()
        
        SendEmailFunction.teacher_email(user,raw_password) 
        self.object = user
        return super().form_valid(form)

class TeacherUpdate(TeacherMixin, UpdateView):
    template_name = "teacher/teacher_update.html"
    form_class = TeacherForm

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context["user_form"] = UserUpdateForm(instance=self.object.user)
        return context

    def form_valid(self, form):
        member_form = form.save(commit=False)
        
        member_form.save()
        user_form = UserUpdateForm(self.request.POST, instance=self.object.user)
        if user_form.is_valid():
            user_form.save()
        return super().form_valid(form)


class TeacherDelete(TeacherMixin,View):
    def get(self, request):
        object_id = request.GET.get("pk", None)
        object_teacher = self.model.objects.get(id=object_id)
        object = User.objects.get(id=object_teacher.user_id)
        object.delete()
        return JsonResponse({"deleted": True})

class DesignationMixin(IsInstituteAdmin):
    model= Designation
    form_class= DesignationForm
    paginate_by = 10
    queryset = Designation.objects.all()
    success_url = reverse_lazy("user:designation_list")

    def get_queryset(self):
        return super().get_queryset().filter(institution_id=self.request.session.get('institute'))

class DesignationList(DesignationMixin,ListView):
    template_name="designation/designation_list.html"

    def get_queryset(self):
        sorted_value = self.request.GET.get('sort_date',None)
        if sorted_value:
            queryset = Designation.objects.filter(institution_id=self.request.session.get('institute')).order_by(sorted_value)
        else:
            queryset = Designation.objects.filter(institution_id=self.request.session.get('institute')).order_by('-created_at')
        search_designation = self.request.GET.get('q',None)
        if search_designation:
            queryset = queryset.filter(name__icontains=search_designation)
        return queryset    

class DesignationCreate(DesignationMixin,CreateView):
    template_name="designation/designation_create.html"

    def form_valid(self,form):
        designation_form = form.save(commit=False)
        designation_form.institution_id= self.request.session.get('institute')
        designation_form.save()
        return super().form_valid(form)

class DesignationUpdate(DesignationMixin,UpdateView):
    template_name="update.html"

class DesignationDelete(DesignationMixin,DeleteMixin,View):
    pass

class SchoolLeaderMixin(IsInstituteAdmin):
    model= SchoolLeader
    form_class= UserCreateForm 
    paginate_by = 10
    queryset = SchoolLeader.objects.all()
    success_url = reverse_lazy("user:schoolleader_list")

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context["school_leader_form"] = SchoolLeaderForm(institution=self.request.session.get('institute'))
        return context    
    

    def get_queryset(self):
        return super().get_queryset().filter(institution=self.request.session.get('institute'))

class SchoolLeaderList(SchoolLeaderMixin,ListView):
    template_name="schoolleader/schoolleader_list.html"
    

    def get_queryset(self):
        sorted_value = self.request.GET.get('sort_date',None)
        if sorted_value:
            queryset = SchoolLeader.objects.filter(institution=self.request.session.get('institute')).order_by(sorted_value)
        else:
            queryset = SchoolLeader.objects.filter(institution=self.request.session.get('institute')).order_by('-created_at')
        search_school_leader = self.request.GET.get('q',None)
        if search_school_leader:
            queryset = queryset.filter(user__full_name__icontains=search_school_leader)
        return queryset

    def get_context_data(self, **kwargs):
        context =  super().get_context_data(**kwargs)
        context["can_create"]= SchoolLeader.objects.filter(institution=self.request.session.get('institute')).count() < 1
        return context


class SchoolLeaderCreate(SchoolLeaderMixin,CreateView):
    template_name="schoolleader/school_leader_create.html"

    def dispatch(self, request, *args, **kwargs):
        if SchoolLeader.objects.filter(institution=self.request.session.get('institute')).count() >= 1:
            return redirect("user:schoolleader_list")  # or render a warning page
        return super().dispatch(request, *args, **kwargs)
   

    def form_invalid(self, form):
        response = super().form_invalid(form)
        return redirect(f"{reverse_lazy('user:schoolleader_list')}?errmsg=In One Desgination Only one Person is allowed")
    
    def form_valid(self,form):
        user_form = form.save(commit=False)
        raw_password= form.cleaned_data.get("password1")
        email = form.cleaned_data.get("email")
        if email:
            user_form.email = email.lower()
        user_form.user_type = "SL"
        user_form.save()
        schoolleader_form = SchoolLeaderNormalForm(self.request.POST)
        schoolleader_form.instance.user = user_form
        schoolleader_form.instance.institution_id = self.request.session.get('institute')
        schoolleader_form.save()
        SendEmailFunction.school_leader_email(user_form,raw_password)
        return super().form_valid(form)

class SchoolLeaderUpdate(SchoolLeaderMixin,UpdateView):
    template_name="schoolleader/school_leader_update.html"
    form_class= SchoolLeaderForm

    def get_form_kwargs(self):
        kwargs = super().get_form_kwargs()
        kwargs["institution"] = self.request.session.get("institute")
        return kwargs

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context["user_form"] = UserUpdateForm(instance=self.object.user)
        return context

    def form_valid(self, form):
        member_form = form.save(commit=False)
        member_form.save()
        user_form = UserUpdateForm(self.request.POST, instance=self.object.user)
        if user_form.is_valid():
            user_form.save()
        return super().form_valid(form)

class SchoolLeaderDelete(SchoolLeaderMixin,View):
    def get(self, request):
        object_id = request.GET.get("pk", None)
        school_leader = self.model.objects.get(id=object_id)

        # object = User.objects.get(id=object_school_leader.user_id)
        VideoProgress.objects.filter(school_leader=school_leader).delete()
        object = school_leader.user
        UserSession.objects.filter(user=object).delete()
        object.delete()
        return JsonResponse({"deleted": True})

class ForgetPasswordMixin():
    model=ForgetPassword
    form_class = ForgetPasswordEmailForm
    success_url= reverse_lazy("user:password_reset")

class ForgetPasswordCreate(ForgetPasswordMixin,CreateView):
    template_name = "registration/password_reset_form.html"

    def form_valid(self,form):
        forget_password_form = form.save(commit=False)
        email = form.cleaned_data.get("email")
        user = User.objects.filter(email=email,user_type="I").exists()
        if user:
            messages.success(self.request,"If your email exist we will shortly sent you email.")
            return super().form_valid(form)
        else:
            messages.success(self.request,"If your email exist we will shortly sent you email.")
            return super().form_invalid(form)

class ForgetPasswordForm(FormView):
    template_name= "registration/password_reset_password_form.html"
    form_class = ForgetPasswordPasswordForm
    success_url= reverse_lazy("user:login_view")

    def form_valid(self, form):
        # Forget Passoword Logic
        return super().form_valid(form)
    