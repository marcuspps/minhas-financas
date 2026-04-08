import os
import django
from decimal import Decimal
from datetime import date, timedelta

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from django.contrib.auth.models import User
from api.models import Category, Transaction, Investment

def seed():
    # 1. Create User
    user, created = User.objects.get_or_create(
        username='demo',
        defaults={'first_name': 'Usuário', 'last_name': 'Demo', 'email': 'demo@example.com'}
    )
    if created:
        user.set_password('demo123')
        user.save()
    
    # 2. Categories
    categories = [
        ('Salário', 'income', '#22c55e'),
        ('Alimentação', 'expense', '#ef4444'),
        ('Lazer', 'expense', '#f59e0b'),
        ('Ações', 'investment', '#8b5cf6'),
    ]
    
    cat_objs = {}
    for name, type_val, color in categories:
        cat, _ = Category.objects.get_or_create(user=user, name=name, defaults={'color': color})
        cat_objs[name] = cat

    # 3. Transactions
    Transaction.objects.get_or_create(
        user=user, description='Salário Mensal', amount=Decimal('6000.00'),
        date=date.today().replace(day=1), type='income', category=cat_objs['Salário']
    )
    Transaction.objects.get_or_create(
        user=user, description='Supermercado', amount=Decimal('550.00'),
        date=date.today() - timedelta(days=2), type='expense', category=cat_objs['Alimentação']
    )

    # 4. Investments
    Investment.objects.get_or_create(
        user=user, symbol='BTC',
        defaults={
            'name': 'Bitcoin', 'asset_type': 'crypto',
            'quantity': Decimal('0.005'), 'average_price': Decimal('320000.00'),
            'current_price': Decimal('350000.00')
        }
    )
    
    print("Seed data created Successfully! User: demo / Pass: demo123")

if __name__ == '__main__':
    seed()
