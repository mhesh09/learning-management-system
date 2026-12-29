from django.conf import settings
from django.db.models import Avg
from rest_framework import serializers
from inspireAdmin.utils import generate_presigned_url
from subject.models import AdditionalResources, Chapter, ContinuousAssessmentSystem, Curriculum, Enrollment, ProjectPractice, Question, Subject, SubjectCategory, Syllabus, SyllabusBreakdownCASBased, SyllabusBreakdownExamBased, Tag, TeachingGuide, TeachingMethod, Topic, Unit, Unitplan, VideoProgress


class SubjectCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = SubjectCategory
        fields = (
            "id",
            "title",
            "slug",
            "description",
            "image",
        )

class SubjectSerializer(serializers.ModelSerializer):

    is_enrolled = serializers.SerializerMethodField()
    total_videos = serializers.SerializerMethodField()
    subject_progress = serializers.SerializerMethodField()

    def get_is_enrolled(self, obj):
        request = self.context.get("request")
        if request:
            user = self.context.get("request").user
            if user.is_authenticated:
                return Enrollment.objects.filter(user=user, subject=obj).exists()
        return False
  
    def get_total_videos(self,obj):
        total_course = obj.topic_course.count()
        return total_course

    def get_subject_progress(self, obj):
        request = self.context.get("request")
        user = request.user

        topics = obj.topic_course.all()

        if not topics.exists():
            return 0

        filters = {
            "video__in": topics
        }

        if user.user_type == "T":
            filters["teacher"] = user.teacher

        elif user.user_type == "SL":
            filters["school_leader"] = user.schoolleader

        else:
            return 0

        progress_queryset = VideoProgress.objects.filter(**filters)

        progress_map = {
            progress.video_id: progress
            for progress in progress_queryset
        }

        total_progress = 0

        for topic in topics:
            video_progress = progress_map.get(topic.id)

            if not video_progress:
                continue

            if video_progress.is_completed:
                total_progress += 100

            elif video_progress.total_duration > 0:
                total_progress += (
                    video_progress.watched_seconds
                    / video_progress.total_duration
                ) * 100

        final_progress = total_progress / topics.count()

        return round(final_progress, 2)

    class Meta:
        model = Subject
        fields = (
            "id",
            "name",
            "year",
            "category",
            "description",
            "classroom",
            "is_enrolled",
            "subject_image",
            "color",
            "total_videos",
            "duration",
            "subject_progress"
        )

    def to_representation(self, instance):
        representation =  super().to_representation(instance)
        request = self.context.get("request")
        if instance.subject_image:
            image_url = request.build_absolute_uri(instance.subject_image.url)
            representation['subject_image'] = image_url
        return representation

class TagSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tag
        fields = (
            "id",
            "name",
        )

class SubjectUnitSerializer(serializers.ModelSerializer):
    course = SubjectSerializer(read_only=True)
    class Meta:
        model = Unit
        fields = (
            "id",
            "title",
            "unit_description",
            "subject"
        )

class TopicSerializer(serializers.ModelSerializer):
    class Meta:
        model = Topic
        fields = [
            "id",
            "title",
            "topic_content",
            "instructor",
            "topic_video",
            "topic_video_thumbnail",
            "master_playlist",           
        ]

    def to_representation(self, instance):
        representation = super().to_representation(instance)
        request = self.context.get('request')
        # print(request.user)
        if instance.topic_video:
            topic_video_url = None
            topic_video_url = instance.topic_video.name
            # representation['topic_video'] = request.build_absolute_uri(topic_video_url) if request else topic_video_url
            representation['topic_video'] = topic_video_url
        return representation


class ChapterSerializer(serializers.ModelSerializer):
    subject_topic = serializers.SerializerMethodField()

    def get_subject_topic(self,obj):
        topics_detail = Topic.objects.filter(subject_chapter=obj).order_by("sorting_order")
        return TopicSerializer(topics_detail,many=True,context=self.context).data

    class Meta:
        model = Chapter
        fields = (
            "id",
            "title",
            "chapter_description",            
            "subject_topic",
        )


