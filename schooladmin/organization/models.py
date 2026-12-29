# Create your models here.
from django.db import models
from schooladmin.utils import BaseModel

class Institution(BaseModel):
    id = models.BigAutoField(primary_key=True)
    registered_name = models.CharField(unique=True, max_length=255)
    display_name = models.CharField(max_length=255)
    registered_date = models.DateField(blank=True, null=True)
    registration_number = models.CharField(max_length=255,blank=True, null=True)
    ird_number = models.CharField(max_length=255, blank=True, null=True)
    street_address = models.CharField(max_length=255,blank=True, null=True)
    city = models.CharField(max_length=255)
    province = models.CharField(max_length=255)
    country = models.CharField(max_length=255)
    primary_phone_number = models.CharField(max_length=255)
    secondary_phone_number = models.CharField(max_length=255, blank=True, null=True)
    support_phone_number = models.CharField(max_length=255,blank=True, null=True)
    company_website = models.CharField(max_length=200,blank=True, null=True)
    person_in_charge = models.CharField(max_length=255,blank=True, null=True)
    person_in_charge_phone = models.CharField(max_length=20,blank=True, null=True)
    motto = models.CharField(max_length=255,blank=True, null=True)
    is_verified = models.BooleanField()
    can_publish = models.BooleanField()

    def __str__(self):
        return self.display_name

    class Meta:
        managed = False
        db_table = "organization_institution"
