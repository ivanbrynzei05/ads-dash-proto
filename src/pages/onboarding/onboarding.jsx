/* Майстер первинного налаштування (ліва навігація по кроках)
   + сторінка «Налаштування» (таби). Стан тримається тут, секції — з onboarding-sections.jsx */
const { useState: useStateW } = React;

/* ======================= МАЙСТЕР ПО КРОКАХ (2 вигляди) ======================= */
function Onboarding({ onFinish, variant }) {
  const [data, setData] = useStateW(defaultSetup());
  const [step, setStep] = useStateW(0);
  const [done, setDone] = useStateW(false);
  const set = (key, val) => setData((d) => ({ ...d, [key]: val }));

  const cur = SETUP_STEPS[step];
  const isLast = step === SETUP_STEPS.length - 1;
  const completed = SETUP_STEPS.map((s) => s.done(data));
  const progress = Math.round((completed.filter(Boolean).length / SETUP_STEPS.length) * 100);
  const goNext = () => isLast ? setDone(true) : setStep((s) => Math.min(SETUP_STEPS.length - 1, s + 1));
  const goPrev = () => setStep((s) => Math.max(0, s - 1));

  if (done) {
    return (
      <div className="wiz-done">
        <div className="wiz-done-mark"><Icon name="check" size={22} /></div>
        <h2>Налаштування завершено</h2>
        <p>Акаунт налаштовано. Перейдіть до дашборду — дані почнуть надходити з підключених джерел.</p>
        <div className="wiz-done-summary">
          <div><span className="dot on"></span>CRM: {(data.crm || []).length ? (data.crm || []).map((c) => CRMS_NAME(c.provider)).join(", ") : "—"}</div>
          <div><span className="dot on"></span>Кабінети: {Object.values(data.accounts).reduce((n, a) => n + (Array.isArray(a) ? a.length : a ? 1 : 0), 0)}</div>
          <div><span className="dot on"></span>Колцентри: {data.callCenters.length}</div>
          <div><span className="dot on"></span>Тариф: {data.plan ? data.plan.toUpperCase() : "—"}</div>
        </div>
        <button className="btn primary lg" onClick={() => onFinish && onFinish()}><Icon name="grid" size={17} />Перейти до дашборду</button>
      </div>
    );
  }

  const body = <cur.Comp value={data[stepKey(cur.id)]} onChange={(v) => set(stepKey(cur.id), v)} />;
  const footer = (
    <>
      <button className="btn" disabled={step === 0} onClick={goPrev}><Icon name="chevRight" size={16} style={{ transform: "rotate(180deg)" }} />Назад</button>
      <div className="wiz-foot-dots">
        {SETUP_STEPS.map((s, i) => <span key={i} className={"wiz-dot" + (i === step ? " active" : "") + (completed[i] ? " done" : "")}></span>)}
      </div>
      {isLast
        ? <button className="btn primary" onClick={goNext}><Icon name="check" size={16} />Завершити</button>
        : <button className="btn primary" onClick={goNext}>Далі<Icon name="chevRight" size={16} /></button>}
    </>
  );

  /* ---- ВИГЛЯД 2: таб-навігація зверху, центрований контент ---- */
  if (variant === "stepper") {
    return (
      <div className="wiz2">
        <div className="wiz2-scroll">
          <div className="wiz2-inner">
            <div className="wiz2-header">
              <div>
                <h1 className="wiz2-title">Налаштування облікового запису</h1>
                <p className="wiz2-subtitle">Крок {step + 1} з {SETUP_STEPS.length}</p>
              </div>
              <button className="btn ghost sm" onClick={() => onFinish && onFinish()}>Пропустити</button>
            </div>
            <nav className="step-nav">
              {SETUP_STEPS.map((s, i) => (
                <button key={s.id}
                  className={"step-nav-item" + (i === step ? " active" : "") + (completed[i] ? " done" : "")}
                  onClick={() => setStep(i)}>
                  <span className="step-nav-num">{completed[i] ? <Icon name="check" size={12} /> : i + 1}</span>
                  <span className="step-nav-lbl">{s.title}</span>
                </button>
              ))}
            </nav>
            <div className="wiz2-card">
              <div className="wiz2-card-head">
                <div>
                  <h2>{cur.title}</h2>
                  <p>{cur.desc}</p>
                </div>
              </div>
              <div className="wiz2-card-body">{body}</div>
            </div>
          </div>
        </div>
        <div className="wiz-foot wiz2-foot">{footer}</div>
      </div>
    );
  }

  /* ---- ВИГЛЯД 1: бічна навігація ---- */
  return (
    <div className="wiz">
      <aside className="wiz-rail">
        <div className="wiz-rail-head">
          <div className="wiz-rail-title">Первинне налаштування</div>
          <div className="wiz-rail-sub">Підключіть джерела даних</div>
        </div>
        <div className="wiz-prog"><span style={{ width: progress + "%" }}></span></div>
        <div className="wiz-prog-lbl">{progress}% завершено</div>
        <div className="wiz-steps">
          {SETUP_STEPS.map((s, i) => (
            <button key={s.id} className={"wiz-step" + (i === step ? " active" : "") + (completed[i] ? " done" : "")} onClick={() => setStep(i)}>
              <span className="wiz-num">{completed[i] ? <Icon name="check" size={15} /> : i + 1}</span>
              <span className="wiz-step-txt">
                <span className="wiz-step-title">{s.rail}</span>
                <span className="wiz-step-desc">{s.desc}</span>
              </span>
            </button>
          ))}
        </div>
        <button className="wiz-skip" onClick={() => onFinish && onFinish()}>Пропустити поки що</button>
      </aside>

      <section className="wiz-main">
        <div className="wiz-head">
          <div className="wiz-head-step">Крок {step + 1} з {SETUP_STEPS.length}</div>
          <h2>{cur.title}</h2>
          <p>{cur.desc}</p>
        </div>
        <div className="wiz-body">{body}</div>
        <div className="wiz-foot">{footer}</div>
      </section>
    </div>
  );
}
function stepKey(id) { return id === "accounts" ? "accounts" : id === "callcenters" ? "callCenters" : id === "plan" ? "plan" : "crm"; }
function CRMS_NAME(id) { return id === "lpcrm" ? "LP CRM" : id === "salesdrive" ? "SalesDrive" : id; }

