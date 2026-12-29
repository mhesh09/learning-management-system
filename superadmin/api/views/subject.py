import os
from django.conf import settings
from django_filters import rest_framework as filters
from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.generics import ListAPIView, get_object_or_404
from api.filters import SubjectFilter
from api.pagination import StandardResultsSetPagination
from api.serializers.subject import AdditionalResourcesSerializer, ContinuousAssessmentSystemSerializer, CurriculumSerializer, ProjectPracticeSerializer, QuestionSerializer, SubjectDetailSerializer, SubjectSerializer,EnrollmentSerializer, SyllabusBreakdownCASBasedSerializer, SyllabusSerializer, TeachingGuideSerializer, TeachingMethodSerializer, UnitPlanSerializer, VideoProgressSerializer
from api.utils import PassRequestToSerializer
from api.utils import model_map,model_map_serializers,model_map_field_map
from inspireAdmin.utils import generate_presigned_url
from license.models import License, LicenseSubject
from subject.models import AdditionalResources, ContinuousAssessmentSystem, Curriculum, ProjectPractice, Question, Subject,Enrollment, Syllabus, SyllabusBreakdownCASBased,TeachingGuide, TeachingMethod, Topic, Unitplan, VideoProgress
from django.utils.timezone import now
from botocore.client import Config

class SubjectModelviewSet(viewsets.ModelViewSet):
    queryset = Subject.objects.all()
    serializer_class = SubjectSerializer
    pagination_class = StandardResultsSetPagination
    http_method_names = ["get", "head", "options", "trace",'post']

    def get_serializer_context(self):
        """
        Extra context provided to the serializer class.
        """
        context = super().get_serializer_context()
        context["request"] = self.request  # this ensures request is always passed
        return context

    def get_serializer_class(self):
        detail_actions = ["retrieve",'list']
        if self.action in detail_actions:
            return SubjectDetailSerializer
        return super().get_serializer_class()


class EnrolledSubjectViewset(viewsets.ModelViewSet):
    queryset = Subject.objects.all()
    serializer_class = SubjectSerializer
    model = Subject
    permission_classes = [IsAuthenticated]

    def get_serializer_context(self):
        """
        Extra context provided to the serializer class.
        """
        context = super().get_serializer_context()
        context["request"] = self.request  # this ensures request is always passed
        return context

    def get_queryset(self):
        class_name = None if (c := self.request.query_params.get("classname")) == "ALL" else c
        if self.request.user.user_type == "SL":            
            # Logic for Enrolled of School Leader
            return super().get_queryset().filter(id__in=total_subject_list)
        
        enrollment_list = list(Enrollment.objects.filter(user=self.request.user,license_subject__license__end_date__gte=now().date(),
                                                    license_subject__license_status="active",
                                                    license_subject__license__license_status="active").values_list(
            "subject_id", flat=True))
        
        universal_subject_list = list(['Universal Subject Retrieval Query'])
        total_subject_list = enrollment_list + universal_subject_list
        if class_name:
            return super().get_queryset().filter(id__in=total_subject_list,classroom=class_name)
        return super().get_queryset().filter(id__in=total_subject_list)
    

    def list(self,request):
        queryset = self.get_queryset()
        serializer = SubjectSerializer(queryset,many=True,context={"request":self.request})
        return Response({
            "results":serializer.data,
        })

    @action(detail=False, url_path='search/(?P<name>[^/.]+)', methods=['get'])
    def search_by_name(self, request, name=None):
        if self.request.user.user_type == "SL":            
            # School Leader search of enrollment course
            return Response({"results":serializer.data})            
        
        enrollment_list = list(['Enrollment Query through license end date as above']) 
        universal_subject_list = list(['Universal Subject Retrieval Query'])
        total_subject_list = enrollment_list + universal_subject_list
        subjects = Subject.objects.filter(id__in=total_subject_list,name__icontains=name)
        serializer = self.get_serializer(subjects, many=True,context={"request":self.request})
        return Response({"results":serializer.data})
       
