from django.urls import path

from organization.views import InstitutionCreate, InstitutionDelete, InstitutionDetail, InstitutionList, InstitutionUpdate, InstitutionUserAccess, InstitutionUserList, export_institutions_csv

app_name = "organization"

urlpatterns = [
    path("institution/", InstitutionList.as_view(), name="institution_list"),
    path(
        "institution/<int:pk>/", InstitutionDetail.as_view(), name="institution_detail"
    ),
    path("institution/create/", InstitutionCreate.as_view(), name="institution_create"),
    path(
        "institution/<int:pk>/update/",
        InstitutionUpdate.as_view(),
        name="institution_update",
    ),
    path("institution/delete", InstitutionDelete.as_view(), name="institution_delete"),
    path("institution/<int:pk>/user_list/", InstitutionUserList.as_view(), name="institution_user_list"),
    path("institution/<int:pk>/users_access_action/",InstitutionUserAccess.as_view(), name="institution_user_access_action"),
    path('export-institutions/', export_institutions_csv, name='export_institutions_csv'),
]

