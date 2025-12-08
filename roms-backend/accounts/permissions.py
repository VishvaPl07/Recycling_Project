# accounts/permissions.py
from rest_framework import permissions
from .models import User

class IsAdmin(permissions.BasePermission):
    """
    Allow only ADMIN role or Django superuser.
    """

    def has_permission(self, request, view):
        user = request.user
        return bool(
            user
            and user.is_authenticated
            and (user.is_superuser or user.role == User.Role.ADMIN)
        )
