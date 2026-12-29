import uuid
from django.db import models
from django.contrib.auth import get_user_model
from inspireAdmin.storages import LocalUnitPdfStorage, S3VideoStorage
from inspireAdmin.utils import BaseModel, generate_unique_slug
from django.utils.safestring import mark_safe
from django.utils.html import format_html
from user.models import SchoolLeader, Teacher

User = get_user_model()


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
    ("All Class","All Class")
) 

YEAR_CHOICES = (
    ("1st YEAR","1st YEAR"),
    ("2nd YEAR","2nd YEAR"),
    ("3rd YEAR","3rd YEAR"),
    ("4rd YEAR","4rd YEAR"),
    ("5th YEAR","5th YEAR"),
    
)

class Tag(BaseModel):
    name = models.CharField(max_length=255, unique=True)

    def __str__(self):
        return self.name

class SubjectCategory(BaseModel):
    title = models.CharField(max_length=255)
    slug = models.SlugField(max_length=255, unique=True, blank=True)
    image = models.ImageField(
        upload_to="subject/category/",
        max_length=2048,
        null=True,
        blank=True,
    )
    description = models.TextField(null=True)
    featured = models.BooleanField(default=False)

    def __str__(self):
        return self.title

    def save(self,*args,**kwargs):
        if not self.slug:
            self.slug = generate_unique_slug(self.title,SubjectCategory)
        super().save(*args,**kwargs)

    class Meta:
        ordering = ["title"]


ICON_CHOICES = [
    ("calculator", 'calculator'),
    ("ScienceIcon", "ScienceIcon"),
    ("AbcIcon", "AbcIcon"),
    ("TranslateIcon", "TranslateIcon"),
    ("LanguageIcon", "LanguageIcon"),
    ("ExplicitIcon", "ExplicitIcon"),
    ("ImportContactsIcon", "ImportContactsIcon"),
    ("LocalAirportIcon", "LocalAirportIcon"),
    ("","None")
]

# Create your models here.
class Subject(BaseModel):
    name = models.CharField(max_length=255)
    creator = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    classroom = models.CharField(max_length=10,choices=CLASSROOM_CHOICES,verbose_name='Class')
    duration = models.CharField(max_length=255, blank=True, null=True)
    description = models.TextField(null=True)
    slug = models.SlugField(unique=True, default=uuid.uuid1)
    year = models.CharField(max_length=40,choices=YEAR_CHOICES,null=True, blank=True)
    tags = models.ManyToManyField(Tag, blank=True, related_name="course_tag")
    category = models.ForeignKey(
        SubjectCategory,
        on_delete=models.SET_NULL,
        related_name="subject_category",
        null=True,
        blank=True,
    )
    icon = models.CharField(max_length=50, choices=ICON_CHOICES,null=True,blank=True)
    color = models.CharField(max_length=15,null=True,blank=True,default="#FFFFFF",verbose_name="Title and Class Name Color:")
    subject_image = models.ImageField(
        upload_to="subject/",
        null=True,
        blank=True,
        verbose_name="Subject Image",
    )

    def __str__(self):
        return f"{self.name}--{self.classroom}"
    
    def save(self,*args,**kwargs):
        if not self.slug:
            self.slug = generate_unique_slug(self.name,Subject)
        super().save(*args,**kwargs)

class Unit(BaseModel):
    title = models.CharField(
        max_length=255, null=False, blank=False, verbose_name="Unit Name"
    )
    subject = models.ForeignKey(Subject,on_delete=models.CASCADE,related_name="subject_unit")
    unit_description = models.TextField(
        null=True, blank=True, verbose_name="Unit Description"
    )
    sorting_order = models.IntegerField(blank=True,null=True,verbose_name="Sorting Order")

    def __str__(self) -> str:
        return self.title

class Chapter(BaseModel):
    title = models.CharField(
        max_length=255, null=False, blank=False, verbose_name="Chapter Name"
    )
    subject_unit = models.ForeignKey(
        Unit, on_delete=models.CASCADE, related_name="subject_chapter"
    )
    chapter_description = models.TextField(
        null=True, blank=True, verbose_name="Chapter Description"
    )
    chapter_image = models.ImageField(
        upload_to="subject/chapter/", null=True, blank=True
    )
    subject = models.ForeignKey(Subject,
                                on_delete=models.CASCADE,
                                related_name="subject_chapter",
                                null=True,
                                blank=True)
    sorting_order = models.IntegerField(blank=True,null=True,verbose_name="Sorting Order")

    def __str__(self):
        return self.title

    def save(self,*args,**kwargs):
        self.subject=self.subject_unit.subject
        super().save(*args,**kwargs)

