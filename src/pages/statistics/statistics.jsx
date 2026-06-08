/* Statistics by entities — products / orders / campaigns (CRM-style) */
const { useState: useStateS } = React;

function tagClass(status) {
  return { "Новий": "tag-new", "Апрув": "tag-aprov", "Викуп": "tag-vykup", "Відмова": "tag-vidmova", "Повернення": "tag-pov" }[status] || "tag-new";
}

function StatCard({ label, value, sub }) {
  return (
    <div className="kpi">
      <div className="kpi-label">{label}</div>
      <div className="kpi-val num" style={{ fontSize: 22 }}>{value}</div>
      {sub && <div className="kpi-delta" style={{ color: "var(--text-3)" }}>{sub}</div>}
    </div>
  );
}

function ProductsTable() {
  return (
    <div className="card" style={{ overflow: "hidden" }}>
      <div className="tbl-wrap" style={{ overflow: "auto" }}>
        <table className="tbl" style={{ width: "100%" }}>
          <thead><tr>
            <th className="sticky-l" style={{ textAlign: "left", paddingLeft: 18 }}>Товар</th>
            <th>Замовлення</th><th>Апрув</th><th>% викупу</th><th>Сума продажу</th><th>Маржа</th><th>Дохід</th><th className="emph">ROI</th>
          </tr></thead>
          <tbody>
            {DATA.PRODUCTS.map((p, i) => (
              <tr key={i}>
                <td className="sticky-l" style={{ textAlign: "left", paddingLeft: 18, fontWeight: 600 }}>{p.name}</td>
                <td className="num">{fmtNum(p.orders)}</td>
                <td className="num">{fmtNum(Math.round(p.orders * 0.92))}</td>
                <td className="num">{p.buyout}%</td>
                <td className="num" style={{ fontWeight: 700 }}>{fmtMoney(p.sales)}</td>
                <td className="num">{fmtMoney(Math.round(p.sales * 0.34))}</td>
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

function OrdersTable() {
  return (
    <div className="card" style={{ overflow: "hidden" }}>
      <div className="tbl-wrap" style={{ overflow: "auto" }}>
        <table className="tbl" style={{ width: "100%" }}>
          <thead><tr>
            <th className="sticky-l" style={{ textAlign: "left", paddingLeft: 18 }}>№ / Товар</th>
            <th style={{ textAlign: "left" }}>Клієнт</th><th style={{ textAlign: "left" }}>Статус</th>
            <th style={{ textAlign: "left" }}>Колцентр</th><th>Сума</th><th>Маржа</th><th>Дата</th>
          </tr></thead>
          <tbody>
            {DATA.ORDERS.map((o, i) => (
              <tr key={i}>
                <td className="sticky-l" style={{ textAlign: "left", paddingLeft: 18 }}>
                  <div className="camp-name"><a className="num">#{o.id}</a><div className="camp-meta">{o.product}</div></div>
                </td>
                <td style={{ textAlign: "left", fontWeight: 600 }}>{o.client}</td>
                <td style={{ textAlign: "left" }}><span className={"tag " + tagClass(o.status)}>{o.status}</span></td>
                <td style={{ textAlign: "left", color: "var(--text-2)" }}>{o.cc}</td>
                <td className="num" style={{ fontWeight: 700 }}>{fmtMoney(o.sum)}</td>
                <td className="num pos">{fmtMoney(o.margin)}</td>
                <td className="num" style={{ color: "var(--text-3)" }}>{o.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CampaignsCompact() {
  return (
    <div className="card" style={{ overflow: "hidden" }}>
      <div className="tbl-wrap" style={{ overflow: "auto" }}>
        <table className="tbl" style={{ width: "100%" }}>
          <thead><tr>
            <th className="sticky-l" style={{ textAlign: "left", paddingLeft: 18 }}>Кампанія</th>
            <th>Ліди</th><th>Апрув</th><th>% апруву</th><th>Витрати</th><th>Дохід</th><th className="emph">ROI</th><th className="emph">ROMI</th>
          </tr></thead>
          <tbody>
            {DATA.CAMPAIGNS.map((c, i) => (
              <tr key={i}>
                <td className="sticky-l" style={{ textAlign: "left", paddingLeft: 18 }}>
                  <div className="camp-name"><a>{c.name}</a><div className="camp-meta"><span className={"dot " + (c.active ? "on" : "off")}></span>{c.active ? "Активна" : "Вимкнена"}</div></div>
                </td>
                <td className="num">{fmtNum(c.leads)}</td>
                <td className="num">{fmtNum(c.approves)}</td>
                <td className="num">{c.approveRate}%</td>
                <td className="num">{fmtMoney(c.spend)}</td>
                <td className={"num " + (c.probableIncome >= 0 ? "pos" : "neg")} style={{ fontWeight: 700 }}>{fmtMoney(c.probableIncome)}</td>
                <td className="emph"><span className={"pill " + (c.roi >= 0 ? "pos" : "neg")}>{c.roi}%</span></td>
                <td className="emph"><span className={"pill " + (c.romi >= 0 ? "pos" : "neg")}>{c.romi}%</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Statistics() {
  const [tab, setTab] = useStateS("Товари");
  const tabs = [["Товари", "box"], ["Замовлення", "table"], ["Кампанії", "mega"]];
  const summary = {
    "Товари": [["Усього товарів", String(DATA.PRODUCTS.length), null], ["Замовлень", "3 871", "за період"], ["Сума продажу", "4.1 М₴", "+12%"], ["Сер. ROI", "94%", "по товарах"]],
    "Замовлення": [["Усього", "3 871", null], ["Викуплено", "2 398", "62%"], ["Відмови", "612", "16%"], ["Сума маржі", "1.4 М₴", "+9%"]],
    "Кампанії": [["Кампаній", String(DATA.CAMPAIGNS.length), null], ["Активних", String(DATA.CAMPAIGNS.filter(c=>c.active).length), null], ["Витрати", "612 К₴", "за період"], ["Ймов. дохід", "284 К₴", "+18%"]],
  };
  return (
    <div className="grid" style={{ maxWidth: 1340, margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <div className="seg">
          {tabs.map(([t, ic]) => (
            <button key={t} className={tab === t ? "active" : ""} onClick={() => setTab(t)}><Icon name={ic} size={15} />{t}</button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <div className="search-wrap" style={{ width: 240 }}><Icon name="search" size={16} /><input className="input" placeholder="Пошук" /></div>
          <button className="btn"><Icon name="download" size={16} />Експорт</button>
        </div>
      </div>
      <div className="kpi-grid" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>
        {summary[tab].map((s, i) => <StatCard key={i} label={s[0]} value={s[1]} sub={s[2]} />)}
      </div>
      {tab === "Товари" && <ProductsTable />}
      {tab === "Замовлення" && <OrdersTable />}
      {tab === "Кампанії" && <CampaignsCompact />}
    </div>
  );
}

Object.assign(window, { Statistics });
