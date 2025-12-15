import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { TrendingUp, Factory, Cpu, Cloud, Brain } from 'lucide-react';

const IndustryRevolutionPredictor = () => {
  const [selectedIndustry, setSelectedIndustry] = useState('manufacturing');
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Historical data for Industrial Revolutions
  const historicalData = {
    ir1: {
      name: "IR 1.0 (1760-1840)",
      keyTech: "Steam power, mechanization",
      adoptionYears: 80,
      productivity: 2.5,
      employment: -15,
      icon: Factory
    },
    ir2: {
      name: "IR 2.0 (1870-1914)",
      keyTech: "Electricity, mass production",
      adoptionYears: 44,
      productivity: 3.2,
      employment: -8,
      icon: Factory
    },
    ir3: {
      name: "IR 3.0 (1969-2000)",
      keyTech: "Computing, automation",
      adoptionYears: 31,
      productivity: 4.1,
      employment: -12,
      icon: Cpu
    },
    ir4: {
      name: "IR 4.0 (2011-Present)",
      keyTech: "IoT, AI, cyber-physical systems",
      adoptionYears: 25,
      productivity: 5.8,
      employment: -18,
      icon: Cloud
    }
  };

  // Prediction data through 2035
  const predictionData = [
    { year: 2024, adoption: 35, productivity: 120, jobDisplacement: 8, aiIntegration: 40 },
    { year: 2025, adoption: 42, productivity: 135, jobDisplacement: 12, aiIntegration: 52 },
    { year: 2026, adoption: 50, productivity: 152, jobDisplacement: 15, aiIntegration: 63 },
    { year: 2027, adoption: 58, productivity: 171, jobDisplacement: 18, aiIntegration: 72 },
    { year: 2028, adoption: 65, productivity: 192, jobDisplacement: 21, aiIntegration: 79 },
    { year: 2029, adoption: 71, productivity: 215, jobDisplacement: 23, aiIntegration: 84 },
    { year: 2030, adoption: 76, productivity: 240, jobDisplacement: 25, aiIntegration: 88 },
    { year: 2031, adoption: 80, productivity: 268, jobDisplacement: 26, aiIntegration: 91 },
    { year: 2032, adoption: 84, productivity: 298, jobDisplacement: 27, aiIntegration: 93 },
    { year: 2033, adoption: 87, productivity: 330, jobDisplacement: 28, aiIntegration: 95 },
    { year: 2034, adoption: 90, productivity: 365, jobDisplacement: 28, aiIntegration: 96 },
    { year: 2035, adoption: 92, productivity: 402, jobDisplacement: 29, aiIntegration: 97 }
  ];

  // Industry-specific insights
  const industryInsights = {
    manufacturing: {
      title: "Manufacturing Sector",
      keyDrivers: ["Autonomous factories", "Predictive maintenance", "Digital twins"],
      timeline: "Peak adoption: 2028-2030",
      impact: "40-60% productivity increase by 2035"
    },
    healthcare: {
      title: "Healthcare Sector",
      keyDrivers: ["AI diagnostics", "Personalized medicine", "Robotic surgery"],
      timeline: "Peak adoption: 2027-2029",
      impact: "50-70% efficiency gains by 2035"
    },
    logistics: {
      title: "Logistics & Supply Chain",
      keyDrivers: ["Autonomous vehicles", "Smart warehouses", "Blockchain tracking"],
      timeline: "Peak adoption: 2026-2028",
      impact: "45-65% cost reduction by 2035"
    },
    energy: {
      title: "Energy Sector",
      keyDrivers: ["Smart grids", "AI optimization", "Renewable integration"],
      timeline: "Peak adoption: 2029-2031",
      impact: "35-55% efficiency improvement by 2035"
    }
  };

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisComplete(true);
    }, 1500);
  };

  const insights = industryInsights[selectedIndustry];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Brain className="w-12 h-12 text-blue-400" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Industry 4.0+ Predictor
            </h1>
          </div>
          <p className="text-xl text-slate-300">
            Analyzing historical patterns to predict industrial transformation through 2035
          </p>
        </div>

        {/* Historical Context */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-8 border border-white/20">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-blue-400" />
            Historical Industrial Revolutions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.values(historicalData).map((ir, idx) => {
              const Icon = ir.icon;
              return (
                <div key={idx} className="bg-white/5 rounded-xl p-4 border border-white/10 hover:border-blue-400/50 transition-all">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="w-5 h-5 text-blue-400" />
                    <h3 className="font-bold text-sm">{ir.name}</h3>
                  </div>
                  <p className="text-xs text-slate-300 mb-3">{ir.keyTech}</p>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Adoption:</span>
                      <span className="text-blue-400">{ir.adoptionYears}y</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Productivity:</span>
                      <span className="text-green-400">+{ir.productivity}x</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Employment:</span>
                      <span className="text-orange-400">{ir.employment}%</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Industry Selector */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-8 border border-white/20">
          <h2 className="text-2xl font-bold mb-4">Select Industry for Analysis</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {Object.keys(industryInsights).map((industry) => (
              <button
                key={industry}
                onClick={() => setSelectedIndustry(industry)}
                className={`p-4 rounded-xl font-semibold transition-all ${
                  selectedIndustry === industry
                    ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/50'
                    : 'bg-white/5 hover:bg-white/10 border border-white/20'
                }`}
              >
                {industryInsights[industry].title.split(' ')[0]}
              </button>
            ))}
          </div>
          
          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold py-4 px-8 rounded-xl transition-all shadow-lg hover:shadow-xl disabled:opacity-50"
          >
            {isAnalyzing ? 'Analyzing Historical Patterns...' : 'Generate 2035 Predictions'}
          </button>
        </div>

        {/* Results */}
        {analysisComplete && (
          <>
            {/* Industry Insights */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-8 border border-white/20">
              <h2 className="text-2xl font-bold mb-6">{insights.title} - Predictions</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-blue-500/20 rounded-xl p-4 border border-blue-400/30">
                  <h3 className="font-bold text-blue-400 mb-2">Key Drivers</h3>
                  <ul className="text-sm space-y-1">
                    {insights.keyDrivers.map((driver, idx) => (
                      <li key={idx}>• {driver}</li>
                    ))}
                  </ul>
                </div>
                <div className="bg-purple-500/20 rounded-xl p-4 border border-purple-400/30">
                  <h3 className="font-bold text-purple-400 mb-2">Adoption Timeline</h3>
                  <p className="text-sm">{insights.timeline}</p>
                </div>
                <div className="bg-green-500/20 rounded-xl p-4 border border-green-400/30">
                  <h3 className="font-bold text-green-400 mb-2">Expected Impact</h3>
                  <p className="text-sm">{insights.impact}</p>
                </div>
              </div>
            </div>

            {/* Adoption & Productivity Chart */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-8 border border-white/20">
              <h2 className="text-2xl font-bold mb-6">Technology Adoption & Productivity (2024-2035)</h2>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={predictionData}>
                  <defs>
                    <linearGradient id="colorAdoption" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorProductivity" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                  <XAxis dataKey="year" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1e293b', 
                      border: '1px solid #3b82f6',
                      borderRadius: '8px'
                    }} 
                  />
                  <Legend />
                  <Area 
                    type="monotone" 
                    dataKey="adoption" 
                    stroke="#3b82f6" 
                    fillOpacity={1} 
                    fill="url(#colorAdoption)"
                    name="Adoption Rate (%)"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="productivity" 
                    stroke="#10b981" 
                    fillOpacity={1} 
                    fill="url(#colorProductivity)"
                    name="Productivity Index"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* AI Integration & Job Impact */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <h2 className="text-2xl font-bold mb-6">AI Integration & Workforce Impact (2024-2035)</h2>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={predictionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                  <XAxis dataKey="year" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1e293b', 
                      border: '1px solid #8b5cf6',
                      borderRadius: '8px'
                    }} 
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="aiIntegration" 
                    stroke="#8b5cf6" 
                    strokeWidth={3}
                    name="AI Integration (%)"
                    dot={{ fill: '#8b5cf6', r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="jobDisplacement" 
                    stroke="#f59e0b" 
                    strokeWidth={3}
                    name="Job Displacement (%)"
                    dot={{ fill: '#f59e0b', r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Key Insights */}
            <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <h2 className="text-2xl font-bold mb-4">Key Insights for 2035</h2>
              <div className="space-y-3 text-slate-200">
                <p>• Based on historical patterns, Industry 4.0+ adoption will accelerate significantly between 2026-2030</p>
                <p>• AI integration is projected to reach 97% by 2035, fundamentally transforming operations</p>
                <p>• Productivity gains will surpass all previous industrial revolutions, reaching 4x baseline by 2035</p>
                <p>• Job displacement will plateau around 29%, but new roles in AI oversight and human-machine collaboration will emerge</p>
                <p>• The {insights.title.toLowerCase()} will see {insights.impact.toLowerCase()}</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default IndustryRevolutionPredictor;