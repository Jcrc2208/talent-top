import { useState } from "react";
import ActiveQrPanel from "./ActiveQrPanel.jsx";

export default function CardsPage({ data, title = "Cards" }) {
  const [isFrozen, setIsFrozen] = useState(false);

  return (
    <div className="page-view cards-view">
      <header className="page-heading">
        <div>
          <span className="analytics-eyebrow">PAYMENT METHODS</span>
          <h1>{title}</h1>
          <p>Manage your card and keep it under control.</p>
        </div>
        <span className={`card-status-pill ${isFrozen ? "is-frozen" : ""}`}>
          <i /> {isFrozen ? "Frozen" : "Active"}
        </span>
      </header>
      <div className="cards-page-grid">
        <ActiveQrPanel data={data} />
        <section className="card card-management">
          <div className="page-card-heading">
            <div>
              <h2 className="section-title">Card controls</h2>
              <p>VISA · {data.number}</p>
            </div>
            <span className="card-settings-icon" aria-hidden="true">···</span>
          </div>
          <div className={`freeze-banner ${isFrozen ? "is-frozen" : ""}`}>
            <span className="freeze-icon">{isFrozen ? "Ⅱ" : "✓"}</span>
            <span>
              <strong>{isFrozen ? "Card frozen" : "Card is ready to use"}</strong>
              <small>{isFrozen ? "Payments are temporarily paused." : "Your card is active and protected."}</small>
            </span>
          </div>
          <button
            className={`freeze-button ${isFrozen ? "is-frozen" : ""}`}
            type="button"
            aria-pressed={isFrozen}
            onClick={() => setIsFrozen((frozen) => !frozen)}
          >
            {isFrozen ? "Unfreeze card" : "Freeze card"}
          </button>
          <div className="card-detail-list">
            <div><span>Card holder</span><strong>{data.holder}</strong></div>
            <div><span>Card number</span><strong>{data.number}</strong></div>
            <div><span>Available balance</span><strong>{data.balance}</strong></div>
          </div>
          <p className="card-demo-note">Card controls are a demo preview.</p>
        </section>
      </div>
    </div>
  );
}
