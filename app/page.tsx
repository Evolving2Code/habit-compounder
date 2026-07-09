'use client';

import CompoundChart from './CompoundChart';

import { useState, useMemo } from 'react';
import { calculateCompounding, CompoundInput } from '../utils/compoundEngine';
import { TrendingUp, Wallet, ArrowUpRight, Percent } from 'lucide-react';

export default function Dashboard() {
  // 1. Core State for user inputs
  const [inputs, setInputs] = useState<CompoundInput>({
    initialInvestment: 5000,
    monthlyContribution: 200,
    growthRate: 8,
    years: 10,
    compoundingFrequency: 'monthly',
  });

  // 2. Memoized mathematical calculations to keep performance snappy
  const chartData = useMemo(() => {
    return calculateCompounding(inputs);
  }, [inputs]);

  // Grab the absolute final data point for our top high-level metrics card
  const finalMetrics = chartData[chartData.length - 1];

  const handleInputChange = (key: keyof CompoundInput, value: number | string) => {
    setInputs((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* HEADER */}
        <header className="border-b border-slate-800 pb-4">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            Habit Compounder
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Visualize the exponential impact of consistent, low-effort financial habits.
          </p>
        </header>

        {/* 🏆 TOP METRICS CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-slate-800/50 border border-slate-800 p-4 rounded-xl flex items-center space-x-4">
            <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-lg">
              <Wallet className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Total Future Value</p>
              <p className="text-xl md:text-2xl font-bold text-slate-100">
                ${finalMetrics.totalValue.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="bg-slate-800/50 border border-slate-800 p-4 rounded-xl flex items-center space-x-4">
            <div className="p-3 bg-cyan-500/10 text-cyan-400 rounded-lg">
              <ArrowUpRight className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Your Contributions</p>
              <p className="text-xl md:text-2xl font-bold text-slate-100">
                ${finalMetrics.totalContributions.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="bg-slate-800/50 border border-slate-800 p-4 rounded-xl flex items-center space-x-4">
            <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-lg">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Compounded Interest</p>
              <p className="text-xl md:text-2xl font-bold text-slate-200">
                ${finalMetrics.interestEarned.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {/* MAIN INTERACTIVE CORE GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* 🕹️ CONTROLS SIDEBAR */}
          <div className="lg:col-span-1 bg-slate-800/40 border border-slate-800 p-5 rounded-xl space-y-5 h-fit">
            <h2 className="text-md font-semibold text-slate-200 border-b border-slate-800 pb-2">Parameters</h2>
            
            {/* Initial Input */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-400">Initial Amount ($)</label>
              <input
                type="number"
                value={inputs.initialInvestment}
                onChange={(e) => handleInputChange('initialInvestment', Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-emerald-500 transition-colors"
              />
            </div>

            {/* Monthly Contribution */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-400">Monthly Addition ($)</label>
              <input
                type="number"
                value={inputs.monthlyContribution}
                onChange={(e) => handleInputChange('monthlyContribution', Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-emerald-500 transition-colors"
              />
            </div>

            {/* Expected Rate of Return */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-400">Annual Return Rate (%)</label>
              <input
                type="number"
                value={inputs.growthRate}
                onChange={(e) => handleInputChange('growthRate', Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-emerald-500 transition-colors"
              />
            </div>

            {/* Horizon Timeline */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-400">Time Horizon ({inputs.years} Years)</label>
              <input
                type="range"
                min="1"
                max="40"
                value={inputs.years}
                onChange={(e) => handleInputChange('years', Number(e.target.value))}
                className="w-full accent-emerald-500 bg-slate-950 h-2 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Compounding Frequency Toggle */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-400">Compounding Interval</label>
              <div className="grid grid-cols-2 gap-2 bg-slate-950 p-1 rounded-lg border border-slate-800">
                <button
                  onClick={() => handleInputChange('compoundingFrequency', 'monthly')}
                  className={`py-1.5 text-xs rounded-md font-medium transition-all ${
                    inputs.compoundingFrequency === 'monthly'
                      ? 'bg-slate-800 text-emerald-400 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => handleInputChange('compoundingFrequency', 'annually')}
                  className={`py-1.5 text-xs rounded-md font-medium transition-all ${
                    inputs.compoundingFrequency === 'annually'
                      ? 'bg-slate-800 text-emerald-400 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Annually
                </button>
              </div>
            </div>

          </div>

          {/* 📊 VISUALIZATION CANVAS */}
          <div className="lg:col-span-3 bg-slate-800/20 border border-slate-800 rounded-xl p-6 flex flex-col justify-between min-h-[350px] md:min-h-[450px]">
            <div className="mb-4">
              <h3 className="text-sm font-semibold text-slate-300">Growth Projection</h3>
              <p className="text-xs text-slate-500">How the curve shifts as compounding loops scale over time.</p>
            </div>
            <div className="flex-1 w-full flex items-center justify-center mt-4">
  <CompoundChart data={chartData} />
</div>
            
          </div>

        </div>
      </div>
    </div>
  );
}
