import os
from tempfile import TemporaryDirectory
import uuid
import zipfile
import boto3
import json
from django.conf import settings
from django.http import HttpResponse, HttpResponseRedirect, JsonResponse
from django.shortcuts import get_object_or_404, render
from django.urls import reverse_lazy
from django.views.generic import ListView,CreateView,DetailView,UpdateView
from django.views import View
from inspireAdmin.permission import AccessMixin
from inspireAdmin.utils import DeleteMixin, upload_to_s3
from subject.forms import AdditionalResourcesForm, CategoryForm, ChapterForm, ContinuousAssessmentSystemForm, CurriculumForm, ProjectPracticeForm, QuestionForm, SubjectForm, SyllabusBreakdownCASBasedForm, SyllabusForm, TagForm, TeachingGuideForm, TeachingMethodForm, TopicForm, TopicUpdateForm, UnitForm, UnitplanForm
from subject.models import AdditionalResources, Chapter, ContinuousAssessmentSystem, Curriculum, ProjectPractice, Question, Subject, SubjectCategory, Syllabus, SyllabusBreakdownCASBased, SyllabusBreakdownExamBased, Tag, TeachingGuide, TeachingMethod, Topic, Unit, Unitplan
from botocore.exceptions import ClientError
from django.views.generic.base import TemplateView
from django.contrib.auth.mixins import LoginRequiredMixin
from django.views.decorators.http import require_POST
from django.core.files.storage import default_storage
from django.db.models import Prefetch
# Create your views here.

class SubjectMixin(AccessMixin):
    model=SubjectCategory
    form_class = CategoryForm
    paginate_by=10
    queryset = SubjectCategory.objects.all()
    success_url = reverse_lazy("subject:category_list")

class SubjectCategoryList(SubjectMixin,ListView):
    template_name="category/category_list.html"
    context = {'codename':'view_subjectcategory'}

class SubjectCategoryDetail(SubjectMixin, DetailView):
    template_name = "category/category_detail.html"
    context = {'codename':'view_subjectcategory'}

class SubjectCategoryCreate(SubjectMixin, CreateView):
    image_field = "image"
    template_name = "create.html"
    context = {'codename':'add_subjectcategory'}

class SubjectCategoryUpdate(SubjectMixin, UpdateView):
    template_name = "update.html"
    context = {'codename':'change_subjectcategory'}

class SubjectCategoryDelete(SubjectMixin, DeleteMixin,View):
    context = {'codename':'delete_subjectcategory'}

class TagMixin(AccessMixin):
    model = Tag
    form_class = TagForm
    paginate_by = 10
    queryset = Tag.objects.all()
    success_url = reverse_lazy("subject:tag_list")


class TagList(TagMixin, ListView):
    template_name = "tag/tag_list.html"
    context = {'codename':'view_tag'}

class TagDetail(TagMixin, DetailView):
    template_name = "tag/tag_detail.html"
    context = {'codename':'view_tag'}

class TagCreate(TagMixin, CreateView):
    template_name = "create.html"
    context = {'codename':'add_tag'}

class TagUpdate(TagMixin, UpdateView):
    template_name = "update.html"
    context = {'codename':'change_tag'}

class TagDelete(TagMixin,DeleteMixin, View):
    context = {'codename':'delete_tag'}


class SubjectMixin(AccessMixin):
    model = Subject
    form_class = SubjectForm
    paginate_by = 10
    success_url = reverse_lazy("subject:course_list")
    search_lookup_fields = [
        "name",
        "language",
        "description",
    ]
    ordering = ['-created_at']

class SubjectList(SubjectMixin, ListView):
    template_name = "course/course_list.html"
    context_object_name = "object_list"
    context = {'codename':'view_subject'}

    def get_queryset(self):
        sorted_value = self.request.GET.get('sort_date',None)
        class_value = self.request.GET.get('class',None)
        search_subject = self.request.GET.get('q',None)
        queryset = Subject.objects.all().order_by('-created_at')
        if sorted_value:
            queryset = queryset.order_by(sorted_value)
        if class_value != 'None' and class_value != None:
            queryset = queryset.filter(classroom=class_value)        
        if search_subject:
            queryset = queryset.filter(name__icontains=search_subject)
        return queryset


