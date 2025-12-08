# core/models.py
from django.db import models
from django.conf import settings

User = settings.AUTH_USER_MODEL

class Supplier(models.Model):
    name = models.CharField(max_length=255)
    contact_info = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.name

class RawMaterial(models.Model):
    name = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    unit = models.CharField(max_length=50)  # kg, ton, etc.

    def __str__(self):
        return self.name

class RawMaterialIntake(models.Model):
    supplier = models.ForeignKey(Supplier, on_delete=models.CASCADE, related_name="intakes")
    material = models.ForeignKey(RawMaterial, on_delete=models.CASCADE, related_name="intakes")
    quantity = models.DecimalField(max_digits=12, decimal_places=3)
    unit_cost = models.DecimalField(max_digits=12, decimal_places=2)
    intake_date = models.DateField()
    created_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name="created_intakes")

    def __str__(self):
        return f"Intake {self.id} - {self.material.name}"

class ProductionBatch(models.Model):
    class Status(models.TextChoices):
        PLANNED = "PLANNED", "Planned"
        IN_PROGRESS = "IN_PROGRESS", "In Progress"
        COMPLETED = "COMPLETED", "Completed"

    batch_code = models.CharField(max_length=100, unique=True)
    input_material = models.ForeignKey(RawMaterial, on_delete=models.CASCADE, related_name="batches")
    input_quantity = models.DecimalField(max_digits=12, decimal_places=3)
    output_quantity = models.DecimalField(max_digits=12, decimal_places=3, null=True, blank=True)
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.PLANNED)
    started_at = models.DateTimeField(null=True, blank=True)
    completed_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return self.batch_code

class InventoryItem(models.Model):
    class MaterialType(models.TextChoices):
        RAW = "RAW", "Raw"
        WIP = "WIP", "Work-in-progress"
        FINISHED = "FINISHED", "Finished"

    material_type = models.CharField(max_length=20, choices=MaterialType.choices)
    material = models.ForeignKey(RawMaterial, on_delete=models.CASCADE, related_name="inventory_items")
    quantity = models.DecimalField(max_digits=12, decimal_places=3)
    location = models.CharField(max_length=255, blank=True)

    def __str__(self):
        return f"{self.material_type} - {self.material.name}"
