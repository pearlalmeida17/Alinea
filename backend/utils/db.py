from pymongo import MongoClient
import os

def get_db():
    """Get MongoDB database connection"""
    client = MongoClient(os.getenv('MONGO_URI'))
    db = client['youtube_blogs'] #database name
    return db

def get_blogs_collection():
    """Get the Blog Collection"""
    db = get_db()
    return db['blogs'] # Collection name