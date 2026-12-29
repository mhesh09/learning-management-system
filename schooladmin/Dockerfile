# Dockerfile
FROM python:3.10-slim
#FROM need base image: Official Python Base

# Set environmental variables
ENV PYTHONDONTWRITEBYTECODE 1
# PYTHONDONTWRITEBYTECODE tells Python not to write .pyc file
ENV PYTHONUNBUFFERED 1
#PYTHONUNBUFFERED tells python to write output in console immediately rather than
# in Buffer way.

#Set work directory
WORKDIR /app

#Install dependencies
COPY requirements.txt .
RUN pip install --upgrade pip \
    && pip install --no-cache-dir -r requirements.txt

#Copy project files
COPY . .
 
# Start Gunicorn server
CMD ["gunicorn" , "schooladmin.wsgi:application", "--workers 3", "--bind", "0.0.0.0:8000"]