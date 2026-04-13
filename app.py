import os
from flask import Flask, render_template, request, jsonify
from tensorflow.keras.applications.mobilenet_v2 import MobileNetV2, preprocess_input, decode_predictions
from tensorflow.keras.preprocessing import image
import numpy as np
from PIL import Image
import io

# Initialize Flask, automatically serving static files from the root directory
app = Flask(__name__, static_folder='.', static_url_path='', template_folder='.')

print("Loading MobileNetV2 CNN model...")
# Load the pre-trained MobileNetV2 CNN model. It downloads weights the first time.
model = MobileNetV2(weights='imagenet')
print("Model loaded successfully!")

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    if 'file' not in request.files:
        return jsonify({'error': 'No file uploaded'})
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No file selected'})
        
    try:
        # Read the image file directly from memory
        img = Image.open(io.BytesIO(file.read())).convert('RGB')
        
        # MobileNetV2 requires images to be 224x224 pixels
        img = img.resize((224, 224))
        
        # Convert image to a numpy array
        img_array = image.img_to_array(img)
        
        # Expand dimensions to match the shape the model expects (batch_size, height, width, channels)
        img_batch = np.expand_dims(img_array, axis=0)
        
        # Preprocess the image (scales pixel values)
        img_batch = preprocess_input(img_batch)
        
        # Run CNN Inference
        preds = model.predict(img_batch)
        
        # Decode the top 3 predictions
        decoded = decode_predictions(preds, top=3)[0]
        
        # Format the results for our frontend
        results = []
        for (_, label, prob) in decoded:
            results.append({
                "className": label.replace('_', ' ').title(),
                "probability": float(prob)
            })
            
        return jsonify({'predictions': results})
        
    except Exception as e:
        print("Error during prediction:", e)
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    print("Starting Stellar Vision AI server at http://127.0.0.1:5000")
    app.run(debug=True, port=5000)
