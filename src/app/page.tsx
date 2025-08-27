// app/page.tsx
"use client";

import { useState } from 'react';
import styles from './home.module.css';

export default function Home() {
  const [indices, setIndices] = useState([
    { name: '코스피', value: 2750.45, change: '+15.20', isPositive: true },
    { name: '코스닥', value: 920.10, change: '-5.35', isPositive: false },
    { name: '나스닥', value: 16800.75, change: '+88.40', isPositive: true },
    { name: '원/달러 환율', value: 1350.50, change: '+2.50', isPositive: true },
  ]);

  return (
    <div className={styles.container}>
      <div className={styles.flagContainer}>
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Flag_of_South_Korea.svg/1280px-Flag_of_South_Korea.svg.png"
          alt="태극기"
          className={styles.flagImage}
        />
      </div>
      <h1 className={styles.title}>오늘의 주요 지수</h1>
      <p style={{ color: '#d1d5db', marginBottom: '30px' }}>일일 업데이트되는 지수를 확인하세요.</p> {/* 텍스트 색상 및 하단 마진 조정 */}

      <div className={styles.indexGrid}>
        {indices.map((index, i) => (
          <div key={i} className={styles.indexCard}>
            <h3>{index.name}</h3>
            <div className={styles.indexValue}>{index.value.toLocaleString()}</div>
            <div className={`${styles.indexChange} ${index.isPositive ? styles.positive : styles.negative}`}>
              {index.change}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}