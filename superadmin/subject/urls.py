from django.urls import path
from subject.views import (AdditionalResourcesView, ChapterCreate, ChapterDelete, ChapterDetail, ChapterList, ChapterUpdate, ClearUnwantedVideosFromS3, ContinuousAssessmentSystemView, CurriculumView, DeleteMultipleDocuments, DeleteUploadFile, DocumentEditAndUpload, GeneratePresignedURL, GetSubjectDocument, ProjectPlanView, QuestionView, SubjectCategoryCreate, SubjectCategoryDelete, 
                           SubjectCategoryDetail, SubjectCategoryList, 
                           SubjectCategoryUpdate, SubjectCreate, SubjectDelete, SubjectDetail, SubjectList, SubjectUpdate, SyllabusBreakdownCASBasedView, SyllabusView, TagCreate, TagDelete,
                            TagDetail, TagList, TagUpdate, TeachingGuideView, TeachingMethodView, TopicCreate, TopicDelete, TopicDetail, TopicList, TopicUpdate, UnitCreate, UnitDelete, UnitDetail, UnitList, UnitPlanView, UnitUpdate, UpdateUploadFile, chapter_through_unit, subject_through_class, topic_through_chapter, unit_through_subject)

app_name="subject"

category_urls=[
    path("category-mgmt/category/",
          SubjectCategoryList.as_view(),
          name="category_list"),
    path(
        "category-mgmt/category/<int:pk>/",
        SubjectCategoryDetail.as_view(),
        name="category_detail",
    ),
    path(
        "category-mgmt/category/create/",
        SubjectCategoryCreate.as_view(),
        name="category_create",
    ),
    path(
        "category-mgmt/category/<int:pk>/update/",
        SubjectCategoryUpdate.as_view(),
        name="category_update",
    ),
    path(
        "category-mgmt/category/delete",
        SubjectCategoryDelete.as_view(),
        name="category_delete",
    ),
]

tag_urls = [
    path("tag/", TagList.as_view(), name="tag_list"),
    path("tag/<int:pk>/", TagDetail.as_view(), name="tag_detail"),
    path("tag/create/", TagCreate.as_view(), name="tag_create"),
    path("tag/<int:pk>/update/", TagUpdate.as_view(), name="tag_update"),
    path("tag/delete", TagDelete.as_view(), name="tag_delete"),
]

subject_urls = [
    path("courses/", SubjectList.as_view(), name="course_list"),
    path("courses/<int:pk>/", SubjectDetail.as_view(), name="course_detail"),
    path("courses/create/", SubjectCreate.as_view(), name="course_create"),
    path("courses/<int:pk>/update/", SubjectUpdate.as_view(), name="course_update"),
    path("courses/delete", SubjectDelete.as_view(), name="course_delete"),
    path("course/document",GetSubjectDocument.as_view(),name="document_get"),    
]

subject_unit_urls = [
    path("courseunit/", UnitList.as_view(), name="courseunit_list"),
    path("courseunit/<int:pk>/", UnitDetail.as_view(), name="courseunit_detail"),
    path(
        "<int:subject_pk>/unit/create/",
        UnitCreate.as_view(),
        name="courseunit_create",
    ),
    path(
        "<int:subject_pk>/unit/<int:pk>/update/",
        UnitUpdate.as_view(),
        name="courseunit_update",
    ),
    path(
        "unit/delete",
        UnitDelete.as_view(),
        name="courseunit_delete",
    ),
]

subject_unit_chapters=[
     path("coursechapter/", ChapterList.as_view(), name="coursechapter_list"),
    path(
        "coursechapter/<int:pk>/",
        ChapterDetail.as_view(),
        name="coursechapter_detail",
    ),
    path(
        "<int:subject_pk>/unit/<int:unit_pk>/chapter/create/",
        ChapterCreate.as_view(),
        name="coursechapter_create",
    ),
    path(
        "<int:subject_pk>/unit/<int:unit_pk>/chapter/<int:pk>/update",
        ChapterUpdate.as_view(),
        name="coursechapter_update",
    ),
    path(
        "coursechapter/delete",
        ChapterDelete.as_view(),
        name="coursechapter_delete",
    ),
]

subject_unit_chapters_topics =[
    path("coursetopic/", TopicList.as_view(), name="coursetopic_list"),
    path(
        "coursetopic/<int:pk>/", TopicDetail.as_view(), name="coursetopic_detail"
    ),
    path(
        "<int:subject_pk>/unit/<int:unit_pk>/chapter/<int:chapter_pk>/topic/create",
        TopicCreate.as_view(),
        name="coursetopic_create",
    ),
    path(
        "<int:subject_pk>/unit/<int:unit_pk>/chapter/<int:chapter_pk>/topic/<int:pk>/update",
        TopicUpdate.as_view(),
        name="coursetopic_update",
    ),
    path("coursetopic/delete", TopicDelete.as_view(), name="coursetopic_delete"),
    path("get-presigned-url",GeneratePresignedURL.as_view(),name="upload_through_javascript"),
    path("class/through/subject",subject_through_class,name="class_through_subject"),
    path("subject/through/unit",unit_through_subject,name="subject_through_unit"),
    path("unit/through/chapter",chapter_through_unit,name="unit_through_chapter"),
    path("chapter/through/topic",topic_through_chapter,name="chapter_through_topic"),
    path("delete/unwanted/videos/s3",ClearUnwantedVideosFromS3.as_view(),name="delete_unwanted_videos_s3"),
]


fileupload=[
    path("unitupload/", UnitPlanView.as_view(), name="unitplan_upload_file"),
    path("projectplanupload/", ProjectPlanView.as_view(), name="projectplan_upload_file"),
    path("questionupload/", QuestionView.as_view(), name="question_upload_file"),
    path("teachingmethodupload/", TeachingMethodView.as_view(), name="teaching_method_upload_file"),
    path("additionalresourcesupload/", AdditionalResourcesView.as_view(), name="additional_resources_upload_file"),
    path("teachingguideupload/", TeachingGuideView.as_view(), name="teaching_guide_upload_file"),
    path("curriculumupload/", CurriculumView.as_view(), name="curriculum_upload_file"),
    path("syllabusupload/", SyllabusView.as_view(), name="syllabus_upload_file"),
    path("continuousassessmentupload/", ContinuousAssessmentSystemView.as_view(), name="continuous_assessment_upload_file"),
    # path("syllabusbreakdownexamupload/", SyllabusBreakdownExamBasedView.as_view(), name="syllabus_breakdown_exam_upload_file"),
    path("syllabusbreakdowncasupload/", SyllabusBreakdownCASBasedView.as_view(), name="syllabus_breakdown_cas_upload_file"),
    path("deleteupload/file/<int:pk>/<str:name>/<int:subjectId>/",DeleteUploadFile.as_view(),name="delete_upload_file"),
    path("updateupload/file/",UpdateUploadFile.as_view(),name="update_upload_file"),
    path("document/upload/update/",DocumentEditAndUpload.as_view(),name="document_upload_update"),
    path("delete-multiple/", DeleteMultipleDocuments.as_view(), name="delete_multiple_documents"),
]

urlpatterns = category_urls + tag_urls + subject_urls + subject_unit_urls + subject_unit_chapters + subject_unit_chapters_topics+fileupload
