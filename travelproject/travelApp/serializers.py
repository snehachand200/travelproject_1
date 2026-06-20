from rest_framework import serializers
from django.contrib.auth.models import User
from travelApp.models import Destination,TourPackage,Hotel,Transportation,Booking,Review


class UserSerializer(serializers.ModelSerializer):
    id=serializers.IntegerField(read_only=True)
    class Meta:
        model=User
        fields=['id','username','email','password']


class DestinationSerializer(serializers.ModelSerializer):
    id=serializers.IntegerField(read_only=True)
    class Meta:
        model=Destination
        fields="__all__"


class TourPackageSerializer(serializers.ModelSerializer):
    id=serializers.IntegerField(read_only=True)
    # destination=DestinationSerializer(read_only=True)
    destination = serializers.SlugRelatedField(queryset=Destination.objects.all(),slug_field='name')
    destination_image = serializers.ImageField(source='destination.image', read_only=True)
    class Meta:
        model=TourPackage
        fields="__all__"


class HotelSerializer(serializers.ModelSerializer):
    id=serializers.IntegerField(read_only=True)
    destination = serializers.SlugRelatedField(queryset=Destination.objects.all(),slug_field='name')
    class Meta:
        model=Hotel
        fields="__all__"

class TransportationSerializer(serializers.ModelSerializer):
    id=serializers.IntegerField(read_only=True)
    destination = serializers.SlugRelatedField(queryset=Destination.objects.all(),slug_field='name')
    class Meta:
        model=Transportation
        fields="__all__"

# class BookingSerializer(serializers.ModelSerializer):
#     id=serializers.IntegerField(read_only=True)
#     user=UserSerializer(read_only=True)
#     package=serializers.SlugRelatedField(queryset=TourPackage.objects.all(),slug_field='package_name')
#     destination=serializers.SlugRelatedField(queryset=Destination.objects.all(),slug_field='name')
#     class Meta:
#         model=Booking
#         fields="__all__"

class BookingSerializer(serializers.ModelSerializer):
    id = serializers.IntegerField(read_only=True)
    user = UserSerializer(read_only=True)

    package = serializers.SlugRelatedField(
        queryset=TourPackage.objects.all(),
        slug_field='package_name',
        required=False,
        allow_null=True
    )

    # package_image = serializers.ImageField(
    #     source='package.image',
    #     read_only=True
    # )
    package_image = serializers.ImageField(
    source='package.destination.image',
    read_only=True
)

    destination_image = serializers.ImageField(
        source='destination.image',
        read_only=True
    )

    destination = serializers.SlugRelatedField(
        queryset=Destination.objects.all(),
        slug_field='name',
        required=False,
        allow_null=True
    )

    class Meta:
        model = Booking
        fields = "__all__"

class ReviewSerializer(serializers.ModelSerializer):
    id=serializers.IntegerField(read_only=True)
    user=UserSerializer(read_only=True)
    destination=serializers.SlugRelatedField(queryset=Destination.objects.all(),slug_field='name')
    class Meta:
        model=Review
        fields="__all__"