function InvestmentHolding({ holding }) {
  return (
    <article className="holding-row">
      <span className="holding-symbol">{holding.symbol}</span>
      <span className="holding-name">
        <strong>{holding.name}</strong>
        <small>{holding.description}</small>
      </span>
      <span className="holding-allocation">
        <i><span style={{ width: `${holding.share}%` }} /></i>
        <small>{holding.share}%</small>
      </span>
      <strong className="holding-value">{holding.value}</strong>
      <span className="holding-change">{holding.change}</span>
    </article>
  );
}

export default function InvestmentPage({ data }) {
  return (
    <div className="page-view investment-view">
      <header className="page-heading">
        <div>
          <span className="analytics-eyebrow">GROW YOUR MONEY</span>
          <h1>Investment</h1>
          <p>A simple view of your demo portfolio.</p>
        </div>
        <span className="investment-period-label">This month</span>
      </header>
      <div className="investment-overview-grid">
        <section className="card investment-value-card">
          <div className="investment-value-copy">
            <span>Portfolio value</span>
            <strong>{data.portfolio.value}</strong>
            <small><b>{data.portfolio.change}</b> this month</small>
          </div>
          <svg className="portfolio-chart" viewBox="0 0 640 160" preserveAspectRatio="none" role="img" aria-label="Portfolio value trend">
            <defs>
              <linearGradient id="portfolio-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#70d2be" stopOpacity=".24" />
                <stop offset="100%" stopColor="#70d2be" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path className="portfolio-area" d={`${data.portfolio.path} L640 160 L0 160 Z`} />
            <path className="portfolio-line" d={data.portfolio.path} />
          </svg>
        </section>
        <section className="card investment-return-card">
          <span className="return-icon">↗</span>
          <span className="return-label">Return this month</span>
          <strong>{data.portfolio.returnAmount}</strong>
          <small>{data.portfolio.change} return</small>
        </section>
      </div>
      <section className="card holdings-card">
        <div className="page-card-heading">
          <div>
            <h2 className="section-title">My investments</h2>
            <p>{data.portfolio.holdingCount} holdings · diversified portfolio</p>
          </div>
          <span className="investment-period-label">Value</span>
        </div>
        <div className="holdings-list">
          {data.investments.map((holding) => <InvestmentHolding key={holding.symbol} holding={holding} />)}
        </div>
      </section>
      <p className="analytics-demo-note">Sample portfolio data — connect your account to see your real numbers.</p>
    </div>
  );
}
