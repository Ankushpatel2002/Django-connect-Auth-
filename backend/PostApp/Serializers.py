from rest_framework.serializers import ModelSerializer
from .models import PostModel
from UserApp.serializers import UserSerializer


class PostSerializer(ModelSerializer):
    author = UserSerializer()
    class Meta:
        model = PostModel
        fields = "__all__"