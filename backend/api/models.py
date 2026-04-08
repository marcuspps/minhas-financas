from django.db import models
from django.contrib.auth.models import User
from django.core.validators import MinValueValidator

class Category(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='categories')
    name = models.CharField(max_length=100)
    parent = models.ForeignKey('self', on_delete=models.CASCADE, null=True, blank=True, related_name='subcategories')
    icon = models.CharField(max_length=50, default='category')
    color = models.CharField(max_length=20, default='#3b82f6')

    class Meta:
        verbose_name_plural = "Categories"
        unique_together = ('user', 'name', 'parent')

    def __str__(self):
        return f"{self.name} ({self.user.username})"

class Transaction(models.Model):
    TRANSACTION_TYPES = [
        ('income', 'Receita'),
        ('expense', 'Despesa'),
        ('investment', 'Investimento'),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='transactions')
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, blank=True)
    description = models.CharField(max_length=255)
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    date = models.DateField()
    type = models.CharField(max_length=20, choices=TRANSACTION_TYPES)
    tags = models.CharField(max_length=255, blank=True)
    is_recurring = models.BooleanField(default=False)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-date', '-created_at']

    def __str__(self):
        return f"{self.date} - {self.description} ({self.amount})"

class Investment(models.Model):
    ASSET_TYPES = [
        ('stock', 'Ação'),
        ('fund', 'Fundo de Investimento'),
        ('crypto', 'Criptomoeda'),
        ('fixed_income', 'Renda Fixa'),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='investments')
    symbol = models.CharField(max_length=20) # e.g., PETR4, BTC, etc.
    name = models.CharField(max_length=100)
    asset_type = models.CharField(max_length=20, choices=ASSET_TYPES)
    quantity = models.DecimalField(max_digits=18, decimal_places=8)
    average_price = models.DecimalField(max_digits=12, decimal_places=2)
    current_price = models.DecimalField(max_digits=12, decimal_places=2)
    
    class Meta:
        unique_together = ('user', 'symbol')

    @property
    def total_value(self):
        return self.quantity * self.current_price

    @property
    def profitability(self):
        if self.average_price == 0: return 0
        return ((self.current_price / self.average_price) - 1) * 100

class PortfolioHistory(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    date = models.DateField()
    total_balance = models.DecimalField(max_digits=15, decimal_places=2)
    investment_balance = models.DecimalField(max_digits=15, decimal_places=2)

    class Meta:
        unique_together = ('user', 'date')
        ordering = ['date']
