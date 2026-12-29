import csv
from datetime import datetime
from django.utils.html import strip_tags
from django.http import HttpResponse, JsonResponse
from django.shortcuts import render
from django.urls import reverse_lazy
from django.views import View
from django.views.generic import ListView,DetailView,CreateView,UpdateView
from django.contrib.auth import get_user_model
from inspireAdmin.permission import AccessMixin
from inspireAdmin.utils import DeleteMixin
from organization.forms import InstitutionForm
from organization.models import Institution
from user.models import InstituteAdmin, SchoolLeader, Teacher, UserGroup

User = get_user_model()

# Create your views here.
class InstitutionMixin(AccessMixin):
    model = Institution
    form_class = InstitutionForm
    paginate_by = 10
    image_field = "logo"
    success_url = reverse_lazy("organization:institution_list")
    ordering = ['-created_at']

class InstitutionList(InstitutionMixin, ListView):
    template_name = "organization/institution/institution_list.html"
    context_object_name = "object_list"
    context = {'codename':'view_institution'}

    def get_queryset(self):
        sorted_value = self.request.GET.get('sort_date',None)
        status_value = self.request.GET.get('status',None)
        if sorted_value:
            queryset = Institution.objects.all().order_by(sorted_value)
        else:
            queryset = Institution.objects.all().order_by('-created_at')
        if status_value != 'All' and status_value != None:
            queryset = queryset.filter(action=status_value)
        search_institution = self.request.GET.get('q',None)
        if search_institution:
            queryset = queryset.filter(registered_name__icontains=search_institution)
        return queryset

class InstitutionDetail(InstitutionMixin, DetailView):
    template_name = "organization/institution/institution_detail.html"
    context = {'codename':'view_institution'}

    def get_context_data(self, **kwargs):
        data = super().get_context_data(**kwargs)
        institute_admin = self.get_object().instituteadmin_set.first()
        if institute_admin:
            data["institute_admin"] = institute_admin.user.is_active
        else:
            data["institute_admin"] = True
        data["teacher_list"] = self.get_object().teacher_set.all()
        data["admin_list"] = self.get_object().instituteadmin_set.all()
        data["license_list"] = self.get_object().institution_licenses.all()
        return data
    
class InstitutionCreate(InstitutionMixin, CreateView):
    template_name = "create.html"
    context = {'codename':'add_institution'}


class InstitutionUpdate(InstitutionMixin, UpdateView):
    template_name = "update.html"
    context = {'codename':'change_institution'}


class InstitutionDelete(InstitutionMixin,DeleteMixin, View):
    context = {'codename':'delete_institution'}

class InstitutionUserList(InstitutionMixin, ListView):
    template_name = "organization/institution/user_list.html"
    context = {'codename':'view_institution'}

    def get_context_data(self, *args, **kwargs):
        data = super().get_context_data(*args, **kwargs)
        data['user_type'] = self.request.GET.get('user_type')
        data['ins_id'] = self.kwargs.get('pk')
        return data

    def get_queryset(self, *args, **kwargs):
        institute = Institution.objects.get(id=self.kwargs.get('pk'))
        
        if self.request.GET.get('user_type') == 'student':
            return institute.user_set.filter(user_type="S")
        else:
            return institute.user_set.filter(user_type="T")

class InstitutionUserAccess(View):
    def post(self, request, *args, **kwargs):
        institution_id = self.kwargs.get('pk')
        institution_obj = Institution.objects.get(id=institution_id)
        action = request.POST.get('actionType')
        institute_users = InstituteAdmin.objects.filter(institution_id=institution_id).values_list('user_id', flat=True)
        teacher_users = Teacher.objects.filter(institution_id=institution_id).values_list('user_id', flat=True)
        school_leader_users = SchoolLeader.objects.filter(institution_id=institution_id).values_list('user_id', flat=True)
        user_ids = list(institute_users) + list(teacher_users) + list(school_leader_users)
        if action == 'restrict':
            institution_obj.action = False
            User.objects.filter(id__in=user_ids).update(is_active=False)
        elif action == 'unrestrict':
            institution_obj.action = True
            User.objects.filter(id__in=user_ids).update(is_active=True)
        institution_obj.save()
        return JsonResponse({'status': 'success'})

def export_institutions_csv(request):
    response = HttpResponse(content_type='text/csv')
    response['Content-Disposition'] = f'attachment; filename="institutions_{datetime.now().date()}.csv"'

    writer = csv.writer(response)
    
    # Header row
    writer.writerow(['Registered Name', 'Display Name','Registered Date',
                     'Registration Number','IRD Number','Street Address',
                     'City','Province','Country','Primary Phone Number',
                     'Secondary Phone Number','Support Phone Number',
                     'Description','Short description','Company Email',
                     'Company Website','Person In Charge','Person In Charge Phone',
                     'Motto','Action'])

    institutions = Institution.objects.all()

    for institution in institutions:
        writer.writerow([
            institution.registered_name,
            institution.display_name,
            institution.registered_date,
            institution.registration_number,
            institution.ird_number,
            institution.street_address,
            institution.city,
            institution.province,
            institution.country,
            institution.primary_phone_number,
            institution.secondary_phone_number,
            institution.support_phone_number,
            strip_tags(institution.description) if institution.description else "",
            strip_tags(institution.short_description) if institution.short_description else "",
            institution.company_email,
            institution.company_website,
            institution.person_in_charge,
            institution.person_in_charge_phone,
            institution.motto,
            institution.action,
        ])

    return response