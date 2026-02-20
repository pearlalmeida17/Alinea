import os
from flask import Flask, request
from flask_cors import CORS
from pymongo.mongo_client import MongoClient
from pymongo.server_api import ServerApi

from dotenv import load_dotenv
load_dotenv()

from utils.ai_transcripts import get_Youtube_transcript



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


@app.route("/transcripts", methods=["POST"])
def generate_transcript():
    request_data = request.get_json()
    video_url = request_data['video_url']
    transcripts = get_Youtube_transcript(video_url)

    return {
        "data": transcripts
    }, 201

if __name__ == "__main__":
    app.run(debug=True, port=5000)