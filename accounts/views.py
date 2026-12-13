from django.shortcuts import HttpResponseRedirect, HttpResponse
from rest_framework import generics, status
from .serializers import LoginSerializer
from .serializers import RegisterSerializer
from django.contrib.auth import get_user_model
from django.utils.encoding import smart_str, smart_bytes
from django.contrib.auth.tokens import PasswordResetTokenGenerator
from django.utils.http import urlsafe_base64_decode
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework_simplejwt.tokens import RefreshToken
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from .serializers import UserSerializer, UserProfileSerializer
from .serializers import (
    ForgotPasswordSerializer,
    ResetPasswordSerializer
)
from django.core.mail import send_mail
from django.conf import settings
from django.utils.http import urlsafe_base64_encode
from django.contrib.auth.tokens import default_token_generator
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError

User = get_user_model()
 
 
class UpdateUserProfile(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, *args, **kwargs):
        user = request.user

        serializer = UserProfileSerializer(
            user,
            data=request.data,
            partial=True,
            context={"request": request}
        )

        if serializer.is_valid():
            serializer.save()

            return Response(
                UserSerializer(
                    user,
                    context={"request": request}
                ).data
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )
    
@csrf_exempt
def login_view(request):
    # Your login logic
    return JsonResponse({"message": "Login successful"})

class LoginView(generics.CreateAPIView):
    serializer_class = LoginSerializer
    permission_classes = [AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data['user']
        token = RefreshToken.for_user(user)
        response = {
            'email':user.email,
            'token': {"refresh": str(token),
            "access": str(token.access_token)}
        }
        return Response(response)

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer

def activation_view(request, uuid64, token):
    id = smart_str(urlsafe_base64_decode(uuid64))
    user = User.objects.get(id=id)

    if not PasswordResetTokenGenerator().check_token(user, token):
        message = "Link Duzgun Deyil"
        return HttpResponse(f"<h1>{message}</h1>")

    user.is_active = True
    user.save()

    return HttpResponseRedirect("http://127.0.0.1:8000/access-activation") #login sehifesi


class UserDataView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, format=None):
        serializer = UserSerializer(
            request.user,
            context={"request": request}
        )

        return Response(serializer.data)
    permission_classes = [IsAuthenticated]  # Kullanıcı giriş yapmış olmalıdır.

    def get(self, request, format=None):
        user = request.user  # Mevcut kullanıcıyı alır
        serializer = UserSerializer(user)
        return Response(serializer.data)

class ForgotPasswordView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):
        serializer = ForgotPasswordSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        email = serializer.validated_data["email"]

        user = User.objects.filter(
            email__iexact=email,
            is_active=True
        ).first()

        if user and user.has_usable_password():
            uid = urlsafe_base64_encode(smart_bytes(user.pk))
            token = default_token_generator.make_token(user)

            reset_link = (
                f"{settings.FRONTEND_URL}/reset-password/{uid}/{token}"
            )

            send_mail(
                "Organick - Reset Your Password",
                f"Click the link below to reset your password:\n\n"
                f"{reset_link}\n\n"
                f"If you did not request this, ignore this email.",
                settings.DEFAULT_FROM_EMAIL,
                [user.email],
                fail_silently=False
            )

        return Response(
            {
                "message": "If an account exists with this email, "
                           "a password reset link has been sent."
            },
            status=status.HTTP_200_OK
        )

class ResetPasswordView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):
        serializer = ResetPasswordSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        uid = serializer.validated_data["uid"]
        token = serializer.validated_data["token"]
        password = serializer.validated_data["password"]

        try:
            user_id = smart_str(urlsafe_base64_decode(uid))
            user = User.objects.get(pk=user_id, is_active=True)

        except (ValueError, TypeError, OverflowError,
                User.DoesNotExist, ValidationError):
            return Response(
                {"error": "Invalid reset link."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not default_token_generator.check_token(user, token):
            return Response(
                {"error": "Invalid or expired reset link."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            validate_password(password, user=user)
        except ValidationError as error:
            return Response(
                {"password": list(error.messages)},
                status=status.HTTP_400_BAD_REQUEST
            )

        user.set_password(password)
        user.save(update_fields=["password"])

        return Response(
            {"message": "Password successfully reset."},
            status=status.HTTP_200_OK
        )