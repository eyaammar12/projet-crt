from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth.hashers import make_password
from .models import User
import json

@csrf_exempt
def register_user(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body.decode('utf-8'))

            # Validation basique
            required_fields = ['first_name', 'last_name', 'email', 'password']
            for field in required_fields:
                if field not in data or not data[field]:
                    return JsonResponse({'error': f'{field} est requis.'}, status=400)

            if User.objects.filter(email=data['email']).exists():
                return JsonResponse({'error': 'Cet email est déjà utilisé.'}, status=400)

            user = User.objects.create(
                first_name=data['first_name'],
                last_name=data['last_name'],
                email=data['email'],
                phone=data.get('phone', ''),
                city=data.get('city', ''),
                user_type=data.get('user_type', 'volunteer'),
                password=make_password(data['password'])
            )

            return JsonResponse({'message': 'Utilisateur créé avec succès !'}, status=201)

        except Exception as e:
            return JsonResponse({'error': str(e)}, status=500)
    else:
        return JsonResponse({'error': 'Méthode non autorisée'}, status=405)