class SubjectDetail(SubjectMixin, DetailView):
    template_name = "course/course_detail.html"
    context = {'codename':'view_subject'}

    def get_context_data(self, **kwargs):
        data = super().get_context_data(**kwargs)
        # data["course_unit_list"] = (
        #     self.get_object()
        #     .subject_unit.prefetch_related(
        #         "subject_chapter", "subject_chapter__subject_chapter_topic"
        #     )
        # )
        data["course_unit_list"] =(
            self.get_object().
            subject_unit.prefetch_related(
                Prefetch(
                    "subject_chapter",
                    queryset=Chapter.objects.order_by("sorting_order").prefetch_related(
                        Prefetch(
                            "subject_chapter_topic",
                            queryset=Topic.objects.order_by("sorting_order")
                        )
                    )
                )
            )
        )
        
        data["unit_plan"] = (self.get_object()
                             .unitplan_subject.all())
        return data

class SubjectCreate(SubjectMixin, CreateView):
    template_name = "course/course_create.html"
    context = {'codename':'add_subject'}

    def form_valid(self, form):
        form.instance.creator = self.request.user
        return super().form_valid(form)
    

class SubjectUpdate(SubjectMixin, UpdateView):
    template_name = "course/course_update.html"
    context = {'codename':'change_subject'}

class SubjectDelete(SubjectMixin,DeleteMixin,View):
    context = {'codename':'delete_subject'}

class SubjectUnitMixin(AccessMixin):
    model = Unit
    form_class = UnitForm
    paginate_by = 10
    queryset = Unit.objects.all()

    def get_success_url(self):
        pk = self.kwargs.get("subject_pk")
        return reverse_lazy("subject:course_detail", kwargs={"pk": pk})


class GetSubjectDocument(View):
    def get(self,request, *args, **kwargs):
        content_type = request.GET.get('type')
        subject_id = request.GET.get('subject_id') 

        objs = []
        template_name = ''
        
        # Subject Document Logic

        return render(request,'course/subject_document.html', {'objs': objs, 'name': content_type,'subject_id': subject_id,})

class UnitList(SubjectUnitMixin, ListView):
    template_name = "courseunit/courseunit_list.html"
    context = {'codename':'view_unit'}

class UnitDetail(SubjectUnitMixin, DetailView):
    template_name = "courseunit/courseunit_detail.html"
    context = {'codename':'view_unit'}

class UnitCreate(SubjectUnitMixin, CreateView):
    template_name = "create.html"
    context = {'codename':'add_unit'}

    def form_valid(self, form, *args, **kwargs):
        course_pk = self.kwargs.get("subject_pk")
        form.instance.subject = get_object_or_404(Subject, pk=course_pk)
        return super().form_valid(form)

    def post(self, request, *args, **kwargs):
        form = self.get_form()
        if form.is_valid():
            return self.form_valid(form)
        else:
            return self.form_invalid(form)

class UnitUpdate(SubjectUnitMixin, UpdateView):
    template_name = "update.html"
    context = {'codename':'change_unit'}


class UnitDelete(SubjectUnitMixin,DeleteMixin,View):
    context = {'codename':'delete_unit'}


class ChapterMixin(AccessMixin):
    model = Chapter
    form_class = ChapterForm
    paginate_by = 10
    queryset = Chapter.objects.all()

    def get_success_url(self):
        pk = self.kwargs.get("subject_pk")
        return reverse_lazy("subject:course_detail", kwargs={"pk": pk})


class ChapterList(ChapterMixin, ListView):
    template_name = "coursechapter/coursechapter_list.html"
    context = {'codename':'view_chapter'}


class ChapterDetail(ChapterMixin, DetailView):
    template_name = "coursechapter/coursechapter_detail.html"
    context = {'codename':'view_chapter'}


class ChapterCreate(ChapterMixin, CreateView):
    template_name = "create.html"
    context = {'codename':'add_chapter'}

    def form_valid(self, form, *args, **kwargs):
        course_pk = self.kwargs.get("subject_pk")
        unit_pk = self.kwargs.get("unit_pk")
        form.instance.subject = get_object_or_404(Subject, pk=course_pk)
        form.instance.subject_unit = get_object_or_404(Unit, pk=unit_pk)
        return super().form_valid(form)

    def post(self, request, *args, **kwargs):
        form = self.get_form()
        if form.is_valid():
            return self.form_valid(form)
        else:
            return self.form_invalid(form)


