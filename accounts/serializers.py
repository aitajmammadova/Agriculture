from rest_framework import serializers
from django.contrib.auth import get_user_model, authenticate, login
from django.core.mail import send_mail
from django.contrib.auth.tokens import PasswordResetTokenGenerator
from django.utils.encoding import smart_str, smart_bytes
from django.utils.http import urlsafe_base64_encode
from django.conf import settings
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
 
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
  


User = get_user_model()

class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = [
            'name',
            'surname',
            'image',
            'phone',
            'address',
            'apartment',
            'city',
            'state',
            'zip_code',
            'country',
        ]

class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(
        write_only=True,
        trim_whitespace=False
    )

    def validate(self, attrs):
        email = attrs.get("email")
        password = attrs.get("password")

        user = authenticate(
            request=self.context.get("request"),
            email=email,
            password=password
        )

        if user is None or not user.is_active:
            raise serializers.ValidationError({
                "error": "Invalid email or password."
            })

        attrs["user"] = user

        return attrs
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = [
            'id',
            'email',
            'name',
            'surname',
            'image',
            'phone',
            'address',
            'apartment',
            'city',
            'state',
            'zip_code',
            'country',
        ]
class RegisterSerializer(serializers.ModelSerializer):
    passwordConfirm = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ("email", "password", "passwordConfirm")
        extra_kwargs = {
            "password": {
                "write_only": True
            },
            "passwordConfirm": {
                "write_only": True
            },
        }

    def validate(self, attrs):
        email = attrs.get("email")
        password = attrs.get("password")
        passwordConfirm = attrs.get("passwordConfirm")

        if User.objects.filter(email__iexact=email).exists():
            raise serializers.ValidationError({
                "email": "An account with this email already exists."
        })

        if password != passwordConfirm:
            raise serializers.ValidationError({"error": "The passwords should match each other"})

        return super().validate(attrs)


    def create(self, validated_data):
        validated_data.pop("passwordConfirm")
      
        user = User.objects.create_user(
            **validated_data, is_active=False
        )

        # send mail
        token = PasswordResetTokenGenerator().make_token(user)
        uuid64 = urlsafe_base64_encode(smart_bytes(user.id))
        link = f"http://localhost:8000/api/accounts/activation/{uuid64}/{token}/"
        send_mail(
            "Activation email",  # --> subject
            f"Please click the link below\n{link}",  # --> message,
            settings.EMAIL_HOST_USER,
            [user.email],
            fail_silently=False
        )
        return user
    
    

class ForgotPasswordSerializer(serializers.Serializer):
    email = serializers.EmailField()


class ResetPasswordSerializer(serializers.Serializer):
    uid = serializers.CharField()
    token = serializers.CharField()
    password = serializers.CharField(
        write_only=True,
        trim_whitespace=False
    )
    passwordConfirm = serializers.CharField(
        write_only=True,
        trim_whitespace=False
    )

    def validate(self, attrs):
        password = attrs["password"]
        password_confirm = attrs["passwordConfirm"]

        if password != password_confirm:
            raise serializers.ValidationError({
                "passwordConfirm": "Passwords do not match."
            })

        try:
            validate_password(password)
        except ValidationError as error:
            raise serializers.ValidationError({
                "password": list(error.messages)
            })

        return attrs