def segment_upload_to(instance, filename):
    return f"{instance.title}/{instance.id}/{filename}"

def playlist_upload_to(instance, filename):
    return f"{instance.title}/{instance.id}/{filename}"
class Topic(BaseModel):
    title = models.CharField(
        max_length=255, null=False, blank=False, verbose_name="Topic Name"
    )
    subject_chapter = models.ForeignKey(
        Chapter, on_delete=models.CASCADE, related_name="subject_chapter_topic"
    )
    topic_content = models.TextField(
        null=False, blank=False, verbose_name="Topic Content"
    )
    topic_video = models.FileField(
        null=True, blank=True, verbose_name="Topic Video", 
        upload_to="videos",storage=S3VideoStorage())
    video_segments = models.CharField(max_length=255,blank=True,null=True)
    master_playlist = models.CharField(max_length=255,blank=True,null=True)
    topic_video_thumbnail = models.FileField(
        null=True,
        blank=True,
        verbose_name="Topic Video Thumbnail",
        upload_to="subject/topic/thumbnail/",
    )
    subject = models.ForeignKey(
        Subject,
        on_delete=models.CASCADE,
        related_name="topic_course",
        null=True,
        blank=True,
    )
    instructor = models.CharField(max_length=255, blank=True, null=True)
    duplicate_topic = models.BooleanField(default=False)
    sorting_order = models.IntegerField(blank=True,null=True,verbose_name="Sorting Order")

    # def save(self,*args,**kwargs):
    #     if self.topic_video:
    #         if "subject/topic/videos/" in self.topic_video.name :
    #             pass
    #         else:
    #             self.topic_video.name = f"subject/topic/videos/{self.topic_video.name}"
    #     super().save(*args,**kwargs)
    
    def __str__(self):
        return self.title

class Bookmarks(BaseModel):
    course_topic = models.ForeignKey(Topic, on_delete=models.CASCADE)
    user = models.ForeignKey(User, on_delete=models.CASCADE)

    def __str__(self):
        return self.course_topic.title


class Enrollment(BaseModel):
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE)
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    license_subject = models.ForeignKey('license.LicenseSubject',on_delete=models.CASCADE,blank=True,null=True,related_name='subject_enrollments')
    enrolled_date = models.DateTimeField(auto_now_add=True)
    expiry_date = models.DateField(null=True, blank=True)
    payment_complete = models.BooleanField(default=False)
    payment_code = models.CharField(max_length=15,blank=True,null=True)
    is_active = models.BooleanField(default=False)

    def __str__(self):
        return self.subject.name

class Unitplan(BaseModel):
    name = models.CharField(max_length=100)
    unitplan = models.FileField(null=True, blank=True, verbose_name="Unit Plan and Lesson", 
        upload_to="subject/unitplan")
    unitplan_subject = models.ForeignKey(Subject, on_delete=models.CASCADE,verbose_name="Unit Plan",related_name="unitplan_subject")

    def __str__(self):
        return self.name

class ProjectPractice(BaseModel):
    name = models.CharField(max_length=100)
    projectpractice = models.FileField(null=True, blank=True, verbose_name="Project and Practice", 
        upload_to="subject/projectpractice")
    projectpractice_subject = models.ForeignKey(Subject, on_delete=models.CASCADE,verbose_name="Project Practice",related_name="projectpractice_subject")

    def __str__(self):
        return self.name

class Question(BaseModel):
    name = models.CharField(max_length=100)
    question = models.FileField(null=True, blank=True, verbose_name="Question", 
        upload_to="subject/question")
    question_subject = models.ForeignKey(Subject, on_delete=models.CASCADE,verbose_name="Question Practice",related_name="question_subject")

    def __str__(self):
        return self.name

class TeachingGuide(BaseModel):
    name = models.CharField(max_length=100)
    teachingguide = models.FileField(null=True, blank=True, verbose_name="Teaching Guide", 
        upload_to="subject/teachingguide")
    teachingguide_subject = models.ForeignKey(Subject, on_delete=models.CASCADE,verbose_name="Teaching Guide",related_name="teaching_guide_subject")

    def __str__(self):
        return self.name

class Curriculum(BaseModel):
    name = models.CharField(max_length=100)
    curriculum = models.FileField(null=True, blank=True, verbose_name="Curriculum", 
        upload_to="subject/curriculum")
    curriculum_subject = models.ForeignKey(Subject, on_delete=models.CASCADE,verbose_name="Curriculum",related_name="curriculum_subject")

    def __str__(self):
        return self.name

