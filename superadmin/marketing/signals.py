from django.db.models.signals import post_save
from django.dispatch import receiver
from marketing.models import Event, Newsletter
from inspireAdmin import email_function as SendEmailFunction
from user.models import InstituteAdmin, SchoolLeader, Teacher

@receiver(post_save, sender=Event)
def send_event_email(sender, instance, created, **kwargs):
    if created:
        recipient = []
        if instance.user:
            recipient.append(instance.user.email)
        if instance.sent_to_all:
            teacher_recipient = list(Teacher.objects.all().values_list('user__email',flat=True))
            admin_recipent = list(InstituteAdmin.objects.all().values_list('user__email',flat=True))
            school_leader_recipent = list(SchoolLeader.objects.all().values_list('user__email',flat=True))
            recipient = [*teacher_recipient,*admin_recipent,*school_leader_recipent]
        SendEmailFunction.event_email(instance.title,instance.description,instance.date.strftime('%Y-%m-%d %H:%M'),
                                      instance.location,recipient)

@receiver(post_save, sender=Newsletter)
def send_event_email(sender, instance, created, **kwargs):
    if created:
        recipient = []
        if instance.user:
            recipient.append(instance.user.email)
        if instance.teacher_only:
            teacher_recipient = list(Teacher.objects.filter(user__is_active=True).values_list('user__email',flat=True))
            teacher_recipient_list = [*teacher_recipient]
            recipient.extend(teacher_recipient_list)
        if instance.admin_only:
            admin_recipent = list(InstituteAdmin.objects.filter(user__is_active=True).values_list('user__email',flat=True))
            admin_recipient_list = [*admin_recipent]
            recipient.extend(admin_recipent)
        if instance.school_leader_only:
            school_leader_recipent = list(SchoolLeader.objects.filter(user__is_active=True).values_list('user__email',flat=True))
            school_leader_recipient_list = [*school_leader_recipent]
            recipient.extend(school_leader_recipient_list)
        if instance.sent_to_all:
            recipient=[]
            teacher_recipient = list(Teacher.objects.filter(user__is_active=True).values_list('user__email',flat=True))
            admin_recipent = list(InstituteAdmin.objects.filter(user__is_active=True).values_list('user__email',flat=True))
            school_leader_recipent = list(SchoolLeader.objects.filter(user__is_active=True).values_list('user__email',flat=True))
            recipient = [*teacher_recipient,*admin_recipent,*school_leader_recipent]
        # SendEmailFunction.newsletter_email(instance.title,instance.description,recipient)