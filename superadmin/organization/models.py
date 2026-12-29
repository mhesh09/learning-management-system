from django.db import models

from inspireAdmin.utils import BaseModel, SingletonModel

# Create your models here.
class OrganizationMixin(models.Model):
    registered_name = models.CharField(max_length=255, unique=True)
    display_name = models.CharField(max_length=255, blank=False)
    registered_date = models.DateField(null=False, blank=False)
    registration_number = models.CharField(max_length=255, blank=True,null=True)
    ird_number = models.CharField(max_length=255, blank=True, null=True)
    street_address = models.CharField(max_length=255, blank=False)
    city = models.CharField(max_length=255, blank=False)
    province = models.CharField(max_length=255, blank=False)
    country = models.CharField(max_length=255, default="Nepal", blank=False)
    primary_phone_number = models.CharField(max_length=255, blank=False)
    secondary_phone_number = models.CharField(max_length=255, blank=True, null=True)
    support_phone_number = models.CharField(max_length=255)
    company_code = models.CharField(
        max_length=50, blank=False, null=False, unique=True, editable=False
    )
    logo = models.ImageField(upload_to="organization/logo/", blank=False, null=False)
    banner_image = models.ImageField(upload_to="uploads/", blank=True, null=True)
    description = models.TextField(blank=False, null=False)
    short_description = models.TextField(blank=False, null=False)
    company_email = models.EmailField(blank=False, null=False)
    company_website = models.URLField(max_length=200, blank=True, null=True)
    person_in_charge = models.CharField(max_length=255, blank=False, null=False)
    person_in_charge_phone = models.CharField(max_length=20, blank=False, null=False)
    motto = models.CharField(max_length=255, blank=False, null=False)
    action = models.BooleanField(default=True)

    class Meta:
        abstract = True
        ordering = ["-created_at"]

class Institution(OrganizationMixin, BaseModel):
    is_verified = models.BooleanField(default=False)
    can_publish = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.pk} - {self.display_name}"

class Organization(SingletonModel, OrganizationMixin, BaseModel):
    def __str__(self):
        return str(self.pk)