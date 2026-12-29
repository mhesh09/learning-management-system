import json

from django.shortcuts import render
from django.urls import reverse_lazy
from django.views import View
from django.views.generic import ListView,CreateView,UpdateView
from superadmin.permission import AccessMixin
from superadmin.utils import DeleteMixin
from marketing.forms import EventForm, NewsletterForm, SupportTicketForm, SupportTicketUpdateForm
from marketing.models import Event, FeedBack, Newsletter, SupportTicket
from django.utils import timezone
from datetime import timedelta


# Create your views here.

class EventMixin(AccessMixin):
    model=Event
    paginate_by=10
    form_class = EventForm
    queryset = Event.objects.all()
    success_url = reverse_lazy('marketing:event_list')
    ordering = ['-created_at']

class EventListView(EventMixin,ListView):
    template_name = "marketing/event_list.html"
    context = {'codename':'view_event'}

    def get_queryset(self,*args,**kwargs):
        search_parameter = self.request.GET.get('q')
        sortedQuery = self.request.GET.get('sort_date')
        queryset = super().get_queryset()
        if search_parameter:
            queryset = queryset.filter(title__icontains=search_parameter)
        if sortedQuery:
            return queryset.order_by(sortedQuery)
        return queryset

class EventCreateView(EventMixin,CreateView):
    template_name = "create.html"
    context = {'codename':'add_event'}

class EventUpdateView(EventMixin, UpdateView):
    template_name = "update.html"
    context = {'codename':'change_event'}

class EventDeleteView(EventMixin,DeleteMixin, View):
    context = {'codename':'delete_event'}


class NewsletterMixin(AccessMixin):
    model=Newsletter
    paginate_by=10
    form_class = NewsletterForm
    queryset = Newsletter.objects.all()
    success_url = reverse_lazy('marketing:news_letter_list')
    ordering = ['-created_at']

class NewsletterListView(NewsletterMixin,ListView):
    template_name = "marketing/news_letter_list.html"
    context = {'codename':'view_newsletter'}

    def get_queryset(self,*args,**kwargs):
        search_parameter = self.request.GET.get('q')
        sortedQuery = self.request.GET.get('sort_date')
        queryset = super().get_queryset()
        if search_parameter:
            queryset = queryset.filter(title__icontains=search_parameter)
        if sortedQuery:
            return queryset.order_by(sortedQuery)
        return queryset

class NewsletterCreateView(NewsletterMixin,CreateView):
    template_name = "create.html"
    context = {'codename':'add_newsletter'}

class NewsletterUpdateView(NewsletterMixin, UpdateView):
    template_name = "update.html"
    context = {'codename':'change_newsletter'}

class NewsletterDeleteView(NewsletterMixin,DeleteMixin, View):
    context = {'codename':'delete_newsletter'}


class SupportTicketMixin(AccessMixin):
    model=SupportTicket
    paginate_by=10
    form_class = SupportTicketForm
    queryset = SupportTicket.objects.all()
    success_url = reverse_lazy('marketing:support_ticket_list')
    ordering = ['-created_at']

class SupportTicketListView(SupportTicketMixin,ListView):
    template_name = "marketing/support_ticket_list.html"
    context = {'codename':'view_supportticket'}

    def get_queryset(self,*args,**kwargs):
        search_parameter = self.request.GET.get('q')
        sortedQuery = self.request.GET.get('sort_date')
        queryset = super().get_queryset()
        if search_parameter:
            queryset = queryset.filter(subject__icontains=search_parameter)
        if sortedQuery:
            return queryset.order_by(sortedQuery)
        return queryset

class SupportTicketUpdateView(SupportTicketMixin, UpdateView):
    template_name = "update.html"
    form_class = SupportTicketUpdateForm
    context = {'codename':'change_supportticket'}

class SupportTicketDeleteView(SupportTicketMixin,DeleteMixin, View):
    context = {'codename':'delete_supportticket'}


