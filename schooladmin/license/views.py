from datetime import datetime
from django.shortcuts import redirect, render
from django.urls import reverse
from django.views.generic import ListView,DetailView
from django.views import View
from schooladmin.permission import IsInstituteAdmin
from schooladmin.constants import classroom_constant
from license.forms import LicenseForm, TeacherAddToLicenseCourse, TeacherAddToLicenseCourseSecond
from license.models import License, LicenseSubject, TeacherLicenseConsumption
from subject.models import Enrollment
from user.models import Teacher

# Create your views here.
class LicenseMixin(IsInstituteAdmin):
    model = License
    form_class = LicenseForm
    paginate_by=10

    def get_queryset(self, *args, **kwargs):
        today_date = datetime.now().strftime("%Y-%m-%d")
        return super().get_queryset(*args, **kwargs).filter(
            institute=self.request.session.get('institute')
        )


class LicenseListView(LicenseMixin, ListView):
    template_name = "license/license_list.html"
    
    def get_queryset(self):
        queryset = License.objects.filter(
            institute=self.request.session.get('institute')
        )
        sorted_value = self.request.GET.get('sort_date',None)
        if sorted_value:
            queryset = queryset.order_by(sorted_value)
        else:
            queryset = queryset.order_by('-created_at')
        search_license = self.request.GET.get('q',None)
        if search_license:
            queryset = queryset.filter(license_title__icontains=search_license)
        return queryset

class LicenseDetailView(LicenseMixin, DetailView):
    template_name = "license/license_detail.html"
    

class LicenseSubjectDetailView(IsInstituteAdmin, DetailView):
    model = LicenseSubject
    template_name = "licensecourse/licensecourse_detail.html"
    queryset = LicenseSubject.objects.all()

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        classroom = self.object.subject.classroom
        classroom_value = classroom_constant[classroom]
        context["teacher_form"] = TeacherAddToLicenseCourse(institute = self.request.session.get('institute'),classroom=classroom_value)
        return context

class AddTeacherToCourse(View):
    def post(self, request, *args, **kwargs):
        license_course = LicenseSubject.objects.get(pk=self.kwargs.get("pk"))
        form = TeacherAddToLicenseCourseSecond(self.request.session.get('institute'),request.POST)
        
        if license_course.number_of_teachers > license_course.get_total_teachers:
            if form.is_valid():
                teacher = form.cleaned_data["teacher"]
                license_consumption,created=TeacherLicenseConsumption.objects.get_or_create(
                    teacher=teacher, 
                    license_subject=license_course,
                )
                
                if license_consumption.license_subject.subject:
                            enrollment,created=Enrollment.objects.get_or_create(subject=license_consumption.license_subject.subject,
                                                                                user=teacher.user,
                                                                                license_subject=license_course)
                                      
                            if license_course.license_status == 'active':
                                enrollment.is_active = True                                
                            enrollment.save()
        return redirect(
            reverse("license:licensecourse_detail", kwargs={"pk": license_course.id})
        )


class RemoveTeacherFromCourse(View):
    def get(self, request, *args, **kwargs):
        license_course = LicenseSubject.objects.get(pk=self.kwargs.get("pk"))
        teacher = Teacher.objects.get(pk=self.kwargs.get("teacher_pk"))
        TeacherLicenseConsumption.objects.filter(
            teacher=teacher, license_subject=license_course
        ).delete()

        try:     
            if license_course.subject:
                                enrollment=Enrollment.objects.get(subject=license_course.subject,user=teacher.user,is_active=True,
                                                                license_subject=license_course)                                
                                enrollment.delete()
            # else:
            #     bundle_enrollment=  CourseBundleEnrollment.objects.get(bundle=license_course.bundle,user=teacher.user,
            #                                                            is_active=True,license_course=license_course)
            #     bundle_enrollment.is_active = False
            #     bundle_enrollment.status = False
            #     bundle_enrollment.is_deleted = True
            #     bundle_enrollment.save()
        except:
             pass
        
        return redirect(
            reverse("license:licensecourse_detail", kwargs={"pk": license_course.id})
        )
