from django.urls import path

from marketing.views import FeedBackClass

# from marketing.views import EventCreateView, EventDeleteView, EventListView, EventUpdateView, FeedBackView, NewsletterCreateView, NewsletterDeleteView, NewsletterListView, NewsletterUpdateView, SupportTicketDeleteView, SupportTicketListView, SupportTicketUpdateView

app_name = "marketing"

urlpatterns = [
     path(
        "feedback/submit/",
        FeedBackClass.as_view(),
        name="submit_feedback"
    ),
]