class UnitPlanListView(ListAPIView):
    model = Unitplan
    serializer_class = UnitPlanSerializer
    queryset = Unitplan.objects.all()
    permission_classes = [IsAuthenticated]
    pagination_class = StandardResultsSetPagination

    def get_queryset(self):
        search_param = self.request.query_params.get('search',None)
        class_name = None if (c := self.request.query_params.get("className")) == "ALL" else c
        if self.request.user.user_type == "SL":
            license_list = License.objects.filter(institute=self.request.user.schoolleader.institution,end_date__gte=now().date(),
                                                  license_status="active").values_list("id",flat=True)
            subject_list = list(LicenseSubject.objects.filter(license_id__in=license_list,license_status="active").values_list("subject_id",flat=True))
            universal_subject_list = list(['Universal Subject Retrieval Query'])
            total_subject_list = subject_list + universal_subject_list
            subjects = Subject.objects.filter(id__in=total_subject_list)
            if class_name:
                subjects = subjects.filter(classroom=class_name)
            queryset = super().get_queryset().filter(unitplan_subject__in=subjects)
            if search_param:
                queryset = queryset.filter(name__icontains=search_param)
            return queryset


        enrollment_list = list(['Enrollment Query through license end date as above']) 
        universal_subject_list = list(['Universal Subject Retrieval Query'])
        total_subject_list = enrollment_list + universal_subject_list
        subjects = Subject.objects.filter(id__in=total_subject_list)
        if class_name:
            subjects = subjects.filter(classroom=class_name)
        queryset = super().get_queryset().filter(unitplan_subject__in=subjects)
        if search_param:
            queryset = queryset.filter(name__icontains=search_param)
        return queryset


class ProjectPracticeListView(ListAPIView):
    model = ProjectPractice
    serializer_class = ProjectPracticeSerializer
    queryset = ProjectPractice.objects.all()
    permission_classes = [IsAuthenticated]
    pagination_class = StandardResultsSetPagination

    def get_queryset(self):
        search_param = self.request.query_params.get('search',None)
        class_name = None if (c := self.request.query_params.get("className")) == "ALL" else c
        if self.request.user.user_type == "SL":            
            license_list = License.objects.filter(institute=self.request.user.schoolleader.institution,end_date__gte=now().date(),
                                                  license_status="active").values_list("id",flat=True)
            subject_list = list(LicenseSubject.objects.filter(license_id__in=license_list,license_status="active").values_list("subject_id",flat=True))
            universal_subject_list = list(['Universal Subject Retrieval Query'])
            total_subject_list = subject_list + universal_subject_list
            subjects = Subject.objects.filter(id__in=total_subject_list)
            if class_name:
                subjects = subjects.filter(classroom=class_name)
            queryset = super().get_queryset().filter(projectpractice_subject__in=subjects)
            if search_param:
                queryset = queryset.filter(name__icontains=search_param)
            return queryset
        
        enrollment_list = list(['Enrollment Query through license end date as above']) 
        universal_subject_list = list(['Universal Subject Retrieval Query'])
        total_subject_list = enrollment_list + universal_subject_list
        subjects = Subject.objects.filter(id__in=total_subject_list)
        if class_name:
            subjects = subjects.filter(classroom=class_name)
        queryset = super().get_queryset().filter(projectpractice_subject__in=subjects)
        if search_param:
            queryset = queryset.filter(name__icontains=search_param)
        return queryset


