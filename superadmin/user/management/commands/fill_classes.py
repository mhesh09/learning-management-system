from django.core.management.base import BaseCommand
from user.models import Class


class Command(BaseCommand):
    help = "Auto-fill Class from Nursery to Class 10"

    def handle(self, *args, **options):
        class_names = ["Nursery","L.k.G","U.K.G"]+[f"Class {i}" for i in range(1, 11)]
        
        for name in class_names:
            obj, created = Class.objects.get_or_create(name=name)
            if created:
                self.stdout.write(self.style.SUCCESS(f"Added: {name}"))
            else:
                self.stdout.write(self.style.WARNING(f"Already exists: {name}"))
        
        # return super().handle(*args, **options)