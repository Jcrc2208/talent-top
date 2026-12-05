const icons = {
  grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
  chart: <><path d="M3 17V10M8 17V7M13 17V12M18 17V4" /><path d="M2 20h20" /></>,
  wallet: <><rect x="3" y="5" width="18" height="15" rx="3" /><path d="M16 11h5v5h-5a2.5 2.5 0 0 1 0-5Z" /></>,
  card: <><rect x="2" y="5" width="20" height="14" rx="3" /><path d="M2 10h20" /></>,
};

export default function Sidebar({ activeItem, onNavigate }) {
  const items = [
    ["grid", "Dashboard"],
    ["chart", "Analytics"],
    ["wallet", "Wallet"],
    ["card", "Cards"],
  ];

  return (
    <aside className="sidebar" aria-label="Navegacion principal">
      <div className="brand-mark" aria-label="Talent Top"><span /></div>
      <nav className="nav-list">
        {items.map(([name, label]) => (
          <button
            className={`nav-button ${activeItem === label ? "active" : ""}`}
            type="button"
            key={label}
            title={label}
            aria-label={label}
            aria-current={activeItem === label ? "page" : undefined}
            onClick={() => onNavigate(label)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              {icons[name]}
            </svg>
          </button>
        ))}
      </nav>
      <div className="sidebar-profile">
        <div className="profile-avatar" aria-label="Perfil">JC</div>
      </div>
    </aside>
  );
}
