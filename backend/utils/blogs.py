import os
from flask import Flask, request, jsonify
from .ai_transcripts import get_Youtube_transcript 
import google.generativeai as genai
from dotenv import load_dotenv 
load_dotenv()


#configure API key
genai.configure(api_key=os.getenv('GEMINI_API_KEY'))

#creating a gemini model insatnce 
model = genai.GenerativeModel("models/gemini-2.5-flash")

def blog_generator(full_text : str, length : str, custom_prompt: str = None)-> str:
    MAX_CHARS = 12000
    transcript_text = full_text.strip()[:MAX_CHARS]

    #function takes the transcript text as input
    

    if not isinstance(full_text, str) or not full_text.split():
        return jsonify({"error": "Invalid transcript text"}), 400
    
    transcript_text = full_text

    

    """
    generate blog post with specified length

    Args:
        transcript_text: the video transcript
        length: ' short' (300-500 words), 'medium' (500-800 words), 'long' (800-1000 words)
    """

    word_count = length if length else "500-800 words"

    if custom_prompt:
        prompt = f"""
        {custom_prompt}
 
        Target length: approximately {word_count}.
 
        Transcript:
        {transcript_text}
        """
            
    else:
        prompt = f"""
    You are a professional technical content writer.

    Write a high-quality, SEO-optimised blog post in Markdown.

    IMPORTANT: The blog post should be approximately {word_count}.

    Requirements:
    - Clear, compelling H1 title
    - 4–6 well-structured H2 sections
    - Bullet points where helpful
    - Short introduction (hook)
    - Short conclusion with takeaway
    - Clear, natural human tone
    - Avoid repetition
    - Improve clarity where transcript is messy

    

    Transcript:
    {transcript_text}
    """ 
    posts = []

   


    response = model.generate_content(prompt)
    blog_text = getattr(response, "text", None)
    if blog_text is None:
        blog_text = response.get("text") if isinstance(response, dict) else str(response)

    return blog_text



if __name__ == "__main__":
    video_url = "https://www.youtube.com/watch?v=MBir652KZPE"
    transcript_text = get_Youtube_transcript(video_url)
    blog_content = blog_generator(transcript_text, length = 1200)
    
    
    print(f"Blog content {blog_content}")