class QuestionListView(ListAPIView):
    model = Question
    serializer_class = QuestionSerializer
    queryset = Question.objects.all()
    permission_classes = [IsAuthenticated]
    pagination_class = StandardResultsSetPagination

    def get_queryset(self):
        search_param = self.request.query_params.get('search',None)
        class_name = None if (c := self.request.query_params.get("className")) == "ALL" else c
        if self.request.user.user_type == "SL":                        
            license_list = License.objects.filter(institute=self.request.user.schoolleader.institution,end_date__gte=now().date(),
                                                  license_status="active").values_list("id",flat=True)
            subject_list = list(LicenseSubject.objects.filter(license_id__in=license_list,license_status="active").values_list("subject_id",flat=True))
            universal_subject_list = list(['Universal Subject Retrieval Query'])
            total_subject_list = subject_list + universal_subject_list
            subjects = Subject.objects.filter(id__in=total_subject_list)
            if class_name:
                subjects = subjects.filter(classroom=class_name)
            queryset = super().get_queryset().filter(question_subject__in=subjects)
            if search_param:
                queryset = queryset.filter(name__icontains=search_param)
            return queryset
        
        enrollment_list = list(['Enrollment Query through license end date as above']) 
        universal_subject_list = list(['Universal Subject Retrieval Query'])
        total_subject_list = enrollment_list + universal_subject_list
        subjects = Subject.objects.filter(id__in=total_subject_list)
        if class_name:
            subjects = subjects.filter(classroom=class_name)
        queryset = super().get_queryset().filter(question_subject__in=subjects)
        if search_param:
            queryset = queryset.filter(name__icontains=search_param)
        return queryset

class TeachingMethodListView(ListAPIView):
    model = TeachingMethod
    serializer_class = TeachingMethodSerializer
    queryset = TeachingMethod.objects.all()
    permission_classes = [IsAuthenticated]
    pagination_class = StandardResultsSetPagination

    def get_queryset(self):
        search_param = self.request.query_params.get('search',None)
        class_name = None if (c := self.request.query_params.get("className")) == "ALL" else c
        if self.request.user.user_type == "SL":
            license_list = License.objects.filter(institute=self.request.user.schoolleader.institution,end_date__gte=now().date(),
                                                  license_status="active").values_list("id",flat=True)
            subject_list = list(LicenseSubject.objects.filter(license_id__in=license_list,license_status="active").values_list("subject_id",flat=True))
            universal_subject_list = list(['Universal Subject Retrieval Query'])
            total_subject_list = subject_list + universal_subject_list
            subjects = Subject.objects.filter(id__in=total_subject_list)
            if class_name:
                subjects = subjects.filter(classroom=class_name)
            queryset = super().get_queryset().filter(teachingmethod_subject__in=subjects)
            if search_param:
                queryset = queryset.filter(name__icontains=search_param)
            return queryset
        
        enrollment_list = list(['Enrollment Query through license end date as above']) 
        universal_subject_list = list(['Universal Subject Retrieval Query'])
        total_subject_list = enrollment_list + universal_subject_list
        subjects = Subject.objects.filter(id__in=total_subject_list)
        if class_name:
            subjects = subjects.filter(classroom=class_name)
        queryset = super().get_queryset().filter(teachingmethod_subject__in=subjects)
        if search_param:
            queryset = queryset.filter(name__icontains=search_param)
        return queryset

class SyllabusListView(ListAPIView):
    model = Syllabus
    serializer_class = SyllabusSerializer
    queryset = Syllabus.objects.all()
    permission_classes = [IsAuthenticated]
    pagination_class = StandardResultsSetPagination

    def get_queryset(self):
        search_param = self.request.query_params.get('search',None)
        class_name = None if (c := self.request.query_params.get("className")) == "ALL" else c
        if self.request.user.user_type == "SL":
            license_list = License.objects.filter(institute=self.request.user.schoolleader.institution,end_date__gte=now().date(),
                                                  license_status="active").values_list("id",flat=True)
            subject_list = list(LicenseSubject.objects.filter(license_id__in=license_list,license_status="active").values_list("subject_id",flat=True))
            universal_subject_list = list(['Universal Subject Retrieval Query'])
            total_subject_list = subject_list + universal_subject_list
            subjects = Subject.objects.filter(id__in=total_subject_list)
            if class_name:
                subjects = subjects.filter(classroom=class_name)
            queryset = super().get_queryset().filter(syllabus_subject__in=subjects)
            if search_param:
                queryset = queryset.filter(name__icontains=search_param)
            return queryset
        
        enrollment_list =list(['Enrollment Query through license end date as above']) 
        universal_subject_list = list(['Universal Subject Retrieval Query'])
        total_subject_list = enrollment_list + universal_subject_list
        subjects = Subject.objects.filter(id__in=total_subject_list)
        if class_name:
            subjects = subjects.filter(classroom=class_name)
        queryset = super().get_queryset().filter(syllabus_subject__in=subjects)
        if search_param:
            queryset = queryset.filter(name__icontains=search_param)
        return queryset

