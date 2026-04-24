'use client';

import { useState } from 'react';

/* ─────────────────────────────────────────────── */
/*  DATA                                            */
/* ─────────────────────────────────────────────── */

const testPlans = [
  {
    module: "E-commerce web application",
    icon: "🛒",
    projectName: "App for E-commerce Web Application Version: 1.0",
    introduction: "This Test Plan describes the testing strategy for the App for E-commerce Web Application. It outlines scope, objectives, resources, schedule, environment, deliverables, and risks.",
    testObjectives: [
      "Validate functional requirements.",
      "Ensure performance and security.",
      "Detect defects early.",
      "Confirm user acceptance and usability.",
    ],
    scope: {
      inScope: ["Authentication", "Product Selection", "Cart Management", "Checkout process", "Database validation"],
      outOfScope: ["Stress testing beyond limit", "Third-party payment gateways", "Website Version"],
    },
    testItems: ["UI", "APIs", "Database operations", "Reports", "Notifications"],
    sampleTestCases: [
      "TC_CHK_001: Valid checkout redirects to order confirmation.",
      "TC_CRT_002: Adding out-of-stock item displays error message.",
      "TC_PUR_003: Purchase entry saved correctly in the database.",
    ],
  },
  {
    module: "Login System / Online Registration System",
    icon: "🔐",
    projectName: "App for Online Registration System Version: 1.0",
    introduction: "This Test Plan describes the testing strategy for the App for Online Registration System. It outlines scope, objectives, resources, schedule, environment, deliverables, and risks.",
    testObjectives: [
      "Validate functional requirements.",
      "Ensure performance and security.",
      "Detect defects early.",
      "Confirm user acceptance and usability.",
    ],
    scope: {
      inScope: ["Authentication", "Registration", "Password reset", "Session management", "Database validation"],
      outOfScope: ["Stress testing beyond limit", "Third-party OAuth integration", "Website Version"],
    },
    testItems: ["UI", "APIs", "Database operations", "Reports", "Notifications"],
    sampleTestCases: [
      "TC_REG_001: Registration with valid data creates new user account.",
      "TC_LOG_002: Login with invalid credentials displays error.",
      "TC_PWD_003: Password reset link sent successfully to registered email.",
    ],
  },
  {
    module: "Banking Application",
    icon: "🏦",
    projectName: "App for Banking Application Version: 1.0",
    introduction: "This Test Plan describes the testing strategy for the App for Banking Application. It outlines scope, objectives, resources, schedule, environment, deliverables, and risks.",
    testObjectives: [
      "Validate functional requirements.",
      "Ensure performance and security.",
      "Detect defects early.",
      "Confirm user acceptance and usability.",
    ],
    scope: {
      inScope: ["Authentication", "Account balance check", "Fund transfer processing", "Cash withdrawal logic", "Receipt generation", "Database validation"],
      outOfScope: ["Stress testing beyond limit", "Physical ATM hardware integration", "Cross-border currency conversion"],
    },
    testItems: ["UI", "APIs", "Database operations", "Reports", "Notifications"],
    sampleTestCases: [
      "TC_TRN_001: Valid fund transfer updates balances for both accounts.",
      "TC_WDL_002: Cash withdrawal exceeding balance displays insufficient funds error.",
      "TC_REC_003: Transaction receipt generated successfully after transfer.",
    ],
  },
  {
    module: "Library Management System",
    icon: "📚",
    projectName: "App for Library Management System Version: 1.0",
    introduction: "This Test Plan describes the testing strategy for the App for Library management system (LMS). It outlines scope, objectives, resources, schedule, environment, deliverables, and risks.",
    testObjectives: [
      "Validate functional requirements.",
      "Ensure performance and security.",
      "Detect defects early.",
      "Confirm user acceptance and usability.",
    ],
    scope: {
      inScope: ["Authentication", "Registration", "Catalogue", "Book Issue and return", "Receipt generation", "Fine calculation", "Database validation"],
      outOfScope: ["Stress testing beyond limit", "Third-party payment", "Website Version"],
    },
    testItems: ["UI", "APIs", "Database operations", "Reports", "Notifications"],
    sampleTestCases: [
      "TC_LOGIN_001: Valid login redirects to dashboard.",
      "TC_BOR_010: Book borrowing entry saved correctly.",
      "TC_ISS_025: Issue failure due to wrong book name Entry.",
    ],
  },
  {
    module: "Food Ordering module",
    icon: "🍕",
    projectName: "App for Food Ordering Module Version: 1.0",
    introduction: "This Test Plan describes the testing strategy for the App for Food Ordering Module. It outlines scope, objectives, resources, schedule, environment, deliverables, and risks.",
    testObjectives: [
      "Validate functional requirements.",
      "Ensure performance and security.",
      "Detect defects early.",
      "Confirm user acceptance and usability.",
    ],
    scope: {
      inScope: ["Authentication", "Menu browsing", "Item customization", "Order placement", "Bill calculation", "Database validation"],
      outOfScope: ["Stress testing beyond limit", "Live GPS delivery tracking", "Third-party payment"],
    },
    testItems: ["UI", "APIs", "Database operations", "Reports", "Notifications"],
    sampleTestCases: [
      "TC_ORD_001: Valid order placement redirects to order summary.",
      "TC_CUS_002: Item customization updates the total bill accurately.",
      "TC_DB_003: Order details saved correctly in the database.",
    ],
  },
  {
    module: "Room Booking module",
    icon: "🏨",
    projectName: "App for Room Booking Module Version: 1.0",
    introduction: "This Test Plan describes the testing strategy for the App for Room Booking Module. It outlines scope, objectives, resources, schedule, environment, deliverables, and risks.",
    testObjectives: [
      "Validate functional requirements.",
      "Ensure performance and security.",
      "Detect defects early.",
      "Confirm user acceptance and usability.",
    ],
    scope: {
      inScope: ["Authentication", "Room availability search", "Date selection", "Booking confirmation", "Bill generation", "Database validation"],
      outOfScope: ["Stress testing beyond limit", "Physical keycard system integration", "Third-party payment"],
    },
    testItems: ["UI", "APIs", "Database operations", "Reports", "Notifications"],
    sampleTestCases: [
      "TC_BKG_001: Valid room booking blocks the dates on the calendar.",
      "TC_AVL_002: Booking an already reserved room displays an error.",
      "TC_BIL_003: Booking cancellation updates the database correctly.",
    ],
  },
  {
    module: "Student Record module",
    icon: "🎓",
    projectName: "App for Student Record Module Version: 1.0",
    introduction: "This Test Plan describes the testing strategy for the App for Student Record Module. It outlines scope, objectives, resources, schedule, environment, deliverables, and risks.",
    testObjectives: [
      "Validate functional requirements.",
      "Ensure performance and security.",
      "Detect defects early.",
      "Confirm user acceptance and usability.",
    ],
    scope: {
      inScope: ["Authentication", "Student registration", "Grade entry", "Record updating", "Search functionality", "Database validation"],
      outOfScope: ["Stress testing beyond limit", "External university portal integration", "Website Version"],
    },
    testItems: ["UI", "APIs", "Database operations", "Reports", "Notifications"],
    sampleTestCases: [
      "TC_REC_001: Adding a new student record saves correctly to the database.",
      "TC_SCH_002: Searching by valid student ID retrieves correct details.",
      "TC_GRD_003: Entering invalid grade formats triggers validation error.",
    ],
  },
  {
    module: "Quiz Attempt module",
    icon: "📝",
    projectName: "App for Quiz Attempt Module Version: 1.0",
    introduction: "This Test Plan describes the testing strategy for the App for Quiz Attempt Module. It outlines scope, objectives, resources, schedule, environment, deliverables, and risks.",
    testObjectives: [
      "Validate functional requirements.",
      "Ensure performance and security.",
      "Detect defects early.",
      "Confirm user acceptance and usability.",
    ],
    scope: {
      inScope: ["Authentication", "Question display", "Answer selection", "Timer functionality", "Score calculation", "Database validation"],
      outOfScope: ["Stress testing beyond limit", "External proctoring software integration", "Website Version"],
    },
    testItems: ["UI", "APIs", "Database operations", "Reports", "Notifications"],
    sampleTestCases: [
      "TC_QZ_001: Submitting quiz calculates and displays correct score.",
      "TC_TMR_002: Timer expiration auto-submits the quiz attempt.",
      "TC_ANS_003: Quiz results are saved correctly in the student's database record.",
    ],
  },
];

