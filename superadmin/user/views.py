import csv
from datetime import datetime
import json
from django.core.paginator import Paginator
from django.shortcuts import render
from django.views import View
from django.views.generic import TemplateView
from django.shortcuts import redirect
from django.contrib.auth import logout
from django.urls import reverse_lazy
from django.views.generic import ListView,CreateView,DetailView,DeleteView,UpdateView
from django.contrib.auth.models import Group
from django.contrib.auth import get_user_model
from django.http import HttpResponse, JsonResponse
from inspireAdmin.permission import AccessMixin, LoginRequiredMixin
from inspireAdmin.utils import DeleteMixin
from license.models import License
from marketing.models import FeedBack
from organization.forms import GroupForm, UserCreateForm, UserUpdateForm
from organization.models import Institution
from subject.models import Subject
from user.forms import InstituteAdminForm, InstituteAdminUserCreateForm, LoginForm, RoleUserCreateForm
from user.models import ActivityLog, InstituteAdmin, SchoolLeader, Teacher, UserGroup
from inspireAdmin import email_function as SendEmailFunction
from django.contrib.auth.hashers import make_password
from django.views.generic import FormView
from django.contrib.auth import authenticate,login,logout
from django.http import HttpResponseRedirect
from django.db.models import Q
from django.shortcuts import get_object_or_404
# Create your views here.

User = get_user_model()
class IndexView(LoginRequiredMixin,TemplateView):
    template_name= "index.html"

    def get_context_data(self, **kwargs):
        context =  super().get_context_data(**kwargs)
        context["institution_count"] = Institution.objects.all().count()
        context["course_count"] = Subject.objects.all().count()
        context["teacher_count"] = Teacher.objects.all().count()
        context["license_count"] = License.objects.all().count()
        context["license_list"] = License.objects.all()[:5]
        return context

def logout_user(request):
    logout(request)
    return redirect(reverse_lazy("user:user_login"))

class LoginView(FormView):
    template_name = "registration/login.html"
    form_class = LoginForm
    success_url = reverse_lazy("user:index")

    def form_valid(self, form):
        user = authenticate(
            username=form.cleaned_data["username"],
            password=form.cleaned_data["password"],
        )
        if user.user_type != "S":
            logout(self.request)
            return redirect(reverse_lazy("user:user_login"))

        if user is not None:
            login(self.request, user)

            return HttpResponseRedirect(self.success_url)

        return HttpResponseRedirect("user:user_login")


class InstituteAdminMixin(AccessMixin):
    model = InstituteAdmin
    form_class = InstituteAdminForm
    paginate_by = 10
    queryset = InstituteAdmin.objects.all()
    success_url = reverse_lazy("instituteadmin_list")

class InstituteAdminList(InstituteAdminMixin, ListView):
    template_name = "instituteadmin/instituteadmin_list.html"
    queryset = InstituteAdmin.objects.all()

class InstituteAdminCreate(InstituteAdminMixin,CreateView):
    template_name = "instituteadmin/instituteadmin_create_new.html"
    form_class = InstituteAdminUserCreateForm

    def get_success_url(self):
        return reverse_lazy('organization:institution_detail',kwargs={'pk':self.kwargs.get('pk')})

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context["member_form"] = InstituteAdminForm()
        return context
    
    def form_valid(self, form):
        user_form = form.save(commit=False)
        raw_password= form.cleaned_data.get("password1")
        email = form.cleaned_data.get("email")
        if email:
            user_form.email = email.lower()
        institute_admin_group = Group.objects.get(name="institute_admin")
        user_form.user_type = 'I'
        user_form.save()
        user_form.groups.add(institute_admin_group)

        admin_form = InstituteAdminForm(self.request.POST)
        if admin_form.is_valid():
            admin_form.instance.user = user_form
            admin_form.instance.institution= Institution.objects.get(id=int(self.kwargs.get('pk')))
            
            self.member = admin_form.save()

        # Future Advancement: Sending Email through thread
        SendEmailFunction.admin_email(user_form,raw_password)

        return super().form_valid(form)
    

class InstituteAdminDeleteView(InstituteAdminMixin,View):
    def get(self, request):
        object_id = request.GET.get("pk", None)
        object_admin = self.model.objects.get(id=object_id)
        object = User.objects.get(id=object_admin.user_id)
        object.delete()
        return JsonResponse({"deleted": True})