class TeachingGuideListView(ListAPIView):
    model = TeachingGuide
    serializer_class = TeachingGuideSerializer
    queryset = TeachingGuide.objects.all()
    permission_classes = [IsAuthenticated]
    pagination_class = StandardResultsSetPagination

    def get_queryset(self):
        search_param = self.request.query_params.get('search',None)
        class_name = None if (c := self.request.query_params.get("className")) == "ALL" else c
        if self.request.user.user_type == "SL":
            license_list = License.objects.filter(institute=self.request.user.schoolleader.institution,end_date__gte=now().date(),
                                                  license_status="active").values_list("id",flat=True)
            subject_list = list(LicenseSubject.objects.filter(license_id__in=license_list,license_status="active").values_list("subject_id",flat=True))
            universal_subject_list = list(['Universal Subject Retrieval Query'])
            total_subject_list = subject_list + universal_subject_list
            subjects = Subject.objects.filter(id__in=total_subject_list)
            if class_name:
                subjects = subjects.filter(classroom=class_name)
            queryset = super().get_queryset().filter(teachingguide_subject__in=subjects)
            if search_param:
                queryset = queryset.filter(name__icontains=search_param)
            return queryset
        
        enrollment_list =list(['Enrollment Query through license end date as above']) 
        universal_subject_list = list(['Universal Subject Retrieval Query'])
        total_subject_list = enrollment_list + universal_subject_list
        subjects = Subject.objects.filter(id__in=total_subject_list)
        if class_name:
            subjects = subjects.filter(classroom=class_name)
        queryset = super().get_queryset().filter(teachingguide_subject__in=subjects)
        if search_param:
            queryset = queryset.filter(name__icontains=search_param)
        return queryset

class CurriculumListView(ListAPIView):
    model = Curriculum
    serializer_class = CurriculumSerializer
    queryset = Curriculum.objects.all()
    permission_classes = [IsAuthenticated]
    pagination_class = StandardResultsSetPagination

    def get_queryset(self):
        search_param = self.request.query_params.get('search',None)
        class_name = None if (c := self.request.query_params.get("className")) == "ALL" else c
        if self.request.user.user_type == "SL":
            license_list = License.objects.filter(institute=self.request.user.schoolleader.institution,end_date__gte=now().date(),
                                                  license_status="active").values_list("id",flat=True)
            subject_list = list(LicenseSubject.objects.filter(license_id__in=license_list,license_status="active").values_list("subject_id",flat=True))
            universal_subject_list = list(['Universal Subject Retrieval Query'])
            total_subject_list = subject_list + universal_subject_list
            subjects = Subject.objects.filter(id__in=total_subject_list)
            if class_name:
                subjects = subjects.filter(classroom=class_name)
            queryset = super().get_queryset().filter(curriculum_subject__in=subjects)
            if search_param:
                queryset = queryset.filter(name__icontains=search_param)
            return queryset
        
        enrollment_list = list(['Enrollment Query through license end date as above']) 
        universal_subject_list = list(['Universal Subject Retrieval Query'])
        total_subject_list = enrollment_list + universal_subject_list
        subjects = Subject.objects.filter(id__in=total_subject_list)
        if class_name:
            subjects = subjects.filter(classroom=class_name)
        queryset = super().get_queryset().filter(curriculum_subject__in=subjects)
        if search_param:
            queryset = queryset.filter(name__icontains=search_param)
        return queryset

