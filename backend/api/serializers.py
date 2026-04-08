from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Category, Transaction, Investment, PortfolioHistory

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'first_name', 'last_name')

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ('username', 'password', 'email', 'first_name', 'last_name')

    def create(self, validated_data):
        user = User.objects.create_user(**validated_data)
        return user

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'
        read_only_fields = ('user',)

class TransactionSerializer(serializers.ModelSerializer):
    category_name = serializers.ReadOnlyField(source='category.name')

    class Meta:
        model = Transaction
        fields = '__all__'
        read_only_fields = ('user',)

class InvestmentSerializer(serializers.ModelSerializer):
    total_value = serializers.ReadOnlyField()
    profitability = serializers.ReadOnlyField()

    class Meta:
        model = Investment
        fields = '__all__'
        read_only_fields = ('user',)

class PortfolioHistorySerializer(serializers.ModelSerializer):
    class Meta:
        model = PortfolioHistory
        fields = '__all__'
        read_only_fields = ('user',)
