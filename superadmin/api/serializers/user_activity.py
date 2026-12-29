from rest_framework.serializers import ModelSerializer
from user.models import ActivityLog
from rest_framework import serializers


class ActivityLogSerializer(serializers.ModelSerializer):
    # These fields will be set automatically in the view, not from request data
    user = serializers.HiddenField(default=serializers.CurrentUserDefault())
    teacher = serializers.HiddenField(default=None)
    institution_admin = serializers.HiddenField(default=None)
    school_leader = serializers.HiddenField(default=None)
    ip_address = serializers.HiddenField(default=None)
    user_agent = serializers.HiddenField(default=None)

    class Meta:
        model = ActivityLog
        fields = [
            'event_type', 'entity_type', 'entity_id', 'metadata',
            'user', 'teacher', 'institution_admin', 'school_leader',
            'ip_address', 'user_agent'
        ]
        extra_kwargs = {
            'metadata': {'required': False, 'default': dict},
            'entity_id': {'required': False, 'allow_null': True},
        }