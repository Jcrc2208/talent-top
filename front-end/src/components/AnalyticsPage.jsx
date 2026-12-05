function MetricCard({ metric }) {
  return (
    <article className="card analytics-metric">
      <div className="metric-heading">
        <span>{metric.label}</span>
        <span className="metric-indicator" aria-hidden="true">↗</span>
      </div>
      <div className="metric-value">{metric.value}</div>
      <div className="metric-footer">
        <span className={`metric-change ${metric.positive ? "positive" : "negative"}`}>{metric.change}</span>
        <span>{metric.note}</span>
      </div>
      <svg className={`metric-sparkline ${metric.positive ? "positive" : "negative"}`} viewBox="0 0 100 22" preserveAspectRatio="none" aria-hidden="true">
        <polyline points={metric.trend} />
      </svg>
    </article>
  );
}

function CashflowChart({ data }) {
  return (
    <section className="card cashflow-card" aria-label="Cash flow chart">
      <div className="analytics-card-heading">
        <div>
          <h2 className="section-title">Cash flow</h2>
          <p>Income vs. expenses</p>
        </div>
        <div className="chart-legend">
          <span><i className="legend-dot income-dot" />Income</span>
          <span><i className="legend-dot expense-dot" />Expenses</span>
        </div>
      </div>
      <div className="chart-plot">
        <div className="chart-y-axis" aria-hidden="true">
          <span>$5k</span><span>$4k</span><span>$3k</span><span>$2k</span><span>$1k</span>
        </div>
        <svg className="cashflow-svg" viewBox="0 0 640 220" preserveAspectRatio="none" role="img" aria-label="Income and expenses trend through the month">
          <defs>
            <linearGradient id="income-area" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#70d2be" stopOpacity=".23" />
              <stop offset="100%" stopColor="#70d2be" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="expense-area" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#7883df" stopOpacity=".16" />
              <stop offset="100%" stopColor="#7883df" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0, 1, 2, 3, 4].map((line) => (
            <line key={line} className="chart-grid-line" x1="0" x2="640" y1={line * 48 + 2} y2={line * 48 + 2} />
          ))}
          <path className="chart-area income-area" d={`${data.incomePath} L640 220 L0 220 Z`} />
          <path className="chart-area expense-area" d={`${data.expensePath} L640 220 L0 220 Z`} />
          <path className="chart-line income-line" d={data.incomePath} />
          <path className="chart-line expense-line" d={data.expensePath} />
          <circle className="chart-point income-point" cx="426" cy="59" r="4" />
          <circle className="chart-point expense-point" cx="426" cy="113" r="4" />
          <circle className="chart-point income-point" cx="640" cy="25" r="4" />
          <circle className="chart-point expense-point" cx="640" cy="82" r="4" />
        </svg>
      </div>
      <div className="chart-x-axis" aria-hidden="true">
        {data.periods.map((period) => <span key={period}>{period}</span>)}
      </div>
    </section>
  );
}

function SpendingBreakdown({ data }) {
  let start = 0;
  const gradient = data.categories.map((category) => {
    const end = start + category.share;
    const segment = `${category.color} ${start}% ${end}%`;
    start = end;
    return segment;
  }).join(", ");

  return (
    <section className="card spending-card" aria-label="Spending by category">
      <div className="analytics-card-heading">
        <div>
          <h2 className="section-title">Spending by category</h2>
          <p>Where your money goes</p>
        </div>
        <button className="period-button" type="button">This month <span>⌄</span></button>
      </div>
      <div className="spending-summary">
        <div className="category-chart" style={{ background: `conic-gradient(${gradient})` }}>
          <div className="category-chart-center">
            <span>Total expenses</span>
            <strong>{data.totalExpenses}</strong>
          </div>
        </div>
        <div className="category-list">
          {data.categories.map((category) => (
            <div className="category-row" key={category.name}>
              <span className="category-label">
                <i className="category-swatch" style={{ backgroundColor: category.color }} />
                <span>{category.name}</span>
              </span>
              <strong>{category.amount}</strong>
              <small>{category.share}%</small>
            </div>
          ))}
        </div>
      </div>
      <div className="budget-note">
        <span className="budget-icon">✦</span>
        <span>You are spending <strong>8% less</strong> than last month.</span>
      </div>
    </section>
  );
}

export default function AnalyticsPage({ data }) {
  return (
    <div className="analytics-view">
      <header className="analytics-heading">
        <div>
          <span className="analytics-eyebrow">YOUR FINANCES AT A GLANCE</span>
          <h1>Analytics</h1>
          <p>See how your money is moving this month.</p>
        </div>
        <button className="analytics-period" type="button">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M16 3v4M8 3v4M3 10h18" />
          </svg>
          <span>May 1 – May 30</span>
          <span className="period-chevron">⌄</span>
        </button>
      </header>
      <div className="analytics-kpis">
        {data.kpis.map((metric) => <MetricCard key={metric.label} metric={metric} />)}
      </div>
      <div className="analytics-main-grid">
        <CashflowChart data={data} />
        <SpendingBreakdown data={data} />
      </div>
      <p className="analytics-demo-note">Sample analytics data — connect your account to see your real numbers.</p>
    </div>
  );
}
