import { jsxs as _jsxs, jsx as _jsx } from "./runtime.js?v=20261231-01";
import { useState } from "./runtime.js?v=20261231-01";
import { ChapterHeading } from "./MagazineShell.js?v=20261231-01";
import { MobileSwipeReader, Pager } from "./reading.js?v=20261231-01";
function PracticePage({ page, index, total, active, mobile = false, }) {
    return _jsxs("article", { className: mobile ? "practice-spread-page mobile-swipe-page" : "practice-spread-page", "aria-hidden": !active, inert: !active, children: [_jsxs("span", { className: "practice-spread-page-number", children: [index + 1, " / ", total] }), _jsx("h3", { children: page.title }), _jsx("div", { className: "practice-spread-copy", children: page.content })] });
}
export function PracticeSpreadModule({ id, heading, subtitle, headingClassName, pages }) {
    const [selectedPage, setPage] = useState(0);
    const total = pages.length;
    if (total === 0)
        return null;
    const page = Math.min(selectedPage, total - 1);
    const spread = Math.floor(page / 2);
    const spreadPager = {
        page: spread,
        total: Math.ceil(total / 2),
        onChange: (next) => setPage(next * 2),
    };
    const mobilePager = { page, total, onChange: setPage };
    return _jsxs("section", { className: "section practice-spread", "aria-labelledby": id, children: [_jsx(ChapterHeading, { number: "04", title: heading, id: id, className: headingClassName }), subtitle && _jsx("p", { className: "practice-spread-subtitle", children: subtitle }), _jsxs("div", { className: "practice-spread-reader", children: [_jsxs("div", { className: "practice-spread-desktop", children: [_jsxs("div", { className: "practice-spread-frame", children: [_jsx("div", { className: "practice-spread-paper", "aria-live": "polite", children: pages.map((item, index) => _jsx(PracticePage, { page: item, index: index, total: total, active: Math.floor(index / 2) === spread }, item.id)) }), _jsx(Pager, { ...spreadPager })] }), _jsx(Pager, { ...spreadPager })] }), _jsxs("div", { className: "practice-spread-mobile", children: [_jsxs("div", { className: "practice-spread-frame", children: [_jsx(MobileSwipeReader, { className: "practice-spread-swipe", ...mobilePager, children: pages.map((item, index) => _jsx(PracticePage, { page: item, index: index, total: total, active: page === index, mobile: true }, item.id)) }), _jsx(Pager, { ...mobilePager })] }), _jsx(Pager, { ...mobilePager }), _jsx("p", { className: "practice-spread-hint", children: "\u5DE6\u53F3\u6ED1\u52D5\u95B1\u8B80" })] })] })] });
}
