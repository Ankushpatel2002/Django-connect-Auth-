from django.urls import path
from . import views

urlpatterns = [
    path('register', views.userRegister),
    path('login', views.userLogin),  
    path('detail/<int:pk>', views.userDetail),
    # path('update/<int:pk>', views.userUpdate),
    # path('delete/<int:pk>', views.userDelete),
]
