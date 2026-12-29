from django import forms
from inspireAdmin.forms import BaseForm
from subject.models import AdditionalResources, Chapter, ContinuousAssessmentSystem, Curriculum, ProjectPractice, Question, Subject, SubjectCategory, Syllabus, SyllabusBreakdownCASBased, SyllabusBreakdownExamBased, Tag, TeachingGuide, TeachingMethod, Topic, Unit, Unitplan


class CategoryForm(BaseForm, forms.ModelForm):
    class Meta:
        model = SubjectCategory
        fields = ("title", "description", "image")

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields["description"].widget.attrs.update(
            {"class": "form-control textarea"}
        )

class TagForm(BaseForm, forms.ModelForm):
    class Meta:
        model = Tag
        fields = "__all__"
        exclude = [
            "created_at",
            "updated_at",
        ]

class SubjectForm(BaseForm, forms.ModelForm):
    class Meta:
        model = Subject
        fields = "__all__"
        exclude = [
            "creator",
            "institute",
            "slug",
            "icon",
        ]
        widgets={
            'color': forms.TextInput(attrs={'type': 'color'}),
        }
        
    def __init__(self, *args, **kwargs):
         super().__init__(*args, **kwargs)
         self.fields['tags'].queryset =  Tag.objects.all()


class UnitForm(BaseForm, forms.ModelForm):
    class Meta:
        model = Unit
        fields = "__all__"
        exclude = [
            "created_at",
            "updated_at",
            "subject",
        ]

class ChapterForm(BaseForm, forms.ModelForm):
    class Meta:
        model = Chapter
        fields = "__all__"
        exclude = [
            "created_at",
            "updated_at",
            "subject_unit",
            "subject",
        ]

class TopicForm(BaseForm, forms.ModelForm):
    duplicate_video = forms.BooleanField(label="Duplicate Video",widget=forms.CheckboxInput(),required=False)
    video_segment_files = forms.FileField(widget=forms.ClearableFileInput(attrs={'multiple': True}),required=False)
    main_file = forms.FileField(label="Master .m3u8 file (e.g., musicVideo.m3u8)",required=False)
    class Meta:
        model = Topic
        fields = "__all__"
        exclude = [
            "created_at",
            "updated_at",
            "subject_chapter",
            "subject",
            "topic_video",
            "video_segments",
            "master_playlist",
            "duplicate_topic",
        ]

class TopicUpdateForm(BaseForm, forms.ModelForm):
    class Meta:
        model = Topic
        fields = "__all__"
        exclude = [
            "created_at",
            "updated_at",
            "subject_chapter",
            "subject",
            "topic_video",
            "video_segments",
            "master_playlist",
        ]

class UnitplanForm(BaseForm, forms.ModelForm):
    class Meta:
        model = Unitplan
        fields = "__all__"
        exclude = [
            "created_at",
            "updated_at",
        ]

class ProjectPracticeForm(BaseForm, forms.ModelForm):
    class Meta:
        model = ProjectPractice
        fields = "__all__"
        exclude = [
            "created_at",
            "updated_at",
        ]

class QuestionForm(BaseForm, forms.ModelForm):
    class Meta:
        model = Question
        fields = "__all__"
        exclude = [
            "created_at",
            "updated_at",           
        ]


class TeachingMethodForm(BaseForm, forms.ModelForm):
    class Meta:
        model = TeachingMethod
        fields = "__all__"
        exclude = [
            "created_at",
            "updated_at",           
        ]

class AdditionalResourcesForm(BaseForm, forms.ModelForm):
    class Meta:
        model = AdditionalResources
        fields = "__all__"
        exclude = [
            "created_at",
            "updated_at",           
        ]

class TeachingGuideForm(BaseForm, forms.ModelForm):
    class Meta:
        model = TeachingGuide
        fields = "__all__"
        exclude = [
            "created_at",
            "updated_at",           
        ]

class CurriculumForm(BaseForm, forms.ModelForm):
    class Meta:
        model = Curriculum
        fields = "__all__"
        exclude = [
            "created_at",
            "updated_at",           
        ]

class SyllabusForm(BaseForm, forms.ModelForm):
    class Meta:
        model = Syllabus
        fields = "__all__"
        exclude = [
            "created_at",
            "updated_at",           
        ]

class ContinuousAssessmentSystemForm(BaseForm, forms.ModelForm):
    class Meta:
        model = ContinuousAssessmentSystem
        fields = "__all__"
        exclude = [
            "created_at",
            "updated_at",           
        ]

# class SyllabusBreakdownExamBasedForm(BaseForm, forms.ModelForm):
#     class Meta:
#         model = SyllabusBreakdownExamBased
#         fields = "__all__"
#         exclude = [
#             "created_at",
#             "updated_at",           
#         ]

class SyllabusBreakdownCASBasedForm(BaseForm, forms.ModelForm):
    class Meta:
        model = SyllabusBreakdownCASBased
        fields = "__all__"
        exclude = [
            "created_at",
            "updated_at",           
        ]