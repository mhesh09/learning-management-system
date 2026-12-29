from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework.exceptions import ValidationError
from rest_framework import serializers
from django.contrib.auth import get_user_model
from drf_writable_nested import NestedCreateMixin
from drf_writable_nested import NestedUpdateMixin
from user.models import Class, ForgetPassword, SchoolLeader, Teacher



User = get_user_model()

class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        email = attrs.get("email")
        if email:
            attrs["email"] = email.lower().strip()
        data = super().validate(attrs)
        if getattr(self.user,"user_type",None) not in ["T","SL"]:
            raise ValidationError({"error":"You are not authorized"})
        return data
    
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        print(user.user_type)
        token["type"] = user.user_type
        return token
    
class UserSerializer(NestedUpdateMixin, serializers.ModelSerializer):
    image = serializers.SerializerMethodField()
    phone_number = serializers.SerializerMethodField()
    class Meta:
        model = User

        fields = (
            "email",
            'image',
            "full_name",
            "phone_number",
            "password",
            "user_type",
        )

        read_only_fields = ("id",)
        extra_kwargs = {"password": {"write_only": True}}

    def create(self, validated_data):
        try:
            password = validated_data.pop("password")
            user = User(**validated_data)
            user.set_password(password)
            user.save()
            return user
        except Exception as e:
            error = {"detail": ",".join(e.args) if len(e.args) > 0 else "Unknown Error"}

            raise serializers.ValidationError(error)

    def get_image(self,obj):
        request = self.context.get('request')
        if request.user.user_type == "SL":
            image_url = obj.schoolleader.image.url if obj.schoolleader and obj.schoolleader.image else None
            return request.build_absolute_uri(image_url)
        else:
            image_url = obj.teacher.image.url if obj.teacher and obj.teacher.image else None
            return request.build_absolute_uri(image_url)
        return None

    def get_phone_number(self,obj):
        request = self.context.get('request')
        phone_no = None
        if request.user.user_type == "SL":
            phone_no = obj.schoolleader.phone
        else:
            phone_no = obj.teacher.phone
        return phone_no

class ForgetPasswordSerializer(serializers.ModelSerializer):
    email = serializers.EmailField()
    
    class Meta:
        model = ForgetPassword
        fields = ["email"]

    def validate_email(self,value):
        try:
            user = User.objects.get(email=value)
        except User.DoesNotExist:
            raise serializers.ValidationError("Email doesn't exists")
        return value

class ChangePasswordSerializer(serializers.ModelSerializer):
    old_password = serializers.CharField(required=True)
    new_password = serializers.CharField(required=True)
    confirm_password = serializers.CharField(required=True)

    class Meta:
        model = User
        fields = ("new_password", "old_password","confirm_password")

        extra_kwargs = {
            "password": {"write_only": True},
        }

class ClassroomSerializer(serializers.ModelSerializer):
    class Meta:
        model=Class
        fields = ["name"]

class TeacherSerializer(serializers.ModelSerializer):
    classroom = ClassroomSerializer(many=True, read_only=True)

    class Meta:
        model = Teacher
        fields = ['classroom']

class TeacherInfoSerializer(serializers.ModelSerializer):
    full_name = serializers.CharField(source="user.full_name",required=False)
    class Meta:
        model= Teacher
        fields = ["full_name","phone","address","image"]
        extra_kwargs = {
            "phone":{"required":False},
            "address":{"required":False},
            "image":{"required":False},
        }
    
    def update(self, instance, validated_data):
        # Extract nested user data
        user_data = validated_data.pop("user", {})

        # Update User model fields
        if "full_name" in user_data:
            instance.user.full_name = user_data["full_name"]
            instance.user.save()

        # Update Teacher model fields
        for attr, value in validated_data.items():
            setattr(instance, attr, value)

        instance.save()

        return instance

class SchoolLeaderInfoSerializer(serializers.ModelSerializer):
    full_name = serializers.CharField(source="user.full_name",required=False)
    class Meta:
        model= SchoolLeader
        fields = ["full_name","phone","address","image"]
        extra_kwargs = {
            "phone":{"required":False},
            "address":{"required":False},
            "image":{"required":False},
        }
    
    def update(self, instance, validated_data):
        # Extract nested user data
        user_data = validated_data.pop("user", {})

        # Update User model fields
        if "full_name" in user_data:
            instance.user.full_name = user_data["full_name"]
            instance.user.save()

        # Update Teacher model fields
        for attr, value in validated_data.items():
            setattr(instance, attr, value)

        instance.save()

        return instance