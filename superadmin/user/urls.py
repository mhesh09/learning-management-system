from django.urls import path
from user.views import ActivityLogView, AdminList, GroupCreate, GroupDelete, GroupList, GroupUpdate, IndexView, InstituteAdminCreate, InstituteAdminDeleteView, InstituteAdminList, InstituteAdminUserDelete, InstituteAdminUserDetail, InstituteAdminUserList, InstituteAdminUserUpdate, LoginView, SchoolLeaderUserDelete, SchoolLeaderUserDetail, SchoolLeaderUserList, SchoolLeaderUserUpdate, TeacherUserDelete, TeacherUserDetail, TeacherUserList, TeacherUserUpdate, UserCreate, UserDelete, UserDetail, UserUpdate, export_institution_admin_csv, export_school_leaders_csv, export_teachers_csv, logout_user

app_name = "user"

institue_admin = [
    path("instituteadmin/", InstituteAdminList.as_view(), name="instituteadmin_list"),
    path(
        "instituteadmin/create/<int:pk>/",
        InstituteAdminCreate.as_view(),
        name="instituteadmin_create",
    ),
    path("instituteadmin/delete/",InstituteAdminDeleteView.as_view(),name="instituteadmin_delete"),

]


urlpatterns = [
    path("", IndexView.as_view(), name="index"), 
    path("login/", LoginView.as_view(), name="user_login"),
    path("logout/", logout_user, name="logout"),   
] + institue_admin



urlpatterns += [
    path("groups/", GroupList.as_view(), name="group_list"),
    path("groups/create/", GroupCreate.as_view(), name="group_create"),
    path("groups/<int:pk>/update/", GroupUpdate.as_view(), name="group_update"),
    path("groups/delete/", GroupDelete.as_view(), name="group_delete"),
]

urlpatterns +=[
    path("admin/", AdminList.as_view(), name="user_list"),
    path("admin/<int:pk>/", UserDetail.as_view(), name="user_detail"),
    path("admin/create/", UserCreate.as_view(), name="user_create"),
    path("admin/<int:pk>/update/", UserUpdate.as_view(), name="user_update"),
    path("admin/delete", UserDelete.as_view(), name="user_delete"),
]

urlpatterns +=[
    path("teacher/", TeacherUserList.as_view(), name="teacher_user_list"),
    path("teacher/<int:pk>/update", TeacherUserUpdate.as_view(), name="teacher_update"),
    path("teacher/delete/", TeacherUserDelete.as_view(), name="teacher_delete"),
    path("teacher/<int:pk>/detail", TeacherUserDetail.as_view(), name="teacher_detail"),
    path('export-teachers/', export_teachers_csv, name='export_teachers_csv'),
]

urlpatterns += [
    path("institutionadmin/", InstituteAdminUserList.as_view(), name="institute_admin_user_list"),
    path("institutionadmin/<int:pk>/update", InstituteAdminUserUpdate.as_view(), name="institute_admin_update"),
    path("institutionadmin/delete/", InstituteAdminUserDelete.as_view(), name="institute_admin_delete"),
    path("institutionadmin/<int:pk>/detail", InstituteAdminUserDetail.as_view(), name="institute_admin_detail"),
    path('export-institution-admin/', export_institution_admin_csv, name='export_institution_admin_csv'),
]


urlpatterns += [
    path("schoolleader/", SchoolLeaderUserList.as_view(), name="school_leader_user_list"),
    path("schoolleader/<int:pk>/update", SchoolLeaderUserUpdate.as_view(), name="school_leader_update"),
    path("schoolleader/delete/", SchoolLeaderUserDelete.as_view(), name="school_leader_delete"),
    path("schoolleader/<int:pk>/detail", SchoolLeaderUserDetail.as_view(), name="school_leader_detail"),
    path('export-school-leader/', export_school_leaders_csv, name='export_school_leader_csv'),
]

urlpatterns += [
    path("activity/log/list",ActivityLogView.as_view(),name="activity_log_list_view"),
]