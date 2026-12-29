from functools import partial
from itertools import groupby
from operator import attrgetter
from django import forms
from inspireAdmin.forms import BaseForm
from organization.models import Institution
from django.forms.models import ModelChoiceIterator, ModelMultipleChoiceField
from django.contrib.auth.models import Group, Permission
from django.contrib.auth.forms import UserCreationForm
from django.contrib.auth import get_user_model
from django.core.exceptions import ValidationError
from django.utils.translation import gettext_lazy as _

from user.models import UserGroup

User = get_user_model()

user_fields = ["full_name", "email"]
password_fields = ["password1", "password2","groups"]

class UserCreateForm(BaseForm, UserCreationForm):
    class Meta:
        model = User
        fields = user_fields + password_fields

    def __init__(self,*args,**kwargs):
        super().__init__(*args,**kwargs)
        self.fields['groups'].queryset = UserGroup.objects.all()

class InstitutionForm(BaseForm, forms.ModelForm):
    class Meta:
        model = Institution
        fields = "__all__"
        exclude = [
            "company_code",
            "banner_image",
            "support_phone_number",
            "is_verified",
            "can_publish",
        ]

class GroupedModelChoiceIterator(ModelChoiceIterator):
    def __init__(self, field, groupby):
        self.groupby = groupby
        super().__init__(field)

    def __iter__(self):
        if self.field.empty_label is not None:
            yield ("", self.field.empty_label)
        queryset = self.queryset
        # Can't use iterator() when queryset uses prefetch_related()
        if not queryset._prefetch_related_lookups:
            queryset = queryset.iterator()
        for group, objs in groupby(queryset, self.groupby):
            try:
                if group.model_class().__name__:
                    yield (
                        group.model_class().__name__,
                        [self.choice(obj) for obj in objs],
                    )
            except Exception as e:
                print(e)
class GroupedModelChoiceField(ModelMultipleChoiceField):
    def __init__(self, *args, choices_groupby, **kwargs):
        if isinstance(choices_groupby, str):
            choices_groupby = attrgetter(choices_groupby)
        elif not callable(choices_groupby):
            raise TypeError(
                "choices_groupby must either be a str or a callable accepting a single argument"
            )
        self.iterator = partial(GroupedModelChoiceIterator, groupby=choices_groupby)
        super().__init__(*args, **kwargs)

class GroupForm(forms.ModelForm):
    excluded_apps = ['admin', 'sessions', 'auth','django_summernote', 'contenttypes','hitcount']
    exclude_models = ['licenselog','teacherlicenseconsumption','organization','enrollment','class',
                      'designation','forgetpassword','schoolleader','teacher','instituteadmin','licensesubject',
                      'additionalresources','chapter','bookmarks','projectpractice','question','teachingguide',
                      'teachingmethod']


    permissions = GroupedModelChoiceField(
        queryset=Permission.objects.filter().exclude(content_type__app_label__in=excluded_apps).
        exclude(content_type__model__in=exclude_models),
        widget=forms.CheckboxSelectMultiple,
        choices_groupby="content_type",
    )
    
    class Meta:
        model = UserGroup
        fields = ['name','permissions']


    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.content_type_model = kwargs.pop("content_type_model", None)
        self.fields["permissions"].label_from_instance = self.label_from_instance

        if self.fields.get("name", None):
            self.fields["name"].widget.attrs[
                "class"
            ] = "form-control form-control-solid"

    @staticmethod
    def label_from_instance(obj):
        return obj.name

    def clean_name(self):
        name = self.cleaned_data.get("name")
        if (
            Group.objects.filter(name__iexact=name)
            .exclude(id=self.instance.id)
            .exists()
        ):
            raise forms.ValidationError("Group with this name already exists")
        return name

class UserUpdateForm(BaseForm, forms.ModelForm):
    fpassword = forms.CharField(label="Password",widget=forms.PasswordInput(attrs={'placeholder':'Password'}))
    cpassword = forms.CharField(label="Confirm Password",widget=forms.PasswordInput(attrs={'placeholder':'Confirm Password'}))
    
    class Meta:
        model = User
        fields = user_fields + ['groups','fpassword','cpassword']


    def clean(self):
        cleaned_data = super().clean()
        password = cleaned_data.get("fpassword")
        confirm_password = cleaned_data.get('cpassword')
        
        if len(password) < 8:
             raise ValidationError({
                "fpassword":_("Password length should be greater than 8 characters."),
            })
        
        if len(confirm_password) < 8:
             raise ValidationError({
                "cpassword":_("Password length should be greater than 8 characters."),
            })

        if password != confirm_password:
            raise ValidationError({
                "password":_("Password did not match."),
                "cpassword":_("Password did not match.")
            })
        
        return cleaned_data

    def __init__(self,*args,**kwargs):
        super().__init__(*args,**kwargs)
        self.fields['groups'].queryset = UserGroup.objects.all()