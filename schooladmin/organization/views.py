from django.shortcuts import get_object_or_404, render
from django.urls import reverse_lazy
from django.views.generic import DetailView,UpdateView
from schooladmin.utils import CurrentInstitute
from organization.forms import InstitutionForm
from organization.models import Institution
from user.models import InstituteAdmin, Teacher
from django.conf import settings
# Create your views here.
class InstitutionMixin(CurrentInstitute):
    model = Institution
    form_class = InstitutionForm
    paginate_by = 10
    queryset = Institution.objects.all()
    success_url = reverse_lazy("organization:institution_detail")

class InstitutionDetail(InstitutionMixin, DetailView):
    template_name = "organization/institution/institution_detail.html"

    def get_context_data(self, **kwargs):
        obj = self.get_object()
        data = super().get_context_data(**kwargs)
        data["teacher_list"] = Teacher.objects.filter(institution=obj)
        data["admin_list"] = InstituteAdmin.objects.filter(institution=obj)
        data["settings"] = settings
        return data

    def get_object(self):
        institute_id = self.request.session.get('institute')
        institute = Institution.objects.get(id=institute_id)
        return institute


class InstitutionUpdate(InstitutionMixin, UpdateView):
    template_name = "update.html"
    
    def get_object(self):
        institute_id = self.request.session.get('institute')
        return get_object_or_404(Institution,id=institute_id)
    