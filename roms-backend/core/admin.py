from django.contrib import admin
from .models import Supplier, RawMaterial, RawMaterialIntake, ProductionBatch, InventoryItem

admin.site.register(Supplier)
admin.site.register(RawMaterial)
admin.site.register(RawMaterialIntake)
admin.site.register(ProductionBatch)
admin.site.register(InventoryItem)