class ContinuousAssessmentSystemListView(ListAPIView):
    model = ContinuousAssessmentSystem
    serializer_class = ContinuousAssessmentSystemSerializer
    queryset = ContinuousAssessmentSystem.objects.all()
    permission_classes = [IsAuthenticated]
    pagination_class = StandardResultsSetPagination

    def get_queryset(self):
        search_param = self.request.query_params.get('search',None)
        class_name = None if (c := self.request.query_params.get("className")) == "ALL" else c
        if self.request.user.user_type == "SL":
            license_list = License.objects.filter(institute=self.request.user.schoolleader.institution,end_date__gte=now().date(),
                                                  license_status="active").values_list("id",flat=True)
            subject_list = list(LicenseSubject.objects.filter(license_id__in=license_list,license_status="active").values_list("subject_id",flat=True))
            universal_subject_list = list(['Universal Subject Retrieval Query'])
            total_subject_list = subject_list + universal_subject_list
            subjects = Subject.objects.filter(id__in=total_subject_list)
            if class_name:
                subjects = subjects.filter(classroom=class_name)
            queryset = super().get_queryset().filter(continuous_assessment_system_subject__in=subjects)
            if search_param:
                queryset = queryset.filter(name__icontains=search_param)
            return queryset
        
        enrollment_list = list(['Enrollment Query through license end date as above']) 
        universal_subject_list = list(['Universal Subject Retrieval Query'])
        total_subject_list = enrollment_list + universal_subject_list
        subjects = Subject.objects.filter(id__in=total_subject_list)
        if class_name:
            subjects = subjects.filter(classroom=class_name)
        queryset = super().get_queryset().filter(continuous_assessment_system_subject__in=subjects)
        if search_param:
            queryset = queryset.filter(name__icontains=search_param)
        return queryset


class SyllabusBreakdownCASBasedListView(ListAPIView):
    model = SyllabusBreakdownCASBased
    serializer_class = SyllabusBreakdownCASBasedSerializer
    queryset = SyllabusBreakdownCASBased.objects.all()
    permission_classes = [IsAuthenticated]
    pagination_class = StandardResultsSetPagination

    def get_queryset(self):
        search_param = self.request.query_params.get('search',None)
        class_name = None if (c := self.request.query_params.get("className")) == "ALL" else c
        if self.request.user.user_type == "SL":
            license_list = License.objects.filter(institute=self.request.user.schoolleader.institution,end_date__gte=now().date(),
                                                  license_status="active").values_list("id",flat=True)
            subject_list = list(LicenseSubject.objects.filter(license_id__in=license_list,license_status="active").values_list("subject_id",flat=True))
            universal_subject_list = list(['Universal Subject Retrieval Query'])
            total_subject_list = subject_list + universal_subject_list
            subjects = Subject.objects.filter(id__in=total_subject_list)
            if class_name:
                subjects = subjects.filter(classroom=class_name)
            queryset = super().get_queryset().filter(syllabus_breakdown_cas_based_subject__in=subjects)
            if search_param:
                queryset = queryset.filter(name__icontains=search_param)
            return queryset
        
        enrollment_list = list(['Enrollment Query through license end date as above']) 
        universal_subject_list = list(['Universal Subject Retrieval Query'])
        total_subject_list = enrollment_list + universal_subject_list
        subjects = Subject.objects.filter(id__in=total_subject_list)
        if class_name:
            subjects = subjects.filter(classroom=class_name)
        queryset = super().get_queryset().filter(syllabus_breakdown_cas_based_subject__in=subjects)
        if search_param:
            queryset = queryset.filter(name__icontains=search_param)
        return queryset


