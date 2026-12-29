from django.db.models.signals import post_save
from django.dispatch import receiver
from inspireAdmin.utils import generate_company_code
from organization.models import Institution


@receiver(post_save, sender=Institution)
def create_institution_code(sender, instance, created, **kwargs):
    if created:
        instance.company_code = generate_company_code(
            instance.registered_name, instance.pk
        )
        instance.save()