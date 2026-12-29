from rest_framework.generics import CreateAPIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import ValidationError
from api.serializers.marketing import FeedbackSerializer
from marketing.models import FeedBack
from subject.models import AdditionalResources, ContinuousAssessmentSystem, Curriculum, ProjectPractice, Question, Syllabus, SyllabusBreakdownCASBased, SyllabusBreakdownExamBased, TeachingGuide, TeachingMethod, Topic, Unitplan
from user.models import SchoolLeader, Teacher
from django.contrib.contenttypes.models import ContentType

content_types_dict = {
    "unitplan":Unitplan,
    "question":Question,
    "projectpractice":ProjectPractice,
    "additionalresources":AdditionalResources,
    "teachingmethod":TeachingMethod,
    "teachingguide":TeachingGuide,
    "curriculum":Curriculum,
    "syllabus":Syllabus,
    "topic":Topic,
    "continuousassessmentsystem":ContinuousAssessmentSystem,
    "syllabusbreakdowncasbased":SyllabusBreakdownCASBased,
}

class FeedBackCreateAPIView(CreateAPIView):
    model = FeedBack
    serializer_class = FeedbackSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        user = self.request.user
        target_type=serializer.validated_data.pop('target_type')
        if target_type == 'document' or target_type == "subject" :
            content_object_type = serializer.validated_data.pop('content_object_type')
            model_class = content_types_dict[content_object_type]
        else:
            raise ValidationError({"detail":"Target Type should be mentioned"})
        object_id = serializer.validated_data.pop("object_id")        
        content_type = ContentType.objects.get_for_model(model_class)

        extra_data = {
            "user": user,
            "content_type": content_type,
            "object_id": object_id,
            "target_type": target_type,
        }

        if user.user_type == "T":
            extra_data["teacher"] = Teacher.objects.get(user=user)
            extra_data["schoolleader"] = None
        elif user.user_type == "SL":
            extra_data["teacher"] = None
            extra_data["schoolleader"] = SchoolLeader.objects.get(user=user)

        serializer.save(**extra_data)