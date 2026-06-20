from django.db import models
from django.contrib.auth.models import User
# Create your models here.

class Destination(models.Model):

    CATEGORY_CHOICES = (
        ('Beach','Beach'),
        ('Hill Station','Hill Station'),
        ('Adventure','Adventure'),
        ('Wildlife','Wildlife'),
        ('Historical','Historical'),
    )
    name=models.CharField(max_length=100)
    location=models.CharField(max_length=100)
    category=models.CharField(max_length=100,choices=CATEGORY_CHOICES)
    description=models.TextField()
    image=models.ImageField(upload_to="destinations")
    price=models.DecimalField(max_digits=10,decimal_places=2)

    def __str__(self):
        return self.name


class TourPackage(models.Model):
    destination = models.ForeignKey(Destination,on_delete=models.CASCADE)
    package_name = models.CharField(max_length=100)
    duration = models.CharField(max_length=50,help_text="Example: 3 Days / 2 Nights")
    package_price = models.DecimalField(max_digits=10,decimal_places=2)
    package_details = models.TextField()

    def __str__(self):
        return self.package_name


class Hotel(models.Model):
    destination=models.ForeignKey(Destination,on_delete=models.CASCADE)
    hotel_name=models.CharField(max_length=200)
    address=models.TextField()
    price_per_night=models.DecimalField(max_digits=10,decimal_places=2)
    image=models.ImageField(upload_to="hotels")

    def __str__(self):
        return self.hotel_name
    

class Transportation(models.Model):

    TRANSPORT_CHOICES = (
        ('Bus', 'Bus'),
        ('Train', 'Train'),
        ('Flight', 'Flight'),
        ('Taxi', 'Taxi'),
    )
    destination=models.ForeignKey(Destination,on_delete=models.CASCADE)
    transport_type = models.CharField(max_length=100,choices=TRANSPORT_CHOICES)
    price = models.DecimalField(max_digits=10,decimal_places=2)
    details = models.TextField()

    def __str__(self):
        return self.transport_type
    

class Booking(models.Model):

    STATUS_CHOICES = (
        ('Pending', 'Pending'),
        ('Confirmed', 'Confirmed'),
        ('Cancelled', 'Cancelled')
    )

    user = models.ForeignKey(User, on_delete=models.CASCADE)
    package = models.ForeignKey(TourPackage, on_delete=models.CASCADE,null=True,blank=True)
    destination = models.ForeignKey(Destination,on_delete=models.CASCADE,null=True,blank=True)
    booking_date = models.DateTimeField(auto_now_add=True)
    check_in_date = models.DateField()      # User selects this date
    check_out_date = models.DateField()      # User selects this date
    persons = models.IntegerField()
    total_amount = models.DecimalField(max_digits=10,decimal_places=2)
    status = models.CharField(max_length=100,choices=STATUS_CHOICES,default="Pending")

    def __str__(self):
        return f"{self.user.username} - {self.package.package_name}"
    


class Review(models.Model):

    user=models.ForeignKey(User,on_delete=models.CASCADE)
    destination=models.ForeignKey(Destination,on_delete=models.CASCADE)
    rating=models.IntegerField()
    comment=models.TextField()
    created_at=models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.user.username