class GroupMixin(AccessMixin):
    model = UserGroup
    form_class = GroupForm
    paginate_by = 10
    queryset = UserGroup.objects.all()
    success_url = reverse_lazy("user:group_list")
    search_lookup_fields = ["name"]
    context = {}

class GroupList(GroupMixin, ListView):
    template_name = "user/group_list.html"
    queryset = UserGroup.objects.all()
    context= {'codename':'view_usergroup'}

    def get_queryset(self,*args,**kwargs):
        search_parameter = self.request.GET.get('q')
        sortedQuery = self.request.GET.get('sort_date')
        queryset = UserGroup.objects.all()
        if search_parameter:
            queryset = queryset.filter(name__icontains=search_parameter)
        if sortedQuery:
            return queryset.order_by(sortedQuery)
        return queryset

class GroupCreate(GroupMixin,CreateView):
    template_name = "user/group_create.html"
    context= {'codename':'add_usergroup'}


class GroupUpdate(GroupMixin, UpdateView):
    template_name = "user/group_create.html"
    context= {'codename':'change_usergroup'}


class GroupDelete(GroupMixin, DeleteMixin, View):
    context= {'codename':'delete_usergroup'}


class UserMixin(AccessMixin):
    model = User
    form_class = UserCreateForm
    paginate_by = 10
    queryset = User.objects.all()
    success_url = reverse_lazy("user:user_list")
    search_lookup_fields = ["username", "email", "full_name"]
    context = {'codename':None}


class AdminList(UserMixin, ListView):
    template_name = "user/user_list.html"
    queryset = User.objects.filter(is_staff=True, is_superuser=False)
    context = {'codename':'view_user'}
    
    def get_queryset(self,*args,**kwargs):
        search_parameter = self.request.GET.get('q')
        queryset = super().get_queryset()
        if search_parameter:
            queryset = queryset.filter(full_name__icontains=search_parameter,is_staff=True)
        return queryset

class UserDetail(UserMixin, DetailView):
    template_name = "user/user_detail.html"
    context = {'codename':'view_user'}


class UserCreate(UserMixin, CreateView):
    template_name = "create.html"
    context = {'codename':'add_user'}

    def form_valid(self, form):
        form.instance.is_superuser = False
        form.instance.is_staff = True
        groups = form.cleaned_data['groups']
        group_list_name = [G.name for G in groups]
        # print(group_list_name)
        object = form.save()
        
        group = UserGroup.objects.filter(name__in=group_list_name)
        object.groups.add(*group)
        return super().form_valid(form)

class UserUpdate(UserMixin, UpdateView):
    template_name = "update.html"
    form_class = UserUpdateForm
    success_url = reverse_lazy("user:user_list")
    context = {'codename':'change_user'}

    def form_valid(self, form):
        form.instance.password = make_password(form.cleaned_data['cpassword'])
        form.save()
        return super().form_valid(form)

class UserDelete(UserMixin, DeleteMixin, View):
    context = {'codename':'delete_user'}

class TeacherUserMixin(AccessMixin):
    model = Teacher
    paginate_by = 10
    form_class = RoleUserCreateForm
    queryset = Teacher.objects.all()
    success_url = reverse_lazy("user:teacher_user_list")
    search_lookup_fields = ["user__full_name", "user__email", "full_name"]
    context = {'codename':None}
class TeacherUserList(TeacherUserMixin,ListView):
    template_name="user/user_role_list.html"
    content = {'codename':'list_user'}

    def get_queryset(self):
        sorted_value = self.request.GET.get('sort_date',None)
        status_value = self.request.GET.get('status',None)
        search_value = self.request.GET.get('q',None)
        query = Q()
        if status_value in ["True","False"]:
            query &= Q(user__is_active=status_value)
        if search_value:
            query |= (Q(user__full_name__icontains=search_value )
                      | Q(user__email__icontains=search_value) 
                      | Q(institution__registered_name__icontains=search_value))
        queryset = Teacher.objects.filter(query)
        if sorted_value:
            queryset = queryset.order_by(sorted_value)

        return queryset

class TeacherUserUpdate(TeacherUserMixin,UpdateView):
    template_name="update.html"
    content = {'codename':'change_user'}
    
