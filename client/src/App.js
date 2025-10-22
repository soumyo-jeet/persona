import React, { useState } from "react";
import axios from "axios";

export default function App() {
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

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setLoading(true);
    console.log("Submitted")
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 flex flex-col items-center p-6">
      <h1 className="text-4xl font-bold mb-6 text-purple-800 text-center">
        🔮 Discover Your Inner Aura
      </h1>

      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-3xl">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Enter Your Attributes</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {Object.keys(form).map((key) => (
            <div key={key} className="flex flex-col">
              <label className="text-sm font-medium text-gray-600 mb-1 capitalize">
                {key.replaceAll("_", " ")}
              </label>
              <input
                type="text"
                name={key}
                value={form[key]}
                onChange={handleChange}
                placeholder={`Enter ${key.replaceAll("_", " ")}`}
                className="border rounded-lg p-2 text-sm focus:ring-2 focus:ring-purple-400"
              />
            </div>
          ))}
        </div>

        <button
          onClick={handleSubmit}
          className="mt-6 w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-xl font-medium transition-all duration-300"
        >
          {loading ? "Predicting..." : "Predict Persona"}
        </button>
      </div>

      {result && (
        <div className="mt-8 w-full max-w-2xl bg-white p-6 rounded-2xl shadow-md">
          <h3 className="text-2xl font-semibold text-purple-700 mb-3">
            🌟 Predicted Persona: <span className="text-gray-800">{result.prediction}</span>
          </h3>

          <h4 className="text-lg font-medium text-gray-700 mb-2">Hidden Reasons:</h4>
          <div className="space-y-2">
            {result.top_features?.map((f, i) => (
              <div key={i} className="flex items-center justify-between">
                <span className="capitalize text-gray-600">{f.feature}</span>
                <div
                  className={`h-2 w-1/2 rounded-full ${
                    f.shap_value > 0 ? "bg-green-400" : "bg-red-300"
                  }`}
                  style={{
                    width: `${Math.min(Math.abs(f.shap_value) * 100, 100)}px`,
                  }}
                ></div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
