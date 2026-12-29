from django.db import models
from django.contrib.contenttypes.fields import GenericForeignKey
from django.contrib.contenttypes.models import ContentType
from schooladmin.utils import BaseModel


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