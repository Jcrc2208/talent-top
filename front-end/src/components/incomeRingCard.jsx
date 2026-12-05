export default function IncomeRingCard({ data }) {
  return (
    <section className="card income-card" aria-label={data.label}>
      <div>
        <h2 className="section-title">{data.label}</h2>
        <div className="ring-wrap">
          <div className="income-ring">
            <div className="ring-value">
              <strong>{data.value}</strong>
              <span>Month</span>
            </div>
          </div>
        </div>
      </div>
      <div className="income-stats">
        <div className="mini-stat"><div><strong>{data.received}</strong><span>Received</span></div></div>
        <div className="mini-stat"><div><strong>{data.transfer}</strong><span>Transfer</span></div></div>
      </div>
    </section>
  );
}
