import {
  Upload,
  Scan,
  Brain,
  CheckCircle,
  ArrowRight,
  Activity,
} from "lucide-react";

function HowItWorks() {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            How It Works
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Understanding our bone age prediction process from image upload to
            clinical assessment
          </p>
        </div>

        {/* Process Steps */}
        <div className="space-y-8 mb-12">
          {/* Step 1 */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="flex-shrink-0">
                <div className="bg-blue-600 rounded-full w-20 h-20 flex items-center justify-center">
                  <Upload className="h-10 w-10 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Step 1: Upload X-Ray Image
                  </h2>
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                    Start
                  </span>
                </div>
                <p className="text-gray-700 text-lg mb-4">
                  Upload a clear hand and wrist X-ray image (left hand, PA view
                  is standard). Our system accepts common image formats (JPEG,
                  PNG, DICOM).
                </p>
                <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
                  <p className="text-blue-900 font-semibold mb-2">
                    Best Practices:
                  </p>
                  <ul className="text-blue-800 space-y-1 text-sm">
                    <li>• Use left hand PA (posteroanterior) view X-ray</li>
                    <li>• Ensure image is clear and properly exposed</li>
                    <li>• Include entire hand and wrist in the frame</li>
                    <li>• Avoid blurry or overexposed images</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Arrow */}
          <div className="flex justify-center">
            <ArrowRight className="h-8 w-8 text-gray-400" />
          </div>

          {/* Step 2 */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="flex-shrink-0">
                <div className="bg-purple-600 rounded-full w-20 h-20 flex items-center justify-center">
                  <Scan className="h-10 w-10 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Step 2: Select Patient Gender
                  </h2>
                </div>
                <p className="text-gray-700 text-lg mb-4">
                  Choose the patient's gender (Male or Female) as bone
                  maturation rates differ between genders. This information is
                  crucial for accurate prediction.
                </p>
                <div className="bg-purple-50 border-l-4 border-purple-600 p-4 rounded">
                  <p className="text-purple-900 font-semibold mb-2">
                    Why Gender Matters:
                  </p>
                  <p className="text-purple-800 text-sm">
                    Skeletal maturation follows different patterns and timelines
                    between males and females, especially during puberty. Our
                    model accounts for these biological differences to provide
                    gender-specific predictions.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Arrow */}
          <div className="flex justify-center">
            <ArrowRight className="h-8 w-8 text-gray-400" />
          </div>

          {/* Step 3 */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="flex-shrink-0">
                <div className="bg-green-600 rounded-full w-20 h-20 flex items-center justify-center">
                  <Brain className="h-10 w-10 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Step 3: AI Analysis
                  </h2>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                    Processing
                  </span>
                </div>
                <p className="text-gray-700 text-lg mb-4">
                  Our advanced deep learning model analyzes the X-ray image
                  using Vision Transformer and CNN architectures. The AI
                  examines ossification centers, growth plates, and bone
                  structure patterns.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-green-900 mb-2">
                      Analysis Factors:
                    </h4>
                    <ul className="text-green-800 text-sm space-y-1">
                      <li>• Epiphyseal fusion stages</li>
                      <li>• Carpal bone development</li>
                      <li>• Growth plate status</li>
                      <li>• Overall skeletal maturity</li>
                    </ul>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-green-900 mb-2">
                      Model Features:
                    </h4>
                    <ul className="text-green-800 text-sm space-y-1">
                      <li>• Multi-stage classification</li>
                      <li>• Age group specific models</li>
                      <li>• High accuracy predictions</li>
                      <li>• Processing time: &lt;3 seconds</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Arrow */}
          <div className="flex justify-center">
            <ArrowRight className="h-8 w-8 text-gray-400" />
          </div>

          {/* Step 4 */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="flex-shrink-0">
                <div className="bg-orange-600 rounded-full w-20 h-20 flex items-center justify-center">
                  <CheckCircle className="h-10 w-10 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Step 4: View Results
                  </h2>
                  <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-semibold">
                    Complete
                  </span>
                </div>
                <p className="text-gray-700 text-lg mb-4">
                  Receive comprehensive bone age assessment including predicted
                  age, age group classification, and reference ranges.
                </p>
                <div className="bg-orange-50 border-l-4 border-orange-600 p-4 rounded">
                  <p className="text-orange-900 font-semibold mb-2">
                    Results Include:
                  </p>
                  <ul className="text-orange-800 space-y-1 text-sm">
                    <li>• Predicted bone age (years and months)</li>
                    <li>
                      • Age group classification (Infant, Child, Pre-teen,
                      Adolescent)
                    </li>
                    <li>• Normal reference range for comparison</li>
                    <li>• Age category information</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Arrow */}
          <div className="flex justify-center">
            <ArrowRight className="h-8 w-8 text-gray-400" />
          </div>

          {/* Step 5 */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="flex-shrink-0">
                <div className="bg-indigo-600 rounded-full w-20 h-20 flex items-center justify-center">
                  <Activity className="h-10 w-10 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Step 5: Comparative Analysis
                  </h2>
                  <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-semibold">
                    Optional
                  </span>
                </div>
                <p className="text-gray-700 text-lg mb-4">
                  Enter the patient's actual chronological age to compare with
                  predicted bone age. Get detailed analysis of development
                  status (advanced, delayed, or normal).
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-green-50 p-4 rounded-lg border-2 border-green-200">
                    <p className="font-semibold text-green-900 text-center mb-2">
                      Normal
                    </p>
                    <p className="text-green-800 text-sm text-center">
                      Within ±6 months of chronological age
                    </p>
                  </div>
                  <div className="bg-orange-50 p-4 rounded-lg border-2 border-orange-200">
                    <p className="font-semibold text-orange-900 text-center mb-2">
                      Advanced
                    </p>
                    <p className="text-orange-800 text-sm text-center">
                      More than 6 months ahead
                    </p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg border-2 border-purple-200">
                    <p className="font-semibold text-purple-900 text-center mb-2">
                      Delayed
                    </p>
                    <p className="text-purple-800 text-sm text-center">
                      More than 6 months behind
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Details */}
        <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl shadow-xl p-8 text-white mb-8">
          <h2 className="text-3xl font-bold mb-6 text-center">
            Technical Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-400 mb-2">98%+</div>
              <p className="text-gray-300">Model Accuracy</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-400 mb-2">
                &lt;3s
              </div>
              <p className="text-gray-300">Processing Time</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-400 mb-2">
                10K+
              </div>
              <p className="text-gray-300">Training Images</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-gray-600 mb-6">
            Try our bone age prediction system with your X-ray images
          </p>
          <a
            href="/"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl"
          >
            <Activity className="h-6 w-6" />
            Start Prediction
          </a>
        </div>
      </div>
    </div>
  );
}

export default HowItWorks;
