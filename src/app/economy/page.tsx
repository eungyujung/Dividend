"use client";

import React, { useState, useMemo } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import styles from './MacroeconomicDashboard.module.css'; // CSS 모듈 임포트

// 임시 경제 지표 데이터
const mockMacroData = {
  GDP: [
    { date: '2020-Q1', value: 1.2 },
    { date: '2020-Q2', value: -3.5 },
    { date: '2020-Q3', value: 2.8 },
    { date: '2020-Q4', value: 1.5 },
    { date: '2021-Q1', value: 1.8 },
    { date: '2021-Q2', value: 0.9 },
    { date: '2021-Q3', value: 1.1 },
    { date: '2021-Q4', value: 0.7 },
    { date: '2022-Q1', value: 0.8 },
    { date: '2022-Q2', value: 0.6 },
    { date: '2022-Q3', value: 0.4 },
    { date: '2022-Q4', value: 0.1 },
    { date: '2023-Q1', value: 0.2 },
    { date: '2023-Q2', value: 0.6 },
    { date: '2023-Q3', value: 0.5 },
    { date: '2023-Q4', value: 0.3 },
    { date: '2024-Q1', value: 0.7 },
    { date: '2024-Q2', value: 0.8 },
    { date: '2024-Q3', value: 0.9 },
    { date: '2024-Q4', value: 0.7 },
  ],
  CPI: [
    { date: '2020-01', value: 0.4 },
    { date: '2020-07', value: 0.7 },
    { date: '2021-01', value: 1.5 },
    { date: '2021-07', value: 2.6 },
    { date: '2022-01', value: 3.6 },
    { date: '2022-07', value: 6.3 },
    { date: '2023-01', value: 5.2 },
    { date: '2023-07', value: 3.5 },
    { date: '2024-01', value: 2.8 },
    { date: '2024-07', value: 2.5 },
  ],
  InterestRate: [
    { date: '2020-01', value: 1.25 },
    { date: '2020-05', value: 0.50 },
    { date: '2021-08', value: 0.75 },
    { date: '2021-11', value: 1.00 },
    { date: '2022-01', value: 1.25 },
    { date: '2022-04', value: 1.50 },
    { date: '2022-05', value: 1.75 },
    { date: '2022-07', value: 2.25 },
    { date: '2022-08', value: 2.50 },
    { date: '2022-10', value: 3.00 },
    { date: '2023-01', value: 3.25 },
    { date: '2023-03', value: 3.50 },
    { date: '2023-07', value: 3.50 },
    { date: '2024-01', value: 3.25 },
    { date: '2024-06', value: 3.00 },
  ],
  UnemploymentRate: [
    { date: '2020-01', value: 3.8 },
    { date: '2020-07', value: 4.2 },
    { date: '2021-01', value: 4.0 },
    { date: '2021-07', value: 3.7 },
    { date: '2022-01', value: 3.4 },
    { date: '2022-07', value: 2.9 },
    { date: '2023-01', value: 3.2 },
    { date: '2023-07', value: 2.8 },
    { date: '2024-01', value: 2.9 },
    { date: '2024-07', value: 2.7 },
  ],
  ExchangeRate: [ // 원/달러 환율
    { date: '2020-01', value: 1160 },
    { date: '2020-07', value: 1200 },
    { date: '2021-01', value: 1080 },
    { date: '2021-07', value: 1150 },
    { date: '2022-01', value: 1190 },
    { date: '2022-07', value: 1300 },
    { date: '2023-01', value: 1250 },
    { date: '2023-07', value: 1320 },
    { date: '2024-01', value: 1300 },
    { date: '2024-07', value: 1350 },
  ],
};

type IndicatorKey = keyof typeof mockMacroData;

export default function MacroeconomicDashboard() {
  const [selectedIndicator, setSelectedIndicator] = useState<IndicatorKey>('GDP');

  const chartData = useMemo(() => {
    return mockMacroData[selectedIndicator];
  }, [selectedIndicator]);

  const indicatorLabels: { [key in IndicatorKey]: string } = {
    GDP: 'GDP 성장률 (%)',
    CPI: '물가 상승률 (CPI, %)',
    InterestRate: '기준 금리 (%)',
    UnemploymentRate: '실업률 (%)',
    ExchangeRate: '원/달러 환율 (원)',
  };

  const lineColors: { [key in IndicatorKey]: string } = {
    GDP: '#8884d8',
    CPI: '#82ca9d',
    InterestRate: '#ffc658',
    UnemploymentRate: '#ff7300',
    ExchangeRate: '#00c49f',
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>주요 경제 지표</h1>

      <div className={styles.buttonGroup}>
        {(Object.keys(mockMacroData) as IndicatorKey[]).map((key) => (
          <button
            key={key}
            className={`${styles.indicatorButton} ${selectedIndicator === key ? styles.indicatorButtonSelected : ''}`}
            onClick={() => setSelectedIndicator(key)}
          >
            {indicatorLabels[key].split(' ')[0]} {/* 버튼에는 지표명만 표시 */}
          </button>
        ))}
      </div>

      <div className={styles.chartContainer}>
        <h2 className={styles.chartTitle}>{indicatorLabels[selectedIndicator]}</h2>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart
            data={chartData}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <XAxis dataKey="date" stroke="#e0e0e0" />
            <YAxis stroke="#e0e0e0" />
            <Tooltip
              contentStyle={{ backgroundColor: '#333', border: 'none', borderRadius: '5px' }}
              labelStyle={{ color: '#007bff' }}
              itemStyle={{ color: '#e0e0e0' }}
              formatter={(value: number) => `${value.toLocaleString()}${selectedIndicator === 'ExchangeRate' ? '원' : '%'}`}
            />
            <Legend wrapperStyle={{ color: '#e0e0e0', marginTop: '10px' }} />
            <Line
              type="monotone"
              dataKey="value"
              stroke={lineColors[selectedIndicator]}
              activeDot={{ r: 8 }}
              name={indicatorLabels[selectedIndicator]}
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
