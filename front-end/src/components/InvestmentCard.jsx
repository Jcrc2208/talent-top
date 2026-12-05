export default function InvestmentCard() {
  return (
    <section className="card investment-card" aria-label="Investment">
      <div className="investment-heading">
        <h2 className="section-title">Investment</h2>
        <button type="button" className="period-button">This month <span>⌄</span></button>
      </div>
      <div className="investment-items">
        <article className="investment-item">
          <div className="investment-item-top">
            <span className="investment-symbol">↗</span>
            <span className="investment-change">+8.4%</span>
          </div>
          <strong>$13,240</strong>
          <span className="investment-label">Total invested</span>
          <svg className="investment-sparkline" viewBox="0 0 120 25" preserveAspectRatio="none" aria-hidden="true">
            <path d="M1 21 C14 18 17 20 27 14 S43 18 51 12 S65 15 75 8 S91 12 99 5 S111 8 119 2" />
          </svg>
        </article>
        <article className="investment-item">
          <div className="investment-item-top">
            <span className="investment-symbol violet">◈</span>
            <span className="investment-change">+12.6%</span>
          </div>
          <strong>$7,840</strong>
          <span className="investment-label">Portfolio growth</span>
          <svg className="investment-sparkline violet-line" viewBox="0 0 120 25" preserveAspectRatio="none" aria-hidden="true">
            <path d="M1 20 C13 19 18 14 29 17 S44 13 53 15 S69 7 78 11 S91 9 100 4 S112 7 119 2" />
          </svg>
        </article>
      </div>
    </section>
  );
}
