# accounts/admin_views.py
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth import get_user_model

from .serializers import UserSerializer
from .permissions import IsAdmin

User = get_user_model()

class AdminUserListCreateView(APIView):
    """
    GET /api/admin/users/  -> list users (ADMIN)
    POST /api/admin/users/ -> create user (ADMIN)
    """

    permission_classes = [IsAdmin]

    def get(self, request):
        users = User.objects.all().order_by("id")
        serializer = UserSerializer(users, many=True)
        return Response(serializer.data)

    def post(self, request):
        # We accept: email, name, password, role
        email = request.data.get("email")
        name = request.data.get("name")
        password = request.data.get("password")
        role = request.data.get("role", User.Role.OPERATOR)

        if not email or not password or not name:
            return Response(
                {"detail": "Email, name and password are required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if role not in [choice[0] for choice in User.Role.choices]:
            return Response(
                {"detail": "Invalid role."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if User.objects.filter(email=email).exists():
            return Response(
                {"detail": "User with this email already exists."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        user = User.objects.create_user(email=email, password=password, name=name, role=role)
        serializer = UserSerializer(user)
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class AdminUserDetailView(APIView):
    """
    GET /api/admin/users/<id>/    -> get user details
    PUT /api/admin/users/<id>/    -> update user (name, role, is_active)
    DELETE /api/admin/users/<id>/ -> deactivate user (soft delete)
    """

    permission_classes = [IsAdmin]

    def get_object(self, pk):
        try:
            return User.objects.get(pk=pk)
        except User.DoesNotExist:
            return None

    def get(self, request, pk):
        user = self.get_object(pk)
        if not user:
            return Response({"detail": "Not found."}, status=status.HTTP_404_NOT_FOUND)
        serializer = UserSerializer(user)
        return Response(serializer.data)

    def put(self, request, pk):
        user = self.get_object(pk)
        if not user:
            return Response({"detail": "Not found."}, status=status.HTTP_404_NOT_FOUND)

        name = request.data.get("name", user.name)
        role = request.data.get("role", user.role)
        is_active = request.data.get("is_active", user.is_active)

        if role not in [choice[0] for choice in User.Role.choices]:
            return Response(
                {"detail": "Invalid role."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        user.name = name
        user.role = role
        user.is_active = bool(is_active)
        user.save()

        serializer = UserSerializer(user)
        return Response(serializer.data)

    def delete(self, request, pk):
        # Soft delete: deactivate user
        user = self.get_object(pk)
        if not user:
            return Response({"detail": "Not found."}, status=status.HTTP_404_NOT_FOUND)

        user.is_active = False
        user.save()
        return Response(status=status.HTTP_204_NO_CONTENT)
