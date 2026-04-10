from django.contrib import admin
from django.urls import path
from authentication.views import SmartHintView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/hint/', SmartHintView.as_view(), name='smart_hint'),
]