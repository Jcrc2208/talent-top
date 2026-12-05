import QuickChargeBox from "./QuickChargeBox.jsx";

export default function TransferPage() {
  return (
    <div className="page-view transfer-view">
      <header className="page-heading">
        <div>
          <span className="analytics-eyebrow">MOVE MONEY</span>
          <h1>Transfer</h1>
          <p>Send money to the people who matter.</p>
        </div>
      </header>
      <div className="transfer-page-content">
        <QuickChargeBox />
        <p className="transfer-demo-note">Transfers are a demo preview and will not move real money.</p>
      </div>
    </div>
  );
}
