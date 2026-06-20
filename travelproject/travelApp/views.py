from django.contrib.auth.models import User
from rest_framework.viewsets import ModelViewSet
from rest_framework.response import Response
from rest_framework import authentication, permissions
from rest_framework.decorators import action, api_view, authentication_classes, permission_classes
from travelApp.serializers import UserSerializer,DestinationSerializer,TourPackageSerializer,HotelSerializer,TransportationSerializer,BookingSerializer,ReviewSerializer
from travelApp.models import Destination,TourPackage,Hotel,Transportation,Booking,Review
import razorpay
from django.conf import settings
from rest_framework.decorators import action


RAZORPAY_KEY_ID="rzp_test_T3MySkizFUczZ8"
RAZORPAY_KEY_SECRET='JDVlBgBOLxwIQc6HywZjKOq5'

# ----------------------------
# Logged-in User Details
# ----------------------------
@api_view(['GET'])
@authentication_classes([authentication.TokenAuthentication])
@permission_classes([permissions.IsAuthenticated])
def get_user(request):
    user = request.user
    return Response({
        "id": user.id,
        "username": user.username
    })


# ----------------------------
# User Registration
# ----------------------------
class UserView(ModelViewSet):
    serializer_class = UserSerializer
    queryset = User.objects.all()

    def create(self, request, *args, **kwargs):
        serializer = UserSerializer(data=request.data)
        if serializer.is_valid():
            User.objects.create_user(**serializer.validated_data)
            return Response(serializer.data)
        return Response(serializer.errors)


# ----------------------------
# Destination API
# ----------------------------
class DestinationView(ModelViewSet):
    serializer_class = DestinationSerializer
    queryset = Destination.objects.all()

    @action(methods=['GET'], detail=True)
    def packages(self, request, *args, **kwargs):
        destination = Destination.objects.get(id=kwargs.get("pk"))
        packages = TourPackage.objects.filter(destination=destination)
        serializer = TourPackageSerializer(packages, many=True)
        return Response(serializer.data)

    @action(methods=['GET'], detail=True)
    def reviews(self, request, *args, **kwargs):
        destination = Destination.objects.get(id=kwargs.get("pk"))
        reviews = Review.objects.filter(destination=destination)
        serializer = ReviewSerializer(reviews, many=True)
        return Response(serializer.data)


# ----------------------------
# Tour Package API
# ----------------------------
class TourPackageView(ModelViewSet):
    serializer_class = TourPackageSerializer
    queryset = TourPackage.objects.all()

    @action(methods=['GET'], detail=True)
    def hotels(self, request, *args, **kwargs):
        package = TourPackage.objects.get(id=kwargs.get("pk"))
        hotels = Hotel.objects.filter(destination=package.destination)
        serializer = HotelSerializer(hotels, many=True)
        return Response(serializer.data)

    @action(methods=['GET'], detail=True)
    def transport(self, request, *args, **kwargs):
        package = TourPackage.objects.get(id=kwargs.get("pk"))
        transport = Transportation.objects.filter(
            destination=package.destination
        )
        serializer = TransportationSerializer(transport, many=True)
        return Response(serializer.data)


# ----------------------------
# Hotel API
# ----------------------------
class HotelView(ModelViewSet):
    serializer_class = HotelSerializer
    queryset = Hotel.objects.all()


# ----------------------------
# Transportation API
# ----------------------------
class TransportationView(ModelViewSet):
    serializer_class = TransportationSerializer
    queryset = Transportation.objects.all()


# ----------------------------
# Booking API
# ----------------------------
# class BookingView(ModelViewSet):
#     serializer_class = BookingSerializer
#     queryset = Booking.objects.all()

#     authentication_classes = [authentication.TokenAuthentication]
#     permission_classes = [permissions.IsAuthenticated]

#     def create(self, request, *args, **kwargs):
#         serializer = BookingSerializer(data=request.data)

#         if serializer.is_valid():
#             Booking.objects.create(
#                 **serializer.validated_data,
#                 user=request.user
#             )
#             return Response(serializer.data)

#         return Response(serializer.errors)


class BookingView(ModelViewSet):
    serializer_class = BookingSerializer
    queryset = Booking.objects.all()

    authentication_classes = [authentication.TokenAuthentication]
    permission_classes = [permissions.IsAuthenticated]

    def create(self, request, *args, **kwargs):
        serializer = BookingSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save(user=request.user)
            return Response(serializer.data, status=201)

        return Response(serializer.errors, status=400)

    # Logged-in user's bookings
    @action(methods=['GET'], detail=False)
    def my_bookings(self, request, *args, **kwargs):
        bookings = Booking.objects.filter(user=request.user)
        serializer = BookingSerializer(bookings, many=True)
        return Response(serializer.data)

    # Confirm booking
    @action(methods=['POST'], detail=True)
    def confirm_booking(self, request, *args, **kwargs):
        booking = Booking.objects.get(id=kwargs.get("pk"))
        booking.status = "Confirmed"
        booking.save()
        return Response({"message": "Booking Confirmed"})

    # Cancel booking
    @action(methods=['POST'], detail=True)
    def cancel_booking(self, request, *args, **kwargs):
        booking = Booking.objects.get(id=kwargs.get("pk"))
        booking.status = "Cancelled"
        booking.save()
        return Response({"message": "Booking Cancelled"})
    

    @action(methods=['POST'], detail=True)
    def create_payment(self, request, pk=None):

        booking = Booking.objects.get(id=pk)

        client = razorpay.Client(
            auth=(
                settings.RAZORPAY_KEY_ID,
                settings.RAZORPAY_KEY_SECRET
            )
        )

        amount = int(float(booking.total_amount) * 100)

        order = client.order.create({
            "amount": amount,
            "currency": "INR",
            "payment_capture": 1
        })

        return Response({
            "order_id": order["id"],
            "amount": order["amount"],
            "key": settings.RAZORPAY_KEY_ID
        })
    
    
    @action(methods=['POST'], detail=True)
    def payment_success(self, request, pk=None):

        booking = Booking.objects.get(id=pk)

        booking.status = "Confirmed"

        booking.save()

        return Response({
            "message": "Payment Successful"
        })
    
    @action(methods=['POST'], detail=True)
    def payment_failed(self, request, pk=None):

        booking = Booking.objects.get(id=pk)

        booking.status = "Pending"

        booking.save()

        return Response({
            "message": "Payment Failed"
        })
        
   


# ----------------------------
# Review API
# ----------------------------
class ReviewView(ModelViewSet):
    serializer_class = ReviewSerializer
    queryset = Review.objects.all()

    authentication_classes = [authentication.TokenAuthentication]
    permission_classes = [permissions.IsAuthenticated]

    def create(self, request, *args, **kwargs):
        serializer = ReviewSerializer(data=request.data)

        if serializer.is_valid():
            Review.objects.create(
                **serializer.validated_data,
                user=request.user
            )
            return Response(serializer.data)

        return Response(serializer.errors)

    # Current user's reviews
    @action(methods=['GET'], detail=False)
    def my_reviews(self, request, *args, **kwargs):
        reviews = Review.objects.filter(user=request.user)
        serializer = ReviewSerializer(reviews, many=True)
        return Response(serializer.data)