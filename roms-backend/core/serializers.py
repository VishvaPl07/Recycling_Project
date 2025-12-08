# core/serializers.py
from rest_framework import serializers
from .models import Supplier, RawMaterial, RawMaterialIntake, ProductionBatch, InventoryItem

class SupplierSerializer(serializers.ModelSerializer):
    class Meta:
        model = Supplier
        fields = "__all__"

class RawMaterialSerializer(serializers.ModelSerializer):
    class Meta:
        model = RawMaterial
        fields = "__all__"

class RawMaterialIntakeSerializer(serializers.ModelSerializer):
    class Meta:
        model = RawMaterialIntake
        fields = "__all__"
        read_only_fields = ["created_by"]

class ProductionBatchSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductionBatch
        fields = "__all__"

class InventoryItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = InventoryItem
        fields = "__all__"
