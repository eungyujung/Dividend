"use client";

import { useState, ChangeEvent } from 'react';
import styles from './features.module.css';

interface CalculationResult {
  year: number;
  totalPrincipal: number;
  cumulativeDividends: number;
  totalAssets: number;
}

export default function MonthlyDividendCalculator() {
  const [initialInvestment, setInitialInvestment] = useState('');
  const [monthlyContribution, setMonthlyContribution] = useState('');
  const [monthlyDividendYields, setMonthlyDividendYields] = useState<string[]>(Array(12).fill(''));
  const [stockGrowth, setStockGrowth] = useState('');
  const [investmentPeriod, setInvestmentPeriod] = useState('');
  const [results, setResults] = useState<CalculationResult[]>([]);

  const handleMonthlyDividendYieldChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
    const newYields = [...monthlyDividendYields];
    newYields[index] = e.target.value;
    setMonthlyDividendYields(newYields);
  };

  const calculate = () => {
    const initialInvestmentNum = parseFloat(initialInvestment.replace(/,/g, '')) || 0;
    const monthlyContributionNum = parseFloat(monthlyContribution.replace(/,/g, '')) || 0;
    const annualStockGrowthNum = parseFloat(stockGrowth.replace(/,/g, '')) || 0;
    const investmentPeriodNum = parseFloat(investmentPeriod.replace(/,/g, '')) || 0;

    const monthlyDividendYieldNums = monthlyDividendYields.map(yieldStr => parseFloat(yieldStr.replace(/,/g, '')) / 100 || 0);

    let currentTotal = initialInvestmentNum;
    let totalPrincipal = initialInvestmentNum;
    let cumulativeDividends = 0;
    const calculatedResults: CalculationResult[] = [];

    const monthlyStockGrowthRate = (Math.pow(1 + annualStockGrowthNum / 100, 1 / 12) - 1);

    for (let year = 1; year <= investmentPeriodNum; year++) {
      for (let month = 0; month < 12; month++) {
        const growthAmount = currentTotal * monthlyStockGrowthRate;
        currentTotal += growthAmount;
        
        const dividendAmount = currentTotal * monthlyDividendYieldNums[month];
        currentTotal += dividendAmount;
        cumulativeDividends += dividendAmount;
        
        currentTotal += monthlyContributionNum;
        totalPrincipal += monthlyContributionNum;
      }

      calculatedResults.push({
        year,
        totalPrincipal: Math.round(totalPrincipal),
        cumulativeDividends: Math.round(cumulativeDividends),
        totalAssets: Math.round(currentTotal),
      });
    }
    setResults(calculatedResults);
  };

  const getMonthName = (monthIndex: number) => {
    const monthNames = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];
    return monthNames[monthIndex];
  };

  const formatValueWithCommas = (value: string) => {
    // 쉼표를 제거하고 숫자로 변환한 뒤 다시 쉼표를 추가합니다.
    const number = parseFloat(value.replace(/,/g, ''));
    if (isNaN(number)) return '';
    return number.toLocaleString();
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>, setter: React.Dispatch<React.SetStateAction<string>>) => {
    const rawValue = e.target.value.replace(/,/g, '');
    setter(rawValue);
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>월별 배당 계산기</h1>
      <div className={styles.formGroup}>
        <label>초기 투자금 (원):</label>
        <input 
          type="text" 
          value={formatValueWithCommas(initialInvestment)} 
          onChange={(e) => handleInputChange(e, setInitialInvestment)} 
        />
      </div>
      <div className={styles.formGroup}>
        <label>월간 추가 투자금 (원):</label>
        <input 
          type="text" 
          value={formatValueWithCommas(monthlyContribution)} 
          onChange={(e) => handleInputChange(e, setMonthlyContribution)} 
        />
      </div>
      <div className={styles.formGroup}>
        <label>예상 연간 주가 상승률 (%):</label>
        <input 
          type="text" 
          value={formatValueWithCommas(stockGrowth)} 
          onChange={(e) => handleInputChange(e, setStockGrowth)} 
        />
      </div>
      <div className={`${styles.formGroup} ${styles.monthlyYields}`}>
        <label>월별 예상 배당률 (%):</label>
        <div className={styles.yieldGrid}>
          {monthlyDividendYields.map((yieldValue, index) => (
            <div key={index} className={styles.yieldInputContainer}>
              <span>{getMonthName(index)}:</span>
              <input
                type="text"
                value={formatValueWithCommas(yieldValue)}
                onChange={(e) => handleMonthlyDividendYieldChange(e, index)}
              />
            </div>
          ))}
        </div>
      </div>
      <div className={styles.formGroup}>
        <label>투자 기간 (년):</label>
        <input 
          type="text" 
          value={formatValueWithCommas(investmentPeriod)} 
          onChange={(e) => handleInputChange(e, setInvestmentPeriod)} 
        />
      </div>
      
      <button className={styles.calculateButton} onClick={calculate}>계산하기</button>

      {results.length > 0 && (
        <div className={styles.results}>
          <h2>계산 결과</h2>
          <table>
            <thead>
              <tr>
                <th>연도</th>
                <th>총 투자 원금</th>
                <th>누적 배당금</th>
                <th>총 자산 가치</th>
              </tr>
            </thead>
            <tbody>
              {results.map((result) => (
                <tr key={result.year}>
                  <td>{result.year}년</td>
                  <td>{result.totalPrincipal.toLocaleString()}원</td>
                  <td>{result.cumulativeDividends.toLocaleString()}원</td>
                  <td>{result.totalAssets.toLocaleString()}원</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}