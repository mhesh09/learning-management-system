from rest_framework.parsers import MultiPartParser, FormParser
from django.contrib.auth import get_user_model
from django.shortcuts import get_object_or_404
from django.contrib.auth.password_validation import validate_password
from django.contrib.auth import authenticate
from rest_framework.permissions import IsAuthenticated
from django.utils import timezone
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.generics import CreateAPIView
from api.serializers.user import ChangePasswordSerializer, CustomTokenObtainPairSerializer, ForgetPasswordSerializer, SchoolLeaderInfoSerializer, TeacherInfoSerializer
from user.models import ForgetPassword, SchoolLeader, Teacher
from rest_framework import status

User = get_user_model()
class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer

class UserInfoView(APIView):
    permission_classes =[IsAuthenticated]
    parser_classes = [MultiPartParser,FormParser]

    def get(self,request,*args,**kwargs):
        if  request.user.is_authenticated:
            user = request.user
            data = {}
            # data['user_id'] = user.id
            data['full_name'] = user.full_name
            data['email'] = user.email
            # data['user_type'] = "Teacher" if user.user_type == 'T' else "School Leader"
            if user.user_type == 'T':
                teacher = get_object_or_404(Teacher,user=user)
                data['user_type'] = "Teacher"
                data["image"] = request.build_absolute_uri(teacher.image.url) if teacher.image else None
                data["phone"] = teacher.phone
                data["address"] = teacher.address
                data["institution_logo"] = request.build_absolute_uri(teacher.institution.logo.url) if teacher.institution.logo else None
                data["institution_location"] = teacher.institution.street_address
            elif user.user_type == 'SL':
                school_leader = get_object_or_404(SchoolLeader,user=user)
                data['user_type'] = "School Leader"
                data["image"] = request.build_absolute_uri(school_leader.image.url) if school_leader.image else None
                data["phone"] = school_leader.phone
                data["address"] = school_leader.address
                data["institution_name"] = school_leader.institution.display_name
                data["institution_logo"] = request.build_absolute_uri(school_leader.institution.logo.url) if school_leader.institution.logo else None
                data["institution_location"] = school_leader.institution.street_address
            return Response(data=data)
        else:
            return Response(status=403,data={'message': "User not authenticated."})

    def patch(self,request):
        user = request.user
        if user.user_type == 'T':
            teacher = get_object_or_404(Teacher,user=user)
            if request.data.get("remove_image") == "true":
                if teacher.image:
                    teacher.image.delete(save=False)
                teacher.image = None
                teacher.save()
            serializer = TeacherInfoSerializer(teacher,data=request.data,partial=True,context={"request":request},)
            if serializer.is_valid():
                serializer.save()
                return Response(serializer.data)
        elif user.user_type == 'SL':
            school_leader = get_object_or_404(SchoolLeader,user=user)
            if request.data.get("remove_image") == "true":
                if school_leader.image:
                    school_leader.image.delete(save=False)
                school_leader.image = None
                school_leader.save()
            serializer = SchoolLeaderInfoSerializer(school_leader,data=request.data,partial=True,context={"request":request},)
            if serializer.is_valid():
                serializer.save()
                return Response(serializer.data)
        return Response(serializer.errors,status=400)


class ForgetPasswordAPI(CreateAPIView):
    model = ForgetPassword
    serializer_class = ForgetPasswordSerializer
    queryset = ForgetPassword.objects.all()

class ResetPasswordAPI(APIView):
    model=User

    def post(self,request,*args, **kwargs):
        try:
            new_password = request.data.get('new_password', None)
            confirm_password = request.data.get('confirm_password', None)
            key = request.data.get('key', None)

            # Reset Password logic

            return Response(status=200,data={'message':'Password has been successfully changed'})

        except Exception as e:
            return Response(status=400,data=str(e))

class ChangeUserPassword(APIView):
    model = User
    serializer_class = ChangePasswordSerializer
    permission_classes = [IsAuthenticated]

    def post(self, request, *args, **kwargs):
        serializer = ChangePasswordSerializer(data=request.data)
        if serializer.is_valid():
            # Changed User Logic
            return Response(
                {"detail": "Password Change Failed"},
                status=status.HTTP_400_BAD_REQUEST,
            )
        return Response(
            {"detail": "Password Validation Failed"},
            status=status.HTTP_400_BAD_REQUEST,
        )