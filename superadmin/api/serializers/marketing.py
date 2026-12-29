from rest_framework import serializers
from marketing.models import SupportTicket
from marketing.models import FeedBack

class SupportTicketSerializer(serializers.ModelSerializer):
    class Meta:
        model = SupportTicket
        fields = ['subject', 'message']

    def create(self, validated_data):
        request = self.context.get('request')
        if request and hasattr(request, 'user'):
            validated_data['user'] = request.user
        return super().create(validated_data)
    
    def to_representation(self, instance):
        data = super().to_representation(instance)
        return {
            "message": "Successfully created!"
        }
class FeedbackSerializer(serializers.ModelSerializer):
    content_object_type = serializers.CharField(write_only=True)
    object_id = serializers.IntegerField(write_only=True)

    class Meta:
        model = FeedBack
        fields=["content_object_type","target_type",
                "object_id","rating","comment"]