class TeacherUserDelete(TeacherUserMixin, DeleteMixin, View):
    content = {'codename':'delete_user'}

    def get(self,request):
        object_id = request.GET.get("pk", None)
        if not object_id:
            return JsonResponse(
                {"deleted":False,"error":"pk is required"},status=400
                )
        try:            
            teacher_obj = get_object_or_404(Teacher,id=object_id)
            object = teacher_obj.user
            object.delete()
            return JsonResponse({"deleted":True})
        except Exception as e:
            print(e)
            return JsonResponse({"deleted":False})

class TeacherUserDetail(TeacherUserMixin,DetailView):
    template_name="user/teacher/teacher_detail.html"
    content = {'codename':'view_user'}

    def get_context_data(self, **kwargs):
        context =  super().get_context_data(**kwargs)
        context["feedback_overviews"] = FeedBack.objects.filter(user=self.object.user).order_by('-created_at')[:4]
        context["activities"] = ActivityLog.objects.filter(user=self.object.user).order_by('-created_at')[:10]
        context["feedback_count"] = FeedBack.objects.filter(user=self.object.user).count()
        return context


def export_teachers_csv(request):
    response = HttpResponse(content_type='text/csv')
    response['Content-Disposition'] = 'attachment; filename="teachers.csv"'

    writer = csv.writer(response)
    
    # Header row
    writer.writerow(['Full Name', 'Email','Institution','Classroom','Address','Phone Number','Gender','City','State','DOB'])

    teachers = Teacher.objects.select_related('user').all()

    for teacher in teachers:
        writer.writerow([
            teacher.user.full_name,
            teacher.user.email,
            teacher.institution.display_name if teacher.institution else "",
            ", ".join([c.name for c in teacher.classroom.all()]),
            teacher.address,
            teacher.phone,
            teacher.gender,
            teacher.city,
            teacher.state,
            teacher.dob.strftime("%Y-%m-%d") if teacher.dob else "",
        ])

    return response


class InstituteAdminUserMixin(AccessMixin):
    model = InstituteAdmin
    paginate_by = 10
    form_class = RoleUserCreateForm
    queryset = InstituteAdmin.objects.all()
    success_url = reverse_lazy("user:institute_admin_user_list")
    search_lookup_fields = ["user__full_name", "user__email", "full_name"]
    context = {'codename':None}

class InstituteAdminUserList(InstituteAdminUserMixin,ListView):
    template_name="user/institutionadmin/institution_admin_list.html"
    content = {'codename':'list_user'}

    def get_queryset(self):
        sorted_value = self.request.GET.get('sort_date',None)
        status_value = self.request.GET.get('status',None)
        search_value = self.request.GET.get('q',None)
        query = Q()
        if status_value in ["True","False"]:
            query &= Q(user__is_active=status_value)
        if search_value:
            query |= (Q(user__full_name__icontains=search_value )
                      | Q(user__email__icontains=search_value) 
                      | Q(institution__registered_name__icontains=search_value))
        queryset = InstituteAdmin.objects.filter(query)
        if sorted_value:
            queryset = queryset.order_by(sorted_value)

        # queryset = Teacher.objects.order_by('-created_at')
        # if sorted_value:
        #     queryset = queryset.order_by(sorted_value)
        # if status_value != 'All' and status_value != None:
        #     queryset = queryset.filter(user__is_active=status_value)
        # if search_value:
        #     queryset = queryset.filter(user__full_name__icontains=search_value)
        return queryset


class InstituteAdminUserUpdate(InstituteAdminUserMixin,UpdateView):
    template_name="update.html"
    content = {'codename':'change_user'}
    
class InstituteAdminUserDelete(InstituteAdminUserMixin, DeleteMixin, View):
    content = {'codename':'delete_user'}

class InstituteAdminUserDetail(InstituteAdminUserMixin,DetailView):
    template_name="user/institutionadmin/institution_admin_detail.html"
    content = {'codename':'view_user'}

    def get_context_data(self, **kwargs):
        context =  super().get_context_data(**kwargs)
        context["feedback_overviews"] = FeedBack.objects.filter(user=self.object.user).order_by('-created_at')[:4]
        context["activities"] = ActivityLog.objects.filter(user=self.object.user).order_by('-created_at')[:10]
        context["feedback_count"] = FeedBack.objects.filter(user=self.object.user).count()
        return context

