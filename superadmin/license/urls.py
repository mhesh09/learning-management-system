from django.urls import path
from . import views

from license.views import ActivateLicense, ActivateLicenseSubject, DeactivateLicense, LicenseCreateView, LicenseDeleteView, LicenseDetailView, LicenseSubjectCreate, LicenseSubjectCreateYearly, LicenseSubjectDelete, LicenseSubjectUpdate, LicenseUpdateView, RevokeLicenseSubject

app_name="license"

urlpatterns = [
    path(
        "institution/<int:instution_pk>/license/create",
        LicenseCreateView.as_view(),
        name="license_create",
    ),
    path(
        "institution/<int:instution_pk>/license/<int:pk>/update",
        LicenseUpdateView.as_view(),
        name="license_update",
    ),
    path(
        "institution/<int:instution_pk>/license/<int:pk>",
        LicenseDetailView.as_view(),
        name="license_detail",
    ),
    path(
        "institution/license/delete",
        LicenseDeleteView.as_view(),
        name="license_delete",
    ),
    path(
        "license/<int:pk>/course/create",
        LicenseSubjectCreate.as_view(),
        name="license_course_create",
    ),
    path(
        "license/<int:pk>/course/create/yearly",
        LicenseSubjectCreateYearly.as_view(),
        name="license_course_create_yearly",
    ),
    path(
        "license/<int:pk>/course/update",
        LicenseSubjectUpdate.as_view(),
        name="license_course_update",
    ),
    path(
        "license/course/delete",
        LicenseSubjectDelete.as_view(),
        name="license_course_delete",
    ),
    path("license/<int:pk>/deactivate/",DeactivateLicense.as_view(),name="deactivate_license"),
    path("license/<int:pk>/activate/",ActivateLicense.as_view(),name="activate_license"),
    path("license_course/<int:pk>/revoke/",RevokeLicenseSubject.as_view(),name="revoke_license_course"),
    path("license_course/<int:pk>/activate/",ActivateLicenseSubject.as_view(),name="activate_license_course"),
    path('ajax/load-subjects/', views.load_subjects, name='ajax_load_subjects'),
]
