from flask import Flask
from youtube_transcript_api import YouTubeTranscriptApi
import google.generativeai as genai
from dotenv import load_dotenv 
import os, re

app = Flask(__name__)

#loading environment variables from .env 
load_dotenv()

#configure API key
genai.configure(api_key=os.getenv('GEMINI_API_KEY'))

#creating a gemini model insatnce 
model = genai.GenerativeModel('gemini-pro')

def extract_video_id(url : str):
    
    yt_id_re = re.compile(r'^(https?:\/\/)? (www\.)?(youtube\.com\/watch\?v=|youtu\.be\/)(?P<id>[\w-]{11}$)')
    if re.match(yt_id_re,url):
        print ("Youtube URL is valid!")

        m = yt_id_re.search(url.strip())
        if not m:
            return None
        print(m.group("id"))
        return m.group("id")

    else:
        print("Invlaid Youtube URL!")

def get_Youtube_transcript(video_id):

    transcript_list = []

    try:
        # Instantiate the API
        transcript_list = YouTubeTranscriptApi().fetch(video_id)        
        full_text = ' '.join(entry.text for entry in transcript_list)
        return full_text

    except Exception as e:
        raise Exception(f"Failed to get Transcript: {str(e)}")
    
    
# Test (remove later)
video_id = "dQw4w9WgXcQ"
print(get_Youtube_transcript(video_id))

if __name__ == "__main__":
    app.run(debug=True)



