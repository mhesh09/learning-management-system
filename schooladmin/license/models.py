import shortuuid
import six
from django.db import models
from django.contrib.auth import get_user_model
from django.forms import ValidationError
from schooladmin.utils import BaseModel
from organization.models import Institution
from subject.models import Subject
from user.models import Teacher


User = get_user_model()

LICENSE_STATUS = (("active", "active"), ("pending", "pending"), ("revoked", "revoked"))

LICENSE_TYPE = (("subject", "subject"),)


def generate_license_code(institute_name, id):
    unique_str = "".join(list(set(institute_name.upper().replace(" ", "")))[:4])
    return "DIG-" + unique_str + "-" + str(id)


# Create your models here.
class License(BaseModel):
    institute = models.ForeignKey(
        Institution,
        on_delete=models.SET_NULL,
        null=True,
        related_name="institution_licenses",
    )
    license_title = models.CharField(max_length=100)
    assigned_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True)
    start_date = models.DateField()
    end_date = models.DateField()
    license_status = models.CharField(
        max_length=255, choices=LICENSE_STATUS, default="pending"
    )
    license_code = models.CharField(max_length=255, null=True, blank=True, unique=True)

    def save(self, *args, **kwargs):
        if not self.license_code:
            self.license_code = six.text_type(shortuuid.uuid())
        return super().save(*args, **kwargs)

    def __str__(self):
        return self.license_title
    
    def clean_fields(self,exclude):
        start_date = self.start_date
        end_date =self.end_date
        if start_date >= end_date:
            raise ValidationError({'end_date': ["End Date must be greater than start date",]})

    @property
    def get_total(self):
        return self.license_subject.count()

class LicenseSubject(BaseModel):
    license = models.ForeignKey(
        License, on_delete=models.SET_NULL, null=True, related_name="license_subject"
    )
    number_of_teachers = models.IntegerField(default=0)
    type = models.CharField(choices=LICENSE_TYPE, max_length=10)
    subject = models.ForeignKey(Subject,on_delete=models.SET_NULL,null=True,
        blank=True,
        related_name="subject_license"
    )
    license_status = models.CharField(
        max_length=255, choices=LICENSE_STATUS, default="pending"
    )
    license_code = models.CharField(max_length=255, unique=True, null=True, blank=True)

    def save(self, *args, **kwargs):
        super().save(*args, **kwargs)
        # TODO: check this
        if not self.license_code:
            self.license_code = generate_license_code(
                self.license.institute.registered_name, self.id
            )
    
    def __str__(self):
        return self.license.license_title + " - " + self.subject.name

    @property
    def get_total_teachers(self):
        return self.teacher_license_consumption.all().count()

class LicenseLog(BaseModel):
    license_subject = models.ForeignKey(
        LicenseSubject,
        on_delete=models.SET_NULL,
        null=True,
        related_name="license_subject_log",
    )
    comment = models.TextField()
    comment_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True)
    license_status = models.CharField(
        max_length=255, choices=LICENSE_STATUS, default="pending"
    )

    def __str__(self):
        return self.license_subject

class TeacherLicenseConsumption(BaseModel):
    teacher = models.ForeignKey(Teacher, on_delete=models.CASCADE, null=True)
    license_subject = models.ForeignKey(LicenseSubject, on_delete=models.CASCADE, related_name="teacher_license_consumption")
    active = models.BooleanField(default=True)

    def __str__(self):
        return self.teacher.user.full_name