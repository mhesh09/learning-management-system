import datetime
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.utils.timezone import now
from api.serializers.classroom import BookmarksCreateSerializer, BookmarksSerializer
from api.serializers.marketing import SupportTicketSerializer
from api.serializers.subject import EnrollmentSerializer
from api.serializers.user import ClassroomSerializer, TeacherSerializer, UserSerializer
from license.models import License, LicenseSubject
from marketing.models import SupportTicket
from organization.models import Institution
from subject.models import AdditionalResources, Bookmarks, Curriculum, Enrollment, ProjectPractice, Question, Subject, Syllabus, TeachingGuide, TeachingMethod, Topic, Unitplan
from rest_framework import viewsets
from rest_framework import generics,permissions,status
from rest_framework.exceptions import ValidationError
from user.models import Teacher, UserSession

class DashboardAPI(APIView):
    permission_classes = [IsAuthenticated]

    def get(self,request,*args,**kwargs):
        user = request.user
        user_serializer = UserSerializer(user, many=False, context={"request": request})
        
        enrollment_ids = Enrollment.objects.filter(user=user)
        
        enrollment_serializer = EnrollmentSerializer(
            enrollment_ids, many=True, context={"request": request}
        )
        session = UserSession.objects.filter(user=request.user).first()

        if user.user_type == 'T':
            teacher = Teacher.objects.get(user=user)
            classroom_serializer = TeacherSerializer(teacher)
            subject_id = ((list(Enrollment.objects.filter(user_id=self.request.user.id,license_subject__license_status="active",
                                                      license_subject__license__end_date__gte=now().date()).values_list('subject',flat=True))))
            video_count = Topic.objects.filter(subject_id__in=subject_id).count()
            unit_plan_count = Unitplan.objects.filter(unitplan_subject_id__in=subject_id).count()
            project_practice_count = ProjectPractice.objects.filter(projectpractice_subject_id__in=subject_id).count()
            question_count = Question.objects.filter(question_subject_id__in=subject_id).count()
            teaching_guide_count = TeachingGuide.objects.filter(teachingguide_subject_id__in=subject_id).count()
            curriculum_count = Curriculum.objects.filter(curriculum_subject_id__in=subject_id).count()
            teaching_method_count = TeachingMethod.objects.filter(teachingmethod_subject_id__in=subject_id).count()
            syllabus_count = Syllabus.objects.filter(syllabus_subject_id__in=subject_id).count()
            additional_resources_count = AdditionalResources.objects.filter(additionalresources_subject_id__in=subject_id).count()
            if session:
                site_time = session.formatted_total_time
            else:
                site_time = "0s"
            total_document_count = ((unit_plan_count+ project_practice_count + question_count+ teaching_guide_count+curriculum_count+
                                    teaching_method_count+syllabus_count+additional_resources_count))
        

            return Response({
                "results":{
                    "user":user_serializer.data,
                    "enrolled_courses": enrollment_serializer.data,
                    "assign_class":classroom_serializer.data,
                    "subject_count":len(subject_id),
                    "video_count":video_count,
                    "unit_plan_count":unit_plan_count,
                    "project_practice_count":project_practice_count,
                    "question_count":question_count,
                    "teaching_guide_count":teaching_guide_count,
                    "curriculum_count":curriculum_count,
                    "teaching_method_count":teaching_method_count,
                    "syllabus_count":syllabus_count,
                    "additional_resources_count":additional_resources_count,
                    "site_time":site_time,
                    "total_document_count":total_document_count
                }
            })

        license_list = License.objects.filter(institute=self.request.user.schoolleader.institution,end_date__gte=now().date(),
                                                  license_status="active").values_list("id",flat=True)
        subject_list = list(LicenseSubject.objects.filter(license_id__in=license_list,license_status="active").values_list("subject_id",flat=True))
        universal_subject_list = list(Subject.objects.filter(universal_subject=True).values_list("id",flat=True))
        total_subject_list = subject_list + universal_subject_list
        video_count = Topic.objects.filter(subject_id__in=total_subject_list).count()
        unit_plan_count = Unitplan.objects.filter(unitplan_subject_id__in=total_subject_list).count()
        project_practice_count = ProjectPractice.objects.filter(projectpractice_subject_id__in=total_subject_list).count()
        question_count = Question.objects.filter(question_subject_id__in=total_subject_list).count()
        teaching_guide_count = TeachingGuide.objects.filter(teachingguide_subject_id__in=total_subject_list).count()
        curriculum_count = Curriculum.objects.filter(curriculum_subject_id__in=total_subject_list).count()
        teaching_method_count = TeachingMethod.objects.filter(teachingmethod_subject_id__in=total_subject_list).count()
        syllabus_count = Syllabus.objects.filter(syllabus_subject_id__in=total_subject_list).count()
        additional_resources_count = AdditionalResources.objects.filter(additionalresources_subject_id__in=total_subject_list).count()
        if session:
            site_time = session.formatted_total_time
        else:
            site_time = "0s"
        total_document_count = ((unit_plan_count+ project_practice_count + question_count+ teaching_guide_count+curriculum_count+
                                teaching_method_count+syllabus_count+additional_resources_count))

        return Response({
            "results":{
                "user":user_serializer.data,
                "enrolled_courses": enrollment_serializer.data,
                "subject_count":len(total_subject_list),
                "video_count":video_count,
                "unit_plan_count":unit_plan_count,
                "project_practice_count":project_practice_count,
                "question_count":question_count,
                "teaching_guide_count":teaching_guide_count,
                "curriculum_count":curriculum_count,
                "teaching_method_count":teaching_method_count,
                "syllabus_count":syllabus_count,
                "additional_resources_count":additional_resources_count,
                "site_time":site_time,
                "total_document_count":total_document_count
            }
        })