class AdditionalResourcesListView(ListAPIView):
    model = AdditionalResources
    serializer_class = AdditionalResourcesSerializer
    queryset = AdditionalResources.objects.all()
    permission_classes = [IsAuthenticated]
    pagination_class = StandardResultsSetPagination

    def get_queryset(self):
        search_param = self.request.query_params.get('search',None)
        class_name = None if (c := self.request.query_params.get("className")) == "ALL" else c
        if self.request.user.user_type == "SL":
            license_list = License.objects.filter(institute=self.request.user.schoolleader.institution,end_date__gte=now().date(),
                                                  license_status="active").values_list("id",flat=True)
            subject_list = list(LicenseSubject.objects.filter(license_id__in=license_list,license_status="active").values_list("subject_id",flat=True))
            universal_subject_list = list(['Universal Subject Retrieval Query'])
            total_subject_list = subject_list + universal_subject_list
            subjects = Subject.objects.filter(id__in=total_subject_list)
            if class_name:
                subjects = subjects.filter(classroom=class_name)
            queryset = super().get_queryset().filter(additionalresources_subject__in=subjects)
            if search_param:
                queryset = queryset.filter(name__icontains=search_param)
            return queryset
        
        enrollment_list = list(['Enrollment Query through license end date as above']) 
        universal_subject_list = list(['Universal Subject Retrieval Query'])
        total_subject_list = enrollment_list + universal_subject_list
        subjects = Subject.objects.filter(id__in=total_subject_list)
        if class_name:
            subjects = subjects.filter(classroom=class_name)
        queryset = super().get_queryset().filter(additionalresources_subject__in=subjects)
        if search_param:
            queryset = queryset.filter(name__icontains=search_param)
        return queryset


import boto3
from django.http import HttpResponse, HttpResponseNotFound, HttpResponseServerError, StreamingHttpResponse

s3_client = boto3.client(
    "s3",
    aws_access_key_id=settings.AWS_ACCESS_KEY_ID,
    aws_secret_access_key=settings.AWS_SECRET_ACCESS_KEY,
    region_name=settings.AWS_S3_REGION_NAME,
)    

from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from rest_framework_simplejwt.authentication import JWTAuthentication


s3 = boto3.client(
    's3',
    region_name=settings.AWS_S3_REGION_NAME,
    config=Config(signature_version='s3v4')
)

def get_signed_url(key, expires=600):
    return s3.generate_presigned_url(
        'get_object',
        Params={'Bucket': settings.AWS_STORAGE_BUCKET_NAME, 'Key': key},
        ExpiresIn=expires
    )

def sign_m3u8_content(base_path, content):
    """
    Rewrites all `.ts` or `.m3u8` entries in the content with signed URLs
    """
    lines = []
    for line in content.splitlines():
        if line.strip().endswith((".m3u8", ".ts")):
            full_key = f"{base_path}/{line.strip()}"
            signed_url = get_signed_url(full_key)
            lines.append(signed_url)
        else:
            lines.append(line)
    return "\n".join(lines)

class StreamVideoView(APIView):
    # permission_classes = [IsAuthenticated]  # Only authenticated users can access
    # authentication_classes = [JWTAuthentication]  # JWT authentication
    # videos/subject/topic/videos/Shiva.mp4
    def get(self, request):
        video_key = request.GET.get("key")
        base_path = os.path.dirname(video_key)
        
        if not video_key:
            return HttpResponse("Video key is required", status=400)
        
        
        # s3 = boto3.client('s3')        
        
        master_obj = s3.get_object(Bucket=settings.AWS_STORAGE_BUCKET_NAME, Key=video_key)
        master_content = master_obj['Body'].read().decode('utf-8')

        signed_master_lines = []

        try:
            for line in master_content.splitlines():
                if line.strip().endswith(".m3u8"):
                    variant_key = f"{base_path}/{line.strip()}"
                    variant_obj = s3.get_object(Bucket=settings.AWS_STORAGE_BUCKET_NAME, Key=variant_key)
                    variant_content = variant_obj['Body'].read().decode('utf-8')

                    # Sign .ts files inside variant
                    signed_variant = sign_m3u8_content(base_path, variant_content)

                    # Upload signed variant to memory or temp file, and sign its URL
                    temp_key = f"{base_path}/temp_signed/{line.strip()}"
                    s3.put_object(Bucket=settings.AWS_STORAGE_BUCKET_NAME, Key=temp_key, Body=signed_variant.encode('utf-8'))
                    signed_url = get_signed_url(temp_key)
                    signed_master_lines.append(signed_url)
                else:
                    signed_master_lines.append(line)

            final_master = "\n".join(signed_master_lines)
            return HttpResponse(final_master, content_type="application/vnd.apple.mpegurl")
        except s3_client.exceptions.NoSuchKey:
            return HttpResponseNotFound("Video not found in S3.")
        except Exception as e:
            return HttpResponseServerError(f"An error occurred: {str(e)}")


