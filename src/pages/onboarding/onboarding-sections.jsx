/* Первинне налаштування (майстер по кроках) + сторінка «Налаштування» (таби).
   Обидва екрани використовують ті самі секції-компоненти. */
const { useState: useStateO } = React;

/* ---------- brand logos (OAuth + CRM) ---------- */
function BrandLogo({ id, size = 20 }) {
    const L = {
        facebook: (
            <svg viewBox="0 0 24 24" width={size} height={size}>
                <path
                    fill="#1877F2"
                    d="M24 12a12 12 0 10-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.6 4.5-4.6 1.3 0 2.7.2 2.7.2v2.9h-1.5c-1.5 0-2 .9-2 1.9V12h3.3l-.5 3.5h-2.8v8.4A12 12 0 0024 12z"
                />
            </svg>
        ),
        google: (
            <svg viewBox="0 0 24 24" width={size} height={size}>
                <path
                    fill="#4285F4"
                    d="M23.5 12.3c0-.9-.1-1.7-.2-2.5H12v4.6h6.5a5.5 5.5 0 01-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.7z"
                />
                <path
                    fill="#34A853"
                    d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1 .7-2.4 1.1-4 1.1-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0012 24z"
                />
                <path
                    fill="#FBBC05"
                    d="M5.3 14.3a7.2 7.2 0 010-4.6V6.6H1.3a12 12 0 000 10.8z"
                />
                <path
                    fill="#EA4335"
                    d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 001.3 6.6l4 3.1C6.2 6.9 8.9 4.8 12 4.8z"
                />
            </svg>
        ),
        tiktok: (
            <svg viewBox="0 0 24 24" width={size} height={size}>
                <path
                    className="tt-base"
                    fill="#000"
                    d="M19.6 6.7a4.8 4.8 0 01-3.8-4.2V2h-3.4v13.7a2.9 2.9 0 01-5.2 1.7 2.9 2.9 0 013.2-4.5v-3.5a6.3 6.3 0 105.4 10.7V8.7a8.2 8.2 0 004.8 1.5V6.8a4.8 4.8 0 01-1-.1z"
                />
                <path
                    fill="#25F4EE"
                    d="M5.6 16.4a2.9 2.9 0 013.2-4.5V8.4a6.3 6.3 0 00-5.4 10.7 6.3 6.3 0 012.2-2.7z"
                />
                <path
                    fill="#FE2C55"
                    d="M20.6 6.8v-.1a4.8 4.8 0 01-2.8-.9 4.8 4.8 0 002.8 1z"
                />
            </svg>
        ),
        lpcrm: (
            <span
                className="brand-mono"
                style={{
                    width: size,
                    height: size,
                    background: "#0E7C66",
                    fontSize: size * 0.5,
                }}
            >
                LP
            </span>
        ),
        salesdrive: (
            <span
                className="brand-mono"
                style={{
                    width: size,
                    height: size,
                    background: "#2563EB",
                    fontSize: size * 0.5,
                }}
            >
                SD
            </span>
        ),
    };
    return (
        <span className="brand-logo" style={{ width: size, height: size }}>
            {L[id]}
        </span>
    );
}

/* =====================================================================
   STEP 1 — CRM (кілька підключень)
   ===================================================================== */
const CRMS = [
    {
        id: "lpcrm",
        name: "LP CRM",
        desc: "Облік замовлень, склад і ТТН для товарного бізнесу",
        placeholder: "lp_live_8f3a…",
    },
    {
        id: "salesdrive",
        name: "SalesDrive",
        desc: "CRM для інтернет-магазинів з інтеграціями",
        placeholder: "sd_api_9c2e…",
    },
];

