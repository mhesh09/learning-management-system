from django.urls import path

from marketing.views import EventCreateView, EventDeleteView, EventListView, EventUpdateView, FeedBackView, GlobalFeedBackList, GlobalFeedBackView, NewsletterCreateView, NewsletterDeleteView, NewsletterListView, NewsletterUpdateView, SupportTicketDeleteView, SupportTicketListView, SupportTicketUpdateView

app_name = "marketing"

urlpatterns = [
    path('event/list/',EventListView.as_view(),name="event_list"),
    path('event/create/',EventCreateView.as_view(),name="event_create"),
    path('event/<int:pk>/update/',EventUpdateView.as_view(),name="event_update"),
    path('event/delete/',EventDeleteView.as_view(),name="event_delete"),
]

urlpatterns += [
    path('newsletter/list/',NewsletterListView.as_view(),name="news_letter_list"),
    path('newsletter/create/',NewsletterCreateView.as_view(),name="news_letter_create"),
    path('newsletter/<int:pk>/update/',NewsletterUpdateView.as_view(),name="news_letter_update"),
    path('newsletter/delete/',NewsletterDeleteView.as_view(),name="news_letter_delete"),
]

urlpatterns += [
    path('supportticket/list/',SupportTicketListView.as_view(),name="support_ticket_list"),
    path('supportticket/<int:pk>/update/',SupportTicketUpdateView.as_view(),name="support_ticket_update"),
    path('supportticket/delete/',SupportTicketDeleteView.as_view(),name="support_ticket_delete"),
]

urlpatterns += [
    path('feedback/list/',FeedBackView.as_view(),name="feedback_list"),
    path('gobal/feedback/list/',GlobalFeedBackList.as_view(),name="global_feedback_list"),
    path('gobal/feedback/retrieve/',GlobalFeedBackView.as_view(),name="global_feedback_retrieve"),
]