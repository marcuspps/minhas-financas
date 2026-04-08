# Minhas Finanças 💰

Sistema web premium para controle de finanças pessoais e gestão de portfólio de investimentos.

## 🚀 Tecnologias
- **Backend**: Django 5, Django REST Framework, PostgreSQL.
- **Frontend**: React.js (Vite), Tailwind CSS, Chart.js, Lucide Icons.
- **Segurança**: JWT Auth, Isolamento total de dados por usuário.
- **Deploy**: Pronto para Render.com ou Railway.

## 🛠️ Como rodar localmente (via Docker)
1. Certifique-se de ter o Docker instalado.
2. Na raiz do projeto, execute:
   ```bash
   docker-compose up --build
   ```
3. Acesse o frontend em `http://localhost:5173` e o backend em `http://localhost:8000`.

## 📦 Deploy no Render.com
### Backend (Web Service)
1. Conecte seu repositório GitHub.
2. Build Command: `pip install -r requirements.txt && python manage.py migrate`
3. Start Command: `gunicorn core.wsgi:application`
4. Adicione as Env Vars: `DATABASE_URL`, `SECRET_KEY`, `DEBUG=False`.

### Frontend (Static Site)
1. Conecte seu repositório GitHub.
2. Build Command: `npm install && npm run build`
3. Publish Directory: `dist`
4. Adicione Env Var: `VITE_API_URL=https://seu-backend.onrender.com`

## 🔒 Segurança e Isolamento
O sistema utiliza uma arquitetura multi-tenant lógica onde cada modelo possui um vínculo exclusivo com o `user_id`. Todas as consultas na API são automaticamente filtradas no nível do queryset (`get_queryset`), garantindo que nenhum usuário (nem mesmo o administrador através da interface de finanças) consiga visualizar dados de terceiros.
