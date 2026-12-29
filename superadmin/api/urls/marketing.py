from django.urls import path

from api.views.marketing import FeedBackCreateAPIView

urlpatterns = [
    path("feedback/create/",FeedBackCreateAPIView.as_view(),name="feedback_create"),
]