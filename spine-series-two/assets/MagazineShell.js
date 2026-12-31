import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "./runtime.js?v=20261231-01";
import { useEffect } from "./runtime.js?v=20261231-01";
export function ReturnToCourseList({ target, className, style }) {
    return _jsx("a", { className: className, href: target, target: "_top", style: style, children: "\u2190 \u8FD4\u56DE\u8AB2\u7A0B\u5217\u8868" });
}
export function MagazineShell({ config, children }) {
    useEffect(() => {
        document.documentElement.dataset.ready = "true";
        document.title = `${config.title}｜喬馨身體空間`;
    }, [config.title]);
    const theme = {
        "--paper": config.theme.paper,
        "--ink": config.theme.ink,
        "--purple": config.theme.accent,
        "--purple-mid": config.theme.accentMid,
        "--purple-soft": config.theme.accentSoft,
        "--lavender": config.theme.accentSurface,
        "--line": config.theme.line,
        "--muted": config.theme.muted,
    };
    return _jsxs(_Fragment, { children: [_jsx(ReturnToCourseList, { className: "floating-return", target: config.returnTarget, style: theme }), _jsx("main", { className: "magazine", "data-course-magazine": config.slug, style: theme, children: children })] });
}
export function ChapterHeading({ number, title, id, className = "section-heading compact" }) {
    return _jsxs("div", { className: className, children: [_jsx("p", { className: "section-number", children: number }), _jsx("h2", { id: id, children: title })] });
}
