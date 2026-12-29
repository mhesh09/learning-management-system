import datetime
import random
import uuid
from django.db import models
from django.contrib.auth.base_user import BaseUserManager
from django.contrib.auth.models import AbstractUser,Group
from django.utils.translation import gettext_lazy as _

from inspireAdmin.utils import BaseModel, CountryField

from organization.models import Institution
from django.contrib.contenttypes.fields import GenericRelation


USER_TYPE_CHOICES = (
        ("T", "Teacher"),
        ("A", "Admin"),
        ("I", "Institute Admin"),
        ("SL","School Leader"),
    )

# Note S means Admin Type

CLASSROOM_CHOICES = ( 
    ("1", "1"), 
    ("2", "2"), 
    ("3", "3"), 
    ("4", "4"), 
    ("5", "5"), 
    ("6", "6"), 
    ("7", "7"), 
    ("8", "8"),
    ("9", "9"),
    ("10", "10"), 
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
    use_in_migrations = True

    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError("Email address is required.")

        email = self.normalize_email(email).strip().lower()

        user = self.model(email=email, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)

        return user

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault("is_staff", True)
        extra_fields.setdefault("is_superuser", True)
        extra_fields.setdefault("is_active", True)

        if not extra_fields["is_staff"]:
            raise ValueError("Superuser must have is_staff=True.")

        if not extra_fields["is_superuser"]:
            raise ValueError("Superuser must have is_superuser=True.")

        return self.create_user(email, password, **extra_fields)
    
# Create your models here.
class User(AbstractUser):

    username = None

    full_name = models.CharField(max_length=255)
    email = models.EmailField(
        max_length=255,
        unique=True,
        error_messages={"unique": _("A user with that email already exists.")},
    )
    user_type = models.CharField(
        max_length=3, choices=USER_TYPE_CHOICES, null=False, blank=False, default="T"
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
    BLOOD_GROUP_CHOICES = (
        ("AB", "AB+"),
        ("AB-", "AB-"),
        ("A", "A+"),
        ("A-", "A-"),
        ("B", "B+"),
        ("B-", "B-"),
        ("O", "O+"),
        ("O-", "O-"),
    )
    institution = models.ForeignKey(
        Institution, on_delete=models.SET_NULL, null=True, blank=True
    )

    class Meta:
        abstract = True

    def __str__(self):
        return self.user.full_name

class Teacher(UserMixin, BaseModel):
    designation = models.CharField(max_length=255, null=True, blank=True)
    classroom = models.ManyToManyField(Class,blank=True)

    feedback = GenericRelation("marketing.FeedBack")

    def __str__(self):
        return f"{self.user.full_name} -- {self.user.email}"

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
    image = models.ImageField(upload_to="user/images/schoolleader/", blank=True, null=True)
    address = models.CharField(max_length=255, blank=True, null=True)
    designation = models.OneToOneField(Designation,on_delete=models.CASCADE)
    institution = models.ForeignKey(
        Institution, on_delete=models.SET_NULL, null=True, blank=True,related_name="schoolleader_institute"
    )
    feedback = GenericRelation("marketing.FeedBack")
    def __str__(self):
        return self.user.full_name
    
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

class UserGroup(BaseModel,Group):
    pass

class UserSession(models.Model):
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
    class EventType(models.TextChoices):
        LOGIN = "LOGIN", "Login"
        LOGOUT = "LOGOUT", "Logout"
        CREATE = "CREATE", "Create"
        UPDATE = "UPDATE", "Update"
        DELETE = "DELETE", "Delete"
        VIEW = "VIEW", "View"
        EXPORT = "EXPORT", "Export"

    user = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="activity_logs",
    )

    event_type = models.CharField(
        max_length=20,
        choices=EventType.choices,
        db_index=True,
    )

    entity_type = models.CharField(
        max_length=100,
        blank=True,
    )

    entity_id = models.CharField(
        max_length=100,
        blank=True,
    )

    metadata = models.JSONField(default=dict, blank=True)

    ip_address = models.GenericIPAddressField(
        null=True,
        blank=True,
    )

    user_agent = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        indexes = [
            models.Index(
                fields=["user", "event_type", "-created_at"]
            ),
        ]

    def __str__(self):
        return f"{self.event_type} - {self.user_id}"