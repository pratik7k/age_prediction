import requests
import json
import os

# Test multiple samples
test_cases = [
    {"image": "images/1377.png", "gender": "male"},
    {"image": "images/1380.png", "gender": "female"},
    {"image": "images/1390.png", "gender": "male"},
]

print("🦴 PEDIATRIC BONE AGE PREDICTION - MULTIPLE TESTS")
print("=" * 70)

for i, test in enumerate(test_cases, 1):
    image_path = test["image"]
    gender = test["gender"]
    
    if not os.path.exists(image_path):
        print(f"\n❌ Test {i}: Image not found - {image_path}")
        continue
    
    print(f"\n📋 Test {i}/{len(test_cases)}")
    print(f"   Image: {image_path}")
    print(f"   Gender: {gender.upper()}")
    print("-" * 70)
    
    try:
        with open(image_path, "rb") as f:
            files = {"image": f}
            data = {"gender": gender}
            
            response = requests.post(
                "http://localhost:8000/predict",
                files=files,
                data=data,
                timeout=30
            )
        
        if response.status_code == 200:
            result = response.json()
            data = result['data']
            
            print(f"   ✅ SUCCESS")
            print(f"   Age Group: {data['age_group_label']}")
            print(f"   Age Range: {data['age_range_months'][0]}-{data['age_range_months'][1]} months")
            print(f"   🦴 Predicted Bone Age: {data['bone_age_months']} months ({data['bone_age_years']} years)")
        else:
            print(f"   ❌ Error: {response.status_code}")
            print(f"   {response.text}")
            
    except Exception as e:
        print(f"   ❌ Exception: {str(e)}")

print("\n" + "=" * 70)
print("✅ All tests completed!")
