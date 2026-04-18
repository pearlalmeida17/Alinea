from pymongo import MongoClient
from pymongo.server_api import ServerApi
import os

_client = None
_db = None

def get_db():
    global _client, _db
    """Get MongoDB database connection"""

    if _db is None:
        client = MongoClient(os.getenv('MONGO_URI'),server_api=ServerApi('1'), tlsAllowInvalidCertificates=True)
        db = client['youtube_blogs'] #database name
        print(",MongoDB collection created")
        
    return db

def get_blogs_collection():
    """Get the Blog Collection"""
    db = get_db()
    return db['blogs'] # Collection name

def get_user_collection():
    "get the user collction"
    db = get_db()
    return db['users']