class ChapterUpdate(ChapterMixin, UpdateView):
    template_name = "update.html"
    context = {'codename':'change_chapter'}


class ChapterDelete(ChapterMixin,DeleteMixin, View):
        context = {'codename':'delete_chapter'}


class TopicMixin(AccessMixin):
    model = Topic
    form_class = TopicForm
    paginate_by = 10
    queryset = Topic.objects.all()

    def get_success_url(self):
        pk = self.kwargs.get("subject_pk")
        return reverse_lazy("subject:course_detail", kwargs={"pk": pk})


class TopicList(TopicMixin, ListView):
    template_name = "coursetopic/coursetopic_list.html"
    context = {'codename':'view_topic'}


class TopicDetail(TopicMixin, DetailView):
    template_name = "course/coursetopic/coursetopic_detail.html"
    context = {'codename':'view_topic'}

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        
        course_object = self.get_object()
        key= f'{course_object.master_playlist}'
        if key:
             context['signed_m3u8_url'] = self.request.build_absolute_uri(f"/api/private/stream-video/?key={key}")
        else:
            context['signed_m3u8_url'] = None
        return context

class TopicCreate(TopicMixin, CreateView):
    template_name = "course/coursetopic/coursetopic_create.html"
    context = {'codename':'add_topic'}    

    def form_valid(self, form, *args, **kwargs):
        course_pk = self.kwargs.get("subject_pk")
        unit_pk = self.kwargs.get("unit_pk")
        chapter_pk = self.kwargs.get("chapter_pk")
        form.instance.subject = get_object_or_404(Subject, pk=course_pk)
        form.instance.subject_chapter = get_object_or_404(Chapter, pk=chapter_pk)


        # Duplicate Topic Logic
        
        response = super().form_valid(form)
        return response

s3 = boto3.client(
            's3',
            aws_access_key_id=settings.AWS_ACCESS_KEY_ID,
            aws_secret_access_key=settings.AWS_SECRET_ACCESS_KEY,
            region_name=settings.AWS_S3_REGION_NAME,
        )
bucket_name = settings.AWS_STORAGE_BUCKET_NAME
class GeneratePresignedURL(LoginRequiredMixin,View):
    def post(self, request, *args, **kwargs):
        filename = request.POST.get('filename')
        topic_id = request.POST.get('topicId')
        
        key = f"topicvideos/{topic_id}/{filename}"
        presigned_url = s3.generate_presigned_url(
            'put_object',
            Params={'Bucket': bucket_name, 'Key': key},
            ExpiresIn=600,  # 10 minutes
            HttpMethod='PUT'
        )
        return JsonResponse({'url': presigned_url, 'key': key})

@require_POST
def subject_through_class(request):
    class_id = request.POST.get("class_id")
    try:
        subjects = Subject.objects.filter(classroom=class_id)
        return JsonResponse({'subjects':[{'id':s.id,'name':s.name} for s in subjects ]})
    except Subject.DoesNotExist:
        return JsonResponse({'error':'Class not found'},status=404)

@require_POST
def unit_through_subject(request):
    subject_id = request.POST.get("subject_id")
    try:
        units = Unit.objects.filter(subject=subject_id)
        return JsonResponse({'units':[{'id':u.id,'name':u.title} for u in units ]})
    except Subject.DoesNotExist:
        return JsonResponse({'error':'Class not found'},status=404)

@require_POST
def chapter_through_unit(request):
    unit_id = request.POST.get("unit_id")
    try:
        chapters = Chapter.objects.filter(subject_unit=unit_id)
        return JsonResponse({'chapters':[{'id':c.id,'name':c.title} for c in chapters ]})
    except Subject.DoesNotExist:
        return JsonResponse({'error':'Class not found'},status=404)

