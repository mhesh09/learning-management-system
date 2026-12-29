from django.contrib.auth.mixins import LoginRequiredMixin
from django.shortcuts import render, redirect
from django.urls import reverse_lazy
from django.views import View


class AccessMixin(object):
    def dispatch(self, request, *args, **kwargs):
        user = request.user
        if user.is_authenticated:
            if request.user.is_superuser:
                #It calls the super user's dispatch method
                return super().dispatch(request, *args, **kwargs)
            codename = self.context.get('codename')
            user_groups = request.user.groups.all()
            for group in user_groups:
                permissions = group.permissions.values_list('codename',flat=True)
                if codename in permissions:
                    return super().dispatch(request, *args, **kwargs)
            return redirect(reverse_lazy("user:index"))
        return redirect(reverse_lazy("user:index"))


class LoginRequiredMixin(LoginRequiredMixin,View):
    login_url = "/login"
    redirect_field_name = "redirect_to"