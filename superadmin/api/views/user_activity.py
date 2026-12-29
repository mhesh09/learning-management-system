from api.serializers.user_activity import ActivityLogSerializer
from api.utils import get_client_ip
from user.models import ActivityLog
from rest_framework.generics import CreateAPIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status



class ActivityLogAPICreateView(CreateAPIView):
    permission_classes = [IsAuthenticated]
    model = ActivityLog
    serializer_class = ActivityLogSerializer

    def perform_create(self, serializer):
        user = self.request.user

        # Save the log with all the extra fields
        serializer.save(
            user=user,
            teacher=getattr(user, 'teacher', None),
            institution_admin=getattr(user, 'institutionadmin', None),
            school_leader=getattr(user, 'schoolleader', None),
            ip_address=get_client_ip(self.request),
            user_agent=self.request.META.get('HTTP_USER_AGENT', '')
        )