import os
import google.generativeai as genai
from dotenv import load_dotenv 
load_dotenv()


#configure API key
genai.configure(api_key=os.getenv('GEMINI_API_KEY'))

#creating a gemini model insatnce 
model = genai.GenerativeModel('gemini-pro')