from django.core.paginator import Paginator
from django.http import JsonResponse

SUBJECT_FIELDS = {
    "unitplan": "unitplan_subject",
    "projectpractice": "projectpractice_subject",
    "question": "question_subject",
    "teachingguide": "teachingguide_subject",
    "curriculum": "curriculum_subject",
    "teachingmethod": "teachingmethod_subject",
    "additionalresources": "additionalresources_subject",
    "syllabus": "syllabus_subject",
    "continuousassessmentsystem":"continuous_assessment_system_subject",
    "syllabusbreakdowncasbased":"syllabus_breakdown_cas_based_subject",
}

class FeedBackView(View):
    def post(self,request):
        body = json.loads(request.body)
        page = body.get("page",1)
        user_id = body.get("id")

        feedback_qs = FeedBack.objects.filter(
            user_id = user_id
        ).order_by('-created_at')

        paginator = Paginator(feedback_qs,5)
        page_obj = paginator.get_page(page)

        data_content = []

        for fb in page_obj:
            if fb.target_type == "document":
                obj = fb.content_object
                model_name = obj.__class__.__name__.lower()
                subject_field = SUBJECT_FIELDS.get(model_name)
                subject = getattr(obj, subject_field, None) if subject_field else None
                data = {
                    "id": fb.id,
                    "target_type":fb.target_type,
                    "document_name":fb.content_object.name,
                    "subject_name":subject.name if subject else None,
                    "classroom":subject.classroom if subject else None,
                    "rating": fb.rating,
                    "comment": fb.comment,
                    "created_at": fb.created_at.strftime("%Y-%m-%d %H:%M"),
                }
                if fb.teacher:
                    data["user_image"]= fb.teacher.image.url
                    data["user_name"]=fb.teacher.user.full_name
                    data["user_id"] = fb.teacher.user.id

                elif fb.schoolleader:
                    data["user_image"]= fb.schoolleader.image.url
                    data["user_name"]= fb.schoolleader.user.full_name
                    data["user_id"] = fb.schoolleader.user.id

                data_content.append(data)
            elif fb.target_type == "subject":
                data = {
                    "id": fb.id,
                    "target_type":fb.target_type,
                    "document_name":fb.content_object.title,
                    "subject_name":fb.content_object.subject.name,
                    "classroom":fb.content_object.subject.classroom,
                    "rating": fb.rating,
                    "comment": fb.comment,
                    "created_at": fb.created_at.strftime("%Y-%m-%d %H:%M"),
                }
                if fb.teacher:
                    data["user_image"]= fb.teacher.image.url
                    data["user_name"]=fb.teacher.user.full_name
                    data["user_id"] = fb.teacher.user.id

                elif fb.schoolleader:
                    data["user_image"]= fb.schoolleader.image.url
                    data["user_name"]= fb.schoolleader.user.full_name
                    data["user_id"] = fb.schoolleader.user.id

                data_content.append(data)
            elif fb.target_type == "SchoolAdmin":
                data = {
                    "id": fb.id,
                    "target_type":fb.target_type,
                    "document_name":None,
                    "subject_name":None,
                    "classroom":None,
                    "rating": fb.rating,
                    "comment": fb.comment,
                    "created_at": fb.created_at.strftime("%Y-%m-%d %H:%M"),
                    "user_image": fb.user.instituteadmin.image.url,
                    "user_name": fb.user.instituteadmin.user.full_name,
                    "user_id": fb.user.instituteadmin.user_id,
                }
                data_content.append(data)
        return JsonResponse({
        "data": data_content,
        "has_next": page_obj.has_next()
        })


class FeedBackMixin(AccessMixin):
    model= FeedBack
    query= FeedBack.objects.all()
    paginate_by=10
    ordering = ['-created_at']

class GlobalFeedBackList(FeedBackMixin,ListView):
    template_name="marketing/global_feedback_list.html"
    context={'codename':'view_feedback'}


