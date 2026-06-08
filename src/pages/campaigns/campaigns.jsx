/* Campaign table — toolbar/filter layout modelled on an ads-manager grid */
const { useState: useStateC, useMemo } = React;

const COL_GROUPS = [
{ id: "perf", label: "Результативність" },
{ id: "money", label: "Гроші та витрати" },
{ id: "derived", label: "Розрахунки" }];

const PRESETS = {
  "Усі стовпці": null,
  "Результативність": ["perf"],
  "Гроші": ["money"],
  "Розрахунки": ["derived"]
};

function Toggle({ on, onChange }) {
  return (
    <label className="switch" onClick={(e) => e.stopPropagation()}>
      <input type="checkbox" checked={on} onChange={onChange} />
      <span className="track"></span><span className="thumb"></span>
    </label>);

}

function Check({ on, onClick }) {
  return (
    <span className={"checkbox" + (on ? " on" : "")} onClick={onClick}>
      {on && <Icon name="check" size={12} />}
    </span>);

}

function PlatformBadge({ id, size = 14 }) {
  const p = (DATA.PLATFORMS || []).find((x) => x.id === id);
  if (!p) return null;
  const logos = {
    facebook:
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
        <path fill="#1877F2" d="M24 12c0-6.627-5.373-12-12-12S0 5.373 0 12c0 5.99 4.388 10.954 10.125 11.854V15.47H7.078V12h3.047V9.356c0-3.007 1.792-4.668 4.533-4.668 1.312 0 2.686.234 2.686.234v2.953H15.83c-1.49 0-1.955.925-1.955 1.874V12h3.328l-.532 3.469h-2.796v8.385C19.612 22.954 24 17.99 24 12z" />
      </svg>,

    google:
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
        <path fill="#4285F4" d="M23.52 12.273c0-.851-.076-1.67-.218-2.455H12v4.642h6.458a5.52 5.52 0 0 1-2.394 3.622v3.011h3.878c2.269-2.09 3.578-5.165 3.578-8.82z" />
        <path fill="#34A853" d="M12 24c3.24 0 5.956-1.075 7.942-2.907l-3.878-3.01c-1.075.72-2.45 1.145-4.064 1.145-3.125 0-5.77-2.11-6.714-4.948H1.276v3.11A11.997 11.997 0 0 0 12 24z" />
        <path fill="#FBBC05" d="M5.286 14.28A7.213 7.213 0 0 1 4.91 12c0-.79.137-1.558.376-2.28V6.61H1.276A11.997 11.997 0 0 0 0 12c0 1.937.464 3.769 1.276 5.39l4.01-3.11z" />
        <path fill="#EA4335" d="M12 4.773c1.762 0 3.343.605 4.587 1.794l3.44-3.44C17.952 1.19 15.235 0 12 0A11.997 11.997 0 0 0 1.276 6.61l4.01 3.11C6.23 6.882 8.875 4.773 12 4.773z" />
      </svg>,

    tiktok:
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
        <path className="tt-base" fill="#000" d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 10.692 6.33 6.33 0 0 0 10.857-4.424V8.687a8.182 8.182 0 0 0 4.773 1.526V6.79a4.831 4.831 0 0 1-1.003-.104z" />
        <path fill="#25F4EE" d="M5.633 16.42a2.895 2.895 0 0 1 3.183-4.51V8.39a6.33 6.33 0 0 0-5.394 10.692 6.33 6.33 0 0 1 2.211-2.662z" />
        <path fill="#FE2C55" d="M20.592 6.79V6.686a4.793 4.793 0 0 1-2.767-.869 4.793 4.793 0 0 0 2.767.973z" />
      </svg>

  };
  const logo = logos[id];
  return (
    <span className="pf-badge" title={"Кабінет: " + p.label} style={{ width: size, height: size }}>
      {logo || <span style={{ display: "grid", placeItems: "center", width: "100%", height: "100%", background: p.color, color: "#fff", fontWeight: 800, fontSize: size * 0.55, borderRadius: 6 }}>{p.short}</span>}
    </span>);

}