function CrmModal({ existing, onSave, onClose }) {
    const [provider, setProvider] = useStateO(null);
    const [apiKey, setApiKey] = useStateO("");
    const [subdomain, setSubdomain] = useStateO("");
    const [checking, setChecking] = useStateO(false);
    const [connected, setConnected] = useStateO(false);

    const meta = CRMS.find((c) => c.id === provider);

    function handleCheck() {
        if (!apiKey.trim()) return;
        setChecking(true);
        setConnected(false);
        setTimeout(() => {
            setChecking(false);
            setConnected(true);
        }, 1500);
    }
    function handleApiKeyChange(val) {
        setApiKey(val);
        setConnected(false);
    }
    function handleSave() {
        if (!provider || !connected) return;
        onSave({
            id: Date.now() + Math.random(),
            provider,
            apiKey,
            subdomain,
            connected: true,
        });
        onClose();
    }

    return (
        <div
            className="oauth-modal-backdrop"
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <div className="oauth-modal">
                <div className="oauth-modal-head">
                    <Icon
                        name="database"
                        size={22}
                        style={{ color: "var(--text-3)" }}
                    />
                    <div className="oauth-modal-title">Підключити CRM</div>
                    <button className="icon-btn bare" onClick={onClose}>
                        <Icon name="x" size={18} />
                    </button>
                </div>

                <div className="oauth-modal-body" style={{ gap: 18 }}>
                    {/* provider picker */}
                    <div className="crm-modal-pick">
                        {CRMS.map((c) => {
                            const active = provider === c.id;
                            const alreadyAdded = existing.some(
                                (e) => e.provider === c.id,
                            );
                            return (
                                <button
                                    key={c.id}
                                    className={
                                        "crm-pick-card" +
                                        (active ? " active" : "") +
                                        (alreadyAdded ? " muted" : "")
                                    }
                                    onClick={() => {
                                        setProvider(c.id);
                                        setApiKey("");
                                        setSubdomain("");
                                        setConnected(false);
                                    }}
                                >
                                    <BrandLogo id={c.id} size={32} />
                                    <div style={{ flex: 1 }}>
                                        <div className="crm-pick-name">
                                            {c.name}
                                            {alreadyAdded && (
                                                <span
                                                    className="acc-count-chip"
                                                    style={{ marginLeft: 6 }}
                                                >
                                                    вже додано
                                                </span>
                                            )}
                                        </div>
                                        <div className="choice-desc">
                                            {c.desc}
                                        </div>
                                    </div>
                                    <span
                                        className={
                                            "radio-dot" + (active ? " on" : "")
                                        }
                                    >
                                        {active && (
                                            <Icon name="check" size={13} />
                                        )}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* credentials form */}
                    {provider && (
                        <div className="crm-modal-form">
                            <div className="field-row">
                                <label className="field">
                                    <span className="field-lbl">
                                        API-ключ {meta.name}
                                    </span>
                                    <input
                                        className="inp"
                                        type="text"
                                        placeholder={meta.placeholder}
                                        value={apiKey}
                                        onChange={(e) =>
                                            handleApiKeyChange(e.target.value)
                                        }
                                    />
                                </label>
                                <label
                                    className="field"
                                    style={{ maxWidth: 200 }}
                                >
                                    <span className="field-lbl">Субдомен</span>
                                    <input
                                        className="inp"
                                        type="text"
                                        placeholder="company"
                                        value={subdomain}
                                        onChange={(e) => {
                                            setSubdomain(e.target.value);
                                            setConnected(false);
                                        }}
                                    />
                                </label>
                            </div>
                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 12,
                                }}
                            >
                                <button
                                    className={
                                        "btn " + (connected ? "" : "primary")
                                    }
                                    onClick={handleCheck}
                                    disabled={!apiKey.trim() || checking}
                                >
                                    {checking ? (
                                        <>
                                            <span
                                                className="spin-sm"
                                                style={{
                                                    borderTopColor:
                                                        "var(--accent)",
                                                }}
                                            ></span>
                                            Перевірка…
                                        </>
                                    ) : (
                                        <>
                                            <Icon
                                                name={
                                                    connected ? "check" : "link"
                                                }
                                                size={16}
                                            />
                                            {connected
                                                ? "З'єднання підтверджено"
                                                : "Перевірити з'єднання"}
                                        </>
                                    )}
                                </button>
                                {connected && (
                                    <span className="hint-ok">
                                        <span className="dot on"></span>Знайдено
                                        6 джерел лідів
                                    </span>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                <div className="oauth-modal-foot">
                    <span className="oauth-sel-count">
                        {connected
                            ? "Готово до збереження"
                            : provider
                              ? "Підтвердіть з'єднання"
                              : "Оберіть платформу"}
                    </span>
                    <button className="btn" onClick={onClose}>
                        Скасувати
                    </button>
                    <button
                        className="btn primary"
                        onClick={handleSave}
                        disabled={!connected}
                    >
                        <Icon name="plus" size={16} />
                        Додати CRM
                    </button>
                </div>
            </div>
        </div>
    );
}

function SectionCrm({ value, onChange }) {
    const list = Array.isArray(value) ? value : [];
    const [modal, setModal] = useStateO(false);

    function remove(id) {
        onChange(list.filter((c) => c.id !== id));
    }
    function handleSave(conn) {
        onChange([...list, conn]);
    }

    return (
        <div className="set-stack">
            {list.length > 0 && (
                <div className="set-stack" style={{ gap: 10 }}>
                    {list.map((c) => {
                        const meta =
                            CRMS.find((m) => m.id === c.provider) || {};
                        return (
                            <div key={c.id} className="crm-card">
                                <BrandLogo id={c.provider} size={34} />
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <div className="choice-title">
                                        {meta.name}
                                        <span className="ok-chip">
                                            <Icon name="check" size={12} />
                                            Підключено
                                        </span>
                                    </div>
                                    <div className="choice-desc">
                                        {c.subdomain
                                            ? c.subdomain +
                                              ".crm &nbsp;·&nbsp; "
                                            : ""}
                                        API-ключ: {c.apiKey.slice(0, 12)}…
                                        &nbsp;·&nbsp; Знайдено 6 джерел лідів
                                    </div>
                                </div>
                                <button
                                    className="icon-btn"
                                    onClick={() => remove(c.id)}
                                    title="Відключити CRM"
                                >
                                    <Icon name="trash" size={16} />
                                </button>
                            </div>
                        );
                    })}
                </div>
            )}

            {list.length === 0 && (
                <div className="set-banner">
                    <Icon name="info" size={18} />
                    <span>
                        Підключи одну або кілька CRM-систем — ліди та замовлення
                        з усіх джерел зведемо в одну аналітику.
                    </span>
                </div>
            )}

            <button
                className="btn ghost crm-add-btn"
                onClick={() => setModal(true)}
            >
                <Icon name="plus" size={16} />
                Додати CRM
            </button>

            {modal && (
                <CrmModal
                    existing={list}
                    onSave={handleSave}
                    onClose={() => setModal(false)}
                />
            )}
        </div>
    );
}

/* =====================================================================
   STEP 2 — рекламні кабінети (OAuth-попап)
   ===================================================================== */

/* Mock акаунти, які "повертає" OAuth кожної платформи */
const MOCK_PLATFORM_ACCOUNTS = {
    facebook: [
        {
            accId: "act_1816301413098314",
            name: "Основний Business Manager",
            spend: "₴ 84 200 / міс",
        },
        {
            accId: "act_2299481007733120",
            name: "Тест — UA",
            spend: "₴ 12 500 / міс",
        },
        {
            accId: "act_9910048227761803",
            name: "Brand Awareness",
            spend: "₴ 31 000 / міс",
        },
        {
            accId: "act_5500178334892610",
            name: "Retargeting EU",
            spend: "₴ 7 800 / міс",
        },
    ],
    google: [
        { accId: "472-918-3360", name: "MCC Україна", spend: "₴ 60 400 / міс" },
        { accId: "180-334-9901", name: "Shopping UA", spend: "₴ 22 100 / міс" },
        {
            accId: "340-812-0047",
            name: "YouTube Brand",
            spend: "₴ 8 600 / міс",
        },
    ],
    tiktok: [
        {
            accId: "tt-ua-7781",
            name: "Business Center UA",
            spend: "₴ 19 300 / міс",
        },
        { accId: "tt-ua-3342", name: "TikTok Shop", spend: "₴ 5 700 / міс" },
    ],
};

const PLAT_META = [
    { id: "facebook", name: "Facebook Ads", idLabel: "Business Manager" },
    { id: "google", name: "Google Ads", idLabel: "MCC ID" },
    { id: "tiktok", name: "TikTok Ads", idLabel: "Business Center" },
];

/* OAuth-попап (імітація вікна авторизації) */
function OAuthModal({ plat, alreadyConnected, onSelect, onClose }) {
    const [step, setStep] = useStateO("login"); // "login" | "accounts"
    const [loading, setLoading] = useStateO(false);
    const [selected, setSelected] = useStateO(
        new Set(alreadyConnected.map((a) => a.accId)),
    );
    const available = MOCK_PLATFORM_ACCOUNTS[plat.id] || [];

    function handleLogin() {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setStep("accounts");
        }, 1400);
    }
    function toggleAcc(accId) {
        setSelected((prev) => {
            const next = new Set(prev);
            next.has(accId) ? next.delete(accId) : next.add(accId);
            return next;
        });
    }
    function handleConfirm() {
        const chosen = available.filter((a) => selected.has(a.accId));
        onSelect(chosen);
        onClose();
    }

    const isLoggedIn = step === "accounts";

    return (
        <div
            className="oauth-modal-backdrop"
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <div className="oauth-modal">
                {/* header */}
                <div className="oauth-modal-head">
                    <BrandLogo id={plat.id} size={28} />
                    <div className="oauth-modal-title">
                        {isLoggedIn
                            ? `Оберіть кабінети ${plat.name}`
                            : `Вхід через ${plat.name}`}
                    </div>
                    <button className="icon-btn bare" onClick={onClose}>
                        <Icon name="x" size={18} />
                    </button>
                </div>

                {/* login screen */}
                {step === "login" && (
                    <div className="oauth-modal-body oauth-login-body">
                        <div className="oauth-login-logo">
                            <BrandLogo id={plat.id} size={52} />
                        </div>
                        <p className="oauth-login-hint">
                            Натисніть «Авторизуватись», щоб перейти на сторінку{" "}
                            {plat.name} та надати доступ до статистики. Ми не
                            отримаємо право публікувати рекламу від вашого
                            імені.
                        </p>
                        <button
                            className={
                                "btn primary lg oauth-big-btn " + plat.id
                            }
                            onClick={handleLogin}
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <span className="spin-sm"></span>
                                    Перенаправлення…
                                </>
                            ) : (
                                <>
                                    <BrandLogo id={plat.id} size={18} />
                                    Авторизуватись через{" "}
                                    {plat.name.split(" ")[0]}
                                </>
                            )}
                        </button>
                    </div>
                )}

                {/* account picker */}
                {step === "accounts" && (
                    <>
                        <div className="oauth-modal-body">
                            <p className="oauth-acc-hint">
                                Оберіть рекламні кабінети, які хочете підключити
                                до аналітики:
                            </p>
                            <div className="oauth-acc-list">
                                {available.map((a) => {
                                    const on = selected.has(a.accId);
                                    return (
                                        <button
                                            key={a.accId}
                                            className={
                                                "oauth-acc-item" +
                                                (on ? " on" : "")
                                            }
                                            onClick={() => toggleAcc(a.accId)}
                                        >
                                            <span
                                                className={
                                                    "oauth-check" +
                                                    (on ? " on" : "")
                                                }
                                            >
                                                {on && (
                                                    <Icon
                                                        name="check"
                                                        size={13}
                                                    />
                                                )}
                                            </span>
                                            <div className="oauth-acc-info">
                                                <span className="oauth-acc-name">
                                                    {a.name}
                                                </span>
                                                <span className="oauth-acc-meta">
                                                    {plat.idLabel} · {a.accId}{" "}
                                                    &nbsp;·&nbsp; {a.spend}
                                                </span>
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                        <div className="oauth-modal-foot">
                            <span className="oauth-sel-count">
                                {selected.size} обрано
                            </span>
                            <button className="btn" onClick={onClose}>
                                Скасувати
                            </button>
                            <button
                                className="btn primary"
                                onClick={handleConfirm}
                            >
                                <Icon name="check" size={16} />
                                Підключити
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

function accsCount(n) {
    return n === 1 ? "1 кабінет" : n < 5 ? n + " кабінети" : n + " кабінетів";
}

function SectionAccounts({ value, onChange }) {
    const v = value || {};
    const list = (pid) => v[pid] || [];
    const [modal, setModal] = useStateO(null); // plat id or null

    function removeAcc(pid, accId) {
        onChange({ ...v, [pid]: list(pid).filter((a) => a.accId !== accId) });
    }
    function handleSelect(pid, chosen) {
        onChange({ ...v, [pid]: chosen });
    }

    const total = PLAT_META.reduce((n, a) => n + list(a.id).length, 0);
    const currentPlat = modal && PLAT_META.find((p) => p.id === modal);

    return (
        <div className="set-stack">
            <div className="set-banner">
                <Icon name="info" size={18} />
                <span>
                    Підключай скільки завгодно кабінетів на кожній платформі —
                    авторизація через OAuth на сайті платформи. Ми отримуємо
                    лише статистику, без права публікувати рекламу.
                </span>
            </div>

            <div className="set-stack" style={{ gap: 12 }}>
                {PLAT_META.map((plat) => {
                    const accs = list(plat.id);
                    const hasAny = accs.length > 0;
                    return (
                        <div
                            key={plat.id}
                            className={"acc-group" + (hasAny ? " on" : "")}
                        >
                            <div className="acc-group-head">
                                <BrandLogo id={plat.id} size={26} />
                                <div className="acc-group-title">
                                    {plat.name}
                                    {hasAny && (
                                        <span className="acc-count-chip ok">
                                            {accsCount(accs.length)}
                                        </span>
                                    )}
                                    {!hasAny && (
                                        <span className="acc-count-chip">
                                            не підключено
                                        </span>
                                    )}
                                </div>
                                <button
                                    className={"oauth-btn " + plat.id}
                                    onClick={() => setModal(plat.id)}
                                >
                                    {hasAny ? (
                                        <>
                                            <Icon name="plus" size={15} />
                                            Змінити кабінети
                                        </>
                                    ) : (
                                        <>
                                            <BrandLogo id={plat.id} size={15} />
                                            Підключити
                                        </>
                                    )}
                                </button>
                            </div>

                            {hasAny && (
                                <div className="acc-list">
                                    {accs.map((a) => (
                                        <div key={a.accId} className="acc-row">
                                            <span className="acc-row-dot"></span>
                                            <div className="acc-row-main">
                                                <span className="acc-row-name">
                                                    {a.name}
                                                </span>
                                                <span className="acc-id">
                                                    {plat.idLabel} · {a.accId}{" "}
                                                    &nbsp;·&nbsp; {a.spend}
                                                </span>
                                            </div>
                                            <span className="ok-chip">
                                                <Icon name="check" size={12} />
                                                Активний
                                            </span>
                                            <button
                                                className="icon-btn"
                                                onClick={() =>
                                                    removeAcc(plat.id, a.accId)
                                                }
                                                title="Відключити"
                                            >
                                                <Icon name="trash" size={16} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            <div className="set-count">
                Підключено кабінетів: <b>{total}</b>
                {total === 0 &&
                    " — підключи хоча б один, щоб тягнути статистику"}
            </div>

            {modal && currentPlat && (
                <OAuthModal
                    plat={currentPlat}
                    alreadyConnected={list(currentPlat.id)}
                    onSelect={(chosen) => handleSelect(currentPlat.id, chosen)}
                    onClose={() => setModal(null)}
                />
            )}
        </div>
    );
}

/* =====================================================================
   STEP 3 — колцентри
   ===================================================================== */
function emptyCC() {
    return {
        id: Date.now() + Math.random(),
        name: "",
        approvePct: 30,
        offices: 1,
    };
}
function SectionCallCenters({ value, onChange }) {
    const list = value && value.length ? value : [];
    const [draft, setDraft] = useStateO(emptyCC());
    function add() {
        if (!draft.name.trim()) return;
        onChange([...list, { ...draft }]);
        setDraft(emptyCC());
    }
    function remove(id) {
        onChange(list.filter((c) => c.id !== id));
    }

    return (
        <div className="set-stack">
            {list.length > 0 && (
                <div className="set-stack" style={{ gap: 10 }}>
                    {list.map((c) => (
                        <div key={c.id} className="cc-card">
                            <div className="cc-ico">
                                <Icon name="headset" size={20} />
                            </div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <div className="choice-title">{c.name}</div>
                                <div className="cc-meta">
                                    <span>
                                        <Icon name="arrowUR" size={13} />
                                        {c.approvePct}% апрув
                                    </span>
                                    <span>
                                        <Icon name="building" size={13} />
                                        {c.offices === 1
                                            ? "офіс"
                                            : c.offices < 5
                                              ? "офіс"
                                              : "офіс"}{" "}
                                        {c.offices}
                                    </span>
                                </div>
                            </div>
                            <button
                                className="icon-btn"
                                onClick={() => remove(c.id)}
                                title="Видалити"
                            >
                                <Icon name="trash" size={16} />
                            </button>
                        </div>
                    ))}
                </div>
            )}

            <div className="set-block">
                <div className="set-block-title">
                    <Icon name="plus" size={15} />
                    Додати колцентр
                </div>
                <label className="field">
                    <span className="field-lbl">Назва колцентру</span>
                    <input
                        className="inp"
                        type="text"
                        placeholder="напр. CallPro / Власний відділ продажів"
                        value={draft.name}
                        onChange={(e) =>
                            setDraft((d) => ({ ...d, name: e.target.value }))
                        }
                    />
                </label>
                <div className="field-row">
                    <label className="field" style={{ maxWidth: 180 }}>
                        <span className="field-lbl">Апрув колцентру</span>
                        <div className="inp-affix">
                            <input
                                className="inp"
                                type="number"
                                min="0"
                                max="100"
                                value={draft.approvePct}
                                onChange={(e) =>
                                    setDraft((d) => ({
                                        ...d,
                                        approvePct: Math.min(
                                            100,
                                            Math.max(0, +e.target.value),
                                        ),
                                    }))
                                }
                            />
                            <span>%</span>
                        </div>
                    </label>
                    <label className="field" style={{ maxWidth: 180 }}>
                        <span className="field-lbl">Офіс</span>
                        <input
                            className="inp"
                            type="number"
                            min="1"
                            value={draft.offices}
                            onChange={(e) =>
                                setDraft((d) => ({
                                    ...d,
                                    offices: Math.max(1, +e.target.value),
                                }))
                            }
                        />
                    </label>
                </div>
                <div>
                    <button
                        className="btn primary"
                        onClick={add}
                        disabled={!draft.name.trim()}
                    >
                        <Icon name="plus" size={16} />
                        Додати колцентр
                    </button>
                </div>
            </div>
        </div>
    );
}

/* =====================================================================
   STEP 4 — тариф
   ===================================================================== */
const PLANS = [
    {
        id: "free",
        name: "Free",
        price: "0 ₴",
        per: "назавжди",
        icon: "star",
        feats: [
            "1 рекламний кабінет",
            "До 3 000 лідів / міс",
            "1 колцентр",
            "Базова аналітика",
            "Дані за 30 днів",
        ],
    },
    {
        id: "pro",
        name: "Pro",
        price: "1 490 ₴",
        per: "на місяць",
        icon: "zap",
        best: true,
        feats: [
            "Безліміт кабінетів",
            "Безліміт лідів",
            "Колцентри та офіси без обмежень",
            "Юніт-економіка та P&L баєрів",
            "Історія даних без обмежень",
            "API та вигрузки",
        ],
    },
];
function SectionPlan({ value, onChange }) {
    return (
        <div className="plan-grid">
            {PLANS.map((p) => {
                const active = value === p.id;
                return (
                    <button
                        key={p.id}
                        className={
                            "plan-card" +
                            (active ? " active" : "") +
                            (p.best ? " best" : "")
                        }
                        onClick={() => onChange(p.id)}
                    >
                        {p.best && (
                            <span className="plan-badge">Рекомендовано</span>
                        )}
                        <div className="plan-head">
                            <span className={"plan-ico " + p.id}>
                                <Icon name={p.icon} size={20} />
                            </span>
                            <span className="plan-name">{p.name}</span>
                        </div>
                        <div className="plan-price">
                            {p.price}
                            <span> / {p.per}</span>
                        </div>
                        <div className="plan-feats">
                            {p.feats.map((f, i) => (
                                <div key={i} className="plan-feat">
                                    <Icon name="check" size={15} />
                                    {f}
                                </div>
                            ))}
                        </div>
                        <span className={"plan-pick" + (active ? " on" : "")}>
                            {active ? "Обрано" : "Обрати " + p.name}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}

/* ---------- step registry shared by wizard + settings ---------- */
const SETUP_STEPS = [
    {
        id: "crm",
        title: "CRM",
        rail: "Підключення CRM",
        icon: "database",
        desc: "Звідки тягнути ліди та замовлення",
        Comp: SectionCrm,
        done: (s) => Array.isArray(s.crm) && s.crm.some((c) => c.connected),
    },
    {
        id: "accounts",
        title: "Рекламні кабінети",
        rail: "Рекламні кабінети",
        icon: "layers",
        desc: "Підключіть джерела трафіку через OAuth",
        Comp: SectionAccounts,
        done: (s) =>
            Object.values(s.accounts || {}).some((a) =>
                Array.isArray(a) ? a.length : a,
            ),
    },
    {
        id: "callcenters",
        title: "Колцентри",
        rail: "Колцентри та офіси",
        icon: "headset",
        desc: "Назва, тарифи обробки та офіси",
        Comp: SectionCallCenters,
        done: (s) => (s.callCenters || []).length > 0,
    },
    {
        id: "plan",
        title: "Тариф",
        rail: "Тарифний план",
        icon: "shield",
        desc: "Оберіть план підписки",
        Comp: SectionPlan,
        done: (s) => !!s.plan,
    },
];

function defaultSetup() {
    return { crm: [], accounts: {}, callCenters: [], plan: null };
}

Object.assign(window, {
    BrandLogo,
    SETUP_STEPS,
    defaultSetup,
    SectionCrm,
    SectionAccounts,
    SectionCallCenters,
    SectionPlan,
});
