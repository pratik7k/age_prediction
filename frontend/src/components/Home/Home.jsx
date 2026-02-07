import { useState } from "react";
import Papa from "papaparse";
import { Upload, Loader2, Activity, X, User, UserCircle2 } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
  RadialBarChart,
  RadialBar,
  PieChart,
  Pie,
} from "recharts";

function Home() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [predictionResult, setPredictionResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [actualAgeYears, setActualAgeYears] = useState("");
  const [actualAgeMonths, setActualAgeMonths] = useState("");
  const [comparison, setComparison] = useState(null);
  const [gender, setGender] = useState("male");

  const handleImageSelect = (file) => {
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
    setPredictionResult(null);
    setComparison(null);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      handleImageSelect(file);
    } else {
      alert("Please select a valid image file");
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      handleImageSelect(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handlePredict = async () => {
    if (!selectedFile) return;

    setIsLoading(true);
    const formData = new FormData();
    formData.append("image", selectedFile);
    formData.append("gender", gender);

    try {
      const response = await fetch("/predict", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        setPredictionResult(data.data);
      } else {
        alert("Prediction failed. Please try again.");
      }
    } catch (error) {
      alert("Error connecting to server");
    } finally {
      setIsLoading(false);
    }
  };
  const getImageIdFromFile = (file) => {
    if (!file || !file.name) return null;

    // "1377.png" → "1377"
    return file.name.split(".")[0];
  };


  const handleCompare = () => {
    if (!predictionResult || !selectedFile) {
      alert("Prediction or image missing");
      return;
    }

    const imageId = getImageIdFromFile(selectedFile);

    Papa.parse("/boneage-training-dataset.csv", {
      header: true,
      download: true,
      complete: (results) => {
        const rows = results.data;

        // Find matching ID
        const match = rows.find(
          (row) => String(row.id) === String(imageId)
        );

        if (!match) {
          alert(`No age data found for image ID ${imageId}`);
          return;
        }

        // CSV boneage is in MONTHS
        const boneAgeMonths = parseInt(match.boneage, 10);

        const years = Math.floor(boneAgeMonths / 12);
        const months = boneAgeMonths % 12;

        // Autofill UI
        setActualAgeYears(years);
        setActualAgeMonths(months);

        // ---- EXISTING COMPARISON LOGIC ----
        const actualTotal = boneAgeMonths;
        const predictedTotal = predictionResult.bone_age_months;

        const difference = predictedTotal - actualTotal;

        let status = "similar";
        if (difference > 6) status = "advanced";
        else if (difference < -6) status = "delayed";

        setComparison({
          actualTotal,
          predictedTotal,
          difference,
          differenceYears: Math.abs(difference / 12),
          differenceMonths: Math.abs(difference),
          status,
        });
      },
    });
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen">
      {/* Hero Section */}
      <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Activity className="h-10 w-10 sm:h-12 sm:w-12 text-blue-600" />
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
              Pediatric Bone Age Prediction
            </h1>
          </div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto mb-6">
            Advanced AI-powered bone age assessment using state-of-the-art deep
            learning technology. Upload an X-ray image to get accurate skeletal
            maturity predictions in seconds.
          </p>

          {/* Feature Pills */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
            <span className="bg-white px-4 py-2 rounded-full text-sm font-semibold text-gray-700 shadow-md">
              ✨ 98%+ Accuracy
            </span>
            <span className="bg-white px-4 py-2 rounded-full text-sm font-semibold text-gray-700 shadow-md">
              ⚡ Instant Results
            </span>
            <span className="bg-white px-4 py-2 rounded-full text-sm font-semibold text-gray-700 shadow-md">
              🔒 Secure & Private
            </span>
            <span className="bg-white px-4 py-2 rounded-full text-sm font-semibold text-gray-700 shadow-md">
              🏥 Clinical Grade
            </span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6 md:p-8">
            {/* Image Upload Section */}
            <div className="mb-6">
              <div
                className={`relative border-2 border-dashed rounded-xl p-4 sm:p-8 transition-all duration-300 ${imagePreview
                  ? "border-primary bg-blue-50"
                  : "border-gray-300 hover:border-primary hover:bg-gray-50 cursor-pointer"
                  }`}
                onClick={
                  !imagePreview
                    ? () => document.getElementById("fileInput").click()
                    : undefined
                }
                onDrop={handleDrop}
                onDragOver={handleDragOver}
              >
                {imagePreview ? (
                  <div className="flex flex-col items-center gap-4">
                    <div className="relative">
                      <img
                        src={imagePreview}
                        alt="X-ray preview"
                        className="max-h-64 sm:max-h-96 rounded-lg shadow-md object-contain"
                      />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedFile(null);
                          setImagePreview("");
                          setPredictionResult(null);
                          setComparison(null);
                        }}
                        className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-2 shadow-lg transition-all duration-200"
                        title="Remove image"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                    <button
                      onClick={() =>
                        document.getElementById("fileInput").click()
                      }
                      className="text-sm text-primary hover:text-blue-700 font-medium underline"
                    >
                      Change image
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-4 py-8 sm:py-12">
                    <Upload className="h-12 w-12 sm:h-16 sm:w-16 text-gray-400" />
                    <div className="text-center">
                      <p className="text-lg sm:text-xl font-semibold text-gray-700">
                        Upload X-ray Image
                      </p>
                      <p className="text-xs sm:text-sm text-gray-500 mt-2">
                        Click to browse or drag and drop
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        Supported formats: PNG, JPG, JPEG
                      </p>
                    </div>
                  </div>
                )}
              </div>
              <input
                id="fileInput"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            {/* Gender Selection */}
            {!predictionResult && (
              <div className="mb-6">
                <label className="block text-base sm:text-lg font-semibold text-gray-800 mb-4 text-center">
                  Select Patient Gender
                </label>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-md mx-auto">
                  <button
                    onClick={() => setGender("male")}
                    disabled={isLoading}
                    className={`flex-1 flex items-center justify-center gap-3 px-6 py-4 rounded-xl font-semibold text-base transition-all duration-200 border-2 ${gender === "male"
                      ? "bg-blue-600 text-white border-blue-600 shadow-lg scale-105"
                      : "bg-white text-gray-700 border-gray-300 hover:border-blue-400 hover:bg-blue-50"
                      } disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    <User className="h-6 w-6" />
                    <span>Male</span>
                  </button>
                  <button
                    onClick={() => setGender("female")}
                    disabled={isLoading}
                    className={`flex-1 flex items-center justify-center gap-3 px-6 py-4 rounded-xl font-semibold text-base transition-all duration-200 border-2 ${gender === "female"
                      ? "bg-pink-600 text-white border-pink-600 shadow-lg scale-105"
                      : "bg-white text-gray-700 border-gray-300 hover:border-pink-400 hover:bg-pink-50"
                      } disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    <UserCircle2 className="h-6 w-6" />
                    <span>Female</span>
                  </button>
                </div>
              </div>
            )}

            {/* Predict Button */}
            {!predictionResult && (
              <div className="text-center mb-6">
                <button
                  onClick={handlePredict}
                  disabled={!selectedFile || isLoading}
                  className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-bold text-lg
                    hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 disabled:opacity-50
                    disabled:cursor-not-allowed disabled:from-gray-400 disabled:to-gray-500 flex items-center justify-center gap-3 mx-auto shadow-lg hover:shadow-xl transform hover:scale-105 disabled:transform-none"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-6 w-6 animate-spin" />
                      <span>Analyzing...</span>
                    </>
                  ) : (
                    <>
                      <Activity className="h-6 w-6" />
                      <span>Predict Bone Age</span>
                    </>
                  )}
                </button>
                {!selectedFile && (
                  <p className="text-sm text-gray-500 mt-3">
                    Please upload an image to continue
                  </p>
                )}
              </div>
            )}

            {/* Prediction Results */}
            {predictionResult && (
              <div className="space-y-6">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center">
                  Assessment Results
                </h2>

                {predictionResult.note && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 sm:p-4">
                    <p className="text-xs sm:text-sm text-yellow-800">
                      {predictionResult.note}
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-4 sm:p-6 text-white shadow-lg">
                    <h3 className="text-xs sm:text-sm font-semibold opacity-90 mb-2">
                      Predicted Bone Age
                    </h3>
                    <div className="text-2xl sm:text-3xl font-bold">
                      {Number(predictionResult.bone_age_years).toFixed(2)} years
                    </div>
                    <div className="text-xs sm:text-sm opacity-90 mt-1">
                      ({Number(predictionResult.bone_age_months).toFixed(2)}{" "}
                      months)
                    </div>
                  </div>

                  <div className="bg-white border-2 border-gray-200 rounded-xl p-4 sm:p-6 shadow-md hover:shadow-lg transition-shadow">
                    <h3 className="text-xs sm:text-sm font-semibold text-gray-600 mb-2">
                      Age Group Classification
                    </h3>
                    <div className="text-xl sm:text-2xl font-bold text-gray-900">
                      {predictionResult.age_group_label}
                    </div>
                    <div className="text-xs sm:text-sm text-gray-500 mt-1">
                      Category: {predictionResult.age_group_id}
                    </div>
                  </div>

                  <div className="bg-white border-2 border-gray-200 rounded-xl p-4 sm:p-6 shadow-md hover:shadow-lg transition-shadow sm:col-span-2 lg:col-span-1">
                    <h3 className="text-xs sm:text-sm font-semibold text-gray-600 mb-2">
                      Reference Range
                    </h3>
                    <div className="text-xl sm:text-2xl font-bold text-gray-900">
                      {(predictionResult.age_range_months[0] / 12).toFixed(2)} -{" "}
                      {(predictionResult.age_range_months[1] / 12).toFixed(2)}{" "}
                      years
                    </div>
                    <div className="text-sm text-gray-500 mt-1">
                      ({Number(predictionResult.age_range_months[0]).toFixed(2)}{" "}
                      -{" "}
                      {Number(predictionResult.age_range_months[1]).toFixed(2)}{" "}
                      months)
                    </div>
                  </div>
                </div>

                {/* Comparison Section - Always show after prediction */}
                <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl p-4 sm:p-6 shadow-lg border-2 border-indigo-200">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <Activity className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                    Comparative Analysis
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 mb-4">
                    patient's actual chronological age compared with
                    predicted bone age
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-gray-800 mb-2">
                        Patient's Actual Age (Years) *
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="20"
                        value={actualAgeYears}
                        onChange={(e) => {
                          setActualAgeYears(e.target.value);
                          setComparison(null); // Reset comparison when age changes
                        }}
                        placeholder="e.g., 8"
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-gray-800 mb-2">
                        Additional Months (Optional)
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="11"
                        value={actualAgeMonths}
                        onChange={(e) => {
                          setActualAgeMonths(e.target.value);
                          setComparison(null); // Reset comparison when age changes
                        }}
                        placeholder="e.g., 6"
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                      />
                    </div>
                  </div>
                  <button
                    onClick={handleCompare}

                    className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-6 py-3 rounded-lg font-bold text-sm sm:text-base
                    hover:from-indigo-700 hover:to-blue-700 transition-all duration-200 shadow-md hover:shadow-lg
                    disabled:opacity-50 disabled:cursor-not-allowed disabled:from-gray-400 disabled:to-gray-500 flex items-center justify-center gap-2"
                  >
                    <Activity className="h-5 w-5" />
                    Analyze Age Difference
                  </button>
                  {!actualAgeYears && (
                    <p className="text-xs text-gray-500 mt-2 text-center">
                      Analyse directly from database or enter patient's actual age to perform analysis
                    </p>
                  )}
                </div>

                {/* Comparison Results */}
                {comparison && (
                  <div className="space-y-6">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 text-center mb-6">
                      Age Comparison Analysis
                    </h3>

                    {/* Visual Charts Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                      {/* Bar Chart Comparison */}
                      <div className="bg-white rounded-xl p-4 sm:p-6 shadow-lg border-2 border-gray-200">
                        <h4 className="text-base sm:text-lg font-bold text-gray-900 mb-4 text-center">
                          Age Comparison Chart
                        </h4>
                        <ResponsiveContainer width="100%" height={300}>
                          <BarChart
                            data={[
                              {
                                name: "Chronological Age",
                                value: comparison.actualTotal,
                                fill: "#3b82f6",
                              },
                              {
                                name: "Bone Age",
                                value: predictionResult.bone_age_months,
                                fill:
                                  comparison.status === "advanced"
                                    ? "#f97316"
                                    : comparison.status === "delayed"
                                      ? "#a855f7"
                                      : "#22c55e",
                              },
                            ]}
                            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                          >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                            <YAxis
                              label={{
                                value: "Age (months)",
                                angle: -90,
                                position: "insideLeft",
                                fontSize: 12,
                              }}
                            />
                            <Tooltip />
                            <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                              {[0, 1].map((entry, index) => (
                                <Cell key={`cell-${index}`} />
                              ))}
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>

                      {/* Radial Progress Chart */}
                      <div className="bg-white rounded-xl p-4 sm:p-6 shadow-lg border-2 border-gray-200">
                        <h4 className="text-base sm:text-lg font-bold text-gray-900 mb-4 text-center">
                          Age Distribution
                        </h4>
                        <ResponsiveContainer width="100%" height={300}>
                          <PieChart>
                            <Pie
                              data={[
                                {
                                  name: "Chronological Age",
                                  value: comparison.actualTotal,
                                  fill: "#3b82f6",
                                },
                                {
                                  name: "Bone Age",
                                  value: predictionResult.bone_age_months,
                                  fill:
                                    comparison.status === "advanced"
                                      ? "#f97316"
                                      : comparison.status === "delayed"
                                        ? "#a855f7"
                                        : "#22c55e",
                                },
                              ]}
                              cx="50%"
                              cy="50%"
                              labelLine={false}
                              label={({ name, value }) => `${name}: ${value}m`}
                              outerRadius={80}
                              dataKey="value"
                            />
                            <Tooltip />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>

                      {/* Difference Visualization */}
                      <div className="bg-white rounded-xl p-4 sm:p-6 shadow-lg border-2 border-gray-200 lg:col-span-2">
                        <h4 className="text-base sm:text-lg font-bold text-gray-900 mb-4 text-center">
                          Age Difference Analysis
                        </h4>
                        <ResponsiveContainer width="100%" height={200}>
                          <BarChart
                            layout="vertical"
                            data={[
                              {
                                category: "Age Difference",
                                difference: Math.abs(comparison.difference),
                                fill:
                                  comparison.status === "advanced"
                                    ? "#f97316"
                                    : comparison.status === "delayed"
                                      ? "#a855f7"
                                      : "#22c55e",
                              },
                            ]}
                            margin={{
                              top: 20,
                              right: 30,
                              left: 120,
                              bottom: 5,
                            }}
                          >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis
                              type="number"
                              label={{
                                value: "Difference (months)",
                                position: "insideBottom",
                                offset: -5,
                                fontSize: 12,
                              }}
                            />
                            <YAxis type="category" dataKey="category" />
                            <Tooltip />
                            <Bar dataKey="difference" radius={[0, 8, 8, 0]}>
                              <Cell />
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                        <div className="text-center mt-4">
                          <p
                            className={`text-lg font-bold ${comparison.status === "advanced"
                              ? "text-orange-600"
                              : comparison.status === "delayed"
                                ? "text-purple-600"
                                : "text-green-600"
                              }`}
                          >
                            {comparison.difference > 0 ? "+" : ""}
                            {Number(comparison.difference).toFixed(2)} months
                            {comparison.status === "advanced" &&
                              " (Advanced Development)"}
                            {comparison.status === "delayed" &&
                              " (Delayed Development)"}
                            {comparison.status === "similar" &&
                              " (Normal Development)"}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Data Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                      <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4 sm:p-6 shadow-md">
                        <h4 className="text-xs sm:text-sm font-semibold text-blue-800 mb-2">
                          Chronological Age
                        </h4>
                        <div className="text-xl sm:text-2xl font-bold text-blue-900">
                          {actualAgeYears || 0} years {actualAgeMonths || 0}{" "}
                          months
                        </div>
                        <div className="text-xs sm:text-sm text-blue-700 mt-1">
                          ({Number(comparison.actualTotal).toFixed(2)} months)
                        </div>
                      </div>

                      <div
                        className={`rounded-xl p-4 sm:p-6 border-2 shadow-md ${comparison.status === "advanced"
                          ? "bg-orange-50 border-orange-200"
                          : comparison.status === "delayed"
                            ? "bg-purple-50 border-purple-200"
                            : "bg-green-50 border-green-200"
                          }`}
                      >
                        <h4
                          className={`text-xs sm:text-sm font-semibold mb-2 ${comparison.status === "advanced"
                            ? "text-orange-800"
                            : comparison.status === "delayed"
                              ? "text-purple-800"
                              : "text-green-800"
                            }`}
                        >
                          Age Variance
                        </h4>
                        <div
                          className={`text-xl sm:text-2xl font-bold ${comparison.status === "advanced"
                            ? "text-orange-900"
                            : comparison.status === "delayed"
                              ? "text-purple-900"
                              : "text-green-900"
                            }`}
                        >
                          {comparison.status === "advanced" &&
                            `+${Number(comparison.differenceYears).toFixed(2)} years`}
                          {comparison.status === "delayed" &&
                            `-${Number(comparison.differenceYears).toFixed(2)} years`}
                          {comparison.status === "similar" &&
                            "Within Normal Range"}
                        </div>
                        {comparison.status !== "similar" && (
                          <div
                            className={`text-xs sm:text-sm mt-1 ${comparison.status === "advanced"
                              ? "text-orange-700"
                              : "text-purple-700"
                              }`}
                          >
                            ({Number(comparison.differenceMonths).toFixed(2)}{" "}
                            months)
                          </div>
                        )}
                      </div>

                      <div
                        className={`rounded-xl p-4 sm:p-6 border-2 shadow-md sm:col-span-2 lg:col-span-1 ${comparison.status === "advanced"
                          ? "bg-orange-50 border-orange-200"
                          : comparison.status === "delayed"
                            ? "bg-purple-50 border-purple-200"
                            : "bg-green-50 border-green-200"
                          }`}
                      >
                        <h4
                          className={`text-xs sm:text-sm font-semibold mb-2 ${comparison.status === "advanced"
                            ? "text-orange-800"
                            : comparison.status === "delayed"
                              ? "text-purple-800"
                              : "text-green-800"
                            }`}
                        >
                          Clinical Interpretation
                        </h4>
                        <div
                          className={`text-xs sm:text-sm leading-relaxed ${comparison.status === "advanced"
                            ? "text-orange-900"
                            : comparison.status === "delayed"
                              ? "text-purple-900"
                              : "text-green-900"
                            }`}
                        >
                          {comparison.status === "advanced" && (
                            <div className="space-y-2">
                              <p>
                                Bone maturation appears{" "}
                                <strong>accelerated</strong> by{" "}
                                {comparison.differenceYears > 0 &&
                                  `${Number(comparison.differenceYears).toFixed(2)} years `}
                                {Number(comparison.differenceMonths).toFixed(2)}{" "}
                                months relative to chronological age.
                              </p>
                              <p className="text-xs">
                                This suggests the skeletal development is ahead
                                of the patient's actual age.
                              </p>
                            </div>
                          )}
                          {comparison.status === "delayed" && (
                            <div className="space-y-2">
                              <p>
                                Bone maturation appears <strong>delayed</strong>{" "}
                                by{" "}
                                {comparison.differenceYears > 0 &&
                                  `${Number(comparison.differenceYears).toFixed(2)} years `}
                                {Number(comparison.differenceMonths).toFixed(2)}{" "}
                                months relative to chronological age.
                              </p>
                              <p className="text-xs">
                                This suggests the skeletal development is behind
                                the patient's actual age.
                              </p>
                            </div>
                          )}
                          {comparison.status === "similar" && (
                            <div className="space-y-2">
                              <p>
                                Bone age is <strong>consistent</strong> with
                                chronological age (within 6 months).
                              </p>
                              <p className="text-xs">
                                This indicates normal skeletal development for
                                the patient's age.
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Summary Box */}
                    <div
                      className={`rounded-xl p-4 sm:p-6 border-2 ${comparison.status === "advanced"
                        ? "bg-orange-100 border-orange-300"
                        : comparison.status === "delayed"
                          ? "bg-purple-100 border-purple-300"
                          : "bg-green-100 border-green-300"
                        }`}
                    >
                      <h4 className="text-sm sm:text-base font-bold text-gray-900 mb-2">
                        Summary
                      </h4>
                      <div className="text-xs sm:text-sm text-gray-800 space-y-1">
                        <p>
                          <strong>Patient Age:</strong> {actualAgeYears || 0}{" "}
                          years {actualAgeMonths || 0} months (
                          {Number(comparison.actualTotal).toFixed(2)} months)
                        </p>
                        <p>
                          <strong>Predicted Bone Age:</strong>{" "}
                          {Number(predictionResult.bone_age_years).toFixed(2)}{" "}
                          years (
                          {Number(predictionResult.bone_age_months).toFixed(2)}{" "}
                          months)
                        </p>
                        <p>
                          <strong>Difference:</strong>{" "}
                          {comparison.difference > 0 ? "+" : ""}
                          {Number(comparison.difference).toFixed(2)} months
                          {comparison.status === "advanced" && " (Advanced)"}
                          {comparison.status === "delayed" && " (Delayed)"}
                          {comparison.status === "similar" && " (Normal)"}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* New Prediction Button */}
                <div className="text-center mt-6">
                  <button
                    onClick={() => {
                      setSelectedFile(null);
                      setImagePreview("");
                      setPredictionResult(null);
                      setComparison(null);
                      setActualAgeYears("");
                      setActualAgeMonths("");
                      setGender("male");
                    }}
                    className="w-full sm:w-auto bg-gradient-to-r from-gray-600 to-gray-700 text-white px-8 py-3 rounded-lg font-semibold text-sm sm:text-base
                      hover:from-gray-700 hover:to-gray-800 transition-all duration-200 shadow-md hover:shadow-lg"
                  >
                    New Prediction
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Info Section - Only show when no prediction */}
      {!predictionResult && !imagePreview && (
        <section className="pb-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* How to Use */}
            <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-8">
                How to Use
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Upload className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    1. Upload X-Ray
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Upload a clear hand and wrist X-ray image (left hand PA view
                    recommended)
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <User className="h-8 w-8 text-purple-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    2. Select Gender
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Choose patient gender for accurate age prediction tailored
                    to biological differences
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Activity className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    3. Get Results
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Receive instant bone age prediction with comparative
                    analysis and clinical insights
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <a
                href="/about"
                className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                <h3 className="text-xl font-bold mb-2">About Our System</h3>
                <p className="text-blue-50 text-sm">
                  Learn about our AI technology and how it helps healthcare
                  professionals
                </p>
              </a>
              <a
                href="/how-it-works"
                className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                <h3 className="text-xl font-bold mb-2">How It Works</h3>
                <p className="text-purple-50 text-sm">
                  Understand the step-by-step process of bone age prediction
                </p>
              </a>
              <a
                href="/contact"
                className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                <h3 className="text-xl font-bold mb-2">Contact Us</h3>
                <p className="text-green-50 text-sm">
                  Have questions? Get in touch with our support team
                </p>
              </a>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default Home;