class TeachingMethod(BaseModel):
    name = models.CharField(max_length=100)
    teachingmethod = models.FileField(null=True, blank=True, verbose_name="Teaching Method", 
        upload_to="subject/teachingmethod")
    teachingmethod_subject = models.ForeignKey(Subject, on_delete=models.CASCADE,verbose_name="Teaching Method",related_name="teaching_method_subject")

    def __str__(self):
        return self.name

class AdditionalResources(BaseModel):
    name = models.CharField(max_length=100)
    additionalresources = models.FileField(null=True, blank=True, verbose_name="Additional Resources", 
        upload_to="subject/additionalresources")
    additionalresources_subject = models.ForeignKey(Subject, on_delete=models.CASCADE,verbose_name="Additional Resources",related_name="additional_resources_subject")

    def __str__(self):
        return self.name

class Syllabus(BaseModel):
    name = models.CharField(max_length=100)
    syllabus = models.FileField(null=True, blank=True, verbose_name="Syllabus", 
        upload_to="subject/syllabus")
    syllabus_subject = models.ForeignKey(Subject, on_delete=models.CASCADE,verbose_name="Syllabus",related_name="syllabus_subject")

    def __str__(self):
        return self.name
    
class ContinuousAssessmentSystem(BaseModel):
    name = models.CharField(max_length=100)
    continuous_assessment_system = models.FileField(null=True, blank=True, verbose_name="Continuous Assessment System (CAS)", 
        upload_to="subject/continuous_assessment_system")
    continuous_assessment_system_subject = models.ForeignKey(Subject, on_delete=models.CASCADE,verbose_name="Continuous Assessment System (CAS)",related_name="continuous_assessment_system_subject")

    def __str__(self):
        return self.name

class SyllabusBreakdownExamBased(BaseModel):
    name = models.CharField(max_length=100)
    syllabus_breakdown_exam_based = models.FileField(null=True, blank=True, verbose_name="Syllabus Breakdown (Exam Based)", 
        upload_to="subject/syllabus_breakdown_exam_based")
    syllabus_breakdown_exam_based_subject = models.ForeignKey(Subject, on_delete=models.CASCADE,verbose_name="Syllabus Breakdown (Exam Based)",related_name="syllabus_breakdown_exam_based_subject")

    def __str__(self):
        return self.name

class SyllabusBreakdownCASBased(BaseModel):
    name = models.CharField(max_length=100)
    syllabus_breakdown_cas_based = models.FileField(null=True, blank=True, verbose_name="Syllabus Breakdown (CAS Based)", 
        upload_to="subject/syllabus_breakdown_cas_based")
    syllabus_breakdown_cas_based_subject = models.ForeignKey(Subject, on_delete=models.CASCADE,verbose_name="Syllabus Breakdown (CAS Based)",related_name="syllabus_breakdown_cas_based_subject")

    def __str__(self):
        return self.name

class VideoProgress(models.Model):
    teacher = models.ForeignKey(Teacher, on_delete=models.CASCADE,blank=True,null=True)
    school_leader = models.ForeignKey(SchoolLeader,on_delete=models.CASCADE,blank=True,null=True)
    course = models.ForeignKey(Subject, on_delete=models.CASCADE)
    video = models.ForeignKey(Topic, on_delete=models.CASCADE)

    watched_seconds = models.IntegerField(default=0)
    total_duration = models.IntegerField()

    is_completed = models.BooleanField(default=False)

    last_watched_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ("teacher", "video")

class DocumentProgress(models.Model):
    teacher = models.ForeignKey(Teacher, on_delete=models.CASCADE)
    course = models.ForeignKey(Subject, on_delete=models.CASCADE)
    unit_document = models.ForeignKey(Unitplan, on_delete=models.CASCADE,blank=True,null=True)
    project_practice_document = models.ForeignKey(ProjectPractice, on_delete=models.CASCADE,blank=True,null=True)
    question_document = models.ForeignKey(Question, on_delete=models.CASCADE,blank=True,null=True)
    teaching_guide_document = models.ForeignKey(TeachingGuide, on_delete=models.CASCADE,blank=True,null=True)
    curriculum_document = models.ForeignKey(Curriculum, on_delete=models.CASCADE,blank=True,null=True)
    teaching_method_document = models.ForeignKey(TeachingMethod, on_delete=models.CASCADE,blank=True,null=True)
    additional_resources_document = models.ForeignKey(AdditionalResources, on_delete=models.CASCADE,blank=True,null=True)
    syallabus_document = models.ForeignKey(Syllabus, on_delete=models.CASCADE,blank=True,null=True)
    is_opened = models.BooleanField(default=False)
    is_completed = models.BooleanField(default=False)

    last_opened_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Subject Name: {self.course.name}"