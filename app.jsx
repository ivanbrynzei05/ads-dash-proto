/* App shell: sidebar, topbar, routing, role/theme, Tweaks wiring */
const { useState: useStateA, useEffect: useEffectA } = React;

const ACCENTS = ["#006FEE", "#7828C8", "#17C964", "#F31260", "#D97757"];
const DENSITY_MAP = { "Компактна": ["6px", "12.5px"], "Звичайна": ["11px", "13px"], "Простора": ["16px", "13.5px"] };
const LAYOUT_MAP = { "Збалансована": "balanced", "Фокус": "focus", "Щільна": "dense" };

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "dark": false,
  "accent": "#006FEE",
  "radius": 14,
  "density": "Звичайна",
  "layout": "Збалансована",
  "onbStyle": "Верхній степер"
}/*EDITMODE-END*/;

const NAV = [
  { id: "dashboard", label: "Дашборд", icon: "grid" },
  { id: "campaigns", label: "Кампанії", icon: "table" },
  { id: "statistics", label: "Статистика", icon: "stats" },
  { id: "settings", label: "Налаштування", icon: "settings" },
];
const ROLES = ["Овнер", "Тімлід", "Баєр"];
const ROLE_KEY = { "Овнер": "owner", "Тімлід": "teamlead", "Баєр": "buyer" };

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [page, setPage] = useStateA("dashboard");
  const [collapsed, setCollapsed] = useStateA(false);
  const [role, setRole] = useStateA("Овнер");
  const [dateLabel, setDateLabel] = useStateA("Сьогодні");

  // primary boot — connecting to ad accounts on first load
  const [booting, setBooting] = useStateA(true);
  useEffectA(() => {
    const id = setTimeout(() => setBooting(false), 1300);
    return () => clearTimeout(id);
  }, []);



  // apply tweaks
  useEffectA(() => {
    document.documentElement.setAttribute("data-theme", t.dark ? "dark" : "light");
  }, [t.dark]);
  useEffectA(() => {
    const r = document.documentElement;
    r.style.setProperty("--accent", t.accent);
    r.style.setProperty("--accent-hover", `color-mix(in oklab, ${t.accent} 86%, black)`);
    r.style.setProperty("--accent-weak", `color-mix(in oklab, ${t.accent} 15%, var(--surface))`);
    r.style.setProperty("--radius", t.radius + "px");
    const [py, fs] = DENSITY_MAP[t.density] || DENSITY_MAP["Звичайна"];
    r.style.setProperty("--row-py", py);
    r.style.setProperty("--row-fs", fs);
  }, [t.accent, t.radius, t.density]);

  const roleKey = ROLE_KEY[role];
  const titles = { dashboard: "Дашборд", campaigns: "Кампанії", statistics: "Статистика", settings: "Налаштування", onboarding: "Первинне налаштування" };

  if (booting) return <BootSplash />;

  return (
    <div className={"shell" + (collapsed ? " collapsed" : "")}>
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">A</div>
          {!collapsed && <div><div className="brand-name">AdMetric</div><div className="brand-sub">аналітика реклами</div></div>}
        </div>
        {!collapsed && <div className="nav-label">Розділи</div>}
        {NAV.map((n) => (
          <button key={n.id} className={"nav-item" + (page === n.id ? " active" : "")} onClick={() => setPage(n.id)} title={n.label}>
            <Icon name={n.icon} size={19} />{!collapsed && n.label}
          </button>
        ))}

        <div className="sidebar-foot">
          {!collapsed && (
            <button className="launch-setup" onClick={() => setPage("onboarding")} title="Запустити первинне налаштування">
              <Icon name="rocket" size={18} />
              <span><span className="launch-setup-t">Первинне налаштування</span><span className="launch-setup-s">демо-майстер по кроках</span></span>
            </button>
          )}
          {collapsed && (
            <button className="nav-item" onClick={() => setPage("onboarding")} title="Запустити первинне налаштування">
              <Icon name="rocket" size={19} />
            </button>
          )}
          <button className="nav-item" onClick={() => setTweak("dark", !t.dark)} title="Тема">
            <Icon name={t.dark ? "sun" : "moon"} size={19} />{!collapsed && (t.dark ? "Світла тема" : "Темна тема")}
          </button>
          <button className="nav-item" onClick={() => setCollapsed((c) => !c)} title="Згорнути">
            <Icon name="panel" size={19} />{!collapsed && "Згорнути меню"}
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <main className="main">
        <header className="topbar">
          <div className="page-title">{titles[page]}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12.5, color: "var(--text-3)", fontWeight: 600 }}>
            <Icon name="refresh" size={15} />Оновлено щойно
          </div>
          <div className="topbar-spacer"></div>

          {page === "dashboard" && (
            <Dropdown align="right" trigger={(o) => (
              <button className="btn"><Icon name="calendar" size={16} />{dateLabel}<Icon name="chevDown" size={15} /></button>
            )}>
              {DATE_PRESETS.map((p) => (
                <div key={p} className={"dd-item dd-close" + (p === dateLabel ? " sel" : "")} onClick={() => setDateLabel(p)}>
                  {p === dateLabel && <Icon name="check" size={15} />}<span style={{ marginLeft: p === dateLabel ? 0 : 25 }}>{p}</span>
                </div>
              ))}
            </Dropdown>
          )}

          {/* role switcher */}
          <Dropdown align="right" trigger={(o) => (
            <button className="btn"><Icon name="users" size={16} />{role}<Icon name="chevDown" size={15} /></button>
          )}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: ".05em", padding: "4px 10px 6px" }}>Переглянути як</div>
            {ROLES.map((r) => (
              <div key={r} className={"dd-item dd-close" + (r === role ? " sel" : "")} onClick={() => setRole(r)}>
                {r === role ? <Icon name="check" size={15} /> : <span style={{ width: 15 }}></span>}{r}
              </div>
            ))}
          </Dropdown>

          <button className="icon-btn bare"><Icon name="bell" size={19} /></button>
          <div className="avatar" style={{ background: "var(--accent)", width: 36, height: 36 }}>ОВ</div>
        </header>

        {page === "dashboard" && <div className="content"><Dashboard layout={LAYOUT_MAP[t.layout] || "balanced"} role={roleKey} /></div>}
        {page === "campaigns" && <Campaigns role={roleKey} density={t.density} dateLabel={dateLabel} setDateLabel={setDateLabel} />}
        {page === "statistics" && <div className="content"><Statistics /></div>}
        {page === "settings" && <div className="content"><SettingsPage /></div>}
        {page === "onboarding" && <Onboarding variant={t.onbStyle === "Верхній степер" ? "stepper" : "rail"} onFinish={() => setPage("dashboard")} />}
      </main>

      {/* TWEAKS */}
      <TweaksPanel>
        <TweakSection label="Вигляд" />
        <TweakToggle label="Темна тема" value={t.dark} onChange={(v) => setTweak("dark", v)} />
        <TweakColor label="Акцент" value={t.accent} options={ACCENTS} onChange={(v) => setTweak("accent", v)} />
        <TweakSlider label="Радіус" value={t.radius} min={4} max={22} step={1} unit="px" onChange={(v) => setTweak("radius", v)} />
        <TweakSection label="Таблиця" />
        <TweakRadio label="Щільність" value={t.density} options={["Компактна", "Звичайна", "Простора"]} onChange={(v) => setTweak("density", v)} />
        <TweakSection label="Дашборд" />
        <TweakSelect label="Розкладка" value={t.layout} options={["Збалансована", "Фокус", "Щільна"]} onChange={(v) => setTweak("layout", v)} />
        <TweakSection label="Первинне налаштування" />
        <TweakRadio label="Стиль майстра" value={t.onbStyle} options={["Бічна навігація", "Верхній степер"]} onChange={(v) => setTweak("onbStyle", v)} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
