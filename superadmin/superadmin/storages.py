import boto3
from django.core.files.storage import FileSystemStorage
from storages.backends.s3boto3 import S3Boto3Storage
import os

class LocalUnitPdfStorage(FileSystemStorage):
    def __init__(self, *args,**kwargs):
        super().__init__(location="subject/unitplan",base_url="subject/unitplan",*args,**kwargs)

class S3VideoStorage(S3Boto3Storage):
    def __init__(self, *args, **kwargs):
        # Pass the instance explicitly to the storage class
        self.storage_class = kwargs.pop('storage_class', 'DEEP_ARCHIVE')
        super(S3VideoStorage, self).__init__(*args, **kwargs)

        # Initialize the S3 client directly using boto3.client
        self.s3_client = boto3.client('s3')  # Correctly using the S3 client


    # def _save(self, name, content):
    #     """
    #     Override the _save method to set the Glacier Deep Archive storage class.
    #     """
    #     # Upload the file with Glacier Deep Archive storage class
    #     # Get the file content and bucket name
    #     bucket_name = self.bucket_name

    #     # Get the file path from the model
    #     file_path = name

    #     # Upload the file to S3 using the client and storage class
    #     self.s3_client.upload_fileobj(
    #         content,
    #         bucket_name,
    #         file_path,
    #         ExtraArgs={"StorageClass": self.storage_class}  # Use Glacier Deep Archive
    #     )

    #     return name

    def get_available_name(self, name, max_length=None):
        """Override to create a dynamic file path based on the model instance"""
        # Construct the dynamic path: videos/subject/videos/topic/filename
        path = os.path.join(name)
        return path
    