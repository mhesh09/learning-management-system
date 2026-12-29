from rest_framework import routers

from api.views.subject import AdditionalResourcesListView, ContinuousAssessmentSystemListView, CurriculumListView, DocumentSearch, EnrolledSubjectViewset, ProjectPracticeListView, QuestionListView, QuickStatView,  StreamVideoView, SubjectModelviewSet, SyllabusBreakdownCASBasedListView, SyllabusListView, TeachingGuideListView, TeachingMethodListView, UnitPlanListView, UpdateVideoProgressView, stream_video
from django.urls import path

router = routers.DefaultRouter()

router.register("subjects", SubjectModelviewSet, basename="subjects")
router.register("lms/enrolled/subjects",EnrolledSubjectViewset)

urlpatterns = [
    path('unitplans/', UnitPlanListView.as_view(),name="unitplan_list_api"),
    path('projectpractices/', ProjectPracticeListView.as_view(),name="projectpractice_list_api"),
    path('syllabus/', SyllabusListView.as_view(),name="syllabus_list_api"),
    path('questions/', QuestionListView.as_view(),name="question_list_api"),
    path('teachingmethods/', TeachingMethodListView.as_view(),name="teachingmethod_list_api"),
    path('teachingguides/', TeachingGuideListView.as_view(),name="teachingguide_list_api"),
    path('curriculum/', CurriculumListView.as_view(),name="curriculum_list_api"),
    path('additionalresources/', AdditionalResourcesListView.as_view(),name="additionalresources_list_api"),
    path('continuousassessment/', ContinuousAssessmentSystemListView.as_view(),name="continuous_assessment_list_api"),
    # path('syllabusbreakdownexam/', SyllabusBreakdownExamBasedListView.as_view(),name="syllabus_breakdown_exam_list_api"),
    path('syllabusbreakdowncas/', SyllabusBreakdownCASBasedListView.as_view(),name="syllabus_breakdown_cas_list_api"),
    path("private/stream-video/", StreamVideoView.as_view(), name="private_stream_video"),
    path("document/search/",DocumentSearch.as_view(),name="document_search"),
    path('video/progress/update/', UpdateVideoProgressView.as_view(), name='update-video-progress'),
    path('subject/quick/stat/',QuickStatView.as_view(),name="quick-stat")
]+router.urls
