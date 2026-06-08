const NB = " "; // narrow no-break space

function group(n) {
    const neg = n < 0;
    n = Math.abs(Math.round(n));
    const s = String(n).replace(/\B(?=(\d{3})+(?!\d))/g, NB);
    return (neg ? "−" : "") + s;
}
function fmtMoney(n) {
    return group(n) + NB + "₴";
}
function fmtNum(n) {
    return group(n);
}
function fmt(val, unit) {
    if (val === null || val === undefined) return "—";
    if (unit === "₴") return fmtMoney(val);
    if (unit === "%")
        return (
            (typeof val === "number"
                ? val.toLocaleString("uk", { maximumFractionDigits: 2 })
                : val) + "%"
        );
    if (typeof val === "number" && !Number.isInteger(val))
        return val.toLocaleString("uk", { maximumFractionDigits: 2 });
    return fmtNum(val);
}

const AVATAR_COLORS = [
    "#d97757",
    "#5b8def",
    "#46a17a",
    "#b06fd1",
    "#d9a13a",
    "#5fb0b3",
];
function avatarColor(seed) {
    let h = 0;
    for (let i = 0; i < seed.length; i++)
        h = (h * 31 + seed.charCodeAt(i)) % 997;
    return AVATAR_COLORS[h % AVATAR_COLORS.length];
}

const DATE_PRESETS = [
    "Сьогодні",
    "Вчора",
    "Останні 7 днів",
    "Останні 30 днів",
    "Цей місяць",
    "Макс.",
];

Object.assign(window, { fmt, fmtMoney, fmtNum, group, avatarColor, DATE_PRESETS });
