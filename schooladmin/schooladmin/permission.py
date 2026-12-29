from django.shortcuts import redirect
from django.urls import reverse_lazy


class CheckPermissionMixin(object):
    perm_group = [
        "admin",
    ]

    def dispatch(self, request, *args, **kwargs):
        if request.user.is_authenticated:
            if request.user.groups.filter(name__in=self.perm_group).exists():
                return super().dispatch(request, *args, **kwargs)
        return redirect(reverse_lazy("user:login_view"))

    # return redirect(reverse_lazy("login_view"))


# this checks if the user is in group Admin or not
class IsAdminMixin(object):
    def dispatch(self, request, *args, **kwargs):
        if request.user.is_authenticated:
            if request.user.groups.filter(name="admin").exists():
                return super().dispatch(request, *args, **kwargs)
        return redirect(reverse_lazy("user:login_view"))


# this checks if the user is in group institute_admin/admin or not
class IsInstituteAdmin(CheckPermissionMixin, object):
    perm_group = ["institute_admin", "admin"]


# this checks if the user is in group teacher/admin or not
class IsTeacherPerm(CheckPermissionMixin, object):
    perm_group = ["teacher", "admin"]