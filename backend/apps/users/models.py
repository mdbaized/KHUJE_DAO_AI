from django.contrib.auth.models import AbstractUser


class User(AbstractUser):
    """Custom user model for KHUJE DAO AI."""

    class Meta:
        db_table = 'users'