function valueCell(c, col) {
  const v = c[col.key];
  const cls = "num";
  if (col.key === "roi" || col.key === "romi" || col.key === "probableIncome" || col.key === "ownerIncome") {
    return <span className={"pill " + (v >= 0 ? "pos" : "neg")}>{fmt(v, col.unit)}</span>;
  }
  if (col.key === "approveRate" || col.key === "buyoutRate") {
    return (
      <span style={{ display: "inline-flex", alignItems: "center", gap: 8, justifyContent: "flex-end" }}>
        <span className="mini" style={{ width: 44, flex: "none" }}><span style={{ width: Math.min(100, v) + "%" }}></span></span>
        <span className={cls} style={{ display: "inline-block", width: 48, textAlign: "right", flex: "none" }}>{fmt(v, col.unit)}</span>
      </span>);

  }
  return <span className={cls}>{fmt(v, col.unit)}</span>;
}

function Campaigns(props) {
  const { role, density, dateLabel, setDateLabel } = props;
  const allCols = useMemo(() => DATA.COLUMNS.filter((c) => !(c.owner && role === "buyer")), [role]);
  const [visible, setVisible] = useStateC(() => Object.fromEntries(allCols.map((c) => [c.key, props.initialCols ? props.initialCols.includes(c.key) : true])));
  const [sort, setSort] = useStateC({ key: "spend", dir: "desc" });
  const [query, setQuery] = useStateC("");
  const [statusFilter, setStatusFilter] = useStateC("all");
  const [sel, setSel] = useStateC(() => new Set());
  const [activeMap, setActiveMap] = useStateC({});
  const [entity, setEntity] = useStateC("Кампанії");
  const [portfolio, setPortfolio] = useStateC("all"); // default = all business portfolios
  const [showToggleCol, setShowToggleCol] = useStateC(true);
  const [platforms, setPlatforms] = useStateC(() => new Set(DATA.PLATFORMS.map((p) => p.id))); // all accounts on
  const [drill, setDrill] = useStateC({ campaigns: [], groups: [] });

  const DATASETS = { "Кампанії": DATA.CAMPAIGNS, "Групи оголошень": DATA.AD_GROUPS, "Оголошення": DATA.ADS };
  const ENTITY_NOUN = { "Кампанії": "кампаній", "Групи оголошень": "груп оголошень", "Оголошення": "оголошень" };
  const PLATFORM_BY_ID = useMemo(() => Object.fromEntries(DATA.PLATFORMS.map((p) => [p.id, p])), []);
  const cols = allCols.filter((c) => visible[c.key]);

  function drillOk(e, c) {
    if (e === "Групи оголошень") return drill.campaigns.length === 0 || drill.campaigns.includes(c.campaign);
    if (e === "Оголошення") return (drill.campaigns.length === 0 || drill.campaigns.includes(c.campaign)) && (drill.groups.length === 0 || drill.groups.includes(c.group));
    return true;
  }
  function baseFilter(e, c) {
    return (portfolio === "all" || c.portfolio === portfolio) && platforms.has(c.platform) && drillOk(e, c);
  }

  function setActive(c, val) {setActiveMap((m) => ({ ...m, [entity + ":" + c._i]: val }));}
  function switchEntity(e) {setEntity(e);setSel(new Set());}
  function switchPortfolio(p) {setPortfolio(p);setSel(new Set());setDrill({ campaigns: [], groups: [] });}
  function togglePlatform(id) {
    setPlatforms((s) => {const n = new Set(s);n.has(id) ? n.delete(id) : n.add(id);return n.size === 0 ? s : n;});
    setSel(new Set());
  }
  function clearDrill() {setDrill({ campaigns: [], groups: [] });}
  function drillInto(target) {
    const names = rows.filter((r) => sel.has(r._i)).map((r) => r.name);
    if (entity === "Кампанії") setDrill({ campaigns: names, groups: [] });else
    if (entity === "Групи оголошень") setDrill((d) => ({ campaigns: d.campaigns, groups: names }));
    setEntity(target);
    setSel(new Set());
  }
  // click a row's name to open its children (campaign → groups → ads)
  function drillRow(c) {
    if (entity === "Кампанії") { setDrill({ campaigns: [c.name], groups: [] }); setEntity("Групи оголошень"); }
    else if (entity === "Групи оголошень") { setDrill((d) => ({ campaigns: d.campaigns.length ? d.campaigns : [c.campaign], groups: [c.name] })); setEntity("Оголошення"); }
    setSel(new Set());
  }
  const isLeaf = entity === "Оголошення";

  const counts = useMemo(() => ({
    "Кампанії": DATA.CAMPAIGNS.filter((c) => baseFilter("Кампанії", c)).length,
    "Групи оголошень": DATA.AD_GROUPS.filter((c) => baseFilter("Групи оголошень", c)).length,
    "Оголошення": DATA.ADS.filter((c) => baseFilter("Оголошення", c)).length
  }), [portfolio, platforms, drill]);

  const rows = useMemo(() => {
    let r = (DATASETS[entity] || DATA.CAMPAIGNS).map((c, i) => ({ ...c, _i: i, active: entity + ":" + i in activeMap ? activeMap[entity + ":" + i] : c.active }));
    r = r.filter((c) => baseFilter(entity, c));
    if (query.trim()) r = r.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()));
    if (statusFilter === "on") r = r.filter((c) => c.active);
    if (statusFilter === "off") r = r.filter((c) => !c.active);
    r.sort((a, b) => {
      const av = a[sort.key],bv = b[sort.key];
      const cmp = typeof av === "string" ? av.localeCompare(bv) : av - bv;
      return sort.dir === "asc" ? cmp : -cmp;
    });
    return r;
  }, [entity, portfolio, platforms, drill, query, statusFilter, sort, activeMap]);

  const totals = useMemo(() => DATA.totals(rows), [rows]);

  function toggleSort(key) {
    setSort((s) => s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: "desc" });
  }
  function toggleSel(i) {
    setSel((s) => {const n = new Set(s);n.has(i) ? n.delete(i) : n.add(i);return n;});
  }
  const allSel = rows.length > 0 && rows.every((r) => sel.has(r._i));
  function toggleAll() {
    setSel(allSel ? new Set() : new Set(rows.map((r) => r._i)));
  }

  const rowPad = density === "compact" ? "7px" : density === "comfy" ? "15px" : "11px";
  const selCount = sel.size;
  const PORTFOLIOS = DATA.PORTFOLIOS;
  const curPf = PORTFOLIOS.find((p) => p.id === portfolio);
  const pfLabel = portfolio === "all" ? "Усі портфоліо" : curPf ? curPf.name : "Портфоліо";
  const allAcc = platforms.size === DATA.PLATFORMS.length;
  const accLabel = allAcc ? "Усі кабінети" : platforms.size === 1 ? PLATFORM_BY_ID[[...platforms][0]].label : platforms.size + " кабінети";

  return (
    <div className="content flush">
      {/* business-portfolio source row */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 18px 0" }}>
        <Dropdown align="left" width={290} trigger={(o) =>
        <button className="btn"><Icon name="folder" size={16} />{pfLabel}<Icon name="chevDown" size={15} /></button>
        }>
          <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: ".05em", padding: "4px 10px 6px" }}>Джерело даних</div>
          <div className={"dd-item dd-close" + (portfolio === "all" ? " sel" : "")} onClick={() => switchPortfolio("all")}>
            {portfolio === "all" ? <Icon name="check" size={15} /> : <span style={{ width: 15 }}></span>}Усі портфоліо
          </div>
          <div className="dd-sep"></div>
          {PORTFOLIOS.map((p) =>
          <div key={p.id} className={"dd-item dd-close" + (portfolio === p.id ? " sel" : "")} onClick={() => switchPortfolio(p.id)}>
              {portfolio === p.id ? <Icon name="check" size={15} /> : <span style={{ width: 15 }}></span>}
              <span style={{ flex: 1 }}>{p.name}</span>
            </div>
          )}
        </Dropdown>

        {/* ad-account / platform filter (Google · Facebook · TikTok), all on by default */}
        <Dropdown align="left" width={230} trigger={(o) =>
        <button className="btn"><Icon name="layers" size={16} />{accLabel}<Icon name="chevDown" size={15} /></button>
        }>
          <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: ".05em", padding: "4px 10px 6px" }}>Рекламні кабінети</div>
          {DATA.PLATFORMS.map((p) =>
          <div key={p.id} className="dd-item" onClick={() => togglePlatform(p.id)}>
              <Check on={platforms.has(p.id)} onClick={() => {}} />
              <PlatformBadge id={p.id} size={16} />
              <span style={{ flex: 1 }}>{p.label}</span>
            </div>
          )}
          <div className="dd-sep"></div>
          <div className="dd-item" onClick={() => setPlatforms(new Set(DATA.PLATFORMS.map((p) => p.id)))}>
            <span style={{ width: 18 }}></span>Обрати всі
          </div>
        </Dropdown>

        <div className="topbar-spacer"></div>
        <button className="icon-btn"><Icon name="sliders" size={17} /></button>
      </div>

      {/* search */}
      <div style={{ padding: "12px 18px 0" }}>
        <div className="search-wrap">
          <Icon name="search" size={17} />
          <input className="input" placeholder="Пошук та фільтр: назва кампанії, товар або показник" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>

      {/* entity subtabs + date */}
      <div className="subtabs" style={{ alignItems: "flex-end", justifyContent: "space-between", borderBottom: "1px solid var(--border)" }}>
        <div style={{ display: "flex", gap: 4 }}>
          {[["Кампанії", "mega"], ["Групи оголошень", "grid"], ["Оголошення", "box"]].map(([t, ic]) =>
          <div key={t} className={"subtab" + (entity === t ? " active" : "")} onClick={() => switchEntity(t)}>
              <Icon name={ic} size={15} />{t}<span className="badge-n">{counts[t]}</span>
            </div>
          )}
        </div>
        <div style={{ paddingBottom: 8 }}>
          <Dropdown align="right" trigger={(o) =>
          <button className="btn sm"><Icon name="calendar" size={15} />{dateLabel}<Icon name="chevDown" size={14} /></button>
          }>
            {DATE_PRESETS.map((p) =>
            <div key={p} className={"dd-item dd-close" + (p === dateLabel ? " sel" : "")} onClick={() => setDateLabel(p)}>
                {p === dateLabel && <Icon name="check" size={15} />}<span style={{ marginLeft: p === dateLabel ? 0 : 25 }}>{p}</span>
              </div>
            )}
          </Dropdown>
        </div>
      </div>

      {/* selection drill-down filter bar (Facebook-style) */}
      {(drill.campaigns.length > 0 || drill.groups.length > 0) &&
      <div className="drill-bar">
          <span style={{ fontSize: 12.5, fontWeight: 700, color: "var(--text-3)" }}>Фільтр за вибором:</span>
          {drill.campaigns.length > 0 &&
        <span className="drill-chip">
              <Icon name="mega" size={13} />Кампанії: {drill.campaigns.length}
              <button onClick={clearDrill} title="Прибрати"><Icon name="x" size={13} /></button>
            </span>
        }
          {drill.groups.length > 0 &&
        <span className="drill-chip">
              <Icon name="grid" size={13} />Групи: {drill.groups.length}
              <button onClick={() => setDrill((d) => ({ campaigns: d.campaigns, groups: [] }))} title="Прибрати"><Icon name="x" size={13} /></button>
            </span>
        }
          <span style={{ fontSize: 12, color: "var(--text-3)" }}>· знайдено {rows.length} {ENTITY_NOUN[entity]}</span>
          <button className="btn sm ghost" onClick={clearDrill} style={{ marginLeft: 4 }}><Icon name="x" size={14} />Скинути все</button>
        </div>
      }

      {/* action toolbar */}
      <div className="toolbar">
        {selCount > 0 ?
        <>
            <span style={{ fontWeight: 700, fontSize: 13, color: "var(--accent)" }}>Обрано: {selCount}</span>
            <div className="sep"></div>
            {entity === "Кампанії" &&
          <button className="btn sm" onClick={() => drillInto("Групи оголошень")}><Icon name="grid" size={15} />Групи оголошень для {selCount}</button>
          }
            {entity === "Групи оголошень" &&
          <button className="btn sm" onClick={() => drillInto("Оголошення")}><Icon name="box" size={15} />Оголошення для {selCount}</button>
          }
            <button className="btn sm ghost" onClick={() => setSel(new Set())}><Icon name="x" size={15} />Зняти</button>
          </> :

        <>
            <div className="seg" style={{ height: 30 }}>
              {["all", "on", "off"].map((s) =>
            <button key={s} className={statusFilter === s ? "active" : ""} onClick={() => setStatusFilter(s)} style={{ padding: "4px 12px", fontSize: 12 }}>
                  {s === "all" ? "Усі" : s === "on" ? "Активні" : "Вимкнені"}
                </button>
            )}
            </div>
          </>
        }
        <div className="topbar-spacer"></div>

        {/* Columns dropdown */}
        <Dropdown align="right" width={260} trigger={(o) =>
        <button className="btn sm"><Icon name="columns" size={15} />Стовпці<Icon name="chevDown" size={14} /></button>
        }>
          <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: ".05em", padding: "4px 10px 6px" }}>Набори</div>
          {Object.keys(PRESETS).map((p) =>
          <div key={p} className="dd-item" onClick={() => {
            const groups = PRESETS[p];
            setVisible(Object.fromEntries(allCols.map((c) => [c.key, groups ? groups.includes(c.group) : true])));
          }}><Icon name="columns" size={15} />{p}</div>
          )}
          <div className="dd-sep"></div>
          {COL_GROUPS.map((g) =>
          <div key={g.id}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: ".05em", padding: "8px 10px 4px" }}>{g.label}</div>
              {allCols.filter((c) => c.group === g.id).map((c) =>
            <div key={c.key} className="dd-item" onClick={() => setVisible((v) => ({ ...v, [c.key]: !v[c.key] }))}>
                  <Check on={!!visible[c.key]} onClick={() => {}} />{c.label}
                </div>
            )}
            </div>
          )}
          <div className="dd-sep"></div>
          <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: ".05em", padding: "8px 10px 4px" }}>Службові</div>
          <div className="dd-item" onClick={() => setShowToggleCol((v) => !v)}>
            <Check on={showToggleCol} onClick={() => {}} />Стовпець «ВКЛ / ВИКЛ»
          </div>
        </Dropdown>

        <Dropdown align="right" trigger={(o) =>
        <button className="btn sm"><Icon name="filter" size={15} />Розбивка<Icon name="chevDown" size={14} /></button>
        }>
          {["Без розбивки", "По кабінетах", "По днях", "По колцентрах", "По баєрах"].map((p, i) =>
          <div key={p} className={"dd-item dd-close" + (i === 0 ? " sel" : "")}>{i === 0 && <Icon name="check" size={15} />}<span style={{ marginLeft: i === 0 ? 0 : 25 }}>{p}</span></div>
          )}
        </Dropdown>
        <button className="icon-btn"><Icon name="download" size={17} /></button>
      </div>

      {/* table */}
      <div className="tbl-wrap">
        <table className="tbl" data-density={density}>
          <thead>
            <tr>
              <th className="sticky-l col-check" style={{ width: 44, padding: 0, textAlign: "center" }}>
                <Check on={allSel} onClick={toggleAll} />
              </th>
              {showToggleCol && <th className="sticky-l col-toggle" style={{ width: 56, padding: 0, textAlign: "center", fontSize: 11 }}>ВКЛ</th>}
              <th className="sticky-l col-name col-name-h shadow" style={{ left: showToggleCol ? undefined : 44 }} onClick={() => toggleSort("name")}>
                <span className="th-inner" style={{ justifyContent: "flex-start" }}>
                  Кампанія / товар
                  <span className={"sort-ind" + (sort.key === "name" ? " active" : "")}><Icon name="chevDown" size={13} /></span>
                </span>
              </th>
              {cols.map((c) =>
              <th key={c.key} className={c.emphasize ? "emph" : ""} onClick={() => toggleSort(c.key)} title={c.hint}>
                  <span className="th-inner">
                    {c.label}
                    <span className={"sort-ind" + (sort.key === c.key ? " active" : "")}>
                      <Icon name={sort.key === c.key && sort.dir === "asc" ? "chevDown" : "chevDown"} size={13} style={sort.key === c.key && sort.dir === "asc" ? { transform: "rotate(180deg)" } : null} />
                    </span>
                  </span>
                </th>
              )}
            </tr>
          </thead>
          <tbody>
                {rows.map((c) =>
                <tr key={c._i} style={sel.has(c._i) ? { background: "var(--accent-weak)" } : null}>
                <td className="sticky-l col-check" style={{ width: 44, padding: 0, textAlign: "center", background: sel.has(c._i) ? "var(--accent-weak)" : undefined }}>
                  <Check on={sel.has(c._i)} onClick={() => toggleSel(c._i)} />
                </td>
                {showToggleCol &&
              <td className="sticky-l col-toggle" style={{ width: 56, padding: 0, textAlign: "center", background: sel.has(c._i) ? "var(--accent-weak)" : undefined }}>
                    <Toggle on={c.active} onChange={() => setActive(c, !c.active)} />
                  </td>
              }
                <td className="sticky-l col-name shadow" style={{ left: showToggleCol ? undefined : 44, background: sel.has(c._i) ? "var(--accent-weak)" : undefined }}>
                  <div className="camp-name">
                    <a onClick={!isLeaf ? () => drillRow(c) : undefined} title={isLeaf ? c.name : "Відкрити " + (entity === "Кампанії" ? "групи оголошень" : "оголошення")} style={isLeaf ? { cursor: "default", color: "var(--text)" } : null}><PlatformBadge id={c.platform} />{c.name}{!isLeaf && <Icon name="chevDown" size={13} style={{ transform: "rotate(-90deg)", opacity: .55 }} />}</a>
                    <div className="camp-meta">
                      <span className={"dot " + (c.active ? "on" : "off")}></span>
                      {c.active ? "Активна" : "Вимкнена"} · {PLATFORM_BY_ID[c.platform] ? PLATFORM_BY_ID[c.platform].label : ""} · ID {1042 + c._i}
                    </div>
                  </div>
                </td>
                {cols.map((col) =>
              <td key={col.key} className={col.emphasize ? "emph" : ""}>{valueCell(c, col)}</td>
              )}
              </tr>
            )}
                {rows.length === 0 &&
                <tr><td colSpan={cols.length + 2 + (showToggleCol ? 1 : 0)} className="empty">Нічого не знайдено за фільтрами</td></tr>
                }
          </tbody>
          <tfoot>
            <tr className="foot-row">
              <td className="sticky-l col-check" style={{ width: 44, padding: 0 }}></td>
              {showToggleCol && <td className="sticky-l col-toggle" style={{ width: 56, padding: 0 }}></td>}
              <td className="sticky-l col-name shadow" style={{ left: showToggleCol ? undefined : 44, textAlign: "left" }}>
                Разом · {rows.length} {ENTITY_NOUN[entity]}
              </td>
              {cols.map((col) =>
              <td key={col.key} className={"num" + (col.emphasize ? " emph" : "")}>
                  {["costPerLead", "approveRate", "costPerApprove", "breakEvenLeadPrice", "cpm", "cpc", "ctr", "buyoutRate", "roi", "romi"].includes(col.key) ?
                <span style={{ color: "var(--text-3)", fontWeight: 600 }}>сер. {fmt(totals[col.key], col.unit)}</span> :
                fmt(totals[col.key], col.unit)}
                </td>
              )}
            </tr>
          </tfoot>
        </table>
      </div>
    </div>);

}

Object.assign(window, { Campaigns, Toggle });