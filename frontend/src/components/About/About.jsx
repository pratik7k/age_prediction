import { Activity, Target, Award, Users, Shield, Zap } from "lucide-react";

function About() {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            About Bone Age Prediction
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Advanced AI-powered pediatric bone age assessment using
            state-of-the-art deep learning technology
          </p>
        </div>

        {/* Mission Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Target className="h-10 w-10 text-blue-600" />
            <h2 className="text-3xl font-bold text-gray-900">Our Mission</h2>
          </div>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            We are dedicated to revolutionizing pediatric healthcare through
            cutting-edge artificial intelligence. Our bone age prediction system
            assists healthcare professionals in accurately assessing skeletal
            maturity, enabling better diagnosis and treatment planning for
            children's growth and development.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            By combining advanced deep learning algorithms with medical
            expertise, we aim to provide fast, accurate, and consistent bone age
            assessments that support clinical decision-making while reducing the
            burden on radiologists.
          </p>
        </div>

        {/* Key Features */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                <Activity className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                AI-Powered Analysis
              </h3>
              <p className="text-gray-600">
                Utilizes advanced Convolutional Neural Networks (CNN) and Vision
                Transformer models trained on thousands of pediatric X-ray
                images for accurate predictions.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                <Zap className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Instant Results
              </h3>
              <p className="text-gray-600">
                Get bone age assessments in seconds, significantly reducing the
                time required compared to traditional manual evaluation methods.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                <Award className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                High Accuracy
              </h3>
              <p className="text-gray-600">
                Trained on extensive datasets with validated ground truth, our
                model delivers predictions with clinical-grade accuracy and
                reliability.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                <Shield className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Secure & Private
              </h3>
              <p className="text-gray-600">
                All images are processed securely and are not stored
                permanently, ensuring patient privacy and compliance with
                healthcare data regulations.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-pink-100 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                <Users className="h-8 w-8 text-pink-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Clinical Support
              </h3>
              <p className="text-gray-600">
                Designed to assist healthcare professionals in their diagnostic
                workflow, providing valuable insights for treatment planning.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-indigo-100 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                <Target className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Age Classification
              </h3>
              <p className="text-gray-600">
                Provides detailed age group classification and reference ranges
                to help understand developmental stages and growth patterns.
              </p>
            </div>
          </div>
        </div>

        {/* Technology Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl shadow-xl p-8 text-white mb-8">
          <h2 className="text-3xl font-bold mb-6 text-center">
            Our Technology
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-3">
                Deep Learning Architecture
              </h3>
              <ul className="space-y-2 text-blue-50">
                <li>• Vision Transformer (ViT) models</li>
                <li>• Convolutional Neural Networks (CNN)</li>
                <li>• Multi-stage age group classification</li>
                <li>• Transfer learning from medical datasets</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">Development Stack</h3>
              <ul className="space-y-2 text-blue-50">
                <li>• PyTorch for model training</li>
                <li>• FastAPI for backend services</li>
                <li>• React for intuitive user interface</li>
                <li>• Modern cloud infrastructure</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Clinical Notice */}
        <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6 shadow-md">
          <h3 className="text-xl font-bold text-yellow-900 mb-3">
            Important Clinical Notice
          </h3>
          <p className="text-yellow-800 leading-relaxed">
            This AI-assisted bone age assessment tool is intended for use by
            qualified healthcare professionals only. Results should be
            interpreted in conjunction with clinical history, physical
            examination, and other diagnostic findings. This system does not
            replace professional medical judgment and should be used as a
            supplementary diagnostic aid.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
