"use client";
import { useState } from "react";

export default function DrugInteractionsPage() {
  const [form, setForm] = useState({
    currentMeds: "", newRx: "", allergies: "", age: "", gender: "Not specified",
    renalFunction: "Normal", hepaticFunction: "Normal",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.currentMeds.trim() && !form.newRx.trim()) return;
    setLoading(true); setError(""); setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-green-600 flex items-center justify-center text-xl">💊</div>
            <h1 className="text-3xl font-bold text-white">AI Drug Interaction Checker</h1>
          </div>
          <p className="text-gray-400 text-sm">
            Check drug-drug interactions, allergy cross-reactivity, and prescription safety — powered by clinical pharmacology knowledge.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-green-300 uppercase tracking-wider mb-1.5">Age</label>
                <input name="age" value={form.age} onChange={handleChange} placeholder="e.g., 65" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-green-300 uppercase tracking-wider mb-1.5">Gender</label>
                <select name="gender" value={form.gender} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500">
                  <option>Male</option><option>Female</option><option>Other</option><option>Not specified</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-green-300 uppercase tracking-wider mb-1.5">Renal Function</label>
                <select name="renalFunction" value={form.renalFunction} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500">
                  <option>Normal</option><option>Mild CKD (eGFR 60-90)</option><option>Moderate CKD (eGFR 30-60)</option><option>Severe CKD (eGFR &lt;30)</option><option>ESRD / Dialysis</option><option>Not specified</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-green-300 uppercase tracking-wider mb-1.5">Known Allergies</label>
              <input name="allergies" value={form.allergies} onChange={handleChange} placeholder="e.g., Penicillin, Sulfa drugs, NSAIDs" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-green-300 uppercase tracking-wider mb-1.5">Hepatic Function</label>
              <select name="hepaticFunction" value={form.hepaticFunction} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500">
                <option>Normal</option><option>Mild impairment</option><option>Moderate impairment</option><option>Severe impairment / cirrhosis</option><option>Not specified</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-green-300 uppercase tracking-wider mb-1.5">Current Medications *</label>
              <textarea name="currentMeds" value={form.currentMeds} onChange={handleChange} placeholder="List all current medications with doses&#10;e.g., Warfarin 5mg daily, Lisinopril 10mg daily, Metformin 500mg BID..." rows={4} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 resize-none" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-green-300 uppercase tracking-wider mb-1.5">New Prescription / Proposed Drug *</label>
              <textarea name="newRx" value={form.newRx} onChange={handleChange} placeholder="e.g., Amiodarone 200mg BID, Fluconazole 150mg single dose..." rows={3} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 resize-none" />
            </div>

            <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 shadow-lg shadow-green-900/40 text-sm">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                  Checking Interactions...
                </span>
              ) : "Check Drug Interactions"}
            </button>
            {error && <div className="bg-red-900/30 border border-red-700 rounded-xl px-4 py-3 text-red-300 text-sm">{error}</div>}
          </form>

          <div>
            {result ? (
              <div className="bg-gray-900 border border-green-700/50 rounded-2xl overflow-hidden shadow-xl shadow-green-900/10">
                <div className="bg-green-900/40 px-5 py-3 border-b border-green-700/30 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-400"></div>
                  <span className="text-green-200 text-xs font-semibold uppercase tracking-wider">Interaction Report</span>
                </div>
                <div className="p-5 text-sm text-gray-200 whitespace-pre-wrap leading-relaxed font-mono overflow-y-auto max-h-[600px]">
                  {result}
                </div>
              </div>
            ) : (
              <div className="bg-gray-900/60 border-2 border-dashed border-gray-700 rounded-2xl h-96 flex flex-col items-center justify-center gap-3 text-gray-500">
                <div className="text-4xl">💊</div>
                <p className="text-sm">Your interaction report will appear here</p>
                <p className="text-xs">Enter medications to check for interactions</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
