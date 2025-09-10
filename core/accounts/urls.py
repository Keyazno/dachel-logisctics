from rest_framework.routers import DefaultRouter # type: ignore
from .views import UserViewSet
from django.urls import path, include # type: ignore

router = DefaultRouter()
router.register(r'users', UserViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
