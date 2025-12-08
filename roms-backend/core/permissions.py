# core/permissions.py
from rest_framework import permissions
from accounts.models import User

class IsManagerOrAdmin(permissions.BasePermission):
    def has_permission(self, request, view):
        user = request.user
        return bool(
            user
            and user.is_authenticated
            and (user.is_superuser or user.role in [User.Role.ADMIN, User.Role.MANAGER])
        )

class IsAuthenticatedReadOnlyOrManagerAdminWrite(permissions.BasePermission):
    """
    Authenticated users can GET.
    Only MANAGER or ADMIN can POST/PUT/DELETE.
    """

    def has_permission(self, request, view):
        user = request.user
        if not user or not user.is_authenticated:
            return False

        if request.method in permissions.SAFE_METHODS:
            return True

        return bool(
            user.is_superuser or user.role in [User.Role.ADMIN, User.Role.MANAGER]
        )
