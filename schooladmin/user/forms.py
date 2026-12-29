from django import forms
from django.contrib.auth import get_user_model
from django.contrib.auth.forms import AuthenticationForm,UserCreationForm
from schooladmin.forms import BaseForm
from user.models import Designation, ForgetPassword, SchoolLeader, Teacher


User = get_user_model()

class LoginForm(BaseForm, AuthenticationForm):

    def clean_username(self):
        username = self.cleaned_data.get("username")
        if username:
            username = username.strip().lower()
        return username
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

class UserCreateForm(BaseForm, UserCreationForm):
    class Meta:
        model = User
        fields = ["full_name", "email", "password1", "password2"]

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields["email"].required = True
class TeacherForm(BaseForm, forms.ModelForm):
    class Meta:
        model = Teacher
        fields = "__all__"
        exclude = [            
            "created_at",
            "updated_at",        
            "user",  
            "institution",
            "image",
            "designation"
        ]
    
    def __init__(self, *args, **kwargs):
        super().__init__(*args,**kwargs)
        self.fields["address"].required = True
        self.fields["phone"].required = True
        self.fields["gender"].required = True
        self.fields["dob"].required = True
        self.fields["classroom"].required = True

class UserUpdateForm(BaseForm, forms.ModelForm):
    class Meta:
        model = User
        fields = ["full_name", "email",]

class DesignationForm(BaseForm,forms.ModelForm):
    class Meta:
        model=Designation
        fields= ["name"]

class SchoolLeaderForm(BaseForm,forms.ModelForm):
    phone = forms.CharField(required=True,max_length=15,
                            widget=forms.TextInput(attrs={"placeholder":"Enter phone number"}))
    class Meta:
        model=SchoolLeader
        fields= ["level","phone","designation"]

    def __init__(self,*args,institution=None,**kwargs):
        super().__init__(*args, **kwargs)
        if institution:
            self.fields["designation"].queryset = Designation.objects.filter(institution=institution)

class SchoolLeaderNormalForm(BaseForm,forms.ModelForm):
    class Meta:
        model=SchoolLeader
        fields= ["level","phone","designation"]

class ForgetPasswordEmailForm(BaseForm,forms.ModelForm):
    class Meta:
        model = ForgetPassword
        fields = ['email']

class ForgetPasswordPasswordForm(BaseForm,forms.Form):
    password = forms.CharField(widget=forms.PasswordInput, label="New Password")
    confirmpassword = forms.CharField(widget=forms.PasswordInput, label="Confirm Password")
    key = forms.CharField()

    def clean(self):
        cleaned_data = super().clean()
        password = cleaned_data.get("password")
        confirm_password = cleaned_data.get("confirmpassword")

        if password and confirm_password and password != confirm_password :
            raise forms.ValidationError("Password and Confirm Password doesn't match")