class GlobalFeedBackView(View):
    def post(self,request):
        body = json.loads(request.body)
        page = body.get("page",1)
        duration = body.get("duration","today")

        if duration == "today":
            feedback_qs = FeedBack.objects.order_by('-created_at')
        elif duration == "weekly":
            last_week = timezone.now() - timedelta(days=7)
            feedback_qs = FeedBack.objects.filter(created_at__gte=last_week).order_by('-created_at')
        elif duration == "three_monthly":
            three_month = timezone.now() - timedelta(days=90)
            feedback_qs = FeedBack.objects.filter(created_at__gte=three_month).order_by('-created_at')

        paginator = Paginator(feedback_qs,5)
        page_obj = paginator.get_page(page)

        data_content = []

        for fb in page_obj:
            if fb.target_type == "document":
                obj = fb.content_object
                model_name = obj.__class__.__name__.lower()
                subject_field = SUBJECT_FIELDS.get(model_name)
                subject = getattr(obj, subject_field, None) if subject_field else None

                data = {
                    "id": fb.id,
                    "target_type":fb.target_type,
                    "document_name":fb.content_object.name,
                    "subject_name":subject.name if subject else None,
                    "classroom":subject.classroom if subject else None,
                    "rating": fb.rating,
                    "comment": fb.comment,
                    "created_at": fb.created_at.strftime("%Y-%m-%d %H:%M"),
                }
                if fb.teacher:
                    data["user_image"]= (teacher.image.url  
                                            if (teacher := getattr(fb,"teacher",None)) and teacher.image
                                            else None
                                             )
                    data["user_name"]=fb.teacher.user.full_name
                    data["user_id"] = fb.teacher.user_id

                elif fb.schoolleader:
                    data["user_image"]= (schoolleader.image.url  
                                            if (schoolleader := getattr(fb,"schoolleader",None)) and schoolleader.image
                                            else None
                                             )
                    data["user_name"]= fb.schoolleader.user.full_name
                    data["user_id"] = fb.schoolleader.user_id
                data_content.append(data)
            elif fb.target_type == "subject":
                data = {
                    "id": fb.id,
                    "target_type":fb.target_type,
                    "document_name":fb.content_object.title,
                    "subject_name":fb.content_object.subject.name,
                    "classroom":fb.content_object.subject.classroom,
                    "rating": fb.rating,
                    "comment": fb.comment,
                    "created_at": fb.created_at.strftime("%Y-%m-%d %H:%M"),
                }
                if fb.teacher:
                    data["user_image"]= (teacher.image.url  
                                            if (teacher := getattr(fb,"teacher",None)) and teacher.image
                                            else None
                                             )
                    data["user_name"]=fb.teacher.user.full_name
                    data["user_id"] = fb.teacher.user.id

                elif fb.schoolleader:
                    data["user_image"]= (schoolleader.image.url  
                                            if (schoolleader := getattr(fb,"schoolleader",None)) and schoolleader.image
                                            else None
                                             )
                    data["user_name"]= fb.schoolleader.user.full_name
                    data["user_id"] = fb.schoolleader.user.id
                data_content.append(data)
            elif fb.target_type == "SchoolAdmin":
                data = {
                    "id": fb.id,
                    "target_type":fb.target_type,
                    "document_name":None,
                    "subject_name":None,
                    "classroom":None,
                    "rating": fb.rating,
                    "comment": fb.comment,
                    "created_at": fb.created_at.strftime("%Y-%m-%d %H:%M"),
                    "user_image": fb.user.instituteadmin.image.url if fb.user.instituteadmin.image else None,
                    "user_name": fb.user.instituteadmin.user.full_name,
                    "user_id": fb.user.instituteadmin.user_id,
                }
                data_content.append(data)
        
        return JsonResponse({
        "data": data_content,
        "has_next": page_obj.has_next()
        })
