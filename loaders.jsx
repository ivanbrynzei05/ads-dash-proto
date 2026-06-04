/* Shared loading primitives — data arrives from a server, so every
   data surface gets a loader: a primary boot splash, page skeletons,
   and a skeleton table for entity/filter switches. */
const { useState: useStateL, useEffect: useEffectL, useRef: useRefL } = React;

/* useFakeFetch — flips `loading` true on every dep change, then false
   after a server-ish delay. Stand-in for a real request lifecycle. */
function useServerFetch(deps, opts) {
  const o = opts || {};
  const minMs = o.min != null ? o.min : 420;
  const maxMs = o.max != null ? o.max : 760;
  const [loading, setLoading] = useStateL(o.initial !== false);
  const first = useRefL(true);
  useEffectL(() => {
    setLoading(true);
    const ms = first.current && o.boot ? o.boot : (minMs + Math.random() * (maxMs - minMs));
    first.current = false;
    const id = setTimeout(() => setLoading(false), ms);
    return () => clearTimeout(id);
  }, deps); // eslint-disable-line
  return loading;
}

function Spinner({ lg }) {
  return <span className={"spinner" + (lg ? " lg" : "")} role="status" aria-label="Завантаження"></span>;
}

function Skel({ w, h, style }) {
  return <span className="skel" style={{ width: w, height: h, ...style }}></span>;
}

/* Primary boot splash shown while the app connects on first load */
function BootSplash() {
  return (
    <div className="boot">
      <div className="boot-inner">
        <div className="boot-mark">A</div>
        <div style={{ textAlign: "center" }}>
          <div className="boot-title">AdMetric</div>
          <div className="boot-sub">Підключаємось до рекламних кабінетів…</div>
        </div>
        <div className="boot-bar"><span></span></div>
      </div>
    </div>
  );
}

/* Generic dashboard-style skeleton (cards + chart blocks) */
function PageSkeleton({ kind }) {
  if (kind === "stats") {
    return (
      <div className="skel-page">
        <div className="skel-block" style={{ height: 320 }}>
          <Skel w={180} h={16} />
          <div style={{ flex: 1, display: "flex", alignItems: "flex-end", gap: 10, paddingTop: 18 }}>
            {[60, 80, 45, 95, 70, 55, 88, 40, 75, 62, 90, 50].map((p, i) => (
              <Skel key={i} w={"100%"} h={p + "%"} style={{ borderRadius: 6 }} />
            ))}
          </div>
        </div>
        <div className="skel-cards">
          {[0, 1, 2].map((i) => (
            <div key={i} className="skel-block" style={{ height: 150 }}>
              <Skel w={120} h={13} /><Skel w={90} h={24} /><Skel w={"100%"} h={10} />
            </div>
          ))}
        </div>
      </div>
    );
  }
  // dashboard
  return (
    <div className="skel-page">
      <div className="skel-cards">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="skel-card">
            <Skel w={90} h={12} /><Skel w={120} h={26} /><Skel w={70} h={11} />
          </div>
        ))}
      </div>
      <div className="skel-block" style={{ height: 300 }}>
        <Skel w={160} h={15} />
        <div style={{ flex: 1, display: "flex", alignItems: "flex-end", gap: 12, paddingTop: 20 }}>
          {[55, 70, 48, 82, 65, 90, 60, 78].map((p, i) => (
            <Skel key={i} w={"100%"} h={p + "%"} style={{ borderRadius: 6 }} />
          ))}
        </div>
      </div>
      <div className="skel-cards" style={{ gridTemplateColumns: "1fr 1fr" }}>
        {[0, 1].map((i) => (
          <div key={i} className="skel-block" style={{ height: 180 }}>
            <Skel w={130} h={14} />
            {[0, 1, 2, 3].map((j) => <Skel key={j} w={"100%"} h={12} />)}
          </div>
        ))}
      </div>
    </div>
  );
}

/* Skeleton rows for the campaigns table — matches the live column layout */
function TableSkeletonRows({ rows, cols, showToggleCol }) {
  const widths = ["62%", "78%", "45%", "85%", "70%", "55%", "80%", "40%"];
  return (
    <>
      {Array.from({ length: rows }).map((_, r) => (
        <tr key={r} className="skel-row">
          <td className="sticky-l col-check" style={{ width: 44, padding: 0, textAlign: "center" }}>
            <Skel w={16} h={16} style={{ borderRadius: 5 }} />
          </td>
          {showToggleCol && (
            <td className="sticky-l col-toggle" style={{ width: 56, padding: 0, textAlign: "center" }}>
              <Skel w={30} h={16} style={{ borderRadius: 99 }} />
            </td>
          )}
          <td className="sticky-l col-name shadow" style={{ left: showToggleCol ? undefined : 44 }}>
            <span className="skel-name">
              <Skel w={14} h={14} style={{ borderRadius: 5 }} />
              <span style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                <Skel w={140 + (r % 4) * 24} h={12} />
                <Skel w={90} h={9} />
              </span>
            </span>
          </td>
          {cols.map((c, i) => (
            <td key={c.key} className={c.emphasize ? "emph" : ""} style={{ textAlign: "right" }}>
              <Skel w={widths[(r + i) % widths.length]} h={12} />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

Object.assign(window, { useServerFetch, Spinner, Skel, BootSplash, PageSkeleton, TableSkeletonRows });
