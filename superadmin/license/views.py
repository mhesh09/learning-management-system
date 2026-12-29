from django.contrib import messages
from django.http import JsonResponse
from django.shortcuts import get_object_or_404, redirect, render
from django.views.generic import CreateView,DetailView,UpdateView
from django.views import View
from django.urls import reverse, reverse_lazy
from inspireAdmin.permission import AccessMixin
from inspireAdmin.utils import DeleteMixin
from license.forms import LicenseForm, LicenseSubjectForm, LicenseUpdateForm
from license.models import License, LicenseSubject
from organization.models import Institution
from subject.models import YEAR_CHOICES, Subject

# Create your views here.
class LicenseMixin(AccessMixin):
    model= License
    form_class = LicenseForm

    def get_organization(self, *args, **kwargs):
        return get_object_or_404(Institution, id=self.kwargs.get("instution_pk"))

class LicenseCreateView(LicenseMixin, CreateView):
    template_name = "license/license_create.html"
    context = {'codename':'add_license'}

    def form_valid(self, form, *args, **kwargs):
        messages.success(self.request, "License created successfully")
        form.instance.institute = self.get_organization(*args, **kwargs)
        form.instance.assigned_by = self.request.user
        form.instance.license_status = 'active'
        return super().form_valid(form)

    def get_success_url(self, *args, **kwargs):
        return reverse_lazy(
            "license:license_detail",
            kwargs={
                "instution_pk": self.get_organization(*args, **kwargs).id,
                "pk": self.object.id,
            },
        )

class LicenseUpdateView(LicenseMixin, UpdateView):
    template_name="update.html"
    context = {'codename':'change_license'}
    # form_class = LicenseUpdateForm

    def get_success_url(self, *args, **kwargs):
        return reverse_lazy(
            "organization:institution_detail",
            kwargs={
                "pk": self.get_organization(*args, **kwargs).id
            },
        )

class LicenseDeleteView(LicenseMixin,DeleteMixin, View):
    context = {'codename':'delete_license'}

class LicenseDetailView(LicenseMixin, DetailView):
    template_name = "license/license_detail.html"
    context = {'codename':'view_license'}

    def get_context_data(self, **kwargs):
        data = super().get_context_data(**kwargs)
        data["course_form"] = LicenseSubjectForm()
        data["institute_id"] = self.kwargs.get('instution_pk')
        data["license_id"] = self.kwargs.get('pk')
        return data

class LicenseSubjectCreate(LicenseMixin, View):
    def post(self, request, *args, **kwargs):
        license = get_object_or_404(License, id=self.kwargs.get("pk"))
        post_data = request.POST.copy()       
        classroom = post_data.get('classroom')        
        form = LicenseSubjectForm(data=post_data,classroom=classroom)
        if form.is_valid():
            form.instance.license = license
            form.instance.license_status = "active"
            self.object = form.save()
            messages.success(request, "Subject added successfully")
        else:
            print(form.errors)
            messages.error(request, "Subject not added")
        return redirect(
            reverse(
                "license:license_detail",
                kwargs={"instution_pk": license.institute_id, "pk": license.id},
            )
        )

class LicenseSubjectUpdate(LicenseMixin, View):
    def post(self, request, *args, **kwargs):
        license = get_object_or_404(License, id=self.kwargs.get("pk"))
        post_data = request.POST.copy()      
        license_id = post_data.get('license_id')        
        number_of_teacher=post_data.get('number_of_teachers')
        instance = None
        if license_id:
            instance = LicenseSubject.objects.filter(id=license_id).update(number_of_teachers=number_of_teacher)       
        if instance:
            messages.success(request, "Subject added successfully")
        else:
            messages.error(request, "Subject not added")
        return redirect(
            reverse(
                "license:license_detail",
                kwargs={"instution_pk": license.institute_id, "pk": license.id},
            )
        )


class LicenseSubjectDelete(DeleteMixin,View):
    model = LicenseSubject
    context = {'codename':'delete_licensesubject'}

class DeactivateLicense(View):
    def get(self,request,pk):
        license_instance = License.objects.get(id=pk)
        license_instance.license_status = 'revoked'
        license_instance.save()
        
        return JsonResponse({'deactivated': True})

class ActivateLicense(View):
    def get(self,request,pk):
        license_instance = License.objects.get(id=pk)
        license_instance.license_status = 'active'
        license_instance.save()
        
        return JsonResponse({'activated': True})

class RevokeLicenseSubject(View):
    def get(self,request,pk):        
        institute_id=request.GET.get('ins_id')
        license_id=request.GET.get('license_id')
        license_course_instance = LicenseSubject.objects.get(id=pk)
        license_course_instance.license_status = 'revoked'
        license_course_instance.save()
        return redirect(reverse_lazy('license:license_detail',kwargs={'instution_pk':institute_id,'pk':license_id}))

class ActivateLicenseSubject(View):
    def get(self,request,pk):
        institute_id=request.GET.get('ins_id')
        license_id=request.GET.get('license_id')
        license_course_instance = LicenseSubject.objects.get(id=pk)
        license_course_instance.license_status = 'active'
        license_course_instance.save()
        return redirect(reverse_lazy('license:license_detail',kwargs={'instution_pk':institute_id,'pk':license_id}))

def load_subjects(request):
    classroom = request.GET.get('classroom')
    subjects = Subject.objects.filter(classroom=classroom).values('id', 'name')
    return JsonResponse(list(subjects), safe=False)

YEAR_ORDER = {
    "1st YEAR": 1,
    "2nd YEAR": 2,
    "3rd YEAR": 3,
    "4rd YEAR": 4,
    "5th YEAR": 5,
}

def validate_year(selected_year: str):
        if selected_year not in dict(YEAR_CHOICES):   # check against choices
            raise ValueError("Invalid year selected.")
        return True

def get_subjects_upto_year(selected_year: str,classroom:str):
        # Validate first
        print(selected_year)
        validate_year(selected_year)

        # Get numeric order of selected year
        max_year_value = YEAR_ORDER[selected_year]

        # Collect all years <= selected year
        valid_years = [
            year for year, order in YEAR_ORDER.items() if order <= max_year_value
        ]

        # Return subjects
        return Subject.objects.filter(year__in=valid_years,classroom=classroom)
class LicenseSubjectCreateYearly(View):
    def post(self,request,*args, **kwargs):
        license = get_object_or_404(License, id=self.kwargs.get("pk"))
        post_data = request.POST.copy()       
        subjectYear = post_data.get('subjectYear')
        no_of_teachers = post_data.get('no_of_teachers')
        classroom = post_data.get("classroom")
        subjects = get_subjects_upto_year(subjectYear,classroom)
        LicenseSubject.objects.bulk_create([
            LicenseSubject(
                license=license,
                subject=sub,
                number_of_teachers=no_of_teachers,
                type="subject",
                license_status="active",
            ) for sub in subjects
        ])
        return redirect(
            reverse(
                "license:license_detail",
                kwargs={"instution_pk": license.institute_id, "pk": license.id},
            )
        )