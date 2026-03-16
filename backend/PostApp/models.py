from django.db import models
from UserApp.models import UserModel

# Create your models here.
class PostModel(models.Model):
    title = models.CharField(max_length=100)
    Content = models.CharField(max_length=100)
    image = models.CharField(max_length=100)
    author = models.ForeignKey(UserModel,on_delete=models.CASCADE)

