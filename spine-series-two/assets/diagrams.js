import { jsx as _jsx, jsxs as _jsxs } from "./runtime.js?v=20261231-01";
const center = [210, 132];
const leftRight = [90, 39];
const foreAft = [-90, 39];
const upDown = [0, -83];
const planes = [
    { key: "table", basis: [leftRight, foreAft] },
    { key: "door", basis: [leftRight, upDown] },
    { key: "wheel", basis: [foreAft, upDown] },
];
function project([first, second], a, b) {
    return [center[0] + first[0] * a + second[0] * b, center[1] + first[1] * a + second[1] * b];
}
function planeOutline(basis) {
    return [[-1, -1], [1, -1], [1, 1], [-1, 1]]
        .map(([a, b]) => project(basis, a, b).join(",")).join(" ");
}
function orbitPath(basis, plane) {
    const spiral = plane === "table";
    const steps = 96;
    return Array.from({ length: steps + 1 }, (_, index) => {
        const progress = index / steps;
        const angle = progress * (spiral ? 3.4 : 1.88) * Math.PI - Math.PI / 3;
        const radius = spiral ? .2 + progress * .6 : .73;
        const [x, y] = project(basis, Math.cos(angle) * radius, Math.sin(angle) * radius * .83);
        return `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(" ");
}
export function SpaceDiagram({ focus, label }) {
    const highlighted = (plane) => focus === "all" || focus === plane;
    return _jsxs("svg", { className: "dance-space-diagram", viewBox: "0 0 420 264", role: "img", "aria-label": label, children: [planes.map(({ key, basis }) => _jsx("polygon", { points: planeOutline(basis), className: `dance-plane dance-plane-${key}${highlighted(key) ? " is-primary" : ""}` }, key)), [leftRight, foreAft, upDown].map(([x, y]) => _jsx("line", { className: "dance-plane-axis", x1: center[0] - x * 1.08, y1: center[1] - y * 1.08, x2: center[0] + x * 1.08, y2: center[1] + y * 1.08 }, `${x},${y}`)), planes.filter(({ key }) => highlighted(key)).map(({ key, basis }) => _jsx("path", { className: `dance-orbit dance-orbit-${key}`, d: orbitPath(basis, key) }, key)), _jsx("circle", { className: "dance-plane-center", cx: center[0], cy: center[1], r: "3" })] });
}
const motionPaths = [
    { title: "直線", path: "M13 52H114", start: [13, 52] },
    { title: "弧線", path: "M13 73Q64 3 114 73", start: [13, 73] },
    { title: "圓形", path: "M64 77a29 29 0 1 1 0-58 29 29 0 0 1 0 58", start: [64, 77] },
    { title: "螺旋", path: "M64 48c-5-8 6-13 11-5 7 11-6 22-17 15-17-11-6-35 13-34 25 1 34 29 17 46-20 21-57 10-65-18", start: [64, 48] },
];
export function MotionTrajectories() {
    return _jsx("div", { className: "dance-motion-figures", children: motionPaths.map(({ title, path, start }) => _jsxs("figure", { children: [_jsxs("svg", { viewBox: "0 0 128 96", "aria-hidden": "true", children: [_jsx("path", { className: "dance-motion-path", d: path }), _jsx("circle", { className: "dance-motion-start", cx: start[0], cy: start[1], r: "2.5" })] }), _jsx("figcaption", { children: title })] }, title)) });
}
