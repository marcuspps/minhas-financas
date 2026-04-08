from rest_framework import viewsets, permissions, status, views, generics
from rest_framework.response import Response
from django.db import models
from django.db.models import Sum, Count, Avg, F, Q
from django.utils import timezone
from datetime import timedelta
import pandas as pd
from .models import Category, Transaction, Investment, PortfolioHistory
from .serializers import (
    CategorySerializer, TransactionSerializer, InvestmentSerializer, 
    PortfolioHistorySerializer, UserSerializer, RegisterSerializer
)

class UserRegistrationView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]

class ProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = UserSerializer
    def get_object(self):
        return self.request.user

class BaseUserViewSet(viewsets.ModelViewSet):
    def get_queryset(self):
        return self.queryset.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class CategoryViewSet(BaseUserViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer

class TransactionViewSet(BaseUserViewSet):
    queryset = Transaction.objects.all()
    serializer_class = TransactionSerializer
    filterset_fields = ['type', 'category', 'date']

class InvestmentViewSet(BaseUserViewSet):
    queryset = Investment.objects.all()
    serializer_class = InvestmentSerializer

class DashboardSummaryView(views.APIView):
    def get(self, request):
        user = request.user
        today = timezone.now().date()
        month_start = today.replace(day=1)
        
        # Transactions this month
        current_month_tx = Transaction.objects.filter(user=user, date__gte=month_start)
        
        income_month = current_month_tx.filter(type='income').aggregate(Sum('amount'))['amount__sum'] or 0
        expense_month = current_month_tx.filter(type='expense').aggregate(Sum('amount'))['amount__sum'] or 0
        
        total_income = Transaction.objects.filter(user=user, type='income').aggregate(Sum('amount'))['amount__sum'] or 0
        total_expense = Transaction.objects.filter(user=user, type='expense').aggregate(Sum('amount'))['amount__sum'] or 0
        total_balance = total_income - total_expense
        
        # Investments value
        investments_value = Investment.objects.filter(user=user).aggregate(
            total=Sum(F('quantity') * F('current_price'))
        )['total'] or 0

        # Top Categories (Pizza chart)
        top_categories = Transaction.objects.filter(user=user, type='expense', date__gte=month_start)\
            .values('category__name')\
            .annotate(total=Sum('amount'))\
            .order_by('-total')[:5]

        # Monthly chart data (last 6 months)
        six_months_ago = today - timedelta(days=180)
        history = Transaction.objects.filter(user=user, date__gte=six_months_ago)\
            .values('date__month', 'type')\
            .annotate(total=Sum('amount'))\
            .order_by('date__month')

        return Response({
            'overview': {
                'balance': total_balance,
                'income_month': income_month,
                'expense_month': expense_month,
                'investments_total': investments_value,
            },
            'top_categories': top_categories,
            'monthly_history': history
        })

# Export Views
class ExportTransactionsView(views.APIView):
    def get(self, request):
        user = request.user
        txs = Transaction.objects.filter(user=user).values()
        df = pd.DataFrame(list(txs))
        if df.empty:
            return Response({"detail": "Sem dados para exportar"}, status=400)
            
        response = Response(content_type='text/csv')
        response['Content-Disposition'] = 'attachment; filename="transacoes.csv"'
        df.to_csv(path_or_buf=response, index=False)
        return response