class SubjectUnitDetailSerializer(serializers.ModelSerializer):
    # subject_chapter = ChapterSerializer(many=True, allow_null=True,read_only=True)
    subject_chapter = serializers.SerializerMethodField()

    class Meta:
        model = Unit
        fields = [
            "title",
            "unit_description",
            "subject_chapter",
        ]

    def get_subject_chapter(self,obj):
        chapters = obj.subject_chapter.all().order_by("sorting_order")
        return ChapterSerializer(chapters,many=True,context=self.context).data


class SubjectDetailSerializer(serializers.ModelSerializer):
    tags = TagSerializer(many=True, read_only=True)
    # subject_unit = SubjectUnitDetailSerializer(many=True,read_only=True)
    tags = serializers.SerializerMethodField()
    lessons = serializers.SerializerMethodField()
    is_enrolled = serializers.SerializerMethodField()
    subject_unit = serializers.SerializerMethodField()
    subject_progress = serializers.SerializerMethodField()

    def get_is_enrolled(self, obj):
        request = self.context.get("request")
        if request:
            user = self.context.get("request").user
            if user.is_authenticated:
                return Enrollment.objects.filter(user=user, subject=obj).exists()
        return False    

    def get_lessons(self, obj):
        num = Chapter.objects.filter(subject=obj).count()
        return num


    def get_tags(self, obj):
        return obj.tags.values_list("name", flat=True)

    def get_subject_unit(self,obj):
        units = obj.subject_unit.all().order_by('sorting_order')
        return SubjectUnitDetailSerializer(units,many=True,context=self.context).data

    def get_subject_progress(self, obj):
        request = self.context.get("request")
        user = request.user

        topics = obj.topic_course.all()

        if not topics.exists():
            return 0

        filters = {
            "video__in": topics
        }

        if user.user_type == "T":
            filters["teacher"] = user.teacher

        elif user.user_type == "SL":
            filters["school_leader"] = user.schoolleader

        else:
            return 0

        progress_queryset = VideoProgress.objects.filter(**filters)

        progress_map = {
            progress.video_id: progress
            for progress in progress_queryset
        }

        total_progress = 0

        for topic in topics:
            video_progress = progress_map.get(topic.id)

            if not video_progress:
                continue

            if video_progress.is_completed:
                total_progress += 100

            elif video_progress.total_duration > 0:
                total_progress += (
                    video_progress.watched_seconds
                    / video_progress.total_duration
                ) * 100

        final_progress = total_progress / topics.count()

        return round(final_progress, 2)

    class Meta:
        model = Subject
        fields = (
            "id",
            "name",
            "lessons",
            "year",
            "is_enrolled",
            "description",
            "duration",
            "classroom",
            "subject_image",
            "slug",
            "tags",
            "subject_unit",
            "subject_progress"
        )

    


class EnrollmentSerializer(serializers.ModelSerializer):
    subject = serializers.SerializerMethodField()
    subject_id = serializers.IntegerField(write_only=True)
    classroom = serializers.CharField(source='subject.classroom',read_only=True)

    class Meta:
        model = Enrollment
        fields = (
            "id",
            "subject_id",
            "subject",
            "classroom",
            "expiry_date",
        )

    def get_subject(self, obj):
        serializer_context = {"request": self.context.get("request")}
        return SubjectSerializer(obj.subject, context=serializer_context).data

class UnitPlanSerializer(serializers.ModelSerializer):
    subject_name = serializers.CharField(source="unitplan_subject.name")
    subject_classroom = serializers.CharField(source="unitplan_subject.classroom")

    class Meta:
        model = Unitplan
        fields =['id','name','unitplan','subject_name','subject_classroom']

