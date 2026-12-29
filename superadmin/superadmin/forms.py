from django import forms
from django.forms.fields import BooleanField
from django.forms.fields import CharField
from django.forms.fields import DateField
from django.forms.fields import DateTimeField
from django.forms.fields import TypedChoiceField
from django.forms.models import ModelChoiceField
from django.forms.models import ModelMultipleChoiceField
from django.forms.widgets import DateInput
from django.forms.widgets import PasswordInput
from django_summernote.widgets import SummernoteWidget


class BaseForm:
    def __init__(self, *args, **kwargs):
        if kwargs.get("request"):
            self.request = kwargs.pop("request")
        super().__init__(*args, **kwargs)
        for field in self.fields:

            if type(self.fields[field]) != BooleanField:
                self.fields[field].widget.attrs[
                    "class"
                ] = "form-control form-control-solid"

            if type(self.fields[field]) == BooleanField:
                self.fields[field].widget.attrs.update(
                    {"class": "form-check-input", "type": "checkbox"}
                )

            if type(self.fields[field]) == DateTimeField:
                self.fields[field].widget = DateInput(
                    attrs={
                        "class": "form-control datetimepicker-input form-control-solid",
                        "type": "datetime-local",
                    },
                    format="%Y-%m-%dT%H:%M",
                )
            if type(self.fields[field]) == DateField:
                self.fields[field].widget = DateInput(
                    attrs={
                        "class": "form-control datetimepicker-input col-2 form-control-solid",
                        "type": "date",
                    }
                )
            if type(self.fields[field]) == CharField and not isinstance(
                self.fields[field].widget, PasswordInput
            ):
                if self.fields[field].max_length is None:

                    self.fields[field].widget = SummernoteWidget(
                        attrs={"summernote": {"width": "100%", "height": "400px"}}
                    )

            if (
                type(self.fields[field]) == TypedChoiceField
                or type(self.fields[field]) == ModelChoiceField
            ):
                self.fields[field].widget.attrs["data-control"] = "select2"

                self.fields[field].widget.attrs["data-placeholder"] = "Select an option"

                self.fields[field].widget.attrs[
                    "class"
                ] = "form-control form-control-solid"

            if type(self.fields[field]) == ModelMultipleChoiceField:
                self.fields[field].widget.attrs["data-control"] = "select2"
                self.fields[field].widget.attrs["data-placeholder"] = "Select an option"
                self.fields[field].widget.attrs[
                    "class"
                ] = "form-control form-control-sm"
