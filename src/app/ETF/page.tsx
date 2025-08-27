"use client";

import { useState, useMemo, ChangeEvent } from 'react';
import styles from './ETFListPage.module.css'; // CSS 모듈 임포트

// 임시 ETF 데이터
const initialEtfs = [
  {
    name: 'TIGER 미국배당다우존스',
    ticker: '441220',
    currentPrice: 12500,
    dividendYield: 3.5,
    expenseRatio: 0.07, // 0.07%
    dividendMonths: [1, 4, 7, 10], // 분기 배당
    marketCap: 1200000000000, // 1.2조원
    tradingVolume: 1500000, // 150만주
    sector: '글로벌',
    tier: 1, // 임시 티어
  },
  {
    name: 'KODEX 미국배당프리미엄액티브',
    ticker: '379890',
    currentPrice: 11800,
    dividendYield: 4.2,
    expenseRatio: 0.25,
    dividendMonths: [3, 6, 9, 12],
    marketCap: 800000000000, // 8천억원
    tradingVolume: 900000,
    sector: '글로벌',
    tier: 2,
  },
  {
    name: 'KBSTAR 은행',
    ticker: '139270',
    currentPrice: 52000,
    dividendYield: 6.1,
    expenseRatio: 0.15,
    dividendMonths: [2, 5, 8, 11],
    marketCap: 500000000000, // 5천억원
    tradingVolume: 200000,
    sector: '은행',
    tier: 3,
  },
  {
    name: 'ARIRANG 고배당주',
    ticker: '161510',
    currentPrice: 22300,
    dividendYield: 5.8,
    expenseRatio: 0.23,
    dividendMonths: [4, 10], // 반기 배당
    marketCap: 700000000000, // 7천억원
    tradingVolume: 600000,
    sector: '국내주식',
    tier: 2,
  },
  {
    name: 'TIGER 리츠부동산',
    ticker: '305720',
    currentPrice: 8500,
    dividendYield: 5.0,
    expenseRatio: 0.29,
    dividendMonths: [3, 6, 9, 12],
    marketCap: 300000000000, // 3천억원
    tradingVolume: 350000,
    sector: '부동산',
    tier: 4,
  },
  {
    name: 'KODEX 국고채3년',
    ticker: '148070',
    currentPrice: 102000,
    dividendYield: 2.8, // 채권형 ETF의 경우 이자 분배금 개념으로
    expenseRatio: 0.05,
    dividendMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], // 월 분배
    marketCap: 2500000000000, // 2.5조원
    tradingVolume: 800000,
    sector: '채권',
    tier: 1,
  },
  {
    name: 'TIGER 방산Fn',
    ticker: '441990',
    currentPrice: 15500,
    dividendYield: 1.2,
    expenseRatio: 0.35,
    dividendMonths: [6, 12],
    marketCap: 600000000000, // 6천억원
    tradingVolume: 400000,
    sector: '방산',
    tier: 3,
  },
  {
    name: 'KODEX 인버스',
    ticker: '114800',
    currentPrice: 5000,
    dividendYield: 0.0,
    expenseRatio: 0.45,
    dividendMonths: [],
    marketCap: 1000000000000,
    tradingVolume: 3000000,
    sector: '기타',
    tier: 5,
  },
];

type Etf = typeof initialEtfs[0];

type SortKey = 'marketCap' | 'dividendYield' | 'name' | 'currentPrice' | 'expenseRatio' | 'tradingVolume';
type SortDirection = 'asc' | 'desc';

// 티어 아이콘 (Font Awesome 사용 예시, 실제 환경에서는 설치 필요)
const TierIcon = ({ tier }: { tier: number }) => {
  const tierColors: { [key: number]: string } = {
    1: '#FDD835', // 골드
    2: '#9E9E9E', // 실버
    3: '#CD7F32', // 브론즈
    4: '#607D8B', // 아이언
    5: '#424242', // 그레이
  };
  const tierNames: { [key: number]: string } = {
    1: '다이아',
    2: '플래티넘',
    3: '골드',
    4: '실버',
    5: '브론즈',
  };

  return (
    <span
      className="tier-icon"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '24px',
        height: '24px',
        borderRadius: '50%',
        backgroundColor: tierColors[tier],
        color: '#fff',
        fontWeight: 'bold',
        fontSize: '0.8em',
        marginRight: '8px',
        border: '1px solid #ffffff30',
      }}
      title={`티어: ${tierNames[tier]}`}
    >
      {tier}
    </span>
  );
};


