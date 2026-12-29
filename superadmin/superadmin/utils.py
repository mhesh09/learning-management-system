import boto3
from django.conf import settings
from django.db import models
from django.http import JsonResponse
from django.views.generic.base import ContextMixin
from django.shortcuts import get_object_or_404
from django.utils.text import slugify
from inspireAdmin.constants import COUNTRIES


# from order.models import OrderPayments

class BaseModel(models.Model):
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class SingletonModel:
    def save(self, *args, **kwargs):
        self.__class__.objects.exclude(id=self.id).delete()
        return super().save(**kwargs)

    @classmethod
    def load(cls):
        try:
            return cls.objects.get()
        except cls.DoesNotExist:
            return cls()


class CountryField(models.CharField):
    def __init__(self, *args, **kwargs):
        kwargs.setdefault("max_length", 2)
        kwargs.setdefault("choices", COUNTRIES)
        kwargs.setdefault("default", "NP")

        super(CountryField, self).__init__(*args, **kwargs)

    def get_internal_type(self):
        return "CharField"

class FilterViewMixin(ContextMixin):
    def get_context_data(self, **kwargs):
        context =  super().get_context_data(**kwargs)
        context['sort_date']= self.request.GET.get('sort_date','-created_at')
        return context


class DeleteMixin:
    def remove_from_DB(self, request):
        try:
            object_id = request.GET.get("pk", None)
            object = self.model.objects.get(id=object_id)
            object.delete()
            return True
        except Exception as e:
            print(e)
            return str(e)

    def get(self, request):
        status = self.remove_from_DB(request)
        return JsonResponse({"deleted": status})

def generate_company_code(name, id):
    company_code = (
        "".join([initials[0] for initials in name.split()]).upper() + "-" + str(id)
    )
    return "DIGI-" + company_code

def generate_unique_slug(name,Model):
    base_slug = slugify(name)
    slug = base_slug
    counter=1
    while Model.objects.filter(slug=slug).exists():
        slug=f"{base_slug}-{counter}"
        counter += 1
    return slug

def upload_to_s3(file, bucket, key):
        s3 = boto3.client(
            's3',
            aws_access_key_id=settings.AWS_ACCESS_KEY_ID,
            aws_secret_access_key=settings.AWS_SECRET_ACCESS_KEY,
        )
        try:       
            s3.upload_fileobj(file, bucket, key, ExtraArgs={'ContentType': file.content_type})
        except Exception as e:
            print(f"Error uploading {file.name}: {e}")
        return f"{key}/{file.name}"

def generate_presigned_url(bucket_name, key, expiration=3600):
    s3_client = boto3.client('s3',
        aws_access_key_id=settings.AWS_ACCESS_KEY_ID,
        aws_secret_access_key=settings.AWS_SECRET_ACCESS_KEY,
        region_name=settings.AWS_S3_REGION_NAME,
    )
    try:
        url = s3_client.generate_presigned_url(
            'get_object',
            Params={'Bucket': bucket_name, 'Key': key},
            ExpiresIn=expiration
        )
        return url
    except Exception as e:
        print(f"Error generating presigned URL: {e}")
        return None