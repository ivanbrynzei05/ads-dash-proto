/* Side-by-side comparison of 3 distinct UI design languages, reusing the real components */
const { useState: useStateCmp } = React;

// Each variant is a real SKIN (structure + type + shape), not just a recolor.
// skin "" = app.css defaults (Soft SaaS); others restyle via skins.css classes.
const VARIANTS = [
  {
    id: "soft", skin: "", label: "A · Soft SaaS (поточний)",
    sub: "округлі картки, м'які тіні, теракота — те, що вже зібрано",
    tblH: 960, dashH: 1020,
  },
  {
    id: "ios", skin: "skin-ios", label: "B · iOS / Apple",
    sub: "системний шрифт, великі скруглення, pill-контролі, iOS-перемикачі, напівпрозорий тулбар",
    tblH: 960, dashH: 1060,
  },
  {
    id: "swiss", skin: "skin-swiss", label: "C · Swiss / Editorial",
    sub: "гострі кути, чорнило, моноцифри, UPPERCASE-лейбли, тонкі лінійки, без тіней",
    tblH: 940, dashH: 1040,
  },
];

const COMPARE_COLS = ["leads", "costPerLead", "approveRate", "spend", "buyoutRate", "roi", "romi"];

function Frame({ skin, children }) {
  return (
    <div className={skin} style={{ background: "var(--bg)", color: "var(--text)", width: "100%", height: "100%",
      fontFamily: "var(--sans)", overflow: "hidden", display: "flex", flexDirection: "column" }}>
      {children}
    </div>
  );
}

function CampaignsFrame({ v }) {
  // local no-op date state per frame
  const [d, setD] = useStateCmp("Сьогодні");
  return (
    <Frame skin={v.skin}>
      <Campaigns role="owner" density="Звичайна" dateLabel={d} setDateLabel={setD} initialCols={COMPARE_COLS} />
    </Frame>
  );
}

function DashFrame({ v }) {
  return (
    <Frame skin={v.skin}>
      <div className="content" style={{ overflow: "hidden" }}>
        <Dashboard layout="balanced" role="owner" />
      </div>
    </Frame>
  );
}

function Compare() {
  return (
    <DesignCanvas>
      <DCSection id="table" title="Таблиця кампаній" subtitle="Той самий екран у трьох різних мовах інтерфейсу — розкладка фільтрів як у рекламному кабінеті">
        {VARIANTS.map((v) => (
          <DCArtboard key={v.id} id={"tbl-" + v.id} label={v.label} width={1180} height={v.tblH}>
            <CampaignsFrame v={v} />
          </DCArtboard>
        ))}
      </DCSection>
      <DCSection id="dash" title="Дашборд овнера" subtitle="Ті самі три мови інтерфейсу на дашборді — KPI, графік лідів, топ-списки">
        {VARIANTS.map((v) => (
          <DCArtboard key={v.id} id={"dash-" + v.id} label={v.label} width={1080} height={v.dashH}>
            <DashFrame v={v} />
          </DCArtboard>
        ))}
      </DCSection>
    </DesignCanvas>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Compare />);
