# import json

from django.http import JsonResponse
from django.shortcuts import render
# from django.urls import reverse_lazy
from django.views import View
# from django.views.generic import ListView,CreateView,UpdateView
from schooladmin.permission import IsInstituteAdmin
# from marketing.forms import EventForm, NewsletterForm, SupportTicketForm, SupportTicketUpdateForm
from marketing.models import FeedBack
from organization.models import Institution
from django.contrib.contenttypes.models import ContentType
from django.shortcuts import redirect
from django.urls import reverse
# Create your views here.


class FeedBackClass(IsInstituteAdmin,View):
    def post(self,request,*args,**kwargs):
        rating = request.POST.get("rating")
        message = request.POST.get("message")

        content_type = ContentType.objects.get_for_model(Institution)

        try:
            FeedBack.objects.create(
                user=self.request.user,rating=rating,comment=message,
                target_type="SchoolAdmin",content_type=content_type,
                object_id=self.request.session.get('institute'))
        except:
            return JsonResponse({"success": False}, status=400)

        return JsonResponse({
            "success": True,
            "message": "Feedback submitted successfully."
        })