class ProjectPracticeSerializer(serializers.ModelSerializer):
    subject_name = serializers.CharField(source="projectpractice_subject.name")
    subject_classroom = serializers.CharField(source="projectpractice_subject.classroom")

    class Meta:
        model = ProjectPractice
        fields =['id','name','projectpractice','subject_name','subject_classroom']

class QuestionSerializer(serializers.ModelSerializer):
    subject_name = serializers.CharField(source="question_subject.name")
    subject_classroom = serializers.CharField(source="question_subject.classroom")
    class Meta:
        model = Question
        fields =['id','name','question','subject_name','subject_classroom']

class TeachingMethodSerializer(serializers.ModelSerializer):
    subject_name = serializers.CharField(source="teachingmethod_subject.name")
    subject_classroom = serializers.CharField(source="teachingmethod_subject.classroom")

    class Meta:
        model = TeachingMethod
        fields =['id','name','teachingmethod','subject_name','subject_classroom']

class SyllabusSerializer(serializers.ModelSerializer):
    subject_name = serializers.CharField(source="syllabus_subject.name")
    subject_classroom = serializers.CharField(source="syllabus_subject.classroom")

    class Meta:
        model = Syllabus
        fields =['id','name','syllabus','subject_name','subject_classroom']

class TeachingGuideSerializer(serializers.ModelSerializer):
    subject_name = serializers.CharField(source="teachingguide_subject.name")
    subject_classroom = serializers.CharField(source="teachingguide_subject.classroom")

    class Meta:
        model = TeachingGuide
        fields =['id','name','teachingguide','subject_name','subject_classroom']

class CurriculumSerializer(serializers.ModelSerializer):
    subject_name = serializers.CharField(source="curriculum_subject.name")
    subject_classroom = serializers.CharField(source="curriculum_subject.classroom")

    class Meta:
        model = Curriculum
        fields =['id','name','curriculum','subject_name','subject_classroom']
        
class AdditionalResourcesSerializer(serializers.ModelSerializer):
    subject_name = serializers.CharField(source="additionalresources_subject.name")
    subject_classroom = serializers.CharField(source="additionalresources_subject.classroom")

    class Meta:
        model = AdditionalResources
        fields =['id','name','additionalresources','subject_name','subject_classroom']

class ContinuousAssessmentSystemSerializer(serializers.ModelSerializer):
    subject_name = serializers.CharField(source="continuous_assessment_system_subject.name")
    subject_classroom = serializers.CharField(source="continuous_assessment_system_subject.classroom")

    class Meta:
        model = ContinuousAssessmentSystem
        fields =['id','name','continuous_assessment_system','subject_name','subject_classroom']


# class SyllabusBreakdownExamBasedSerializer(serializers.ModelSerializer):
#     subject_name = serializers.CharField(source="syllabus_breakdown_exam_based_subject.name")
#     subject_classroom = serializers.CharField(source="syllabus_breakdown_exam_based_subject.classroom")

#     class Meta:
#         model = SyllabusBreakdownExamBased
#         fields =['id','name','syllabus_breakdown_exam_based','subject_name','subject_classroom']


class SyllabusBreakdownCASBasedSerializer(serializers.ModelSerializer):
    subject_name = serializers.CharField(source="syllabus_breakdown_cas_based_subject.name")
    subject_classroom = serializers.CharField(source="syllabus_breakdown_cas_based_subject.classroom")

    class Meta:
        model = SyllabusBreakdownCASBased
        fields =['id','name','syllabus_breakdown_cas_based','subject_name','subject_classroom']


class VideoProgressSerializer(serializers.ModelSerializer):
    class Meta:
        model = VideoProgress
        fields = ['id', 'teacher','school_leader', 'course', 'video', 'watched_seconds', 
                  'total_duration', 'is_completed', 'last_watched_at']
        read_only_fields = ['teacher','school_leader', 'last_watched_at', 'is_completed']