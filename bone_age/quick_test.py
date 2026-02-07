import requests
import json

# Test with a sample image
image_path = "images/1389.png"
gender = "male"  # or "female"

print(f"Testing bone age prediction...")
print(f"Image: {image_path}")
print(f"Gender: {gender}")
print("-" * 50)

try:
    with open(image_path, "rb") as f:
        files = {"image": f}
        data = {"gender": gender}
        
        response = requests.post(
            "http://localhost:8000/predict",
            files=files,
            data=data
        )
    
    if response.status_code == 200:
        result = response.json()
        print("\n✅ Prediction Successful!\n")
        print(json.dumps(result, indent=2))
        
        data = result['data']
        print("\n" + "="*50)
        print("RESULTS SUMMARY")
        print("="*50)
        print(f"Age Group: {data['age_group_label']}")
        print(f"Age Range: {data['age_range_months'][0]}-{data['age_range_months'][1]} months")
        print(f"Predicted Bone Age: {data['bone_age_months']} months")
        print(f"Predicted Bone Age: {data['bone_age_years']} years")
        print("="*50)
    else:
        print(f"❌ Error: {response.status_code}")
        print(response.text)
        
except Exception as e:
    print(f"❌ Exception: {str(e)}")
