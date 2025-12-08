# core/urls.py
from django.urls import path
from .views import (
    SupplierListCreateView,
    SupplierDetailView,
    RawMaterialListCreateView,
    RawMaterialDetailView,
    RawMaterialIntakeListCreateView,
    RawMaterialIntakeDetailView,
    ProductionBatchListCreateView,
    ProductionBatchDetailView,
    InventoryItemListCreateView,
    InventoryItemDetailView,
)

urlpatterns = [
    path("suppliers/", SupplierListCreateView.as_view()),
    path("suppliers/<int:pk>/", SupplierDetailView.as_view()),

    path("materials/", RawMaterialListCreateView.as_view()),
    path("materials/<int:pk>/", RawMaterialDetailView.as_view()),

    path("intakes/", RawMaterialIntakeListCreateView.as_view()),
    path("intakes/<int:pk>/", RawMaterialIntakeDetailView.as_view()),

    path("batches/", ProductionBatchListCreateView.as_view()),
    path("batches/<int:pk>/", ProductionBatchDetailView.as_view()),

    path("inventory/", InventoryItemListCreateView.as_view()),
    path("inventory/<int:pk>/", InventoryItemDetailView.as_view()),
]
