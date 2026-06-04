/* Owner dashboard: KPIs, leads chart, top call-centers / buyers / products */
const { useState: useStateD } = React;

function Delta({ v }) {
  const up = v >= 0;
  return (
    <span className={"kpi-delta " + (up ? "delta-up" : "delta-down")}>
      <Icon name={up ? "arrowUR" : "arrowDR"} size={13} />{Math.abs(v)}%
    </span>
  );
}

function KPI({ label, value, delta, icon }) {
  return (
    <div className="kpi">
      <div className="kpi-label"><Icon name={icon} size={14} />{label}</div>
      <div className="kpi-val num">{value}</div>
      {delta !== undefined && <Delta v={delta} />}
    </div>
  );
}

function LeadsChart() {
  const data = DATA.LEADS_BY_DAY;
  const max = Math.max(...data.map((d) => d.approved + d.raw));
  const [hover, setHover] = useStateD(null);
  return (
    <div className="card">
      <div className="card-head">
        <div>
          <div className="card-title">Ліди за тиждень</div>
          <div className="card-sub">Підтверджені та необроблені</div>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          <span style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12, fontWeight: 600, color: "var(--text-2)" }}>
            <span style={{ width: 11, height: 11, borderRadius: 3, background: "var(--accent)" }}></span>Апрув
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12, fontWeight: 600, color: "var(--text-2)" }}>
            <span style={{ width: 11, height: 11, borderRadius: 3, background: "var(--accent-weak)" }}></span>Необроблені
          </span>
        </div>
      </div>
      <div className="card-pad">
        <div className="chart">
          {data.map((d, i) => {
            const total = d.approved + d.raw;
            return (
              <div className="chart-col" key={i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
                <div style={{ fontSize: 12, fontWeight: 700, color: hover === i ? "var(--text)" : "var(--text-3)", position: "relative" }} className="num">
                  {fmtNum(total)}
                  {hover === i && (
                    <div className="chart-tip">
                      <div className="chart-tip-row"><span className="dot-sw" style={{ background: "var(--accent)" }}></span>Апрув<b>{fmtNum(d.approved)}</b></div>
                      <div className="chart-tip-row" style={{ color: "var(--accent)" }}>Апрув-рейт<b>{Math.round((d.approved / total) * 100)}%</b></div>
                    </div>
                  )}
                </div>
                <div className="bar-stack" style={{ height: (total / max) * 100 + "%" }}>
                  <div className="bar-seg bar-approved" style={{ height: (d.approved / total) * 100 + "%" }}></div>
                  <div className="bar-seg bar-raw" style={{ height: (d.raw / total) * 100 + "%" }}></div>
                </div>
                <div className="chart-x">{d.day}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function TopCallCenters() {
  const max = Math.max(...DATA.CALL_CENTERS.map((c) => c.avgMargin));
  return (
    <div className="card">
      <div className="card-head"><div className="card-title">Топ колцентрів</div><div className="card-sub">маржа · допрод</div></div>
      <div style={{ padding: "6px 0" }}>
        {DATA.CALL_CENTERS.map((c, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 18px" }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: 13.5 }}>{c.name}</div>
              <div className="camp-meta">{fmtNum(c.approves)} апрувів</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div className="num" style={{ fontWeight: 700, fontSize: 14 }}>{fmtMoney(c.avgMargin)}</div>
              <div className="mini" style={{ marginTop: 5 }}><span style={{ width: (c.avgMargin / max) * 100 + "%" }}></span></div>
            </div>
            <div className="pill pos" style={{ minWidth: 58, justifyContent: "center" }}>{c.upsell}%</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TopBuyers() {
  return (
    <div className="card">
      <div className="card-head"><div className="card-title">Топ баєрів</div><div className="card-sub">ліди · апрув · ROI</div></div>
      <div style={{ padding: "6px 0" }}>
        {DATA.BUYERS.map((b, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 18px" }}>
            <div className="avatar" style={{ background: avatarColor(b.name) }}>{b.initials}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: 13.5 }}>{b.name}</div>
              <div className="camp-meta num">{fmtNum(b.leads)} лідів · {fmtNum(b.approves)} апрув</div>
            </div>
            <div className={"pill " + (b.roi >= 100 ? "pos" : "neg")}>{b.roi}%</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TopProducts({ rows = 6 }) {
  const max = Math.max(...DATA.PRODUCTS.map((p) => p.sales));
  return (
    <div className="card">
      <div className="card-head"><div className="card-title">Топ товарів по продажу</div><div className="card-sub">за обраний період</div></div>
      <div className="tbl-wrap" style={{ overflow: "visible" }}>
        <table className="tbl" style={{ width: "100%" }}>
          <thead>
            <tr>
              <th className="sticky-l" style={{ textAlign: "left", paddingLeft: 18 }}>Товар</th>
              <th>Замовл.</th><th>Сума продажу</th><th>% викупу</th><th>Дохід</th><th className="emph">ROI</th>
            </tr>
          </thead>
          <tbody>
            {DATA.PRODUCTS.slice(0, rows).map((p, i) => (
              <tr key={i}>
                <td className="sticky-l" style={{ textAlign: "left", paddingLeft: 18 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
                    <div style={{ width: 26, height: 26, borderRadius: 7, background: "var(--surface-3)", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 700, color: "var(--text-3)" }}>{i + 1}</div>
                    <span style={{ fontWeight: 600 }}>{p.name}</span>
                  </div>
                </td>
                <td className="num">{fmtNum(p.orders)}</td>
                <td className="num" style={{ fontWeight: 700 }}>{fmtMoney(p.sales)}</td>
                <td className="num">{p.buyout}%</td>
                <td className={"num " + (p.income >= 0 ? "pos" : "neg")} style={{ fontWeight: 700 }}>{fmtMoney(p.income)}</td>
                <td className="emph"><span className={"pill " + (p.roi >= 0 ? "pos" : "neg")}>{p.roi}%</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Dashboard({ layout, role }) {
  const kpis = [
    { label: "Ліди", value: "8 442", delta: 12, icon: "users" },
    { label: "Апрув", value: "3 871", delta: 8, icon: "check" },
    { label: "% апруву", value: "45.9%", delta: 3, icon: "target" },
    { label: "Витрати", value: "612 К₴", delta: 6, icon: "dollar" },
    { label: "Ймов. дохід", value: "284 К₴", delta: 18, icon: "arrowUR" },
    { label: "ROI", value: "94%", delta: -4, icon: "stats" },
  ];
  const visibleKpis = role === "buyer" ? kpis.filter((k) => k.label !== "Витрати") : kpis;

  return (
    <div className="grid" style={{ maxWidth: 1340, margin: "0 auto" }}>
      <div className="kpi-grid" style={layout === "dense" ? { gridTemplateColumns: "repeat(6,1fr)", gap: 12 } : null}>
        {visibleKpis.map((k, i) => <KPI key={i} {...k} />)}
      </div>

      {layout === "focus" && (
        <>
          <LeadsChart />
          <div className="grid" style={{ gridTemplateColumns: "1fr 1fr 1fr" }}>
            <TopBuyers /><TopCallCenters /><TopProducts rows={5} />
          </div>
        </>
      )}

      {layout === "balanced" && (
        <>
          <div className="grid" style={{ gridTemplateColumns: "1.7fr 1fr" }}>
            <LeadsChart />
            <TopBuyers />
          </div>
          <div className="grid" style={{ gridTemplateColumns: "1fr 1.4fr" }}>
            <TopCallCenters />
            <TopProducts />
          </div>
        </>
      )}

      {layout === "dense" && (
        <div className="grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
          <LeadsChart />
          <TopBuyers />
          <TopCallCenters />
          <TopProducts rows={5} />
        </div>
      )}
    </div>
  );
}

Object.assign(window, { Dashboard });