@require_POST
def topic_through_chapter(request):
    chapter_id = request.POST.get("chapter_id")
    try:
        topics = Topic.objects.filter(subject_chapter=chapter_id)
        return JsonResponse({'topics':[{'id':t.id,'name':t.title} for t in topics ]})
    except Subject.DoesNotExist:
        return JsonResponse({'error':'Class not found'},status=404)


class TopicUpdate(TopicMixin, UpdateView):
    template_name = "update.html"
    form_class=TopicUpdateForm
    context = {'codename':'change_topic'}
     

class TopicDelete(TopicMixin, View):
    context = {'codename':'delete_topic'}
    def remove_from_DB(self, request):        
        try:
            object_id = request.GET.get("pk", None)
            object = Topic.objects.get(id=object_id)
            # if not object.duplicate_topic:
                # master_playlist_path = object.master_playlist
                # if master_playlist_path:
                #     prefix = os.path.dirname(master_playlist_path)+'/'
                #     response = s3.list_objects_v2(Bucket=bucket_name, Prefix=prefix)
                #     if 'Contents' in response:
                #         objects_to_delete = [{'Key': obj['Key']} for obj in response['Contents']]
                #         s3.delete_objects(Bucket=bucket_name, Delete={'Objects': objects_to_delete})
            object.delete()
            return True
        except Exception as e:
            print(e)
            return str(e)

    def get(self, request):
        status = self.remove_from_DB(request)
        return JsonResponse({"deleted": status})

class ClearUnwantedVideosFromS3(View):
    
    def delete_s3_folder(self,bucket, prefix, s3):
        paginator = s3.get_paginator("list_objects_v2")

        for page in paginator.paginate(Bucket=bucket, Prefix=prefix):
            objects = page.get("Contents", [])

            if not objects:
                continue

            delete_payload = {
                "Objects": [{"Key": obj["Key"]} for obj in objects],
                "Quiet": True,
            }
            
            s3.delete_objects(
                Bucket=bucket,
                Delete=delete_payload
            )

    def post(self, request):
        s3_objects = set()
        try:
            db_folders = {
                    playlist.rsplit("/", 1)[0] + "/"
                    for playlist in Topic.objects
                        .exclude(master_playlist__isnull=True)
                        .exclude(master_playlist="")
                        .values_list("master_playlist", flat=True)
                }
            response = s3.list_objects_v2(Bucket=bucket_name, Prefix='topicvideos/',Delimiter='/')
            folders = [
                cp["Prefix"]
                for cp in response.get("CommonPrefixes", [])
            ]
            orphan_folders = set(folders) - db_folders
            for folder in list(orphan_folders):
                self.delete_s3_folder(bucket_name, str(folder), s3)
            return JsonResponse({"status": True})
        except ClientError as e:
            return JsonResponse({"error": str(e)}, status=500)

class UnitPlanView(View):
    def post(self, *args, **kwargs):
        subject_id = self.request.POST["unitplan_subject"]
        form = UnitplanForm(self.request.POST,self.request.FILES)
        if form.is_valid():
            form.save()
            return HttpResponseRedirect(reverse_lazy('subject:course_detail',kwargs={'pk':subject_id}))
        else:
            return JsonResponse({"error": form.errors}, status=400)

class ProjectPlanView(View):
    def post(self, *args, **kwargs):
        subject_id = self.request.POST["projectpractice_subject"]
        form = ProjectPracticeForm(self.request.POST,self.request.FILES)
        if form.is_valid():
            form.save()
            return HttpResponseRedirect(reverse_lazy('subject:course_detail',kwargs={'pk':subject_id}))
        else:
            return JsonResponse({"error": form.errors}, status=400)

class QuestionView(View):
    def post(self, *args, **kwargs):
        subject_id = self.request.POST["question_subject"]
        form = QuestionForm(self.request.POST,self.request.FILES)
        if form.is_valid():
            form.save()
            return HttpResponseRedirect(reverse_lazy('subject:course_detail',kwargs={'pk':subject_id}))
        else:
            return JsonResponse({"error": form.errors}, status=400)


class TeachingMethodView(View):
    def post(self, *args, **kwargs):
        subject_id = self.request.POST["teachingmethod_subject"]
        form = TeachingMethodForm(self.request.POST,self.request.FILES)
        if form.is_valid():
            form.save()
            return HttpResponseRedirect(reverse_lazy('subject:course_detail',kwargs={'pk':subject_id}))
        else:
            return JsonResponse({"error": form.errors}, status=400)

