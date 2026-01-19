from flask import Flask, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/data", methods=["GET"])
def get_data():
    return {"message": "GET request received at root URL"}, 200

@app.route("/user", methods=["POST"])
def post_data():
    request_data = request.get_json()
    return {"data": request_data}, 201

if __name__ == "__main__":
    app.run(debug=True, port=5000)