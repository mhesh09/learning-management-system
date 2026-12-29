from django.db import models
from django.http import JsonResponse
from django.views.generic.base import ContextMixin
from django.shortcuts import get_object_or_404
from django.utils.text import slugify
from schooladmin.constants import COUNTRIES


# from order.models import OrderPayments

class BaseModel(models.Model):
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True
        managed = False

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

class CurrentInstitute:
    def get_queryset(self):
        return self.model.objects.filter(
            institute=self.request.user.institute
        )
    
def get_client_ip(request):
    x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
    if x_forwarded_for:
        ip = x_forwarded_for.split(',')[0].strip()
    else:
        ip = request.META.get('REMOTE_ADDR')
    return ip


                                             