
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface ChartData {
  [key: string]: string | number;
}

interface InsightsChartProps {
  data: ChartData[];
  xAxisKey: string;
  yAxisKey: string;
  yAxisLabel: string;
}

const InsightsChart: React.FC<InsightsChartProps> = ({ data, xAxisKey, yAxisKey, yAxisLabel }) => {
  if (data.length === 0) {
    return (
        <div className="flex items-center justify-center h-64 bg-secondary rounded-lg">
            <p className="text-text-secondary">Not enough data to display chart.</p>
        </div>
    );
  }

  return (
    <div className="w-full h-64 bg-secondary rounded-lg p-4">
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
          <XAxis dataKey={xAxisKey} stroke="#A0AEC0" tick={{ fontSize: 12 }} />
          <YAxis stroke="#A0AEC0" tick={{ fontSize: 12 }} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#232833', border: '1px solid #4A5568', borderRadius: '0.5rem' }} 
            labelStyle={{ color: '#F8F8F8' }}
          />
          <Legend wrapperStyle={{fontSize: "14px"}}/>
          <Line type="monotone" dataKey={yAxisKey} name={yAxisLabel} stroke="#3B82F6" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 8 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default InsightsChart;