/* ======================= ВАРІАНТ 2 — СТОРІНКА НАЛАШТУВАНЬ (ТАБИ) ======================= */
function SettingsPage() {
  const [data, setData] = useStateW(() => {
    // settings page shows an already-configured account
    return {
      crm: [
        { id: 1, provider: "lpcrm",      apiKey: "lp_live_8f3ad92c", subdomain: "company",  connected: true },
        { id: 2, provider: "salesdrive", apiKey: "sd_api_9c2e77b1",  subdomain: "myshop",   connected: true },
      ],
      accounts: {
        facebook: [
          { accId: "act_1816301413098314", name: "Основний Business Manager", spend: "₴ 84 200 / міс" },
          { accId: "act_2299481007733120", name: "Тест — UA", spend: "₴ 12 500 / міс" },
        ],
        google: [{ accId: "472-918-3360", name: "MCC Україна", spend: "₴ 60 400 / міс" }],
        tiktok: [],
      },
      callCenters: [
        { id: 1, name: "CallPro", approvePct: 32, offices: 2 },
        { id: 2, name: "Власний відділ", approvePct: 28, offices: 1 },
      ],
      plan: "pro",
    };
  });
  const [tab, setTab] = useStateW("crm");
  const [saved, setSaved] = useStateW(true);
  const set = (key, val) => { setData((d) => ({ ...d, [key]: val })); setSaved(false); };
  const cur = SETUP_STEPS.find((s) => s.id === tab);

  return (
    <div className="settings-page">
      <div className="settings-tabs">
        {SETUP_STEPS.map((s) => (
          <button key={s.id} className={"settings-tab" + (tab === s.id ? " active" : "")} onClick={() => setTab(s.id)}>
            <Icon name={s.icon} size={16} />{s.title}
          </button>
        ))}
      </div>
      <div className="settings-body">
        <div className="settings-head">
          <div>
            <h3>{cur.title}</h3>
            <p>{cur.desc}</p>
          </div>
          <button className={"btn " + (saved ? "" : "primary")} onClick={() => setSaved(true)} disabled={saved}>
            <Icon name={saved ? "check" : "download"} size={16} />{saved ? "Збережено" : "Зберегти зміни"}
          </button>
        </div>
        <div className="settings-panel">
          <cur.Comp value={data[stepKey(cur.id)]} onChange={(v) => set(stepKey(cur.id), v)} />
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Onboarding, SettingsPage });
