from django.db import models
from inspireAdmin.utils import BaseModel
from django.contrib.contenttypes.fields import GenericForeignKey
from django.contrib.contenttypes.models import ContentType

# Create your models here.

class Event(BaseModel,models.Model):
    user = models.ForeignKey('user.User', on_delete=models.CASCADE,null=True,blank=True)
    title = models.CharField(max_length=255)
    description = models.TextField(null=True,blank=True)
    date = models.DateTimeField()
    location = models.CharField(max_length=255,null=True,blank=True)
    sent_to_all = models.BooleanField(default=False)

    def __str__(self):
        return self.title
    

class Newsletter(BaseModel,models.Model):
    user = models.ForeignKey('user.User', on_delete=models.CASCADE,null=True,blank=True)
    title = models.CharField(max_length=255)
    description = models.TextField(null=True,blank=True)
    teacher_only = models.BooleanField(default=False)
    admin_only = models.BooleanField(default=False)
    school_leader_only = models.BooleanField(default=False)
    sent_to_all = models.BooleanField(default=False)
    
    def __str__(self):
        return self.title

class SupportTicket(BaseModel,models.Model):
    STATUS_CHOICES = [
        ('open', 'Open'),
        ('in_progress', 'In Progress'),
        ('closed', 'Closed'),
    ]

    user = models.ForeignKey('user.User', on_delete=models.CASCADE, related_name='support_tickets')
    subject = models.CharField(max_length=255)
    message = models.TextField(null=True,blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='open')

    def __str__(self):
        return f"Ticket #{self.id} - {self.subject[:30]}"

class FeedBack(BaseModel,models.Model):
    user = models.ForeignKey('user.User', on_delete=models.CASCADE)
    teacher = models.ForeignKey("user.Teacher",on_delete=models.CASCADE,blank=True,null=True)
    schoolleader = models.ForeignKey("user.SchoolLeader",on_delete=models.CASCADE,blank=True,null=True)
    content_type = models.ForeignKey(ContentType, on_delete=models.CASCADE)
    object_id = models.PositiveIntegerField()
    content_object = GenericForeignKey('content_type', 'object_id')

    target_type = models.CharField(max_length=50,null=True, blank=True)
    rating = models.PositiveSmallIntegerField(null=True, blank=True)  # 1–5
    comment = models.TextField(blank=True)

    def __str__(self):
        return f"Full Name: {self.user.full_name}"