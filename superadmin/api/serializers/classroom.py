from rest_framework import serializers

from subject.models import Bookmarks, Chapter, Subject, Topic,Unit


class BookmarksCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Bookmarks
        fields = ("course_topic",)


class CourseSerializer(serializers.ModelSerializer):

    class Meta:
        model = Subject
        fields = (
            "id",
            "name",
            )

class CourseUnitSerializer(serializers.ModelSerializer):
    subject = CourseSerializer(read_only=True)
    class Meta:
        model = Unit
        fields = (
            "id",
            "title",
            "unit_description",
            "unit_image",
            "subject"
        )

class CourseChapterSerializer(serializers.ModelSerializer):
    subject_unit = CourseUnitSerializer(read_only=True)

    class Meta:
        model = Chapter
        fields = (
            "id",
            "title",
            "chapter_description",
            "chapter_image",
            "subject_unit",
        )

class ChapterTopicSerializer(serializers.ModelSerializer):
    subject_chapter = CourseChapterSerializer(read_only=True)
    # topic_video = serializers.CharField(source="topic_video.name", read_only=True)
    class Meta:
        model = Topic
        fields = [
            "id",
            "title",
            "topic_content",
            "topic_video",
            "topic_video_thumbnail",
            "subject_chapter",
            "master_playlist",
        ]

class BookmarksSerializer(serializers.ModelSerializer):
    course_topic = serializers.SerializerMethodField()
    course_topic_id = serializers.IntegerField(write_only=True)

    class Meta:
        model = Bookmarks
        fields = ("id", "course_topic", "course_topic_id")

    def get_course_topic(self, obj):
        return ChapterTopicSerializer(obj.course_topic, context=self.context).data