from django.urls import path
from rest_framework.routers import SimpleRouter

from api.views.lms import BookMarkDeleteAPI, BookmarksAPI, DashboardAPI, SupportCreateAPI, UserSessionAPI

router = SimpleRouter()

router.register(
    "lms/bookmarks", BookmarksAPI, basename="bookmarks"
)

urlpatterns = [
    path("lms/dashboard/",DashboardAPI.as_view(),name="lms_dashboard"),
    path("lms/support/ticket/",SupportCreateAPI.as_view(),name="support_ticket"),
    path('lms/bookmarks/delete/', BookMarkDeleteAPI.as_view(), name='bookmark-delete'),
    path("lms/session/",UserSessionAPI.as_view(),name="session"),
]+router.urls