'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/q1', label: 'Q1: Test Plans', icon: '📋', badge: '8' },
  { href: '/q2', label: 'Q2: Jira Bug Tracking', icon: '🐞', badge: null },
  { href: '/q3', label: 'Q3: JMeter Performance', icon: '⚡', badge: null },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">🧪</div>
        <div>
          <div className="sidebar-logo-text">SQA Dashboard</div>
          <div className="sidebar-logo-sub">Study Reference</div>
        </div>
      </div>

      <div className="sidebar-section-label">Exam Questions</div>

      {navItems.map((item) => (
        <Link key={item.href} href={item.href} style={{ textDecoration: 'none' }}>
          <button
            id={`nav-${item.href.replace('/', '')}`}
            className={`sidebar-btn ${pathname === item.href ? 'active' : ''}`}
          >
            <span className="sidebar-btn-icon">{item.icon}</span>
            <span style={{ flex: 1 }}>{item.label}</span>
            {item.badge && (
              <span className="sidebar-btn-badge">{item.badge}</span>
            )}
          </button>
        </Link>
      ))}
    </aside>
  );
}
