from django import forms
from schooladmin.forms import BaseForm
from license.models import License
from user.models import Teacher


class LicenseForm(BaseForm, forms.ModelForm):
    class Meta:
        model = License
        fields = ["license_title", "start_date", "end_date"]


class TeacherAddToLicenseCourse(BaseForm, forms.Form):
    teacher = forms.ModelChoiceField(queryset=Teacher.objects.none())
    
    def __init__(self, institute,classroom,*args, **kwargs):
        super().__init__(*args, **kwargs)
        queryset = Teacher.objects.filter(institution=institute,classroom__name=classroom).prefetch_related('classroom')
        self.fields['teacher'].queryset = queryset

        # Custom label showing classroom info
        self.fields['teacher'].label_from_instance = self.get_label_from_instance

    def get_label_from_instance(self, teacher):
        classrooms = teacher.classroom.all()
        classroom_names = ', '.join([str(c) for c in classrooms]) if classrooms else 'No Classrooms'
        return f"{teacher.full_name} ({classroom_names})"

class TeacherAddToLicenseCourseSecond(BaseForm, forms.Form):
    teacher = forms.ModelChoiceField(queryset=Teacher.objects.none())
    
    def __init__(self, institute,*args, **kwargs):
        super().__init__(*args, **kwargs)
        queryset = Teacher.objects.filter(institution=institute).prefetch_related('classroom')
        self.fields['teacher'].queryset = queryset

        # Custom label showing classroom info
        self.fields['teacher'].label_from_instance = self.get_label_from_instance

    def get_label_from_instance(self, teacher):
        classrooms = teacher.classroom.all()
        classroom_names = ', '.join([str(c) for c in classrooms]) if classrooms else 'No Classrooms'
        return f"{teacher.full_name} ({classroom_names})"