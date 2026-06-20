"""
URL configuration for travelprojecct project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path
from rest_framework.routers import DefaultRouter
from travelApp import views
from rest_framework.authtoken import views as authview
from django.conf import settings
from django.conf.urls.static import static
from travelApp.views import get_user

router=DefaultRouter()
router.register('user',views.UserView,basename='User_view')
router.register('destination',views.DestinationView,basename='destination_view')
router.register('tourpackage',views.TourPackageView,basename='tourpackge_view')
router.register('hotel',views.HotelView,basename='hotel_view')
router.register('transport',views.TransportationView,basename='transport_view')
router.register('booking',views.BookingView,basename='booking_view')
router.register('review',views.ReviewView,basename='review_view')

urlpatterns = [
    path('admin/', admin.site.urls),
    path('login/',authview.obtain_auth_token),
    path('current-user/', get_user),
]+router.urls+static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

