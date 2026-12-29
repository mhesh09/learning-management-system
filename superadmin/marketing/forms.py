from django import forms
from inspireAdmin.forms import BaseForm
from marketing.models import Event, Newsletter, SupportTicket


class EventForm(BaseForm,forms.ModelForm):
    class Meta:
        model=Event
        fields="__all__"
        exclude = [
            "created_at",
            "updated_at",           
        ]

class NewsletterForm(BaseForm,forms.ModelForm):
    class Meta:
        model=Newsletter
        fields="__all__"
        exclude = [
            "created_at",
            "updated_at",           
        ]

class SupportTicketForm(BaseForm,forms.ModelForm):
    class Meta:
        model=SupportTicket
        fields="__all__"
        exclude = [
            "created_at",
            "updated_at",           
        ]

class SupportTicketUpdateForm(BaseForm,forms.ModelForm):
    class Meta:
        model=SupportTicket
        fields=["status"]
        