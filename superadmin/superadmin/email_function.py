from django.core.mail import send_mail
from inspireAdmin import email_template as emailTemplate
from django.core.mail import EmailMessage
from django.conf import settings
import datetime


def admin_email(user,passwd):
    email_parameter = {
        'email_header': 'Admin Credentials',
        'email_first_body':'<br/>This email contains your credentials for accessing your '
        '<a href="https://instituteadminlms.bmahesh.com.np/login/" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;'
        'mso-line-height-rule:exactly;text-decoration:underline;color:#030217;font-size:14px">Institute Admin Account. </a> Please! '
        'Keep this information secure and donot share it with anyone.',
        'message':'Password:'+passwd,
        'website_url':'https://instituteadminlms.bmahesh.com.np/login/'
    }
    html_email_message = emailTemplate.html_message(email_parameter['email_header'],email_parameter['email_first_body'],email_parameter['message'],
                                                    email_parameter['website_url']
                                                    )
    send_mail(subject='Admin Credentials',from_email=settings.EMAIL_HOST_USER,message=email_parameter['message'],html_message=html_email_message,recipient_list=[user.email],fail_silently=False)
    return True

def forgot_password_link(instance):
    email_parameter ={
        'email_header':'Reset Password Link',
        'message' : f"https://teacherlms.bmahesh.com.np/login/forgot/password?key={str(instance.key)}",
        'email_first_body' : 'You have requested a Reset Password Link. To complete \
            your action on <a href="https://teacherlms.bmahesh.com.np/login/login" \
            style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;\
            mso-line-height-rule:exactly;text-decoration:underline;color:#74c043;font-size:14px">\
            Inspire Teacher Portal</a>.<br/><br/> Please click on below link. Do not \
            share this link with anyone for security reasons. If you did not request this reset password link, \
            please ignore this email.',
        'token_message' : '<span style="font-size:20px;"><b>'+str(instance.token)+'</b></span>',
        'website_url':'https://teacherlms.bmahesh.com.np/login/login'
    }
    html_email_message = emailTemplate.reset_password_html_message(email_parameter['email_header'],email_parameter['email_first_body'],
                                                                   email_parameter['message'],email_parameter['website_url']
                                                                   )
    send_mail(subject='Reset Password',from_email=settings.EMAIL_HOST_USER,message=email_parameter['message'],html_message=html_email_message,recipient_list=[instance.email],fail_silently=False)

def event_email(title,description,date,location,recipient):
    email_parameter = {
        'email_header': 'New Event:'+ title,
        'email_first_body':f'<br/>{description}',
        'message':'Location and Date:'+location +" "+ date,
        'website_url':'https://google.com/'
    }
    html_email_message = emailTemplate.html_message(email_parameter['email_header'],email_parameter['email_first_body'],email_parameter['message'],
                                                    email_parameter['website_url']
                                                    )
    email = EmailMessage(subject='Events',body=html_email_message,from_email=settings.EMAIL_HOST_USER,to=['no-reply@inspireief.com'],bcc=recipient)
    email.content_subtype = 'html'
    email.send()
    return True

def newsletter_email(title,description,recipient):
    email_parameter = {
        'email_header': 'New Event:'+ title,
        'email_first_body':f'<br/>{description}',
        'message':'',
        'website_url':'https://google.com/'
    }
    html_email_message = emailTemplate.html_message(email_parameter['email_header'],email_parameter['email_first_body'],email_parameter['message'],
                                                    email_parameter['website_url']
                                                    )
    email = EmailMessage(subject='Inspire Newsletter',body=html_email_message,from_email=settings.EMAIL_HOST_USER,to=['no-reply@inspireief.com'],bcc=recipient)
    email.content_subtype = 'html'
    email.send()
    return True