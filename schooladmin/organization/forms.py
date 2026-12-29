from django import forms
from schooladmin.forms import BaseForm
from .models import Institution



class InstitutionForm(BaseForm, forms.ModelForm):
    class Meta:
        model = Institution
        fields = [
            "registered_name",
            "registered_date",
            "registration_number",
            "ird_number",
            "street_address",
            "city",
            "province",
            "country",
            "primary_phone_number",
            "secondary_phone_number",
            "description",
            "motto",
            "company_email",
            "company_website",
            "person_in_charge",
            "person_in_charge_phone",
        ]
        exclude = [
            "created_at",
            "updated_at",
            "company_code",
            "is_verified",
            "can_publish",
            "banner_image",
            "support_phone_number",
            "logo",
            "action",
        ]
        widgets = {"logo": forms.HiddenInput()}
