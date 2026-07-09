'use client';

import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { DataPoint } from '../utils/compoundEngine';

interface ChartProps {
  data: DataPoint[];
}

// Custom tooltip renderer to match our slick dark-mode UI
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-950/95 border border-slate-800 p-3 rounded-lg shadow-xl backdrop-blur-sm text-xs space-y-1.5">
        <p className="font-semibold text-slate-400">Year {label}</p>
        <p className="text-emerald-400 font-medium">
          Total Value: <span className="font-bold">${payload[0].value.toLocaleString()}</span>
        </p>
        <p className="text-cyan-400">
          Contributions: <span className="font-semibold">${payload[1].value.toLocaleString()}</span>
        </p>
        <p className="text-indigo-400">
          Interest: <span className="font-semibold">${payload[2].value.toLocaleString()}</span>
        </p>
      </div>
    );
  }
  return null;
};

export default function CompoundChart({ data }: ChartProps) {
  return (
    <div className="w-full h-[300px] md:h-[380px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            {/* Smooth glowing gradients under our lines */}
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
            </linearGradient>
          </defs>
          
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
          
          <XAxis 
            dataKey="year" 
            stroke="#64748b" 
            fontSize={11}
            tickLine={false}
            axisLine={false}
            dy={10}
          />
          
          <YAxis 
            stroke="#64748b" 
            fontSize={11}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
            dx={-5}
          />
          
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#334155', strokeWidth: 1 }} />
          
          {/* Main Total Accumulation Curve */}
          <Area
            type="monotone"
            dataKey="totalValue"
            stroke="#10b981"
            strokeWidth={2.5}
            fillOpacity={1}
            fill="url(#colorValue)"
          />
          
          {/* Flat linear reference line of pure capital added */}
          <Area
            type="monotone"
            dataKey="totalContributions"
            stroke="#06b6d4"
            strokeWidth={1.5}
            strokeDasharray="4 4"
            fillOpacity={0}
          />

          {/* Secret tracking line just to pass data to our tooltips easily */}
          <Area type="monotone" dataKey="interestEarned" stroke="transparent" fillOpacity={0} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
