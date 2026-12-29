from django.urls import path

from user.views import DesignationCreate, DesignationDelete, DesignationList, DesignationUpdate, ForgetPasswordCreate, ForgetPasswordForm, IndexView, LoginView, SchoolLeaderCreate, SchoolLeaderDelete, SchoolLeaderList, SchoolLeaderUpdate, TeacherCreate, TeacherDelete, TeacherDetail, TeacherList, TeacherUpdate, logout_user

app_name="user"

login_url = [
    path("", IndexView.as_view(), name="index"),
    path("login/", LoginView.as_view(), name="login_view"),
    path("logout/", logout_user, name="logout"),
    path('password-reset/', ForgetPasswordCreate.as_view(), name='password_reset'),
    path('forgot/password/', ForgetPasswordForm.as_view(), name='forgot_password_form'),
]

teacher = [
    path("teacher/", TeacherList.as_view(), name="teacher_list"),
    path("teacher/<int:pk>/", TeacherDetail.as_view(), name="teacher_detail"),
    path("teacher/create/", TeacherCreate.as_view(), name="teacher_create"),
    path("teacher/<int:pk>/update/", TeacherUpdate.as_view(), name="teacher_update"),
    path("teacher/delete", TeacherDelete.as_view(), name="teacher_delete"),
]

designation = [
    path("designation/", DesignationList.as_view(), name="designation_list"),
    path("designation/create/", DesignationCreate.as_view(), name="designation_create"),
    path("designation/<int:pk>/update/", DesignationUpdate.as_view(), name="designation_update"),
    path("designation/delete", DesignationDelete.as_view(), name="designation_delete"),
]

schoolleader = [
    path("schoolleader/", SchoolLeaderList.as_view(), name="schoolleader_list"),
    path("schoolleader/create/", SchoolLeaderCreate.as_view(), name="schoolleader_create"),
    path("schoolleader/<int:pk>/update/", SchoolLeaderUpdate.as_view(), name="schoolleader_update"),
    path("schoolleader/delete", SchoolLeaderDelete.as_view(), name="schoolleader_delete"),
]

urlpatterns = login_url + teacher + designation+schoolleader