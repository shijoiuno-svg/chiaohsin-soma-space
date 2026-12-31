import { jsx as _jsx, jsxs as _jsxs } from "./runtime.js?v=20261231-01";
import { useEffect, useRef, useState } from "./runtime.js?v=20261231-01";
export const clampPage = (page, total) => Math.max(0, Math.min(total - 1, page));
export function Pager({ page, total, onChange, quiet = false, pageLabel }) {
    return _jsxs("nav", { className: `pager ${quiet ? "pager-quiet" : ""}`, "aria-label": "\u7FFB\u9801\u63A7\u5236", children: [_jsx("button", { onClick: () => onChange(clampPage(page - 1, total)), disabled: page === 0, "aria-label": "\u4E0A\u4E00\u9801", children: "\u2190" }), _jsx("span", { children: pageLabel ?? `${page + 1} / ${total}` }), _jsx("button", { onClick: () => onChange(clampPage(page + 1, total)), disabled: page === total - 1, "aria-label": "\u4E0B\u4E00\u9801", children: "\u2192" })] });
}
export function MobileSwipeReader({ page, total, onChange, className, children }) {
    const viewportRef = useRef(null);
    const gesture = useRef(null);
    const dragRef = useRef(0);
    const [drag, setDrag] = useState(0);
    const [width, setWidth] = useState(0);
    const [height, setHeight] = useState(0);
    useEffect(() => {
        const viewport = viewportRef.current;
        if (!viewport)
            return;
        const measure = () => {
            setWidth(viewport.clientWidth);
            if (window.innerWidth > 760) {
                setHeight(0);
                return;
            }
            const pages = viewport.querySelectorAll(".mobile-swipe-page");
            setHeight(pages[page]?.scrollHeight || 0);
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(viewport);
        viewport.querySelectorAll(".mobile-swipe-page").forEach(item => observer.observe(item));
        return () => observer.disconnect();
    }, [page]);
    const handlers = {
        onPointerDown: (event) => {
            if (window.innerWidth > 760)
                return;
            gesture.current = { x: event.clientX, y: event.clientY, axis: null };
            event.currentTarget.setPointerCapture(event.pointerId);
        },
        onPointerMove: (event) => {
            const current = gesture.current;
            if (!current)
                return;
            const dx = event.clientX - current.x;
            const dy = event.clientY - current.y;
            if (!current.axis && Math.max(Math.abs(dx), Math.abs(dy)) > 7)
                current.axis = Math.abs(dx) > Math.abs(dy) * 1.2 ? "x" : "y";
            if (current.axis === "x") {
                event.preventDefault();
                const atEdge = (page === 0 && dx > 0) || (page === total - 1 && dx < 0);
                const nextDrag = atEdge ? dx * .28 : dx;
                dragRef.current = nextDrag;
                setDrag(nextDrag);
            }
        },
        onPointerUp: () => {
            if (gesture.current?.axis === "x" && Math.abs(dragRef.current) > Math.min(90, (width || 1) * .14)) {
                onChange(clampPage(page + (dragRef.current < 0 ? 1 : -1), total));
            }
            dragRef.current = 0;
            setDrag(0);
            gesture.current = null;
        },
        onPointerCancel: () => { dragRef.current = 0; setDrag(0); gesture.current = null; },
    };
    return _jsx("div", { className: `${className} mobile-swipe-viewport`, ref: viewportRef, ...handlers, style: { height: height || undefined }, children: _jsx("div", { className: `mobile-swipe-track ${drag ? "is-dragging" : ""}`, style: { transform: `translate3d(${-page * width + drag}px,0,0)` }, children: children }) });
}
