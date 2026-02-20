import re
from youtube_transcript_api import YouTubeTranscriptApi

def extract_video_id(url : str):
    yt_id_re = re.compile(r'^(https?:\/\/)?(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/)(?P<id>[\w-]{11})(?:[?&].*)?$')
    if re.match(yt_id_re,url):
        print ("Youtube URL is valid!")

        m = yt_id_re.search(url.strip())
        if not m:
            return None
        print(m.group("id"))
        return m.group("id")

    else:
        print("Invlaid Youtube URL!")

def get_Youtube_transcript(video_url):
    print("\n\n" + "*"*10)
    print(f"video_url {video_url}")
    print("\n\n" + "*"*10)
    video_id = extract_video_id(video_url)
    print("\n\n" + "*"*10)
    print(f"video id {video_id}")
    print("\n\n" + "*"*10)
    transcript_list = []

    try:
        # Instantiate the API
        transcript_list = YouTubeTranscriptApi().fetch(video_id)        
        full_text = ' '.join(entry.text for entry in transcript_list)
        return full_text

    except Exception as e:
        raise Exception(f"Failed to get Transcript: {str(e)}")



