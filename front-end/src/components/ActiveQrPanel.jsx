export default function ActiveQrPanel({ data }) {
  return (
    <section className="card active-card" aria-label="My card">
      <div className="card-heading-row">
        <h2 className="section-title">My card</h2>
        <div className="card-heading-actions">
          <button type="button" aria-label="Anterior">‹</button>
          <button type="button" aria-label="Siguiente">›</button>
        </div>
      </div>
      <div className="card-stack">
        <div className="credit-card behind-left" />
        <div className="credit-card front">
          <div className="bank-card-head"><span /><div className="visa">VISA</div></div>
          <div className="card-chip"><span /></div>
          <div className="card-number">{data.number}</div>
          <div className="card-name">{data.holder}</div>
          <div className="card-contactless">)))</div>
        </div>
        <div className="credit-card behind-right" />
      </div>
      <div className="active-card-balance">
        <span>Available balance</span>
        <strong>{data.balance}</strong>
      </div>
    </section>
  );
}
