import os
from utils.db import get_blogs_collection, get_user_collection
from datetime import datetime, timezone, timedelta
from flask import Flask, request, jsonify, redirect, url_for, session
from flask_cors import CORS
from bson import ObjectId
from utils.ai_transcripts import get_Youtube_transcript, extract_video_id
from utils.blogs import blog_generator
from dotenv import load_dotenv
from utils.auth import token_required
import traceback
import bcrypt
import jwt
import httpx


load_dotenv()

app = Flask(__name__)
app.secret_key = os.getenv("SECRET_KEY")
CORS(app)


CLIENT_ID = os.getenv("GOOGLE_CLIENT_ID")
CLIENT_SECRET = os.getenv("GOOGLE_CLIENT_SECRET")
REDIRECT_URI = "http://localhost:5000/auth/callback"

GOOGLE_AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth"
GOOGLE_TOKEN_URL = "https://oauth2.googleapis.com/token"
GOOGLE_USERINFO_URL = "https://www.googleapis.com/oauth2/v3/userinfo"

@app.route("/", methods=["GET"])
def home():
    return {"message": "Welcome! GO to /login to authenticate with Google"}, 200


@app.route("/login2", methods=["POST"])
def login2():
    request_data = request.get_json()
    try:
        user_name = request_data["user_name"]
        password = request_data["password"]

        if not user_name :
            return jsonify({"success": False, "error": "user name is required"})
        
        if not password :
            return jsonify({"success": False, "error": "password is required"})
        
        users = get_user_collection()

        user = users.find_one({"user_name": user_name})

        if not user:
            return jsonify({"success":False,"error":"user not found"})

        password_correct = bcrypt.checkpw(password.encode("utf-8"), user["password"])

        if not password_correct:
            return jsonify({"Success": False, "error": "incorrect password"})

        payload = {
            "user_id": str(user["_id"]),
            "user_name" : user["user_name"],
            "exp": datetime.now(timezone.utc) + timedelta(days=7)
        }

        token = jwt.encode(payload, os.getenv("SECRET_KEY"), algorithm="HS256")

        return jsonify({
            "success":True,
            "message":"logged in",
            "token": token,
            "user_name": user.get("user_name"),
            

        }), 200
        
    except Exception as e:
        return jsonify({"success":False, "error": str(e)})


@app.route("/login")
def login():
    params = {
        "client_id" : CLIENT_ID,
        "redirect_uri" : REDIRECT_URI,
        "response_type" : "code",
        "scope": "openid email profile https://www.googleapis.com/auth/gmail.readonly",
        "access_type": "offline",
        "prompt": "consent",
    }

    from urllib.parse import urlencode
    google_login_url = f"{GOOGLE_AUTH_URL}?{urlencode(params)}"

    return redirect(google_login_url)


@app.route("/auth/callback")
def auth_callback():
    code = request.args.get("code")

    #exchnage code for token
    token_data = {
        "code": code,
        "client_id": CLIENT_ID,
        "client_secret": CLIENT_SECRET,
        "redirect_uri":REDIRECT_URI,
        "grant_type": "authorization_code",
    }

    
    token_response =  httpx.post(GOOGLE_TOKEN_URL, data=token_data)
    token_json = token_response.json()

    access_token = token_json.get("access_token")

    if not access_token:
        return redirect("http://localhost:5173/login?error=token_failed")
        

    #fetch user info
    
    headers = {"Authorization": f"Bearer {access_token}"}
    userinfo = httpx.get(GOOGLE_USERINFO_URL, headers=headers).json()
        
    email = userinfo.get("email")
    name = userinfo.get("name")
    picture = userinfo.get("picture")

    user_collection = get_user_collection()
    user = user_collection.find_one({"email": email})


    if not user:
        result = user_collection.insert_one({
            "user_name": name,
            "email" : email,
            "picture":picture,
            "auth_provider": "google",
            "created_at" : datetime.now(timezone.utc)
        })
        user_id = str(result.inserted_id)

    else:
        user_id = str(user["_id"])

    payload = {
        "user_id": user_id,
        "user_name": name,
        "exp": datetime.now(timezone.utc) + timedelta(days=7)
    }
    token = jwt.encode(payload, os.getenv("SECRET_KEY"), algorithm="HS256")

    return redirect(f"http://localhost:5173/auth/callback?token={token}&user_name={name}")


    

@app.route("/profile")
def profile():
    user = session.get("user")
    access_token = session.get("access_token")

    if not user:
        return redirect(url_for("login"))
    
    return jsonify({
        "logged_in_as" : user,
        "access_token_preview" : access_token[:20] + "..."
    })


@app.route("/logout")
def logout():
    session.clear()
    return redirect(url_for("home"))



