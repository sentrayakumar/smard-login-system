from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

class SmartHintView(APIView):
    def post(self, request):
      
        email = request.data.get('email', '')
        suggestion = ""
        
       
        if "@" in email:
            parts = email.split("@")
            if len(parts) > 1:
                domain = parts[1]
             
                if domain == "gmal.com" or domain == "gmale.com":
                    suggestion = "Did you mean @gmail.com?"
                elif domain == "yaho.com" or domain == "yahoo.cm":
                    suggestion = "Did you mean @yahoo.com?"
        elif email and "@" not in email:
            suggestion = "Please include an '@' in the email address."
            
        return Response({"hint": suggestion}, status=status.HTTP_200_OK)