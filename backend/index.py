import os
from utils.db import get_blogs_collection
from datetime import datetime, timezone
from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo.mongo_client import MongoClient
from pymongo.server_api import ServerApi

from dotenv import load_dotenv
load_dotenv()

from utils.ai_transcripts import get_Youtube_transcript, extract_video_id
from utils.blogs import blog_generator

app = Flask(__name__)
CORS(app)

MONGO_URI = os.getenv("MONGO_URI")
client = MongoClient(MONGO_URI, server_api=ServerApi('1'), tlsAllowInvalidCertificates=True)
try:
    client.admin.command('ping')
    print("Pinged your deployment. You successfully connected to MongoDB!")
except Exception as e:
    print(f"Error connecting to MongoDB: {e}")

# Define a collection
db = client.get_database("AlineaDB")
Users = db.get_collection("Users")

@app.route("/", methods=["GET"])
def home():
    return {"message": "Welcome to Alinea Backend!"}, 200

# Define routes
@app.route("/data", methods=["GET"])
def get_data():
    # Convert cursor to list and stringify the _id for each user
    users_list = []
    for user in Users.find():
        user["_id"] = str(user["_id"])  # Convert ObjectId to string
        users_list.append(user)
    
    return {"data": users_list}, 200

@app.route("/user", methods=["POST"])
def post_data():
    request_data = request.get_json()
    result = Users.insert_one(request_data)
    request_data["_id"] = str(result.inserted_id)
    return {"data": request_data, "message": "User created successfully"}, 201


@app.route("/transcript", methods=["POST"])
def generate_transcript():
    request_data = request.get_json()
    video_url = request_data["video_url"]
    transcripts = get_Youtube_transcript(video_url)

    return {
        "data": transcripts
    }, 201

@app.route("/blogs", methods = ["POST"])
def generate_blogs():
    data = request.get_json(silent=True) or {}
    
    

    try:
    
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
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500
            
    

if __name__ == "__main__":
    app.run(debug=True, port=5000)