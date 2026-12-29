from django.urls import path

from .views import InstitutionDetail
from .views import InstitutionUpdate

app_name="organization"

institution_urls = [
    path("institution/detail/", InstitutionDetail.as_view(), name="institution_detail"),
    path(
        "institution/update/",
        InstitutionUpdate.as_view(),
        name="institution_update",
    ),
]

urlpatterns = [] + institution_urls
