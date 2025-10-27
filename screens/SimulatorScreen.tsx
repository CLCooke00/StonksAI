import React, { useState, useMemo } from 'react';
import { DataPoint, OptionsStrategy, OptionsDataPoint } from '../types';
import LineChart from '../components/LineChart';
import OptionsChart from '../components/OptionsChart';
import { calculateProjection, SimulationParams, calculateOptionsProjection, OptionsParams } from '../services/simulatorService';

// --- Start of inlined SimulatorControls component ---
interface SimulatorControlsProps {
  params: SimulationParams;
  onParamsChange: (newParams: SimulationParams) => void;
}

const ControlInput: React.FC<{
  label: string;
  id: keyof SimulationParams;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
  onChange: (id: keyof SimulationParams, value: number) => void;
}> = ({ label, id, value, min, max, step, unit = '', onChange }) => (
  <div className="flex flex-col space-y-2">
    <div className="flex justify-between items-center">
      <label htmlFor={id} className="font-medium text-gray-300">{label}</label>
      <span className="text-lg font-semibold text-green-400">
        {unit}{value.toLocaleString()}
      </span>
    </div>
    <input
      type="range"
      id={id}
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(id, parseFloat(e.target.value))}
      className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer range-thumb"
    />
  </div>
);

const SimulatorControls: React.FC<SimulatorControlsProps> = ({ params, onParamsChange }) => {
  const handleChange = (id: keyof SimulationParams, value: number) => {
    onParamsChange({ ...params, [id]: value });
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow-lg p-4 md:p-6 space-y-6">
       <style>{`
        .range-thumb::-webkit-slider-thumb {
            -webkit-appearance: none; appearance: none;
            width: 20px; height: 20px;
            background: #4ade80; cursor: pointer; border-radius: 50%;
            border: 2px solid #1f2937;
        }
        .range-thumb::-moz-range-thumb {
            width: 20px; height: 20px;
            background: #4ade80; cursor: pointer; border-radius: 50%;
            border: 2px solid #1f2937;
        }
       `}</style>
      <ControlInput
        label="Initial Investment" id="initialInvestment" value={params.initialInvestment}
        min={0} max={100000} step={1000} unit="$" onChange={handleChange} />
      <ControlInput
        label="Monthly Contribution" id="monthlyContribution" value={params.monthlyContribution}
        min={0} max={5000} step={100} unit="$" onChange={handleChange} />
      <ControlInput
        label="Term (Years)" id="termInYears" value={params.termInYears}
        min={1} max={40} step={1} onChange={handleChange} />
      <ControlInput
        label="Est. Annual Return" id="annualReturn" value={params.annualReturn}
        min={1} max={20} step={0.5} unit="%" onChange={handleChange} />
    </div>
  );
};
// --- End of inlined SimulatorControls component ---

const SimulatorScreen: React.FC = () => {
  const [simParams, setSimParams] = useState<SimulationParams>({
    initialInvestment: 10000,
    monthlyContribution: 500,
    termInYears: 20,
    annualReturn: 8,
  });
  
  const [optionsParams, setOptionsParams] = useState<OptionsParams>({
      strategy: OptionsStrategy.LongCall,
      stockPrice: 100,
      strikePrice: 105,
      premium: 5,
      quantity: 1
  });

  const { portfolioHistory, roiHistory } = useMemo(() => calculateProjection(simParams), [simParams]);
  const optionsProjection = useMemo(() => calculateOptionsProjection(optionsParams), [optionsParams]);
  
  const finalPortfolioValue = portfolioHistory.length > 0 ? portfolioHistory[portfolioHistory.length - 1].value : 0;
  const totalInvested = simParams.initialInvestment + simParams.monthlyContribution * 12 * simParams.termInYears;
  const totalGrowth = finalPortfolioValue - totalInvested;
  
  const handleOptionsParamChange = (field: keyof OptionsParams, value: string | number) => {
    setOptionsParams(prev => ({...prev, [field]: value}));
  }

  return (
    <div className="p-4 space-y-6 animate-fadeIn">
      <style>{`
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.5s ease-out forwards; }
      `}</style>
      
      <div className="bg-gray-800 rounded-lg shadow-lg p-4">
        <h2 className="text-xl font-bold text-green-400 mb-4 text-center">Investment Projection</h2>
        <SimulatorControls params={simParams} onParamsChange={setSimParams} />
         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center mt-6">
            <div className="bg-gray-900 p-4 rounded-lg">
                <h3 className="text-sm text-gray-400 uppercase tracking-wider">Projected Value</h3>
                <p className="text-2xl font-bold text-green-400">${finalPortfolioValue.toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 0})}</p>
            </div>
            <div className="bg-gray-900 p-4 rounded-lg">
                <h3 className="text-sm text-gray-400 uppercase tracking-wider">Total Invested</h3>
                <p className="text-2xl font-bold text-gray-200">${totalInvested.toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 0})}</p>
            </div>
            <div className="bg-gray-900 p-4 rounded-lg">
                <h3 className="text-sm text-gray-400 uppercase tracking-wider">Total Growth</h3>
                <p className="text-2xl font-bold text-green-500">${totalGrowth.toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 0})}</p>
            </div>
        </div>
        <div className="mt-6">
            <h3 className="text-lg font-bold text-green-400 mb-4">Projected Growth</h3>
            <div className="w-full h-64 md:h-80">
                <LineChart data={portfolioHistory} yAxisLabel="$" />
            </div>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg shadow-lg p-4">
         <h2 className="text-xl font-bold text-green-400 mb-4 text-center">Options Strategy P/L</h2>
         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            {/* Strategy Select */}
            <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Strategy</label>
                <select value={optionsParams.strategy} onChange={e => handleOptionsParamChange('strategy', e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500">
                   {Object.values(OptionsStrategy).map(s => <option key={s} value={s}>{s}</option>)}
                </select>
            </div>
             {/* Stock Price */}
            <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Stock Price</label>
                <input type="number" value={optionsParams.stockPrice} onChange={e => handleOptionsParamChange('stockPrice', parseFloat(e.target.value))} className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            {/* Strike Price */}
            <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Strike Price</label>
                <input type="number" value={optionsParams.strikePrice} onChange={e => handleOptionsParamChange('strikePrice', parseFloat(e.target.value))} className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            {/* Premium */}
            <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Premium</label>
                <input type="number" value={optionsParams.premium} onChange={e => handleOptionsParamChange('premium', parseFloat(e.target.value))} className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
         </div>
         <div className="w-full h-64 md:h-80">
            <OptionsChart data={optionsProjection} strikePrice={optionsParams.strikePrice} />
        </div>
      </div>
    </div>
  );
};

export default SimulatorScreen;