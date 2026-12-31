import React, { useState } from "react";
import axios from "axios";

export default function App() {
  // Dropdown options based on your arrays
  const dropdownOptions = {
    gender: ['Female', 'Other', 'Male'],
    age_group: ['Adult', 'Teen', 'Senior'],
    height: ['Taller', 'Shorter', 'Medium'],
    body_type: ['Medium', 'Skinny', 'Fatty'],
    has_glasses: ['No', 'Yes'],
    hair_type: ['Straight', 'Wavy', 'Curly'],
    communication_style: ['Formal', 'Casual', 'Friendly', 'Direct'],
    sleep_pattern: ['Early Bird', 'Regular', 'Night Owl'],
    humor_level: ['1', '2', '3', '4', '5'],
    empathy_level: ['1', '2', '3', '4', '5'],
    risk_taking: ['1', '2', '3', '4', '5'],
    dressing_style: ['Formal', 'Casual', 'Trendy'],
    favorite_app: ['Twitter', 'Instagram', 'Reddit', 'LinkedIn', 'Facebook', 'Discord'],
    leadership: ['1', '2', '3', '4', '5'],
  };

  const [form, setForm] = useState({
    gender: "",
    age_group: "",
    height: "",
    body_type: "",
    has_glasses: "",
    hair_type: "",
    communication_style: "",
    sleep_pattern: "",
    humor_level: "",
    empathy_level: "",
    risk_taking: "",
    dressing_style: "",
    favorite_app: "",
    leadership: "",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("form");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setLoading(true);
    console.log("Submitted", form);
   
    try {
      const res = await fetch('https://persona-g4pi.onrender.com/predict_pesona', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      })
      if (!res.ok) {
        throw new Error(`Prediction request failed with status ${res.status}`);
      }
      const data = await res.json()
      console.log(data) 
      setResult(data)
      setActiveTab("result");
    } catch (error) {
      alert("Something went wrong!... Please try again...")
      console.log(error)
    } finally {
      setLoading(false);
    }
  };

  const isFormValid = () => {
    return Object.values(form).every(value => value !== "");
  };

  const getInputField = (key) => {
    if (dropdownOptions[key]) {
      return (
        <select
          name={key}
          value={form[key]}
          onChange={handleChange}
          className="border border-gray-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white shadow-sm"
        >
          <option value="">Select {key.replaceAll("_", " ")}</option>
          {dropdownOptions[key].map(option => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      );
    }

    return (
      <input
        type="text"
        name={key}
        value={form[key]}
        onChange={handleChange}
        placeholder={`Enter ${key.replaceAll("_", " ")}`}
        className="border border-gray-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 shadow-sm"
      />
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 flex flex-col items-center p-4 md:p-8">
      {/* Header */}
      <div className="text-center mb-8 md:mb-12">
        <div className="flex items-center justify-center mb-4">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-2xl mr-3">
            🔮
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Discover Your Inner Aura
          </h1>
        </div>
        <p className="text-gray-600 text-lg max-w-2xl">
          Uncover your unique personality archetype through advanced AI analysis
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="flex space-x-2 mb-8 bg-white/80 backdrop-blur-sm rounded-2xl p-2 shadow-lg">
        <button
          onClick={() => setActiveTab("form")}
          className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
            activeTab === "form" 
              ? "bg-purple-600 text-white shadow-lg shadow-purple-200" 
              : "text-gray-600 hover:text-purple-600 hover:bg-purple-50"
          }`}
        >
          📝 Your Profile
        </button>
        <button
          onClick={() => result && setActiveTab("result")}
          className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
            activeTab === "result" 
              ? "bg-green-600 text-white shadow-lg shadow-green-200" 
              : "text-gray-600 hover:text-green-600 hover:bg-green-50"
          } ${!result && "opacity-50 cursor-not-allowed"}`}
          disabled={!result}
        >
          🌟 Your Results
        </button>
      </div>

      <div className="w-full max-w-6xl flex flex-col lg:flex-row gap-8">
        {/* Form Section */}
        <div className={`bg-white/90 backdrop-blur-sm shadow-2xl rounded-3xl p-6 md:p-8 w-full lg:w-2/3 transition-all duration-500 ${activeTab !== "form" && "hidden lg:block lg:opacity-50"}`}>
          <div className="flex items-center mb-6">
            <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 mr-3">
              👤
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Personal Attributes</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.keys(form).map((key) => (
              <div key={key} className="flex flex-col group">
                <label className="text-sm font-semibold text-gray-700 mb-2 capitalize tracking-wide">
                  {key.replaceAll("_", " ")}
                  <span className="text-red-500 ml-1">*</span>
                </label>
                {getInputField(key)}
                {form[key] && (
                  <div className="h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mt-2 transform origin-left scale-x-100 transition-transform duration-300"></div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between">
            <div className="flex items-center text-sm text-gray-500">
              <div className={`w-3 h-3 rounded-full mr-2 ${isFormValid() ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
              {isFormValid() ? 'All fields completed!' : 'Complete all fields to continue'}
            </div>
            <button
              onClick={handleSubmit}
              disabled={!isFormValid() || loading}
              className={`px-8 py-4 rounded-2xl font-semibold text-white transition-all duration-300 transform hover:scale-105 ${
                isFormValid() && !loading
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 shadow-lg shadow-purple-200 hover:shadow-xl hover:shadow-purple-300'
                  : 'bg-gray-400 cursor-not-allowed'
              }`}
            >
              {loading ? (
                <div className="flex items-center">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Analyzing Your Aura...
                </div>
              ) : (
                "🔮 Discover My Persona"
              )}
            </button>
          </div>
        </div>

       {/* Results Section */}
{activeTab === "result" && result && (
  <div className="bg-white/90 backdrop-blur-sm shadow-2xl rounded-3xl p-6 md:p-8 w-full lg:w-1/2 animate-fade-in">
    <div className="flex items-center mb-6">
      <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mr-3">
        ✨
      </div>
      <h2 className="text-2xl font-bold text-gray-800">Your Aura Analysis</h2>
    </div>

    {/* Persona Card */}
    <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white mb-8 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold mb-2">Your Persona Type</h3>
          <h4 className="text-3xl font-bold">{result.overall_persona}</h4>
        </div>
        <div className="text-4xl">😎</div>
      </div>
    </div>

    {/* Personality Analysis */}
    <div className="mb-8">
      <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
        <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
        Your Personality Breakdown
      </h4>
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100">
        <div className="text-gray-700 leading-relaxed text-lg whitespace-pre-line">
          {result.content.split('\n').map((line, index) => (
            <p key={index} className="mb-4 last:mb-0">
              {line}
            </p>
          ))}
        </div>
      </div>
    </div>

      {/* Fun Footer Note */}
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-500 italic">
          Remember: Your aura is as unique as you are! ✨
        </p>
      </div>
    </div>
  )}

        {/* Placeholder for results on large screens */}
        {!result && activeTab === "form" && (
          <div className="hidden lg:block w-1/2 bg-white/50 backdrop-blur-sm rounded-3xl p-8 border-2 border-dashed border-gray-300">
            <div className="text-center text-gray-400 h-full flex flex-col items-center justify-center">
              <div className="text-6xl mb-4">🔮</div>
              <h3 className="text-xl font-semibold mb-2">Your Results Await</h3>
              <p className="text-gray-500">Complete the form to discover your unique personality archetype</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}