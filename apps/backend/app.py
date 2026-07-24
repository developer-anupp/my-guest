from flask import Flask

from flask_cors import CORS

from routes.extraction_routes import extraction_routes
from routes.guest_routes import guest_routes
from routes.frontoffice.checkin_routes import checkin_routes
from routes.room_routes import frontoffice_room
from routes.work_queue_routes import work_queue
from routes.frontoffice.summary_routes import frontoffice_summary

app = Flask(__name__)

CORS(app, resources={r"/*": {"origins": "*"}})


app.register_blueprint(extraction_routes)
app.register_blueprint(guest_routes)
app.register_blueprint(checkin_routes)
app.register_blueprint(frontoffice_room)
app.register_blueprint(work_queue)
app.register_blueprint(frontoffice_summary)

@app.route("/")
def home():

    return {"success": True, "message": "MyGuest Backend Running"}


if __name__ == "__main__":

    app.run(host="0.0.0.0", port=8080, debug=True)


# from flask import Flask, jsonify
# from flask_cors import CORS

# from routes.document_route import bp as document_bp
# from routes.health_route import bp as health_bp

# from dotenv import load_dotenv

# load_dotenv()
# # ----------------------------
# # APP INITIALIZATION
# # ----------------------------
# app = Flask(__name__)

# # Allow frontend (5173 / nginx / localhost)
# CORS(app)


# # ----------------------------
# # REGISTER BLUEPRINTS
# # ----------------------------
# app.register_blueprint(document_bp, url_prefix="/api")
# app.register_blueprint(health_bp, url_prefix="/api")

# # ----------------------------
# # ROOT (OPTIONAL)
# # ----------------------------
# @app.route("/", methods=["GET"])
# def root():
#     return jsonify({
#         "message": "Backend is running"
#     })

# if __name__ == "__main__":
#     print("STARTING FLASK")

#     app.run(
#         host="0.0.0.0",
#         port=5000,
#         debug=True
#     )


# # from flask import Flask
# # from flask_cors import CORS

# # from routes.document_route import bp

# # app = Flask(__name__)
# # CORS(app)

# # app.register_blueprint(bp, url_prefix="/api")

# # from services.health import health_bp

# # app.register_blueprint(health_bp)

# # from flask import Flask, request, jsonify
# # from flask_cors import CORS
# # from paddleocr import PaddleOCR
# # import os

# # app = Flask(__name__)

# # # Allow your React/Vite app
# # CORS(
# #     app,
# #     resources={r"/*": {"origins": "http://localhost:5173"}},
# #     supports_credentials=True
# # )

# # ocr = PaddleOCR(
# #     use_angle_cls=True,
# #     lang='en',
# #     use_gpu=False
# # )

# # @app.route('/ocr', methods=['POST'])
# # def scan():

# #     file = request.files['file']

# #     path = 'temp.jpg'
# #     file.save(path)

# #     result = ocr.ocr(path)

# #     extracted = []

# #     print("FULL RESULT:")
# #     print(result)

# #     try:

# #         for page in result:

# #             if not page:
# #                 continue

# #             # Handle nested structure safely
# #             lines = page

# #             if isinstance(page, dict):
# #                 lines = page.get('rec_texts', [])

# #                 for txt in lines:
# #                     extracted.append(txt)

# #             else:

# #                 for item in lines:

# #                     try:

# #                         if (
# #                             isinstance(item,list)
# #                             and len(item)>1
# #                             and isinstance(item[1],tuple)
# #                         ):

# #                             txt=item[1][0]

# #                             if txt:
# #                                 extracted.append(txt)

# #                     except Exception as e:
# #                         print("parse item error:",e)

# #     except Exception as e:
# #         print("parse error:",e)

# #     print("EXTRACTED:")
# #     print(extracted)

# #     return jsonify({
# #         "text":" ".join(extracted)
# #     })
# # # @app.route('/ocr', methods=['POST'])
# # # def scan():

# # #     file=request.files['file']

# # #     path='temp.jpg'
# # #     file.save(path)

# # #     result=ocr.ocr(path)

# # #     extracted=[]

# # #     for page in result:

# # #         if page is None:
# # #             continue

# # #         for line in page:

# # #             try:
# # #                 txt=line[1][0]

# # #                 if txt:
# # #                     extracted.append(txt)

# # #             except Exception as e:
# # #                 print(e)

# # #     return jsonify({
# # #         "text":" ".join(extracted)
# # #     })
# # # @app.route('/ocr', methods=['POST'])
# # # def scan():

# # #     file = request.files['file']

# # #     path='temp.jpg'
# # #     file.save(path)

# # #     result = ocr.ocr(path)

# # #     print("RAW RESULT:")
# # #     print(result)

# # #     return jsonify({
# # #         "result": str(result)
# # #     })

# # # @app.route('/ocr', methods=['POST', 'OPTIONS'])
# # # def scan():

# # #     if request.method == 'OPTIONS':
# # #         return '', 200

# # #     try:

# # #         if 'file' not in request.files:
# # #             return jsonify({
# # #                 'error':'No file uploaded'
# # #             }),400

# # #         file=request.files['file']

# # #         filename='temp.jpg'
# # #         file.save(filename)

# # #         result=ocr.ocr(filename)

# # #         text=[]

# # #         for block in result:
# # #             for line in block:
# # #                 text.append(line[1][0])

# # #         os.remove(filename)

# # #         return jsonify({
# # #             "text":" ".join(text)
# # #         })

# # #     except Exception as e:
# # #         print(e)

# # #         return jsonify({
# # #             "error":str(e)
# # #         }),500


# # if __name__=="__main__":
# #     app.run(
# #         host='0.0.0.0',
# #         port=8000,
# #         debug=True
# #     )
