from django.urls import path

from license.views import AddTeacherToCourse, LicenseDetailView, LicenseListView, LicenseSubjectDetailView,RemoveTeacherFromCourse

app_name="license"

urlpatterns = [
    path(
        "license/", LicenseListView.as_view(), name="license_list"
    ),
    path(
        "license/<int:pk>/", LicenseDetailView.as_view(), name="license_detail"
    ),
    path(
        "licensecourse/<int:pk>/", LicenseSubjectDetailView.as_view(), name="licensecourse_detail"
        ),
    path(
        "licensecourse/<int:pk>/addteacher/", AddTeacherToCourse.as_view(), name="addteacher_to_licensecourse"
    ),
    path(
        "licensecourse/<int:pk>/teacher/<int:teacher_pk>/remove/", RemoveTeacherFromCourse.as_view(), name="removeteacher_from_licensecourse"
    ),
]

