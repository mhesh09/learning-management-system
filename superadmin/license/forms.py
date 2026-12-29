from django import forms
from license.models import License, LicenseSubject
from subject.models import CLASSROOM_CHOICES, Subject
from inspireAdmin.forms import BaseForm

class LicenseForm(BaseForm, forms.ModelForm):
    class Meta:
        model = License
        fields = ["license_title", "start_date", "end_date"]


class LicenseUpdateForm(BaseForm, forms.ModelForm):
    class Meta:
        model = License
        fields = ["end_date"]

class LicenseSubjectForm(BaseForm, forms.ModelForm):
    classroom = forms.ChoiceField(choices=CLASSROOM_CHOICES, required=False)
    class Meta:
        model = LicenseSubject
        fields = [
            "type",
            "number_of_teachers",
            "subject",
        ]

    def __init__(self, *args, classroom=None, **kwargs):
            super().__init__(*args, **kwargs)

            if classroom:
                self.fields['subject'].queryset = Subject.objects.filter(classroom=classroom)
            else:
                self.fields['subject'].queryset = Subject.objects.filter(classroom="1")

    # def __init__(self, *args, **kwargs):
    #     super().__init__(*args, **kwargs)
    #     # for field in self.fields:
    #     #     if type(self.fields[field]) != forms.BooleanField:
    #     #         self.fields[field].widget.attrs[
    #     #             "class"
    #     #         ] = "form-control form-control-solid"
    #     self.fields['subject'].queryset = Subject.objects.none()