class AdditionalResourcesView(View):
    def post(self, *args, **kwargs):
        subject_id = self.request.POST["additionalresources_subject"]
        form = AdditionalResourcesForm(self.request.POST,self.request.FILES)
        if form.is_valid():
            form.save()
            return HttpResponseRedirect(reverse_lazy('subject:course_detail',kwargs={'pk':subject_id}))
        else:
            return JsonResponse({"error": form.errors}, status=400)

class TeachingGuideView(View):
    def post(self, *args, **kwargs):
        subject_id = self.request.POST["teachingguide_subject"]
        form = TeachingGuideForm(self.request.POST,self.request.FILES)
        if form.is_valid():
            form.save()
            return HttpResponseRedirect(reverse_lazy('subject:course_detail',kwargs={'pk':subject_id}))
        else:
            return JsonResponse({"error": form.errors}, status=400)


class CurriculumView(View):
    def post(self, *args, **kwargs):
        subject_id = self.request.POST["curriculum_subject"]
        form = CurriculumForm(self.request.POST,self.request.FILES)
        if form.is_valid():
            form.save()
            return HttpResponseRedirect(reverse_lazy('subject:course_detail',kwargs={'pk':subject_id}))
        else:
            return JsonResponse({"error": form.errors}, status=400)

class SyllabusView(View):
    def post(self, *args, **kwargs):
        subject_id = self.request.POST["syllabus_subject"]
        form = SyllabusForm(self.request.POST,self.request.FILES)
        if form.is_valid():
            form.save()
            return HttpResponseRedirect(reverse_lazy('subject:course_detail',kwargs={'pk':subject_id}))
        else:
            return JsonResponse({"error": form.errors}, status=400)

class ContinuousAssessmentSystemView(View):
    def post(self, *args, **kwargs):
        subject_id = self.request.POST["continuous_assessment_system_subject"]
        form = ContinuousAssessmentSystemForm(self.request.POST,self.request.FILES)
        if form.is_valid():
            form.save()
            return HttpResponseRedirect(reverse_lazy('subject:course_detail',kwargs={'pk':subject_id}))
        else:
            return JsonResponse({"error": form.errors}, status=400)

# class SyllabusBreakdownExamBasedView(View):
#     def post(self, *args, **kwargs):
#         subject_id = self.request.POST["syllabus_breakdown_exam_based_subject"]
#         form = SyllabusBreakdownExamBasedForm(self.request.POST,self.request.FILES)
#         if form.is_valid():
#             form.save()
#             return HttpResponseRedirect(reverse_lazy('subject:course_detail',kwargs={'pk':subject_id}))
#         else:
#             return JsonResponse({"error": form.errors}, status=400)

class SyllabusBreakdownCASBasedView(View):
    def post(self, *args, **kwargs):
        subject_id = self.request.POST["syllabus_breakdown_cas_based_subject"]
        form = SyllabusBreakdownCASBasedForm(self.request.POST,self.request.FILES)
        if form.is_valid():
            form.save()
            return HttpResponseRedirect(reverse_lazy('subject:course_detail',kwargs={'pk':subject_id}))
        else:
            return JsonResponse({"error": form.errors}, status=400)


DOCUMENT_MODEL_MAP = {
    "unit_plan": Unitplan,
    "project_practice": ProjectPractice,
    "syllabus": Syllabus,
    "question": Question,
    "teaching_method": TeachingMethod,
    "teaching_guide": TeachingGuide,
    "curriculum": Curriculum,
    "additional_resources": AdditionalResources,
    "continuous_assessment_system": ContinuousAssessmentSystem,
    "syllabus_breakdown_exam_based": SyllabusBreakdownExamBased,
    "syllabus_breakdown_cas_based": SyllabusBreakdownCASBased,
}

FILE_MAP = {
    "unit_plan": "unitplan",
    "project_practice": "projectpractice",
    "syllabus": "syllabus",
    "question": "question",
    "teaching_method": "teachingmethod",
    "teaching_guide": "teachingguide",
    "curriculum": "curriculum",
    "additional_resources": "additionalresources",
}