export default function EtfListPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSector, setSelectedSector] = useState('전체');
  const [sortConfig, setSortConfig] = useState<{ key: SortKey; direction: SortDirection } | null>(null);

  const sectors = ['전체', '글로벌', '은행', '국내주식', '부동산', '채권', '방산', '기타'];

  const filteredEtfs = useMemo(() => {
    let filterableEtfs = [...initialEtfs];

    // 섹터 필터링
    if (selectedSector !== '전체') {
      filterableEtfs = filterableEtfs.filter(etf => etf.sector === selectedSector);
    }

    // 검색어 필터링
    if (searchTerm) {
      filterableEtfs = filterableEtfs.filter(etf =>
        etf.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        etf.ticker.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // 정렬
    if (sortConfig !== null) {
      filterableEtfs.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        if (typeof aValue === 'number' && typeof bValue === 'number') {
          return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
        }
        if (typeof aValue === 'string' && typeof bValue === 'string') {
          return sortConfig.direction === 'asc' ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
        }
        return 0;
      });
    }

    return filterableEtfs;
  }, [searchTerm, selectedSector, sortConfig]);

  const requestSort = (key: SortKey) => {
    let direction: SortDirection = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortIndicator = (key: SortKey) => {
    if (!sortConfig || sortConfig.key !== key) {
      return '';
    }
    return sortConfig.direction === 'asc' ? ' ▲' : ' ▼';
  };

  // 배당월 포맷팅 함수
  const formatDividendMonths = (months: number[]) => {
    if (months.length === 0) return '없음';
    if (months.length === 12) return '매월';
    return months.sort((a, b) => a - b).map(m => `${m}월`).join(', ');
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.pageTitle}>ETF 분석</h1>

      {/* 검색 및 필터 섹션 */}
      <div className={styles.searchAndFilterSection}>
        <input
          type="text"
          placeholder="ETF 이름 또는 티커 검색..."
          className={styles.searchBar}
          value={searchTerm}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
        />
        <div className={styles.sectorButtonsContainer}>
          {sectors.map(sector => (
            <button
              key={sector}
              className={`${styles.sectorButton} ${selectedSector === sector ? styles.sectorButtonSelected : ''}`}
              onClick={() => setSelectedSector(sector)}
            >
              {sector}
            </button>
          ))}
        </div>
      </div>

      {/* ETF 테이블 */}
      <div className={styles.tableWrapper}>
        <table className={styles.etfTable}>
          <thead>
            <tr className={styles.tableHeadRow}>
              <th className={styles.tableHeadCell} onClick={() => requestSort('name')}>
                ETF 이름 {getSortIndicator('name')}
              </th>
              <th className={styles.tableHeadCell}>티어</th>
              <th className={styles.tableHeadCell} onClick={() => requestSort('currentPrice')}>
                현재가 {getSortIndicator('currentPrice')}
              </th>
              <th className={styles.tableHeadCell} onClick={() => requestSort('dividendYield')}>
                배당률 {getSortIndicator('dividendYield')}
              </th>
              <th className={styles.tableHeadCell} onClick={() => requestSort('expenseRatio')}>
                운용 보수 {getSortIndicator('expenseRatio')}
              </th>
              <th className={styles.tableHeadCell}>배당 주기</th>
              <th className={styles.tableHeadCell} onClick={() => requestSort('marketCap')}>
                시가총액 {getSortIndicator('marketCap')}
              </th>
              <th className={styles.tableHeadCell} onClick={() => requestSort('tradingVolume')}>
                거래량 {getSortIndicator('tradingVolume')}
              </th>
            </tr>
          </thead>
          <tbody className={styles.tableBody}>
            {filteredEtfs.length > 0 ? (
              filteredEtfs.map((etf) => (
                <tr key={etf.ticker} className={styles.tableBodyRow}>
                  <td className={`${styles.tableBodyCell} flex items-center`}>
                    <span className={styles.etfName}>{etf.name}</span>
                    <span className={styles.etfTicker}>({etf.ticker})</span>
                  </td>
                  <td className={styles.tableBodyCell}>
                    <TierIcon tier={etf.tier} />
                  </td>
                  <td className={styles.tableBodyCell}>{etf.currentPrice.toLocaleString()}원</td>
                  <td className={`${styles.tableBodyCell} ${styles.dividendYield}`}>{etf.dividendYield.toFixed(2)}%</td>
                  <td className={styles.tableBodyCell}>{etf.expenseRatio.toFixed(2)}%</td>
                  <td className={styles.tableBodyCell}>{formatDividendMonths(etf.dividendMonths)}</td>
                  <td className={styles.tableBodyCell}>{etf.marketCap.toLocaleString()}원</td>
                  <td className={styles.tableBodyCell}>{etf.tradingVolume.toLocaleString()}주</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className={`${styles.tableBodyCell} text-center text-gray-400`}>
                  해당 조건에 맞는 ETF가 없습니다.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* "오늘 가장 매수가 많이 된 ETF" 섹션 (임시 데이터) */}
      <div className={styles.mostTradedSection}>
        <h2 className={styles.mostTradedTitle}>오늘 가장 매수가 많이 된 ETF (임시)</h2>
        <ul className={styles.mostTradedList}>
          {initialEtfs
            .sort((a, b) => b.tradingVolume - a.tradingVolume) // 거래량 기준으로 정렬
            .slice(0, 3) // 상위 3개만 표시
            .map((etf) => (
              <li key={etf.ticker} className={styles.mostTradedItem}>
                <div className={styles.mostTradedInfo}>
                  <span className={styles.mostTradedName}>{etf.name}</span>
                  <span className={styles.mostTradedTicker}>({etf.ticker})</span>
                </div>
                <div className={styles.mostTradedValues}>
                  <div className={styles.mostTradedVolume}>{etf.tradingVolume.toLocaleString()}주</div>
                  <div className={styles.mostTradedPrice}>{etf.currentPrice.toLocaleString()}원</div>
                </div>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}
