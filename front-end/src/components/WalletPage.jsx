function AccountRow({ account }) {
  return (
    <article className="wallet-account-row">
      <span className={`wallet-account-icon ${account.symbol === "S" ? "savings-icon" : ""}`}>{account.symbol}</span>
      <span className="wallet-account-copy">
        <strong>{account.name}</strong>
        <small>{account.type} · {account.number}</small>
      </span>
      <strong className="wallet-account-balance">{account.balance}</strong>
    </article>
  );
}

function WalletMovement({ movement }) {
  return (
    <article className="wallet-movement-row">
      <span className={`transaction-mark ${movement.positive ? "incoming" : ""}`}>
        {movement.positive ? "↙" : "↗"}
      </span>
      <span className="transaction-description">
        <strong>{movement.name}</strong>
        <small>{movement.time}</small>
      </span>
      <strong className={`transaction-value ${movement.positive ? "positive" : ""}`}>{movement.amount}</strong>
    </article>
  );
}

export default function WalletPage({ data }) {
  return (
    <div className="page-view wallet-view">
      <header className="page-heading">
        <div>
          <span className="analytics-eyebrow">YOUR ACCOUNTS</span>
          <h1>Wallet</h1>
          <p>All your money, in one place.</p>
        </div>
      </header>
      <section className="card wallet-total-card">
        <div className="wallet-total-copy">
          <span>Total balance</span>
          <strong>{data.balance}</strong>
          <small><i /> All accounts</small>
        </div>
        <div className="wallet-total-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="5" width="18" height="15" rx="3" />
            <path d="M3 9h18M16 14h2" />
          </svg>
        </div>
        <div className="wallet-total-glow" />
      </section>
      <div className="wallet-content-grid">
        <section className="card wallet-accounts-card">
          <div className="page-card-heading">
            <div>
              <h2 className="section-title">My accounts</h2>
              <p>{data.accounts.length} accounts</p>
            </div>
            <span className="page-card-action">•••</span>
          </div>
          <div className="wallet-account-list">
            {data.accounts.map((account) => <AccountRow account={account} key={account.number} />)}
          </div>
        </section>
        <section className="card wallet-movements-card">
          <div className="page-card-heading">
            <div>
              <h2 className="section-title">Recent activity</h2>
              <p>Your latest account movements</p>
            </div>
          </div>
          <div className="wallet-movement-list">
            {data.activities.map((movement) => <WalletMovement movement={movement} key={movement.name} />)}
          </div>
        </section>
      </div>
    </div>
  );
}