class DeleteUploadFile(View):
    def get(self,request, pk, name,subjectId ):
        if name == 'unit_plan':
            unitplan =Unitplan.objects.get(id=pk)
            unitplan.delete()
        if name == "project_practice":
            projectplan = ProjectPractice.objects.get(id=pk)
            projectplan.delete()
        if name == "syllabus":
            syllabus = Syllabus.objects.get(id=pk)
            syllabus.delete()
        if name == "question":
            question = Question.objects.get(id=pk)
            question.delete()
        if name == "teaching_method":
            teachingmethod = TeachingMethod.objects.get(id=pk)
            teachingmethod.delete()
        if name == "teaching_guide":
            teachingmethod = TeachingGuide.objects.get(id=pk)
            teachingmethod.delete()
        if name == "curriculum":
            teachingmethod = Curriculum.objects.get(id=pk)
            teachingmethod.delete()
        if name == "additional_resources":
            additionalresources = AdditionalResources.objects.get(id=pk)
            additionalresources.delete()
        if name == "continuous_assessment":
            continuous_assessment = ContinuousAssessmentSystem.objects.get(id=pk)
            continuous_assessment.delete()
        if name == "syllabus_breakdown_exam":
            syllabus_breakdown_exam = SyllabusBreakdownExamBased.objects.get(id=pk)
            syllabus_breakdown_exam.delete()
        if name == "syllabus_breakdown_cas":
            syllabus_breakdown_cas = SyllabusBreakdownCASBased.objects.get(id=pk)
            syllabus_breakdown_cas.delete()
        return HttpResponseRedirect(reverse_lazy('subject:course_detail',kwargs={'pk':subjectId}))

class UpdateUploadFile(View):
    def post(self,request,*args, **kwargs):
        print("connected")
        document_name = self.request.POST.get('document_name',None)
        object_id = self.request.POST.get('object_id',None)
        subject_id = self.request.POST.get('subject_id',None)
        name = self.request.POST.get('name',None)
        updated_file = self.request.FILES.get('updatefile',None)
        model=DOCUMENT_MODEL_MAP.get(document_name)
        file_map = FILE_MAP.get(document_name)
        if any(v is None for v in [object_id,subject_id]):
            return HttpResponseRedirect(reverse_lazy('subject:course_detail',kwargs={'pk':subject_id}))
        if model:
            obj = model.objects.get(id=object_id)
            if updated_file:
                setattr(obj,file_map,updated_file)
            if name:
                obj.name = name
            obj.save()
        return HttpResponseRedirect(reverse_lazy('subject:course_detail',kwargs={'pk':subject_id}))

