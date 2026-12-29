from django.urls.conf import path
from drf_yasg.views import get_schema_view
from drf_yasg import openapi
from rest_framework import permissions
from api.urls.user import urlpatterns as user_urls
from api.urls.subject import urlpatterns as subject_urls
from api.urls.lms import urlpatterns as lms_urls
from api.urls.user_activity import urlpatterns as user_activity_urls
from api.urls.marketing import urlpatterns as marketting_urls

schema_view = get_schema_view(
    openapi.Info(
        title="Basic Requirements",
        default_version="v1",
        description="",
        terms_of_service="https://www.google.com/policies/terms/",
        contact=openapi.Contact(email="info@digitalbrains.com.np"),
        license=openapi.License(name="BSD License"),
    ),
    public=False,
    permission_classes=[permissions.AllowAny],
)

urlpatterns = [
    path(
        r"^swagger(?P<format>\.json|\.yaml)$",
        schema_view.without_ui(cache_timeout=0),
        name="schema-json",
    ),
    path(
        "swagger/",
        schema_view.with_ui("swagger", cache_timeout=0),
        name="schema-swagger-ui",
    ),
]+user_urls + subject_urls+lms_urls + user_activity_urls + marketting_urls