def export_institution_admin_csv(request):
    response = HttpResponse(content_type='text/csv')
    response['Content-Disposition'] = f'attachment; filename="institution_admin_{datetime.now().date()}.csv"'

    writer = csv.writer(response)
    
    # Header row
    writer.writerow(['Full Name', 'Email','Institution','Address','Phone Number','Gender','City','State','DOB'])

    institution_admins = InstituteAdmin.objects.select_related('user').all()

    for institution_admin in institution_admins:
        writer.writerow([
            institution_admin.user.full_name,
            institution_admin.user.email,
            institution_admin.institution.display_name if institution_admin.institution else "",
            institution_admin.address,
            institution_admin.phone,
            institution_admin.gender,
            institution_admin.city,
            institution_admin.state,
            institution_admin.dob.strftime("%Y-%m-%d") if institution_admin.dob else "",
        ])

    return response


class SchoolLeaderUserMixin(AccessMixin):
    model = SchoolLeader
    paginate_by = 10
    form_class = RoleUserCreateForm
    queryset = SchoolLeader.objects.all()
    success_url = reverse_lazy("user:user_list")
    search_lookup_fields = ["user__full_name", "user__email", "full_name"]
    context = {'codename':None}
    
class SchoolLeaderUserList(SchoolLeaderUserMixin,ListView):
    template_name="user/schoolleader/school_leader_list.html"
    content = {'codename':'list_user'}

    def get_queryset(self):
        sorted_value = self.request.GET.get('sort_date',None)
        status_value = self.request.GET.get('status',None)
        search_value = self.request.GET.get('q',None)
        query = Q()
        if status_value in ["True","False"]:
            query &= Q(user__is_active=status_value)
        if search_value:
            query |= (Q(user__full_name__icontains=search_value )
                      | Q(user__email__icontains=search_value) 
                      | Q(institution__registered_name__icontains=search_value))
        queryset = SchoolLeader.objects.filter(query)
        if sorted_value:
            queryset = queryset.order_by(sorted_value)
        return queryset

class SchoolLeaderUserUpdate(SchoolLeaderUserMixin,UpdateView):
    template_name="update.html"
    content = {'codename':'change_user'}
    
class SchoolLeaderUserDelete(SchoolLeaderUserMixin, DeleteMixin, View):
    content = {'codename':'delete_user'}

class SchoolLeaderUserDetail(SchoolLeaderUserMixin,DetailView):
    template_name="user/schoolleader/school_leader_detail.html"
    content = {'codename':'view_user'}

    def get_context_data(self, **kwargs):
        context =  super().get_context_data(**kwargs)
        context["feedback_overviews"] = FeedBack.objects.filter(user=self.object.user).order_by('-created_at')[:4]
        context["activities"] = ActivityLog.objects.filter(user=self.object.user).order_by('-created_at')[:10]
        context["feedback_count"] = FeedBack.objects.filter(user=self.object.user).count()
        return context

def export_school_leaders_csv(request):
    response = HttpResponse(content_type='text/csv')
    response['Content-Disposition'] = f'attachment; filename="school_leader_{datetime.now().date()}.csv"'

    writer = csv.writer(response)
    
    # Header row
    writer.writerow(['Full Name', 'Email','Institution','Phone Number','Designation'])

    school_leaders = SchoolLeader.objects.select_related('user').all()

    for school_leader in school_leaders:
        writer.writerow([
            school_leader.user.full_name,
            school_leader.user.email,
            school_leader.institution.display_name if school_leader.institution else "",
            school_leader.phone,
            school_leader.designation,
        ])

    return response

class ActivityLogView(View):
    def post(self,request):
        body = json.loads(request.body)
        page = body.get("page",1)
        user_id = body.get("id")

        activity_log_qs = ActivityLog.objects.filter(
            user_id = user_id
        ).order_by('-created_at')

        paginator = Paginator(activity_log_qs,5)
        page_obj = paginator.get_page(page)
    
        data = [
             {
            "id": al.id,
            "event_type": al.event_type,
            "ip_address": al.ip_address,
            "user_agent": al.user_agent,
            "created_at": al.created_at.strftime("%Y-%m-%d %H:%M"),
            }
            for al in page_obj
        ]
        
        return JsonResponse({
        "data": data,
        "has_next": page_obj.has_next()
        })