# Define routes
@app.route("/data", methods=["GET"])
def get_data():
    # Convert cursor to list and stringify the _id for each user
    users_list = []
    users_collection = get_user_collection()
    for user in users_collection.find():
        user["_id"] = str(user["_id"])  # Convert ObjectId to string
        users_list.append(user)
    
    return {"data": users_list}, 200

@app.route("/signup", methods=["POST"])
def signup():
    user_data = request.get_json(silent=True) or {}

    try:

        user_name = user_data.get("user_name")
        password = user_data.get("password")
        confirm_password = user_data.get("confirm_password")

        if not user_name or not password or not confirm_password:
            return jsonify({"success": False, "error":"Incomplete data fields!"}), 400
        
        if password != confirm_password:
            return jsonify({"success":False, "error":"confirm passwod field doesn't match!"}), 400
        

        user_collection = get_user_collection()

        if user_collection.find_one({"user_name":user_name}):
            return jsonify({"success": False, "error":"user already exists! try sigining up!"}), 409
        
      

        hashed = bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt())

        user_document = {
            "user_name":user_name,
            "password":hashed,
            "auth_provider":"local",
            "created_at":datetime.now(timezone.utc)
            }

        result = user_collection.insert_one(user_document)

        return jsonify({
            "user_id": str(result.inserted_id),
         "message": "User created successfully"}) , 201

    except Exception as e:
        return jsonify({
            "success":False,
            "error":str(e)
        })

    

@app.route("/transcript", methods=["POST"])
def generate_transcript():
    request_data = request.get_json()
    video_url = request_data["video_url"]
    transcripts = get_Youtube_transcript(video_url)

    return {
        "data": transcripts
    }, 201

@app.route("/blogs", methods = ["POST", "GET"])
@token_required
def generate_blogs():

    if request.method == "GET":
        try:
            user_id = request.user_id
            blogs_collection = get_blogs_collection()
            blogs = list(blogs_collection.find({"userID": user_id}))
            for blog in blogs:
                blog["_id"] = str(blog["_id"])
                if "created_at" in blog:
                    blog["created_at"] = blog["created_at"].isoformat()
            return jsonify({"success": True, "blogs": blogs}), 200
        except Exception as e:
            return jsonify({"success": False, "error": str(e)}), 500
        
    data = request.get_json(silent=True) or {}
    
    try:
        user_id = request.user_id

        user_object_id = ObjectId(user_id)
    
        video_url = str(data.get("video_url"))
        num_posts = int (data.get("num_posts",1)) #default 1
        length = str(data.get("length", '500-800 words'))


        video_id = extract_video_id(video_url)
        if video_url == None:
            return jsonify({'error': 'URL is required' })
        elif extract_video_id(video_url) == -1:
            return jsonify({'error': "Invald Youtube Video URL"}), 400
        elif num_posts < 1 or num_posts > 5:
            return jsonify({"error": "The Number of Post should be  between 1 to 5 "}), 400 
        elif length not in ["300-500 words", "500-800 words", "800-1000 words"]:
            return jsonify({"error": "Length should be among the options availabe"}), 400
        
        transcript_text = get_Youtube_transcript(video_url)

        generated_blogs = []
        blogs_collection = get_blogs_collection()

        for i in range(num_posts):
            blog = blog_generator(transcript_text, length)
            

            blog_documemt = {
                "userID": str(user_object_id),
                "video_id": video_id,
                "video_url":video_url,
                "blog_number": i + 1,
                "content": str(blog),
                "length": length,
                "created_at": datetime.now(timezone.utc),
                "word_count": len(blog.split())
            } 
            
            

            #insert into MongoDB
            result = blogs_collection.insert_one(blog_documemt)

            #add to response (convert ObjectID to string)
            blog_documemt["_id"] = str(result.inserted_id)

            blog_documemt["created_at"] = blog_documemt["created_at"].isoformat()

            
            generated_blogs.append(blog_documemt)

        # Debug: Check if datetime still exists
        for blog in generated_blogs:
            print(type(blog.get("created_at")))

        return jsonify({
                "success":True,
                "video_id": video_id,
                "num_posts_generated":num_posts,
                "post_length": length,
                "blogs": generated_blogs

        }), 201
    
    except Exception as e:
        traceback.print_exc()
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500
            
    

@app.route("/debug")
def debug():
    return jsonify({
        "client_id": os.getenv("GOOGLE_CLIENT_ID"),
        "secret_loaded": os.getenv("GOOGLE_CLIENT_SECRET") is not None,
        "secret_key": os.getenv("SECRET_KEY"),
    })

if __name__ == "__main__":
    app.run(debug=True, port=5000)