class BookmarksAPI(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated]
    serializer_class = BookmarksSerializer
    queryset = Bookmarks.objects.all()
    create_serializer = BookmarksCreateSerializer

    def get_serializer_class(self):
        detail_actions = ["post"]
        if self.action in detail_actions:
            return self.create_serializer
        return super().get_serializer_class()

    def perform_create(self, serializer):
        user = self.request.user
        existing = Bookmarks.objects.filter(
            user=user,
            course_topic=serializer.validated_data.get('course_topic_id')
        ).first()
        if existing:
            raise ValidationError({"detail":"this record already exists"})
        serializer.save(user=user)

    def get_queryset(self, *args, **kwargs):
        user = self.request.user
        return Bookmarks.objects.filter(user=user)

    def create(self, request, *args, **kwargs):
        """Override create to handle custom response if record exists"""
        try:
            return super().create(request, *args, **kwargs)
        except ValidationError as e:
            return Response(e.detail, status=status.HTTP_400_BAD_REQUEST)

class SupportCreateAPI(generics.CreateAPIView):
    queryset = SupportTicket
    serializer_class = SupportTicketSerializer
    permission_classes = [permissions.IsAuthenticated]

class BookMarkDeleteAPI(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self,request,*args,**kwargs):
        bookmark_id = request.data.get('bookmark_id')
        if not bookmark_id:
            return Response({'error': 'bookmark_id is required.'}, status=status.HTTP_400_BAD_REQUEST)

        try:
            bookmark = Bookmarks.objects.get(id=bookmark_id, user=request.user)
            bookmark.delete()
            return Response({'message': 'Bookmark deleted successfully.'}, status=status.HTTP_200_OK)
        except Bookmarks.DoesNotExist:
            return Response({'error': 'Bookmark not found or not authorized.'}, status=status.HTTP_404_NOT_FOUND)

class UserSessionAPI(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self,request,*args, **kwargs):
        user = request.user
        duration = int(request.data.get("durationSeconds",0))
        session, created = UserSession.objects.get_or_create(user=user)

        if created:
            return Response({
                "message":"Session Created",
            })

        session.duration_seconds += duration
        session.save()
        return Response({
            "message":"Session Updated",
        })