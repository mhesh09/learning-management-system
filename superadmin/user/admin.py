from django.contrib import admin
from user.models import ActivityLog,User,Teacher
# Register your models here.


admin.site.register([ActivityLog,User,Teacher])