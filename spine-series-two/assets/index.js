import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "./runtime.js?v=20261231-01";
import { useRef, useState } from "./runtime.js?v=20261231-01";
import { createRoot } from "./runtime.js?v=20261231-01";
import { MagazineShell } from "./MagazineShell.js?v=20261231-01";
import { FurtherReadingModule, LongformModule, SceneryGalleryModule, VideoModule } from "./modules.js?v=20261231-01";
import { PracticeSpreadModule } from "./PracticeSpreadModule.js?v=20261231-01";
import { clampPage, Pager } from "./reading.js?v=20261231-01";
import { config, furtherReading, introduction, reflections, scenery, sequences } from "./data.js?v=20261231-01";
import { MotionTrajectories, SpaceDiagram } from "./diagrams.js?v=20261231-01";
const standingIllustration = {
    file: "standing.webp",
    alt: "正面自然站立，雙手放鬆垂於身體兩側。",
};
const practiceSteps = [
    {
        id: "starting-position",
        title: "預備位置",
        illustration: standingIllustration,
        guidance: ["雙腳自然分開站立，雙手放鬆垂於身體兩側，感受腳底與地面的接觸，以及此刻的身體狀態。"],
        observations: [
            "身體的重量如何分布在雙腳上？",
            "此刻有哪些身體部位正在用力？",
        ],
    },
    {
        id: "rolling-down",
        title: "脊椎向下滾動（Rolling Down）",
        illustration: { file: "rolling-down.webp", alt: "站姿向前捲曲脊椎，頭部與雙手自然下垂。" },
        guidance: ["從頭部開始，讓脊椎逐節向下捲曲，感受背部肌肉與肌膜的延展。"],
        observations: [
            "能否感受到脊椎不同部位依序參與動作？",
            "背部哪些區域有延展的感覺？哪些區域比較不容易活動？",
        ],
    },
    {
        id: "starting-the-arc",
        title: "從頭頂發起弧線",
        illustration: { file: "starting-the-arc.webp", alt: "前彎時頭頂向前延伸，箭頭標出頭部的小幅弧線。" },
        guidance: ["以頭頂帶動脊椎，向前做出小幅度的挖的動作，感受頸椎的活動與頸部周圍肌肉及肌膜的延展。"],
        observations: [
            "頭頂在空間中畫出了什麼樣的軌跡？",
            "頸部不同位置的延展感是否有所不同？",
            "頭部的動作是否也牽動了身體其他部位？",
        ],
    },
    {
        id: "expanding-the-arc",
        title: "逐漸擴大弧線",
        illustration: { file: "expanding-the-arc.webp", alt: "頭頂與胸口沿著弧線向前、向上延伸，虛線標示脊椎曲線。" },
        guidance: ["慢慢擴大頭頂畫出的弧線，讓胸椎與腰椎逐漸參與，感受動作沿著脊椎傳遞，以及背部的延展變化。"],
        observations: [
            "隨著弧線擴大，哪些身體部位開始參與動作？",
            "背部的延展方向與範圍有什麼變化？",
            "能否感受到動作在脊椎各部位之間的傳遞？",
        ],
    },
    {
        id: "opposing-directions",
        title: "感受相對方向的力量",
        illustration: { file: "opposing-directions.webp", alt: "頭頂沿弧線延伸，箭頭標出坐骨向後與下肢向下的方向。" },
        guidance: ["當頭頂沿著弧線向前延伸時，感受坐骨向後與下肢向下的力量。避免關節鎖死，在相對延展中維持動態的平衡與穩定。"],
        observations: [
            "當頭頂向前延伸時，骨盆朝什麼方向活動？",
            "隨著延伸幅度增加，相反方向的力量有什麼變化？",
            "在維持延伸與平衡的同時，關節是否仍保有活動空間？",
        ],
    },
    {
        id: "whole-body-awareness",
        title: "回到身體的整體覺察",
        illustration: standingIllustration,
        guidance: [
            "讓頭頂繼續沿著弧線向前、向上延伸，如同海豚游出水面，帶動脊椎逐漸展開，回到自然站姿。",
            "停留片刻，感受此刻的身體狀態。",
        ],
        observations: [
            "與練習之前相比，腳底的重量分布有什麼變化？",
            "此刻的呼吸與脊椎空間感如何？",
            "全身的張力與整體均衡感有什麼變化？",
        ],
    },
];
const practicePages = practiceSteps.map(({ id, title, illustration, guidance, observations }) => ({
    id,
    title,
    content: _jsxs(_Fragment, { children: [_jsxs("div", { className: "dance-practice-lead", children: [_jsx("figure", { className: "dance-practice-illustration", children: _jsx("img", { src: `./media/dance-practice/${illustration.file}`, alt: illustration.alt, loading: "lazy", decoding: "async", draggable: false }) }), _jsxs("div", { children: [_jsx("h4", { children: "\u52D5\u4F5C\u5F15\u5C0E" }), guidance.map(paragraph => _jsx("p", { children: paragraph }, paragraph))] })] }), _jsxs("div", { className: "dance-practice-observations", children: [_jsx("h4", { children: "\u8EAB\u9AD4\u89BA\u5BDF" }), _jsx("ul", { children: observations.map(question => _jsx("li", { children: question }, question)) })] })] }),
}));
const practiceSubtitle = `以頭頂畫出一道弧線
想像以頭頂為筆，在輪面上畫出一道弧線。隨著動作幅度逐漸增加，探索脊椎的活動空間、肌膜延展、全身連動與動態平衡。

請依照自己的身體狀態調整動作幅度與速度，保留時間感受每個動作帶來的變化，避免勉強或疼痛。`;
function Opening() {
    return _jsxs("section", { className: "dance-opening", "aria-labelledby": "dance-title", children: [_jsxs("div", { className: "dance-opening-copy", children: [_jsx("p", { className: "section-number", children: "01" }), _jsx("p", { className: "dance-question", children: "\u9019\u662F\u4E00\u9580\u4EC0\u9EBC\u6A23\u7684\u8AB2\u7A0B\uFF1F" }), _jsx("h1", { id: "dance-title", children: config.title }), _jsx("p", { className: "dance-lead", children: "\u4EE5\u8EAB\u9AD4\u70BA\u7B46\uFF0C\u5728\u7A7A\u9593\u4E2D\u756B\u51FA\u6D41\u52D5\u7684\u8ECC\u8DE1\u3002" }), introduction.map(paragraph => _jsx("p", { children: paragraph }, paragraph))] }), _jsx("figure", { className: "dance-opening-art", children: _jsx("img", { src: "./media/opening-dancer.webp", alt: "\u821E\u8005\u4EF0\u9996\u4F38\u5C55\uFF0C\u73AB\u7470\u7C89\u8272\u5F69\u5E36\u6CBF\u8457\u8EAB\u9AD4\u5728\u7A7A\u9593\u4E2D\u756B\u51FA\u5F27\u7DDA\u3002", width: 720, height: 960, fetchPriority: "high" }) })] });
}
function DanceHeading({ number, id, question, title }) {
    return _jsxs("header", { className: "dance-heading", children: [_jsx("p", { className: "section-number", children: number }), _jsxs("div", { children: [_jsx("p", { className: "dance-question", children: question }), _jsx("h2", { id: id, children: title })] })] });
}
const trajectoryEssays = [
    {
        id: "dance-trajectory-extension",
        title: "多方向的延展與關節空間",
        paragraphs: [
            "當身體沿著弧線或圓形運動時，延展的方向會隨著動作軌跡持續改變。若進一步融入旋轉與螺旋，肌肉與肌膜也會經歷更多方向的張力變化與延展。",
            "透過這些動作，我們可以探索關節在不同角度與方向上的活動，逐漸拓展身體的活動空間。",
        ],
    },
    {
        id: "dance-trajectory-connection",
        title: "從局部動作到全身連動",
        paragraphs: [
            "試著想像一個從指尖開始的挖手動作。",
            "起初，動作可能主要發生在手指與手腕。隨著弧線與延伸幅度逐漸擴大，手肘、肩膀、肩胛骨，乃至脊椎與軀幹，也會逐步參與其中。",
            "如同牽一髮而動全身，一個細微的局部動作，可以發展成全身連續而流動的運動。",
        ],
    },
    {
        id: "dance-trajectory-balance",
        title: "相對方向的力量與動態平衡",
        paragraphs: [
            "當身體的一端向外延伸時，另一端也可能產生相反方向的延展或向內收攏的力量。",
            "隨著向外延伸的幅度增加，我們也可以覺察相反方向的力量，以及身體內在中軸的存在。",
            "在這些力量的相互作用中，讓關節保有活動與調整的空間，使身體在持續運動的過程中，維持動態的平衡與穩定。",
        ],
    },
];
function useDanceCarousel(total) {
    const [page, setPage] = useState(0);
    const track = useRef(null);
    function showPage(index) {
        const viewport = track.current;
        if (viewport)
            viewport.scrollTo({ left: index * viewport.clientWidth });
    }
    function syncPage({ currentTarget }) {
        const { clientWidth, scrollLeft } = currentTarget;
        if (clientWidth)
            setPage(clampPage(Math.round(scrollLeft / clientWidth), total));
    }
    return { page, track, showPage, syncPage };
}
function MovementTrajectories() {
    const { page, track, showPage, syncPage } = useDanceCarousel(trajectoryEssays.length);
    return _jsxs("section", { className: "section dance-editorial", "aria-labelledby": "dance-elements", children: [_jsx(DanceHeading, { number: "02", id: "dance-elements", question: "\u4E0D\u540C\u7684\u52D5\u4F5C\u8ECC\u8DE1\uFF0C\u5982\u4F55\u62D3\u5C55\u8EAB\u9AD4\u7684\u6D3B\u52D5\u7A7A\u9593\uFF1F", title: "\u5F9E\u76F4\u7DDA\u5230\u66F2\u7DDA\uFF1A\u8EAB\u9AD4\u7684\u52D5\u4F5C\u8ECC\u8DE1" }), _jsxs("div", { className: "dance-trajectory-layout", children: [_jsxs("div", { className: "dance-trajectory-intro", children: [_jsxs("div", { className: "dance-feature-copy", children: [_jsx("p", { children: "\u5728\u4E00\u822C\u7684\u808C\u529B\u8A13\u7DF4\u4E2D\uFF0C\u6211\u5011\u7D93\u5E38\u900F\u904E\u76F8\u5C0D\u56FA\u5B9A\u7684\u52D5\u4F5C\u8DEF\u5F91\uFF0C\u53CD\u8986\u935B\u934A\u7279\u5B9A\u808C\u7FA4\u7684\u529B\u91CF\u3002\u7136\u800C\uFF0C\u8EAB\u9AD4\u7684\u904B\u52D5\u65B9\u5F0F\u5341\u5206\u8C50\u5BCC\uFF0C\u9664\u4E86\u76F4\u7DDA\uFF0C\u4E5F\u53EF\u4EE5\u900F\u904E\u5F27\u7DDA\u3001\u5713\u5F62\u3001\u66F2\u7DDA\u8207\u87BA\u65CB\uFF0C\u5728\u7ACB\u9AD4\u7A7A\u9593\u4E2D\u6D3B\u52D5\u3002" }), _jsx("p", { children: "\u4E0D\u540C\u7684\u52D5\u4F5C\u8ECC\u8DE1\uFF0C\u4E5F\u5E36\u4F86\u4E0D\u540C\u7684\u8EAB\u9AD4\u904B\u52D5\u7D93\u9A57\u3002" })] }), _jsx(MotionTrajectories, {})] }), _jsxs("div", { className: "dance-trajectory-column", role: "region", "aria-label": "\u77E5\u8B58\u5C08\u6B04", children: [_jsx("div", { className: "dance-trajectory-track", ref: track, tabIndex: 0, "aria-label": "\u77E5\u8B58\u5C08\u6B04\u8F2A\u64AD", onScroll: syncPage, children: trajectoryEssays.map(({ id, title, paragraphs }, index) => _jsxs("section", { className: "dance-trajectory-essay", "aria-labelledby": id, "aria-hidden": page !== index, inert: page !== index, children: [_jsx("h3", { id: id, children: title }), _jsx("div", { className: "dance-feature-copy", children: paragraphs.map(paragraph => _jsx("p", { children: paragraph }, paragraph)) })] }, id)) }), _jsx(Pager, { page: page, total: trajectoryEssays.length, onChange: showPage })] })] })] });
}
const planeNavigation = { wheel: "輪面", table: "桌面", door: "門面", all: "整合" };
function MovementSequences() {
    const { page, track, showPage, syncPage } = useDanceCarousel(sequences.length);
    return _jsxs("section", { className: "section dance-editorial", "aria-labelledby": "dance-sequences", children: [_jsx(DanceHeading, { number: "03", id: "dance-sequences", question: "\u8EAB\u9AD4\u5982\u4F55\u5728\u7ACB\u9AD4\u7A7A\u9593\u4E2D\u904B\u52D5\uFF1F", title: "\u8EAB\u9AD4\u904B\u52D5\u7684\u4E09\u500B\u7A7A\u9593\u9762\u5411" }), _jsxs("div", { className: "dance-sequence-intro dance-feature-copy", children: [_jsx("p", { children: "\u5728\u529F\u80FD\u89E3\u5256\u5B78\u4E2D\uFF0C\u6211\u5011\u53EF\u4EE5\u900F\u904E\u4E09\u500B\u57FA\u672C\u7684\u7A7A\u9593\u9762\u5411\uFF0C\u89C0\u5BDF\u8207\u7406\u89E3\u8EAB\u9AD4\u7684\u904B\u52D5\uFF1A\u8F2A\u9762\uFF08\u77E2\u72C0\u9762\uFF09\u3001\u684C\u9762\uFF08\u6C34\u5E73\u9762\uFF09\u8207\u9580\u9762\uFF08\u984D\u72C0\u9762\uFF09\u3002" }), _jsx("p", { children: "\u9019\u4E09\u500B\u9762\u5411\u63D0\u4F9B\u4E86\u89C0\u5BDF\u8EAB\u9AD4\u52D5\u4F5C\u7684\u7A7A\u9593\u67B6\u69CB\uFF0C\u5E6B\u52A9\u6211\u5011\u8FA8\u8B58\u810A\u690E\u7684\u5C48\u4F38\u3001\u65CB\u8F49\u8207\u5074\u5F4E\uFF0C\u4EE5\u53CA\u4E0D\u540C\u52D5\u4F5C\u65B9\u5411\u4E4B\u9593\u7684\u95DC\u4FC2\u3002" })] }), _jsxs("div", { className: "dance-sequences", role: "region", "aria-label": "\u7A7A\u9593\u9762\u5411\u8F2A\u64AD", children: [_jsx("nav", { className: "dance-sequence-nav", "aria-label": "\u9078\u64C7\u7A7A\u9593\u9762\u5411", children: sequences.map(({ plane }, index) => _jsx("button", { type: "button", "aria-pressed": page === index, "aria-controls": "dance-sequence-track", onClick: () => showPage(index), children: planeNavigation[plane] }, plane)) }), _jsx("div", { id: "dance-sequence-track", className: "dance-sequence-track", ref: track, tabIndex: 0, "aria-label": "\u7A7A\u9593\u9762\u5411\u5716\u6587", onScroll: syncPage, children: sequences.map(({ plane, title, direction, motion, observations, text }, index) => _jsxs("article", { className: "dance-sequence-slide", "aria-labelledby": `dance-plane-${plane}`, "aria-hidden": page !== index, inert: page !== index, children: [_jsxs("div", { className: "dance-sequence-visual", children: [_jsx(SpaceDiagram, { focus: plane, label: `以共同中心交會的三維平面圖，突顯${direction}` }), _jsxs("header", { children: [_jsx("h3", { id: `dance-plane-${plane}`, children: direction }), _jsx("h4", { className: "dance-direction", children: motion })] })] }), _jsxs("div", { className: "dance-sequence-details", children: [_jsx("div", { className: "dance-feature-copy", children: observations.map(paragraph => _jsx("p", { children: paragraph }, paragraph)) }), _jsxs("section", { className: "dance-sequence-example dance-feature-copy", "aria-labelledby": `dance-example-${plane}`, children: [_jsxs("h4", { id: `dance-example-${plane}`, children: ["\u8AB2\u7A0B\u52D5\u4F5C\uFF5C", title] }), _jsx("p", { children: text })] })] })] }, plane)) }), _jsx(Pager, { page: page, total: sequences.length, onChange: showPage })] })] });
}
function SeriesTwo() {
    return _jsx("div", { className: "dance-page", children: _jsxs(MagazineShell, { config: config, children: [_jsx(Opening, {}), _jsx(MovementTrajectories, {}), _jsx(MovementSequences, {}), _jsxs("div", { className: "dance-with-question dance-practice", children: [_jsx("p", { className: "dance-question", children: "\u5982\u4F55\u900F\u904E\u4E00\u500B\u52D5\u4F5C\uFF0C\u63A2\u7D22\u8EAB\u9AD4\u7684\u5EF6\u5C55\u8207\u9023\u52D5\uFF1F" }), _jsx(PracticeSpreadModule, { id: "dance-practice", heading: "\u52D5\u4F5C\u4E2D\u7684\u8EAB\u9AD4\u667A\u6167", subtitle: practiceSubtitle, pages: practicePages })] }), _jsxs("div", { className: "dance-with-question", children: [_jsx("p", { className: "dance-question", children: "\u9019\u4E9B\u52D5\u4F5C\u5BE6\u969B\u821E\u52D5\u8D77\u4F86\u662F\u4EC0\u9EBC\u6A23\u5B50\uFF1F" }), _jsx(VideoModule, { number: "05", heading: "\u89C0\u770B\u8EAB\u9AD4\u7684\u6D41\u52D5", id: "dance-video", video: { provider: "youtube", url: "https://www.youtube.com/embed/0QWv7Fg_hF8?playsinline=1", title: "桌面螺旋舞" } })] }), _jsx(LongformModule, { number: "06", heading: "\u5B78\u54E1\u5FC3\u5F97", id: "dance-reflections", pages: reflections, placeholder: true }), _jsx(SceneryGalleryModule, { number: "07", heading: "\u8AB2\u5802\u5F71\u50CF", id: "dance-scenery", slides: scenery }), _jsx(FurtherReadingModule, { title: "\u5EF6\u4F38\u95B1\u8B80", id: "dance-further", items: furtherReading, returnTarget: config.returnTarget }), _jsxs("footer", { className: "dance-sources", "aria-labelledby": "dance-sources", children: [_jsx("h2", { id: "dance-sources", children: "\u52D5\u4F5C\u7D20\u6750\u8207\u8AB2\u7A0B\u767C\u5C55" }), _jsx("p", { children: "\u672C\u8AB2\u7A0B\u4EE5\u5289\u7F8E\u73E0\u8001\u5E2B\u7DE8\u5275\u7684\u56DB\u7D44 Scooping Dance \u52D5\u4F5C\u7D44\u5408\u70BA\u57FA\u790E\uFF0C\u7D93\u7531\u55AC\u99A8\u591A\u5E74\u7684\u8EAB\u9AD4\u5BE6\u8E10\u8207\u6559\u5B78\u7D93\u9A57\uFF0C\u878D\u5165\u52D5\u4F5C\u8B8A\u5316\u3001\u97F3\u6A02\u3001\u81EA\u7136\u610F\u8C61\u53CA\u8EAB\u9AD4\u611F\u77E5\u5F15\u5C0E\uFF0C\u9010\u6B65\u767C\u5C55\u70BA\u4EE5\u810A\u690E\u7A7A\u9593\u63A2\u7D22\u70BA\u4E3B\u984C\u7684\u80A2\u9AD4\u958B\u767C\u8AB2\u7A0B\u3002" })] })] }) });
}
const root = document.getElementById("root");
if (root)
    createRoot(root).render(_jsx(SeriesTwo, {}));
