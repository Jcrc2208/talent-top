import { useState } from "react";

export default function QuickChargeBox() {
  const [message, setMessage] = useState("");

  function sendMoney() {
    setMessage("Transferencia de $266 preparada");
    window.setTimeout(() => setMessage(""), 2200);
  }

  return (
    <>
      <section className="card quick-card" aria-label="Enviar dinero">
        <div className="send-panel">
          <div className="transfer-heading">
            <div>
              <h2 className="section-title">Send money to</h2>
              <p>Choose a contact and send instantly</p>
            </div>
            <button className="more-button" type="button" aria-label="Más opciones">···</button>
          </div>
          <div className="avatar-row" aria-label="Destinatarios frecuentes">
            <button className="recipient-choice selected" type="button" aria-label="Ana R.">
              <span className="recipient-avatar">AR</span><small>Ana R.</small>
            </button>
            <button className="recipient-choice" type="button" aria-label="Juan M.">
              <span className="recipient-avatar">JM</span><small>Juan M.</small>
            </button>
            <button className="recipient-choice" type="button" aria-label="Laura C.">
              <span className="recipient-avatar">LC</span><small>Laura C.</small>
            </button>
            <button className="recipient-choice add-choice" type="button" aria-label="Agregar destinatario">
              <span className="add-recipient">+</span><small>New</small>
            </button>
          </div>
          <div className="transfer-select">
            <button type="button" aria-label="Cuenta origen">
              <span className="account-brand">V</span>
              <span className="account-copy"><strong>VISA</strong><small>•••• 3528</small></span>
              <span>⌄</span>
            </button>
            <button type="button" aria-label="Moneda">
              <span className="account-copy"><strong>USD</strong><small>United States Dollar</small></span>
              <span>⌄</span>
            </button>
          </div>
          <div className="amount-row">
            <label className="amount-label" htmlFor="transfer-amount">Amount
              <span className="amount-input"><span>$</span><input id="transfer-amount" value="266.00" readOnly aria-label="Monto de transferencia" /></span>
            </label>
          </div>
          <button className="send-button" type="button" onClick={sendMoney}>Send money <span>→</span></button>
        </div>
      </section>
      {message && <div className="toast show" role="status">{message}</div>}
    </>
  );
}