class DocumentEditAndUpload(View):
    def post(self,request,*args, **kwargs):
        document_id = self.request.POST["documentId"]
        document_type = self.request.POST["documentType"]
        document_name = self.request.POST["documentName"]
        subjectId = request.POST.get("subjectId")
        document_file = request.FILES.get("documentFile")

        if document_type == "unitplan":
            unit_plan = get_object_or_404(Unitplan,pk=document_id)
            old_document = unit_plan.unitplan
            if document_name:
                unit_plan.name = document_name
            if document_file:
                if old_document and old_document.name != document_file.name:
                    default_storage.delete(old_document.name)
                unit_plan.unitplan =document_file
            unit_plan.save()
        
        if document_type == "projectpractice":
            project_practice = get_object_or_404(ProjectPractice,pk=document_id)
            old_document = project_practice.projectpractice
            if document_name:
                project_practice.name = document_name
            if document_file:
                if old_document and old_document.name != document_file.name:
                    default_storage.delete(old_document.name)
                project_practice.projectpractice =document_file
            project_practice.save()
        
        if document_type == "question":
            question = get_object_or_404(Question,pk=document_id)
            old_document = question.question
            if document_name:
                question.name = document_name
            if document_file:
                if old_document and old_document.name != document_file.name:
                    default_storage.delete(old_document.name)
                question.question =document_file
            question.save()
        
        if document_type == "teachingguide":
            teaching_guide = get_object_or_404(TeachingGuide,pk=document_id)
            old_document = teaching_guide.teachingguide
            if document_name:
                teaching_guide.name = document_name
            if document_file:
                if old_document and old_document.name != document_file.name:
                    default_storage.delete(old_document.name)
                teaching_guide.teachingguide =document_file
            teaching_guide.save()
        
        if document_type == "curriculum":
            curriculum = get_object_or_404(Curriculum,pk=document_id)
            old_document = curriculum.curriculum
            if document_name:
                curriculum.name = document_name
            if document_file:
                if old_document and old_document.name != document_file.name:
                    default_storage.delete(old_document.name)
                curriculum.curriculum =document_file
            curriculum.save()
        
        if document_type == "teachingmethod":
            teaching_method = get_object_or_404(TeachingMethod,pk=document_id)
            old_document = teaching_method.teachingmethod
            if document_name:
                teaching_method.name = document_name
            if document_file:
                if old_document and old_document.name != document_file.name:
                    default_storage.delete(old_document.name)
                teaching_method.teachingmethod =document_file
            teaching_method.save()
        
        if document_type == "additionalresources":
            additional_resources = get_object_or_404(AdditionalResources,pk=document_id)
            old_document = additional_resources.additionalresources
            if document_name:
                additional_resources.name = document_name
            if document_file:
                if old_document and old_document.name != document_file.name:
                    default_storage.delete(old_document.name)
                additional_resources.additionalresources =document_file
            additional_resources.save()
        
        if document_type == "syllabus":
            syllabus = get_object_or_404(Syllabus,pk=document_id)
            old_document = syllabus.syllabus
            if document_name:
                syllabus.name = document_name
            if document_file:
                if old_document and old_document.name != document_file.name:
                    default_storage.delete(old_document.name)
                syllabus.syllabus = document_file
            syllabus.save()
        
        if document_type == "continuous_assessment_system":
            continuous_assessment = get_object_or_404(ContinuousAssessmentSystem,pk=document_id)
            old_document = continuous_assessment.continuous_assessment_system
            if document_name:
                continuous_assessment.name = document_name
            if document_file:
                if old_document and old_document.name != document_file.name:
                    default_storage.delete(old_document.name)
                continuous_assessment.continuous_assessment_system = document_file
            continuous_assessment.save()
        
        # if document_type == "syllabus_breakdown_exam_based":
        #     syllabus_breakdown_exam = get_object_or_404(SyllabusBreakdownExamBased,pk=document_id)
        #     old_document = syllabus_breakdown_exam.syllabus_breakdown_exam_based
        #     if document_name:
        #         syllabus_breakdown_exam.name = document_name
        #     if document_file:
        #         if old_document and old_document.name != document_file.name:
        #             default_storage.delete(old_document.name)
        #         syllabus_breakdown_exam.syllabus_breakdown_exam_based = document_file
        #     syllabus_breakdown_exam.save()
        
        if document_type == "syllabus_breakdown_cas_based":
            syllabus_breakdown_cas = get_object_or_404(SyllabusBreakdownCASBased,pk=document_id)
            old_document = syllabus_breakdown_cas.syllabus_breakdown_cas_based
            if document_name:
                syllabus_breakdown_cas.name = document_name
            if document_file:
                if old_document and old_document.name != document_file.name:
                    default_storage.delete(old_document.name)
                syllabus_breakdown_cas.syllabus_breakdown_cas_based = document_file
            syllabus_breakdown_cas.save()
        
        return HttpResponseRedirect(reverse_lazy('subject:course_detail',kwargs={'pk':subjectId}))
    
class DeleteMultipleDocuments(View):
    def post(self, request, *args, **kwargs):
        items = json.loads(request.POST.get("selected_items", "[]"))
        subject_id = request.POST.get("subject_id")

        for item in items:
            obj_id = item.get("id")
            if int(obj_id) == -1:
                pass
            else:
                doc_type = item.get("type")
                if doc_type in DOCUMENT_MODEL_MAP:
                    modal = DOCUMENT_MODEL_MAP[doc_type]
                    obj = modal.objects.filter(id=obj_id).first()
                    if not obj:
                        continue
                    obj.delete()
        return JsonResponse({"deleted": True})