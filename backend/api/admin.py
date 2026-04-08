from django.contrib import admin
# Admin configuration is focused on User management per requirements.
# Financial data is isolated and not exposed in the Admin portal to ensure privacy.

admin.site.site_header = "Minhas Finanças - Admin"
admin.site.site_title = "Admin de Usuários"
admin.site.index_title = "Gerenciamento de Acessos"
