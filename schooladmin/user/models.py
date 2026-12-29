import datetime
import random
import uuid
from django.db import models
from django.contrib.auth.base_user import BaseUserManager
from django.contrib.auth.models import AbstractUser,Group
from django.utils.translation import gettext_lazy as _

from schooladmin.utils import BaseModel, CountryField
from organization.models import Institution


# Create your models here.
USER_TYPE_CHOICES = (
        ("T", "Teacher"),
        ("A", "Admin"),
        ("I", "Institute Admin"),
        ("SL","School Leader"),
    )

LEVEL_CHOICES = (
    ("Level 0", "Level 0"),
    ("Level 1", "Level 1"),
    ("Level 2", "Level 2"),
    ("Level 3", "Level 3"),
    ("Level 4", "Level 4"),
)

class Class(BaseModel):
    name = models.CharField(max_length=255)

    def __str__(self):
        return self.name


class CustomUserManager(BaseUserManager):
    def create_user(self, email, password, **extra_fields):
        if not email:
            raise ValueError(_("The email must be set"))
        # email = self.normalize_email(email)
        user = self.model(email=email, **extra_fields)
        user.set_password(password)
        user.save()
        return user

    def create_superuser(self, email, password, **extra_fields):
        extra_fields.setdefault("is_staff", True)
        extra_fields.setdefault("is_superuser", True)
        extra_fields.setdefault("is_active", True)
        if extra_fields.get("is_staff") is not True:
            raise ValueError(_("Superuser must have is_staff=True."))
        if extra_fields.get("is_superuser") is not True:
            raise ValueError(_("Superuser must have is_superuser=True."))
        return self.create_user(email, password, **extra_fields)

# Create your models here.
class User(AbstractUser):

    username = None

    full_name = models.CharField(max_length=255)
    email = models.EmailField(
        max_length=255,
        null=True,
        blank=True,
        unique=True,
        error_messages={"unique": _("A user with that email already exists.")},
    )
    user_type = models.CharField(
        max_length=3, choices=USER_TYPE_CHOICES, null=False, blank=False, default="S"
    )

    objects = CustomUserManager()

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = []

    # methods
    def __str__(self):
        return str(self.email)

    def save(self, *args, **kwargs):
        self.email = self.email.lower().strip()
        super().save(*args, **kwargs)
    class Meta:
        managed = False

class UserMixin(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)

    address = models.CharField(max_length=255, blank=True, null=True)
    phone = models.CharField(max_length=255, blank=False, null=False)
    GENDER_CHOICES = (
        ("M", "Male"),
        ("F", "Female"),
        ("R", "Rather Not Say"),
        ("O", "Others"),
    )

    gender = models.CharField(
        max_length=1, choices=GENDER_CHOICES, null=True, blank=True
    )
    city = models.CharField(max_length=255, null=True, blank=True)
    state = models.CharField(max_length=250, null=True, blank=True)
    country = CountryField()
    image = models.ImageField(upload_to="user/images/", blank=True, null=True)
    dob = models.DateField(blank=True, null=True)
    institution = models.ForeignKey(
        Institution, on_delete=models.SET_NULL, null=True, blank=True
    )

    class Meta:
        abstract = True
        managed = False

    def __str__(self):
        return self.user.full_name
    
    @property
    def full_name(self):
        return self.user.full_name

class Teacher(UserMixin, BaseModel):
    designation = models.CharField(max_length=255, null=True, blank=True)
    classroom = models.ManyToManyField(Class,null=True,blank=True)

    def __str__(self):
        return self.user.full_name

class InstituteAdmin(UserMixin, BaseModel):
    pass

    def __str__(self):
        return self.user.full_name

class Designation(BaseModel):
    name = models.CharField(max_length=255)
    institution = models.ForeignKey(
        Institution, on_delete=models.SET_NULL, null=True, blank=True,related_name="designation_institute"
    )


    def __str__(self):
        return self.name

class SchoolLeader(BaseModel):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    phone = models.CharField(max_length=255, blank=True, null=True)
    level = models.CharField(max_length=25,choices=LEVEL_CHOICES)
    designation = models.OneToOneField(Designation,on_delete=models.CASCADE)
    institution = models.ForeignKey(
        Institution, on_delete=models.SET_NULL, null=True, blank=True,related_name="schoolleader_institute"
    )
    
    def __str__(self):
        return self.name
    
class ForgetPassword(BaseModel):
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    email = models.EmailField(max_length=255)
    token = models.CharField(max_length=255, blank=True)
    is_used = models.BooleanField(default=False)
    key = models.UUIDField(editable=False, blank=True)
    expiry_date = models.DateTimeField(blank=True)
    mail_sent = models.BooleanField(default=False)
    mail_sent_date = models.DateTimeField(blank=True, null=True)
    expired = models.BooleanField(default=False)

    def __str__(self):
        return self.email

    def save(self, *args, **kwargs):
        if not self.token:
            self.token = self.generate_token()
            self.key = self.generate_key()
            self.expiry_date = datetime.datetime.now() + datetime.timedelta(hours=24)
        super().save(*args, **kwargs)

    def generate_token(self):
        return random.randint(100000, 999999)

    def generate_key(self):
        return uuid.uuid1(self.token)
    
class EventType(models.TextChoices):
    LOGIN = "LOGIN", "Login"
    LOGOUT = "LOGOUT", "Logout"
    VIDEO_PLAY = "VIDEO_PLAY", "Video Play"
    VIDEO_COMPLETE = "VIDEO_COMPLETE", "Video Complete"
    DOCUMENT_OPEN = "DOCUMENT_OPEN", "Document Open"
    PASSWORD_CHANGE = "PASSWORD_CHANGE", "Password Change"

class UserSession(BaseModel):
    user = models.ForeignKey(User,on_delete=models.CASCADE)
    session_start = models.DateTimeField(auto_now_add=True)
    duration_seconds = models.PositiveIntegerField(default=0)

    @property
    def formatted_total_time(self):
        hours, remainder = divmod(self.duration_seconds,3600)
        minutes, seconds = divmod(remainder,60)

        parts = []
        if hours:
            parts.append(f"{hours}h")
        if minutes:
            parts.append(f"{minutes}m")
        if seconds or not parts:
            parts.append(f"{seconds}s")
        
        return " ".join(parts)

    def __str__(self):
        return self.user.full_name


class ActivityLog(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True)
    teacher = models.ForeignKey(Teacher, on_delete=models.CASCADE, null=True, blank=True)
    institution_admin = models.ForeignKey(InstituteAdmin, on_delete=models.CASCADE, null=True, blank=True)
    school_leader = models.ForeignKey(SchoolLeader, on_delete=models.CASCADE, null=True, blank=True)
    
    event_type = models.CharField(max_length=50,choices=EventType.choices,
        db_index=True)
    # e.g. LOGIN, VIDEO_PLAY, DOC_OPEN, PASSWORD_CHANGE

    entity_type = models.CharField(max_length=100, null=True, blank=True)
    # e.g. "Video", "Document", "User"

    entity_id = models.CharField(max_length=255, null=True, blank=True)

    metadata = models.JSONField(default=dict)
    # flexible data storage

    ip_address = models.GenericIPAddressField(null=True, blank=True)
    user_agent = models.TextField(null=True, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        managed = False