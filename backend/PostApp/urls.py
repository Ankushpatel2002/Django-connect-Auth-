from django.urls import path
from . import views

urlpatterns = [
    path('list/', views.postList),
    path('detail/<int:pk>', views.postDetail),  
    path('create', views.postCreate),
    path('update/<int:pk>', views.postUpdate),
    path('delete/<int:pk>', views.postDelete),  
]