/* ─────────────────────────────────────────────── */
/*  HELPER: parse "TC_XXX_000: ..." string         */
/* ─────────────────────────────────────────────── */
function parseTestCase(tc: string) {
  const colonIdx = tc.indexOf(':');
  if (colonIdx === -1) return { id: '', desc: tc };
  return { id: tc.slice(0, colonIdx).trim(), desc: tc.slice(colonIdx + 1).trim() };
}

/* ─────────────────────────────────────────────── */
/*  TEST PLAN CARD COMPONENT                        */
/* ─────────────────────────────────────────────── */
function TestPlanCard({ plan }: { plan: typeof testPlans[0] }) {
  return (
    <div className="test-plan-card">
      {/* Header */}
      <div className="card-header">
        <div className="card-header-icon">{plan.icon}</div>
        <div className="card-header-info">
          <div className="card-module-label">Module</div>
          <div className="card-project-name">{plan.projectName}</div>
          <div className="card-version-badge">✅ Version 1.0 · Active</div>
        </div>
      </div>

      <div className="card-grid">
        {/* Introduction */}
        <div className="info-section card-grid-full">
          <div className="info-section-title">Introduction</div>
          <p className="intro-text">{plan.introduction}</p>
        </div>

        {/* Test Objectives */}
        <div className="info-section">
          <div className="info-section-title">Test Objectives</div>
          <ul className="bullet-list">
            {plan.testObjectives.map((obj, i) => (
              <li key={i}>{obj}</li>
            ))}
          </ul>
        </div>

        {/* Test Items */}
        <div className="info-section">
          <div className="info-section-title">Test Items</div>
          <div className="tag-list">
            {plan.testItems.map((item, i) => (
              <span key={i} className="tag test-item">{item}</span>
            ))}
          </div>
        </div>

        {/* In Scope */}
        <div className="info-section">
          <div className="info-section-title">In Scope</div>
          <div className="tag-list">
            {plan.scope.inScope.map((s, i) => (
              <span key={i} className="tag in-scope">✓ {s}</span>
            ))}
          </div>
        </div>

        {/* Out of Scope */}
        <div className="info-section">
          <div className="info-section-title">Out of Scope</div>
          <div className="tag-list">
            {plan.scope.outOfScope.map((s, i) => (
              <span key={i} className="tag out-scope">✗ {s}</span>
            ))}
          </div>
        </div>

        {/* Sample Test Cases */}
        <div className="info-section card-grid-full">
          <div className="info-section-title">Sample Test Cases</div>
          <div className="test-case-list">
            {plan.sampleTestCases.map((tc, i) => {
              const { id, desc } = parseTestCase(tc);
              return (
                <div key={i} className="test-case-item">
                  {id && <span className="test-case-id">{id}</span>}
                  <span className="test-case-desc">{desc}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────── */
/*  PAGE                                            */
/* ─────────────────────────────────────────────── */
export default function Q1Page() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div className="page-wrapper">
      {/* Page Header */}
      <div className="page-header">
        <div className="page-header-eyebrow">Question 1 · Software Quality Assurance</div>
        <h1 className="page-header-title">
          <span>Test Plans</span> — Module Reference
        </h1>
        <p className="page-header-desc">
          Select a module below to view its complete test plan including objectives, scope, test items, and sample test cases.
        </p>
      </div>

      {/* Module Sub-nav */}
      <nav className="module-subnav" aria-label="Module navigation">
        {testPlans.map((plan, idx) => (
          <button
            key={idx}
            id={`module-btn-${idx}`}
            className={`module-btn ${activeIdx === idx ? 'active' : ''}`}
            onClick={() => setActiveIdx(idx)}
          >
            {plan.icon} {plan.module}
          </button>
        ))}
      </nav>

      {/* Active Test Plan Card */}
      <TestPlanCard plan={testPlans[activeIdx]} />
    </div>
  );
}
