import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "./runtime.js";
import { useState } from "./runtime.js";
import { ChapterHeading } from "./runtime.js";
import { MobileSwipeReader, Pager } from "./reading.js";
const diagonalRight = "diagonal-right.png";
const diagonalLeft = "diagonal-left.png";
const reachUp = "reach-up.png";
const curlForward = "curl-forward.png";
const movements = [
    {
        title: "對角線伸展",
        instructions: ["雙手交握，朝對角線伸展，肚子往相反方向推。"],
        repetitions: "左右換邊，兩回。",
        imageCue: "像伸懶腰一樣。",
        frames: [
            { label: "對角線伸展", image: diagonalRight },
            { label: "換邊", image: diagonalLeft },
        ],
    },
    {
        title: "向上與向下伸展",
        instructions: ["雙手交握，依序向上與向下伸展。"],
        repetitions: "兩回。",
        imageCue: "向天空生長，向大地延伸。",
        frames: [
            { label: "向上伸展", image: reachUp },
            { label: "向下伸展", image: "reach-down.png" },
        ],
    },
    {
        title: "下方畫大圓",
        instructions: ["延續前一個動作，從身體下方開始，順時針與逆時針畫大圓伸展。"],
        repetitions: "各兩回。",
        imageCue: "像月亮一樣飽滿。",
        frames: [
            { label: "下方畫大圓", image: "circle-right.png" },
            { label: "換邊", image: "circle-left.png" },
        ],
    },
    {
        title: "脫衣服伸懶腰",
        instructions: [
            "雙手交叉在腳踝處，從小腿外側慢慢往上摸到肩膀，繞過頭往外推。",
            "雙腳往下踩穩。",
        ],
        repetitions: "兩回。",
        imageCue: "像脫下一件衣服。",
        frames: [{ label: "脫衣服伸懶腰", image: "open-stretch.png" }],
    },
    {
        title: "側彎伸展",
        instructions: ["一隻手抓著另一隻手的手腕，先往上拉，再側倒。"],
        repetitions: "換邊。兩回。",
        frames: [
            { label: "側彎伸展", image: "side-right.png" },
            { label: "換邊", image: "side-left.png" },
        ],
    },
    {
        title: "Arch–Curl 後仰與前彎",
        instructions: [
            "雙手交握在背後，掌心朝內往後延伸，身體向後仰，打開胸口。",
            "雙手交握在胸前，掌心朝外往前推，身體前彎，打開背部。",
        ],
        repetitions: "兩回。",
        frames: [
            { label: "後仰", image: "arch-back.png" },
            { label: "前彎", image: curlForward },
        ],
    },
    {
        title: "繞圓",
        instructions: [
            "雙手交握，依照前、旁、後、旁的方向繞圓，完成後換邊。",
            "向後時吸氣，向前時吐氣。",
        ],
        repetitions: "兩回。",
        frames: [
            { label: "前", image: curlForward },
            { label: "旁", image: "turn-right.png" },
            { label: "後", image: "turn-up.png" },
            { label: "旁", image: "turn-left.png" },
        ],
    },
];
function MovementContent({ movement }) {
    const sequence = movement.frames.length === 4;
    return _jsxs("div", { className: movement.frames.length === 1 ? "stretch-movement stretch-movement-single" : "stretch-movement", children: [_jsxs("div", { children: [movement.instructions.map(instruction => _jsx("p", { children: instruction }, instruction)), _jsx("p", { children: movement.repetitions }), movement.imageCue && _jsxs("p", { className: "stretch-cue", children: ["\uFF08\u610F\u8C61\uFF1A", movement.imageCue, "\uFF09"] })] }), _jsx("div", { className: sequence ? "stretch-frames stretch-frames-sequence" : "stretch-frames", children: movement.frames.map(({ image, label }, index) => _jsxs("figure", { children: [_jsx("img", { src: `./media/stretch-practice/${image}`, alt: "", loading: "lazy", draggable: false }), _jsx("figcaption", { children: label }), sequence && index < movement.frames.length - 1 && _jsx("span", { className: "stretch-frame-arrow", "aria-hidden": "true", children: "\u2192" })] }, image)) })] });
}
const pages = [
    {
        title: "從伸懶腰開始",
        content: _jsxs(_Fragment, { children: [_jsx("p", { children: "\u4F38\u61F6\u8170\u662F\u65E5\u5E38\u751F\u6D3B\u4E2D\u81EA\u7136\u767C\u751F\u7684\u5168\u8EAB\u8212\u5C55\u52D5\u4F5C\u3002" }), _jsx("p", { children: "\u5728\u9019\u500B\u7D44\u5408\u4E2D\uFF0C\u6211\u5011\u900F\u904E\u4E0D\u540C\u65B9\u5411\u7684\u5EF6\u5C55\u3001\u5074\u5F4E\u8207\u7E5E\u5713\uFF0C\u63A2\u7D22\u810A\u690E\u7684\u6D3B\u52D5\u7A7A\u9593\uFF0C\u4EE5\u53CA\u810A\u690E\u8207\u5168\u8EAB\u5404\u90E8\u4F4D\u4E4B\u9593\u7684\u9023\u7D50\u3002" }), _jsx("p", { children: "\u8B93\u547C\u5438\u3001\u610F\u5FF5\u8207\u52D5\u4F5C\u5171\u540C\u53C3\u8207\uFF0C\u5728\u4F38\u5C55\u8207\u653E\u9B06\u4E4B\u9593\uFF0C\u611F\u53D7\u5168\u8EAB\u5F35\u529B\u7684\u8B8A\u5316\u3002" }), _jsx("p", { children: "\u7DF4\u7FD2\u6642\uFF0C\u53EF\u4EE5\u5F9E\u81EA\u5DF1\u8212\u9069\u7684\u52D5\u4F5C\u5E45\u5EA6\u958B\u59CB\uFF0C\u9010\u6F38\u63A2\u7D22\u8EAB\u9AD4\u7684\u6D3B\u52D5\u53EF\u80FD\u6027\u3002" })] }),
    },
    {
        title: "帶著意象去動",
        content: _jsxs("dl", { className: "stretch-elements", children: [_jsx("dt", { children: "\u5EF6\u5C55\u7684\u65B9\u5411" }), _jsx("dd", { children: "\u63A2\u7D22\u8EAB\u9AD4\u5728\u4E0D\u540C\u65B9\u5411\u8207\u7ACB\u9AD4\u7A7A\u9593\u4E2D\u7684\u5EF6\u5C55\u3002" }), _jsx("dt", { children: "\u5C0D\u5411\u5EF6\u5C55" }), _jsx("dd", { children: "\u8B93\u8EAB\u9AD4\u7684\u4E0D\u540C\u90E8\u4F4D\u671D\u76F8\u53CD\u65B9\u5411\u5EF6\u4F38\uFF0C\u611F\u53D7\u5167\u5728\u7A7A\u9593\u8207\u529B\u91CF\u8D70\u5411\u3002" }), _jsx("dt", { children: "\u52D5\u4F5C\u610F\u8C61" }), _jsx("dd", { children: "\u904B\u7528\u751F\u6D3B\u7D93\u9A57\u8207\u60F3\u50CF\uFF0C\u5F15\u5C0E\u52D5\u4F5C\u7684\u5F62\u72C0\u3001\u65B9\u5411\u8207\u8CEA\u5730\u3002" }), _jsx("dt", { children: "\u547C\u5438\u8207\u5F35\u529B\u8B8A\u5316" }), _jsx("dd", { children: "\u89BA\u5BDF\u5EF6\u5C55\u3001\u8F49\u63DB\u8207\u653E\u9B06\u6642\uFF0C\u547C\u5438\u53CA\u5168\u8EAB\u5F35\u529B\u7684\u8B8A\u5316\u3002" })] }),
    },
    ...movements.map(movement => ({ title: movement.title, content: _jsx(MovementContent, { movement: movement }) })),
    {
        title: "探索感受",
        content: _jsxs(_Fragment, { children: [_jsx("p", { children: "\u5B8C\u6210\u4F38\u61F6\u8170\u7D44\u5408\u5F8C\uFF0C\u8A66\u8457\u7559\u610F\uFF1A" }), _jsxs("ul", { className: "stretch-questions", children: [_jsx("li", { children: "\u7576\u96D9\u624B\u8207\u8179\u90E8\u671D\u76F8\u53CD\u65B9\u5411\u5EF6\u4F38\u6642\uFF0C\u4F60\u611F\u53D7\u5230\u8EAB\u9AD4\u54EA\u4E9B\u5730\u65B9\u7684\u8B8A\u5316\uFF1F" }), _jsx("li", { children: "\u7576\u4F60\u52A0\u4E0A\u4F38\u61F6\u8170\u7684\u610F\u8C61\u4EE5\u5F8C\uFF0C\u8EAB\u9AD4\u6709\u4EC0\u9EBC\u53CD\u61C9\uFF1F" }), _jsx("li", { children: "\u5728\u524D\u5F4E\u3001\u5F8C\u4EF0\u8207\u7E5E\u5713\u7684\u904E\u7A0B\u4E2D\uFF0C\u4F60\u7684\u547C\u5438\u5982\u4F55\u53C3\u8207\uFF1F" }), _jsx("li", { children: "\u54EA\u4E9B\u90E8\u4F4D\u5BB9\u6613\u5EF6\u5C55\uFF1F\u54EA\u4E9B\u90E8\u4F4D\u7684\u6D3B\u52D5\u6BD4\u8F03\u5C11\uFF1F" }), _jsx("li", { children: "\u518D\u6B21\u56DE\u5230\u7AD9\u59FF\uFF0C\u611F\u53D7\u81EA\u5DF1\u7684\u547C\u5438\u3001\u8EAB\u9AD4\u7A7A\u9593\uFF0C\u4EE5\u53CA\u96D9\u8173\u627F\u63A5\u91CD\u91CF\u7684\u65B9\u5F0F\uFF0C\u8207\u7DF4\u7FD2\u524D\u6709\u4EC0\u9EBC\u4E0D\u540C\uFF1F" })] }), _jsx("footer", { className: "stretch-next", children: _jsx("a", { href: "#series-video", onPointerDown: event => event.stopPropagation(), children: "\u63A5\u8457\u770B\u7DF4\u7FD2\u5F71\u7247 \u2192" }) })] }),
    },
];
function StretchPage({ index, mobile = false, active = true }) {
    const page = pages[index];
    return _jsxs("article", { className: mobile ? "stretch-page mobile-swipe-page" : "stretch-page", "aria-hidden": !active, inert: !active, children: [_jsxs("span", { className: "stretch-page-number", children: [index + 1, " / ", pages.length] }), _jsx("h3", { children: page.title }), _jsx("div", { className: "stretch-copy", children: page.content })] });
}
export default function StretchPractice() {
    const [page, setPage] = useState(0);
    const spread = Math.floor(page / 2);
    const spreadPager = { page: spread, total: pages.length / 2, onChange: (next) => setPage(next * 2) };
    const mobilePager = { page, total: pages.length, onChange: setPage };
    return _jsxs("section", { className: "section series-practice", "aria-labelledby": "series-practice", children: [_jsx(ChapterHeading, { number: "04", title: "\u4F38\u61F6\u8170\u7D44\u5408", id: "series-practice", className: "spine-section-heading" }), _jsx("p", { className: "stretch-subtitle", children: "\u591A\u9762\u5411\u5EF6\u5C55 \u00D7 \u52D5\u4F5C\u610F\u8C61 \u00D7 \u5168\u8EAB\u8212\u5C55" }), _jsxs("div", { className: "stretch-reader", children: [_jsxs("div", { className: "stretch-desktop", children: [_jsxs("div", { className: "stretch-pager-shell", children: [_jsx("div", { className: "stretch-spread", "aria-live": "polite", children: pages.map((item, index) => _jsx(StretchPage, { index: index, active: Math.floor(index / 2) === spread }, item.title)) }), _jsx(Pager, { ...spreadPager })] }), _jsx(Pager, { ...spreadPager })] }), _jsxs("div", { className: "stretch-mobile", children: [_jsxs("div", { className: "stretch-pager-shell", children: [_jsx(MobileSwipeReader, { className: "stretch-swipe", ...mobilePager, children: pages.map((item, index) => _jsx(StretchPage, { index: index, mobile: true, active: page === index }, item.title)) }), _jsx(Pager, { ...mobilePager })] }), _jsx(Pager, { ...mobilePager }), _jsx("p", { className: "stretch-hint", children: "\u5DE6\u53F3\u6ED1\u52D5\u95B1\u8B80" })] })] })] });
}