class DocumentSearch(APIView):
    def post(self,request,*args, **kwargs):
        document_name=request.data.get('document',None)
        search_document_name = request.data.get('document_name',None)
        model_class = model_map.get(document_name)
        serializerClass = model_map_serializers.get(document_name)
        field_name = model_map_field_map.get(document_name)

        if self.request.user.user_type == "SL":
            license_list = License.objects.filter(institute=self.request.user.schoolleader.institution,end_date__gte=now().date(),
                                                  license_status="active").values_list("id",flat=True)
            subject_list = list(LicenseSubject.objects.filter(license_id__in=license_list,license_status="active").values_list("subject_id",flat=True))
            universal_subject_list = list(['Universal Subject Retrieval Query'])
            total_subject_list = subject_list + universal_subject_list
            subjects = Subject.objects.filter(id__in=total_subject_list)
            filter_kwargs = {
                f"{field_name}__in": subjects,           
                "name__icontains": search_document_name 
            }
            search_query=model_class.objects.filter(**filter_kwargs)
            if search_query:
                serialized_data = serializerClass(search_query,many=True).data
                return Response({'results':serialized_data}, status=200)
            return Response({'results':'No Data'}, status=400)

        enrollment_list = list(['Enrollment Query through license end date as above']) 
        universal_subject_list = list(['Universal Subject Retrieval Query'])
        total_subject_list = enrollment_list + universal_subject_list
        subjects = Subject.objects.filter(id__in=total_subject_list)
        filter_kwargs = {
                f"{field_name}__in": subjects,           
                "name__icontains": search_document_name 
            }
        search_query=model_class.objects.filter(**filter_kwargs)
        if search_query:
            serialized_data = serializerClass(search_query,many=True).data
            return Response({'results':serialized_data}, status=200)
        return Response({'results':'No Data'}, status=400)

class UpdateVideoProgressView(APIView):
    permission_classes = [IsAuthenticated]

    def patch(self, request, *args, **kwargs):
        user = request.user
        if user.user_type == "T":
            teacher = user.teacher
        elif user.user_type == "SL":
            school_leader = user.schoolleader
        else:
            return Response({"detail": "Teacher profile required."},
                            status=status.HTTP_403_FORBIDDEN)
        # ✅ Safe parsing
        try:
            video_id = int(request.data.get('video_id'))
            watched_seconds = float(request.data.get('watched_seconds'))
            total_duration = float(request.data.get('total_duration', 0))
        except (TypeError, ValueError):
            return Response({"detail": "Invalid data types."},
                            status=status.HTTP_400_BAD_REQUEST)

        video = get_object_or_404(Topic, id=video_id)
        course = video.subject

        if user.user_type == "T":
            progress, created = VideoProgress.objects.get_or_create(
            teacher=teacher,
            video=video,
            defaults={
                'course': course,
                'total_duration': total_duration or 0,
                'watched_seconds': 0
            }
             )
        elif user.user_type == "SL":
            progress, created = VideoProgress.objects.get_or_create(
            school_leader=school_leader,
            video=video,
            defaults={
                'course': course,
                'total_duration': total_duration or 0,
                'watched_seconds': 0
            }
                )

        # ✅ Clamp value
        if total_duration > 0:
            watched_seconds = min(watched_seconds, total_duration)

        # ✅ Reduce unnecessary DB writes
        MIN_PROGRESS_DELTA = 5
        if watched_seconds - progress.watched_seconds >= MIN_PROGRESS_DELTA:
            progress.watched_seconds = watched_seconds

        # ✅ Always keep duration updated
        if total_duration > 0:
            progress.total_duration = total_duration

        # ✅ Completion logic
        if progress.total_duration > 0:
            progress.is_completed = (
                progress.watched_seconds / progress.total_duration >= 0.9
            )

        progress.save()

        serializer = VideoProgressSerializer(progress)
        return Response(serializer.data, status=status.HTTP_200_OK)
    
