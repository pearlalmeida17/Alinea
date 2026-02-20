from flask import Flask, request, jsonify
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
video_id = "5cysPPnZEhM"
print(get_Youtube_transcript(video_id))



def blog_generator(full_text : list)-> list:
    #function takes the transcript text as input
    
    data = request.json
    video_url = data.get('url')

    video_id = extract_video_id(video_url)
    if not video_id:
        return jsonify({"Error" : "Invalid Youtube URL"}), 400
    
    transcript_text = get_Youtube_transcript(video_id)

    prompt = f"""
    You are a professional technical blogger. I will provide you Youtube transcript. Your task is to write a comprehensive, 
    engaging and SEO - friendly blog post based on this content. Use markdown for formatting (H1, H2, bullet points).

    Trnscript:
    {transcript_text}
    """


    response = model.generate_content(prompt)
    print(f"AI Blog: {jsonify({response})}")
    
    return jsonify({
        "video_id" : video_id,
        "blog_content": response
    })
    

if __name__ == "__main__":
    app.run(debug=True)


