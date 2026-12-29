from django import forms
from django.contrib.auth.forms import UserCreationForm
from django.contrib.auth import get_user_model
from inspireAdmin.forms import BaseForm
from user.models import InstituteAdmin, Teacher
from django.contrib.auth.forms import AuthenticationForm

User = get_user_model()

class InstituteAdminForm(BaseForm, forms.ModelForm):
    class Meta:
        model = InstituteAdmin
        fields = "__all__"
        exclude = ["created_at", "updated_at","user","institution"]


class InstituteAdminUserCreateForm(BaseForm, UserCreationForm):
    class Meta:
        model = User
        fields = [
            'full_name',
            "email",
            "password1",
            "password2"
        ]

class LoginForm(BaseForm, AuthenticationForm):
    class Meta:
        model = User
        fields = [
            "username",
            "password",
        ]

        widgets = {
            "username": forms.TextInput(
                attrs={"class": "form-control", "placeholder": "Username*"}
            ),
            "password": forms.PasswordInput(
                attrs={"class": "form-control", "placeholder": "Password*"}
            ),
        }

class RoleUserCreateForm(BaseForm, UserCreationForm):
    class Meta:
        model = User
        fields = ["full_name", "email", "password1", "password2"]

    def __init__(self, *args, **kwargs):
        instance = kwargs.get('instance')
        if instance:
            initial = kwargs.setdefault('initial', {})
            initial['email'] = instance.user.email
            initial['full_name'] = instance.user.full_name
        super().__init__(*args, **kwargs)