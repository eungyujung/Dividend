// components/Nav.tsx
"use client";

import Link from 'next/link';
import styles from './nav.module.css';

export default function Nav() {
  return (
    <nav className={styles.navbar}>
      <Link href="/" className={styles.logo}>
        배당의 민족
      </Link>
      <ul className={styles.navMenu}>
        <li className={styles.navItem}>
          <Link href="/">홈</Link>
        </li>
        <li className={styles.navItem}>
          <Link href="./ETF">ETF</Link>
        </li>
        <li className={styles.navItem}>
          <Link href="./economy">경제지표</Link>
        </li>
        <li className={styles.navItem}>
          <Link href="/Features">기능성</Link>
        </li>
        <li className={styles.navItem}>
          <Link href="./community">커뮤니티</Link>
        </li>
      </ul>
    </nav>
  );
}