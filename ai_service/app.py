from flask import Flask, request, jsonify
from flask_cors import CORS
import random

app = Flask(__name__)
CORS(app)

@app.route('/predict/risk', methods=['POST'])
def predict_risk():
    data = request.get_json(silent=True) or {}
    lat = data.get('lat')
    lng = data.get('lng')
    
    # Mock ML Prediction logic
    # In reality, this would query external APIs (Weather, AQI) and push through a model.
    risk_score = random.randint(1, 100)
    
    risk_level = 'Low'
    if risk_score > 75:
        risk_level = 'Severe'
    elif risk_score > 50:
        risk_level = 'Moderate'
        
    return jsonify({
        "risk_score": risk_score,
        "risk_category": risk_level,
        "recommended_action": "Halt deliveries" if risk_score > 75 else "Proceed with caution"
    })

@app.route('/predict/safe-zones', methods=['GET'])
def safe_zones():
    # Returns safe zones based on AI demand prediction + low risk
    return jsonify([
        {"zone_name": "North Ave", "lat": 40.71, "lng": -74.01, "risk": "Low", "demand": "High"},
        {"zone_name": "West End", "lat": 40.72, "lng": -74.02, "risk": "Low", "demand": "Medium"}
    ])

if __name__ == '__main__':
    app.run(port=8000, debug=True)
