# core/views.py
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from django.http import Http404

from accounts.models import User
from .models import (
    Supplier,
    RawMaterial,
    RawMaterialIntake,
    ProductionBatch,
    InventoryItem,
)
from .serializers import (
    SupplierSerializer,
    RawMaterialSerializer,
    RawMaterialIntakeSerializer,
    ProductionBatchSerializer,
    InventoryItemSerializer,
)
from .permissions import IsManagerOrAdmin, IsAuthenticatedReadOnlyOrManagerAdminWrite

# ---------- Suppliers ----------

class SupplierListCreateView(APIView):
    permission_classes = [IsAuthenticatedReadOnlyOrManagerAdminWrite]

    def get(self, request):
        suppliers = Supplier.objects.all()
        serializer = SupplierSerializer(suppliers, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = SupplierSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class SupplierDetailView(APIView):
    permission_classes = [IsAuthenticatedReadOnlyOrManagerAdminWrite]

    def get_object(self, pk):
        try:
            return Supplier.objects.get(pk=pk)
        except Supplier.DoesNotExist:
            raise Http404

    def get(self, request, pk):
        supplier = self.get_object(pk)
        serializer = SupplierSerializer(supplier)
        return Response(serializer.data)

    def put(self, request, pk):
        supplier = self.get_object(pk)
        serializer = SupplierSerializer(supplier, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        supplier = self.get_object(pk)
        supplier.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

# ---------- Raw Materials ----------

class RawMaterialListCreateView(APIView):
    permission_classes = [IsAuthenticatedReadOnlyOrManagerAdminWrite]

    def get(self, request):
        materials = RawMaterial.objects.all()
        serializer = RawMaterialSerializer(materials, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = RawMaterialSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class RawMaterialDetailView(APIView):
    permission_classes = [IsAuthenticatedReadOnlyOrManagerAdminWrite]

    def get_object(self, pk):
        try:
            return RawMaterial.objects.get(pk=pk)
        except RawMaterial.DoesNotExist:
            raise Http404

    def get(self, request, pk):
        material = self.get_object(pk)
        serializer = RawMaterialSerializer(material)
        return Response(serializer.data)

    def put(self, request, pk):
        material = self.get_object(pk)
        serializer = RawMaterialSerializer(material, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        material = self.get_object(pk)
        material.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

# ---------- Raw Material Intakes ----------

class RawMaterialIntakeListCreateView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        intakes = RawMaterialIntake.objects.all()
        serializer = RawMaterialIntakeSerializer(intakes, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = RawMaterialIntakeSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(created_by=request.user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class RawMaterialIntakeDetailView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self, pk):
        try:
            return RawMaterialIntake.objects.get(pk=pk)
        except RawMaterialIntake.DoesNotExist:
            raise Http404

    def get(self, request, pk):
        intake = self.get_object(pk)
        serializer = RawMaterialIntakeSerializer(intake)
        return Response(serializer.data)

    def put(self, request, pk):
        # You can add role checks here if you want
        intake = self.get_object(pk)
        serializer = RawMaterialIntakeSerializer(intake, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        intake = self.get_object(pk)
        intake.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

# ---------- Production Batches ----------

class ProductionBatchListCreateView(APIView):
    """
    List: any authenticated user
    Create: only MANAGER or ADMIN
    """
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        batches = ProductionBatch.objects.all()
        serializer = ProductionBatchSerializer(batches, many=True)
        return Response(serializer.data)

    def post(self, request):
        user = request.user
        if not (user.is_superuser or user.role in [User.Role.ADMIN, User.Role.MANAGER]):
            return Response(
                {"detail": "Only manager or admin can create batches."},
                status=status.HTTP_403_FORBIDDEN,
            )

        serializer = ProductionBatchSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class ProductionBatchDetailView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self, pk):
        try:
            return ProductionBatch.objects.get(pk=pk)
        except ProductionBatch.DoesNotExist:
            raise Http404

    def get(self, request, pk):
        batch = self.get_object(pk)
        serializer = ProductionBatchSerializer(batch)
        return Response(serializer.data)

    def put(self, request, pk):
        user = request.user
        if not (user.is_superuser or user.role in [User.Role.ADMIN, User.Role.MANAGER]):
            return Response(
                {"detail": "Only manager or admin can update batches."},
                status=status.HTTP_403_FORBIDDEN,
            )

        batch = self.get_object(pk)
        serializer = ProductionBatchSerializer(batch, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        user = request.user
        if not (user.is_superuser or user.role in [User.Role.ADMIN, User.Role.MANAGER]):
            return Response(
                {"detail": "Only manager or admin can delete batches."},
                status=status.HTTP_403_FORBIDDEN,
            )

        batch = self.get_object(pk)
        batch.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

# ---------- Inventory ----------

class InventoryItemListCreateView(APIView):
    permission_classes = [IsAuthenticatedReadOnlyOrManagerAdminWrite]

    def get(self, request):
        items = InventoryItem.objects.all()
        serializer = InventoryItemSerializer(items, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = InventoryItemSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class InventoryItemDetailView(APIView):
    permission_classes = [IsAuthenticatedReadOnlyOrManagerAdminWrite]

    def get_object(self, pk):
        try:
            return InventoryItem.objects.get(pk=pk)
        except InventoryItem.DoesNotExist:
            raise Http404

    def get(self, request, pk):
        item = self.get_object(pk)
        serializer = InventoryItemSerializer(item)
        return Response(serializer.data)

    def put(self, request, pk):
        item = self.get_object(pk)
        serializer = InventoryItemSerializer(item, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        item = self.get_object(pk)
        item.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
