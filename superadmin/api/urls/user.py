from django.urls import path
from rest_framework_simplejwt.views import TokenVerifyView
from api.views.user import ChangeUserPassword, CustomTokenObtainPairView, ForgetPasswordAPI, ResetPasswordAPI, UserInfoView


urlpatterns = [
    path("login/", CustomTokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("user/info/",UserInfoView.as_view(),name='user_info'),
    path("user/forgot/password/",ForgetPasswordAPI.as_view(), name="forgot_password"),
    path("user/reset/password/",ResetPasswordAPI.as_view(), name="reset_password"),
    path("user/password/update/", ChangeUserPassword.as_view(), name="change_password"),
    path('token/verify/', TokenVerifyView.as_view(), name='token_verify'),
]