class QuickStatView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, *args, **kwargs):

        user = request.user

        universal_subject_ids = set(
            Subject.objects.filter(
                universal_subject=True
            ).values_list("id", flat=True)
        )

        subject_ids = set()

        # School Leader
        if user.user_type == "SL":

            license_ids = License.objects.filter(
                institute=user.schoolleader.institution,
                end_date__gte=now().date(),
                license_status="active"
            ).values_list("id", flat=True)

            subject_ids.update(
                LicenseSubject.objects.filter(
                    license_id__in=license_ids,
                    license_status="active"
                ).values_list("subject_id", flat=True)
            )

        # Teacher
        elif user.user_type == "T":

            subject_ids.update(
                Enrollment.objects.filter(
                    user=user,
                    license_subject__license__end_date__gte=now().date(),
                    license_subject__license_status="active",
                    license_subject__license__license_status="active"
                ).values_list("subject_id", flat=True)
            )

        # Add universal subjects
        subject_ids.update(universal_subject_ids)

        subjects = Subject.objects.filter(
            id__in=subject_ids
        ).prefetch_related("topic_course")

        # Collect all topics
        all_topics = []

        # It contains subject Id as Key and 
        # topics list as value
        subject_topic_map = {}

        for subject in subjects:
            topics = list(subject.topic_course.all())

            subject_topic_map[subject.id] = topics

            all_topics.extend(topics)

        # No topics
        if not all_topics:
            return Response({
                "overall_progress": 0,
                "subjects": []
            })

        # VideoProgress filter
        filters = {
            "video__in": all_topics
        }

        if user.user_type == "T":
            filters["teacher"] = user.teacher

        elif user.user_type == "SL":
            filters["school_leader"] = user.schoolleader

        progress_queryset = VideoProgress.objects.filter(
            **filters
        )

        # Convert to dictionary
        progress_map = {
            progress.video_id: progress
            for progress in progress_queryset
        }
        # It contains topic Id as key and progress
        # as value

        def calculate_progress(topics):

            if not topics:
                return 0

            total = 0

            for topic in topics:

                progress = progress_map.get(topic.id)

                if not progress:
                    continue

                if progress.is_completed:
                    total += 100

                elif progress.total_duration > 0:
                    total += (
                        progress.watched_seconds
                        / progress.total_duration
                    ) * 100

            return round(total / len(topics), 2)

        # Subject wise progress
        subject_progress_data = []

        for subject in subjects:

            progress = calculate_progress(
                subject_topic_map.get(subject.id, [])
            )

            subject_progress_data.append({
                "id": subject.id,
                "title": subject.name,
                "image": request.build_absolute_uri(subject.subject_image.url) if subject.subject_image else None,
                "progress": progress
            })

        # Overall progress
        overall_progress = calculate_progress(all_topics)

        return Response({
            "overall_progress": overall_progress,
            "subjects": subject_progress_data,
            "universal_len": len(universal_subject_ids),
        })