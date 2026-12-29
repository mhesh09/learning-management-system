from django.urls import path

from api.views.user_activity import ActivityLogAPICreateView


urlpatterns = [
    path('activity/log/create/',ActivityLogAPICreateView.as_view(),name="activity_log"),
]