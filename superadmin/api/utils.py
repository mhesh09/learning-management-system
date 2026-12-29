from api.serializers.subject import AdditionalResourcesSerializer, CurriculumSerializer, ProjectPracticeSerializer, QuestionSerializer, SyllabusSerializer, TeachingGuideSerializer, TeachingMethodSerializer, UnitPlanSerializer
from subject.models import AdditionalResources, Curriculum, ProjectPractice, Question, Syllabus, TeachingGuide, TeachingMethod, Unitplan


class PassRequestToSerializer:
    def get_serializer_context(self):
        data = super().get_serializer_context()
        data.update(
            {"request": self.request},
        )
        return data

model_map = {
    "unitplans":Unitplan,
    "projectpractices":ProjectPractice,
    "questions":Question,
    "teachingmethods":TeachingMethod,
    "teachingguides":TeachingGuide,
    "curriculum":Curriculum,
    "syllabus":Syllabus,
    "additionalresources":AdditionalResources
}

model_map_serializers = {
    "unitplans":UnitPlanSerializer,
    "projectpractices":ProjectPracticeSerializer,
    "questions":QuestionSerializer,
    "teachingmethods":TeachingMethodSerializer,
    "teachingguides":TeachingGuideSerializer,
    "curriculum":CurriculumSerializer,
    "syllabus":SyllabusSerializer,
    "additionalresources":AdditionalResourcesSerializer
}

model_map_field_map={
    "unitplans":"unitplan_subject",
    "projectpractices":"projectpractice_subject",
    "questions":"question_subject",
    "teachingmethods":"teachingmethod_subject",
    "teachingguides":"teachingguide_subject",
    "curriculum":"curriculum_subject",
    "syllabus":"syllabus_subject",
    "additionalresources":"additionalresources_subject"
}

def get_client_ip(request):
    x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
    if x_forwarded_for:
        ip = x_forwarded_for.split(',')[0].strip()
    else:
        ip = request.META.get('REMOTE_ADDR')
    return ip