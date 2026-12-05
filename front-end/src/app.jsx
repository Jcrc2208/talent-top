import { useEffect, useState } from "react";
import { getAnalyticsData, getDashboardData } from "./services/api.js";
import Sidebar from "./components/sidebar.jsx";
import IncomeRingCard from "./components/incomeRingCard.jsx";
import QuickChargeBox from "./components/QuickChargeBox.jsx";
import ActiveQrPanel from "./components/ActiveQrPanel.jsx";
import InvestmentCard from "./components/InvestmentCard.jsx";
import AnalyticsPage from "./components/AnalyticsPage.jsx";
import WalletPage from "./components/WalletPage.jsx";
import CardsPage from "./components/CardsPage.jsx";
import TransferPage from "./components/TransferPage.jsx";
import InvestmentPage from "./components/InvestmentPage.jsx";

const iconSearch = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
    <circle cx="11" cy="11" r="6" />
    <path d="m16 16 4 4" />
  </svg>
);

const iconBell = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z" />
    <path d="M10 21h4" />
  </svg>
);

function ActivityList({ items }) {
  return (
    <section className="card activities-card" aria-label="Recent activities">
      <h2 className="section-title">Recent Activities</h2>
      <div className="activity-list">
        {items.map((item) => (
          <div className="activity" key={`${item.name}-${item.time}`}>
            <div className={`activity-icon ${item.type === "expense" ? "expense" : ""}`}>
              {item.type === "income" ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 19V5M7 10l5-5 5 5" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="4" y="4" width="16" height="16" rx="3" />
                  <path d="M8 12h8" />
                </svg>
              )}
            </div>
            <div>
              <span className="activity-name">{item.name}</span>
              <span className="activity-time">{item.time}</span>
            </div>
            <span className={`activity-amount ${item.positive ? "positive" : ""}`}>{item.amount}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Transactions({ items }) {
  return (
    <section className="card transactions-card" aria-label="Recent transactions">
      <div className="transactions-heading">
        <h2 className="section-title">Recent transactions</h2>
        <button type="button" className="text-button">See all <span>↗</span></button>
      </div>
      <div className="transaction-list">
        {items.map((item) => (
          <div className="transaction-row" key={`transaction-${item.name}`}>
            <span className={`transaction-mark ${item.positive ? "incoming" : ""}`}>
              {item.positive ? "↙" : "↗"}
            </span>
            <span className="transaction-description">
              <strong>{item.name}</strong>
              <small>{item.time}</small>
            </span>
            <strong className={`transaction-value ${item.positive ? "positive" : ""}`}>{item.amount}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  const [data, setData] = useState(null);
  const [analyticsData, setAnalyticsData] = useState(null);
  const [activeTab, setActiveTab] = useState("Income & Expenses");
  const [activeView, setActiveView] = useState("Dashboard");

  useEffect(() => {
    Promise.all([getDashboardData(), getAnalyticsData()]).then(([dashboard, analytics]) => {
      setData(dashboard);
      setAnalyticsData(analytics);
    });
  }, []);

  if (!data || !analyticsData) {
    return <div className="dashboard-loading">Cargando dashboard...</div>;
  }

  const activeSidebarItem = activeView === "My card"
    ? "Cards"
    : activeView === "Transfer" || activeView === "Investment"
      ? "Dashboard"
      : activeView;
  const showDashboardTabs = ["Dashboard", "Transfer", "Investment", "My card"].includes(activeView);

  return (
    <main id="app" aria-label="Dashboard financiero">
      <Sidebar
        activeItem={activeSidebarItem}
        onNavigate={(label) => {
          if (label === "Dashboard" || label === "Analytics" || label === "Wallet" || label === "Cards") {
            setActiveView(label);
            if (label === "Dashboard") {
              setActiveTab("Income & Expenses");
            }
          }
        }}
      />
      <section className={`dashboard ${activeView === "Analytics" ? "analytics-mode" : ""}`}>
        <header className="topbar">
          {showDashboardTabs ? (
            <div className="tabs" role="tablist" aria-label="Secciones">
              {["Income & Expenses", "Transfer", "Investment", "My card"].map((tab) => (
                <button
                  key={tab}
                  className={`tab ${activeTab === tab ? "active" : ""}`}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  onClick={() => {
                    setActiveTab(tab);
                    setActiveView(tab === "Income & Expenses" ? "Dashboard" : tab);
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
          ) : (
            <div className="tabs" aria-label={`Seccion ${activeView}`}>
              <span className="tab active view-context">{activeView}</span>
            </div>
          )}
          <div className="top-actions">
            <button className="icon-button" type="button" aria-label="Buscar">{iconSearch}</button>
            <button className="icon-button" type="button" aria-label="Notificaciones">{iconBell}</button>
          </div>
        </header>
        {activeView === "Analytics" ? (
          <AnalyticsPage data={analyticsData} />
        ) : activeView === "Wallet" ? (
          <WalletPage data={data} />
        ) : activeView === "Cards" ? (
          <CardsPage data={data.card} />
        ) : activeView === "My card" ? (
          <CardsPage data={data.card} title="My card" />
        ) : activeView === "Transfer" ? (
          <TransferPage />
        ) : activeView === "Investment" ? (
          <InvestmentPage data={analyticsData} />
        ) : (
          <div className="dashboard-grid">
            <IncomeRingCard data={data.income} />
            <InvestmentCard />
            <QuickChargeBox />
            <aside className="right-column">
              <ActiveQrPanel data={data.card} />
              <ActivityList items={data.activities} />
            </aside>
            <Transactions items={data.activities} />
          </div>
        )}
      </section>
    </main>
  );
}
