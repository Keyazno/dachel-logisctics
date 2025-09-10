from django.db import models # type: ignore
from django.contrib.auth.models import AbstractUser # type: ignore


# Create your models here.
class User(AbstractUser):
    class Roles(models.TextChoices):
        ADMIN = 'admin', 'Admin'
        DISPATCHER = 'dispatcher', 'Dispatcher'
        DRIVER = 'driver', 'Driver'
        RECEPTIONIST = 'receptionist', 'Receptionist'
        MANAGER = 'manager', 'Manager'

    role = models.CharField(max_length=20, choices=Roles.choices, default=Roles.DRIVER)

    def __str__(self):
        return f"{self.username} ({self.get_role_display()})"