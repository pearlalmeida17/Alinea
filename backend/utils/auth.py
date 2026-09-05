from functools import wraps
from flask import request, jsonify
import os
import jwt

def token_required(f):

    @wraps(f)
    def decorator(*args, **kwargs):
       
        bearer_token = request.headers.get("Authorization")
        
        if not bearer_token:
            return jsonify({"success":False, "error":"Token is Missing"}), 401
        
        token = bearer_token.split(" ")[1]

        print("TOKEN:", token[:30])
        print("SECRET:", os.getenv("SECRET_KEY"))


        
        try:
            secret = os.getenv("SECRET_KEY")
            decoded = jwt.decode(token, secret, algorithms=["HS256"])
            print("DECODED:", decoded)
            request.user_id = decoded.get("user_id")
        except Exception as e:
            print("JWT ERROR:", str(e))
            return jsonify({"success":False, "error":"Invalid or expired token"}), 401

        return f(*args, **kwargs)
       

    
    return decorator