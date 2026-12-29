import datetime
from django.db.models.signals import post_save
from django.dispatch import receiver
from inspireAdmin import email_function as SendEmailFunction
from user.models import ForgetPassword

@receiver(post_save, sender=ForgetPassword)
def send_mail_to_user(sender, instance, created, **kwargs):
    if created:
        ForgetPassword.objects.filter(email=instance.email, expired=False).exclude(
            id=instance.id
        ).update(expired=True)

        SendEmailFunction.forgot_password_link(instance)
        instance.mail_sent = True
        instance.mail_sent_date = datetime.datetime.now()
        instance.save()