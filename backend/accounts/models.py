# accounts/models.py
from django.db import models

class User(models.Model):
    USER_TYPES = (
        ('admin', 'Admin'),
        ('committee', 'Membre de Comité'),
        ('volunteer', 'Bénévole'),
    )

    first_name = models.CharField(max_length=50)
    last_name = models.CharField(max_length=50)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=20, blank=True)
    city = models.CharField(max_length=100, blank=True)
    user_type = models.CharField(max_length=20, choices=USER_TYPES, default='volunteer')
    password = models.CharField(max_length=128)  # tu peux hasher plus tard avec make_password

    def __str__(self):
        return f"{self.first_name} {self.last_name} ({self.user_type})"
