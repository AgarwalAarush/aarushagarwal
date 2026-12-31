import { useEffect, useRef } from 'react';

// Text nodes avoid the large parent rectangles returned by a multi-block Range.
export function selectionLines(range, bounds) {
  const common = range.commonAncestorContainer;
  const start = common.nodeType === 3 ? common.parentElement : common;
  const walker = document.createTreeWalker(start, NodeFilter.SHOW_TEXT);
  const pieces = [];
  const part = document.createRange();
  let node;
  while ((node = walker.nextNode())) {
    if (!range.intersectsNode(node) || !node.data.trim()) continue;
    const element = node.parentElement;
    if (element.closest('[inert], [aria-hidden="true"], script, style')) continue;
    const css = getComputedStyle(element);
    if (css.visibility !== 'visible' || css.userSelect === 'none') continue;
    part.selectNodeContents(node);
    if (node === range.startContainer) part.setStart(node, range.startOffset);
    if (node === range.endContainer) part.setEnd(node, range.endOffset);
    if (part.collapsed) continue;
    let { left, right, top, bottom } = bounds;
    for (let el = element; el && el !== document.body; el = el.parentElement) {
      const { overflowX, overflowY } = getComputedStyle(el);
      if (overflowX === 'visible' && overflowY === 'visible') continue;
      const box = el.getBoundingClientRect();
      if (overflowX !== 'visible') {
        left = Math.max(left, box.left);
        right = Math.min(right, box.right);
      }
      if (overflowY !== 'visible') {
        top = Math.max(top, box.top);
        bottom = Math.min(bottom, box.bottom);
      }
    }
    for (const rect of part.getClientRects()) {
      const l = Math.max(left, rect.left), r = Math.min(right, rect.right);
      const t = Math.max(top, rect.top), b = Math.min(bottom, rect.bottom);
      if (r > l && b > t) pieces.push({ l, r, t, b });
    }
  }
  const lines = [];
  for (const box of pieces) {
    const prev = lines.at(-1);
    if (prev && Math.min(prev.b, box.b) - Math.max(prev.t, box.t) >
        .5 * Math.min(prev.b - prev.t, box.b - box.t) &&
        box.l <= prev.r + 6 && box.r >= prev.l - 6) {
      prev.l = Math.min(prev.l, box.l);
      prev.r = Math.max(prev.r, box.r);
      prev.t = Math.min(prev.t, box.t);
      prev.b = Math.max(prev.b, box.b);
    } else lines.push(box);
  }
  return lines;
}

export default function Selection() {
  const layer = useRef(null);
  useEffect(() => {
    const host = layer.current;
    const root = host.parentElement;
    let frame;
    function paint() {
      frame = null;
      const selection = window.getSelection();
      const range = selection?.rangeCount === 1 && !selection.isCollapsed && document.hasFocus()
        ? selection.getRangeAt(0) : null;
      const lines = range && root.contains(range.commonAncestorContainer)
        ? selectionLines(range, { left: 0, top: 0, right: innerWidth, bottom: innerHeight }) : [];
      root.classList.toggle('customSelection', lines.length > 0);
      host.replaceChildren(...lines.map(({ l, r, t, b }) => {
        const mark = document.createElement('i');
        mark.style.cssText = `left:${l-4}px;top:${t-1}px;width:${r-l+8}px;height:${b-t+2}px`;
        return mark;
      }));
    }
    const queue = () => { frame ??= requestAnimationFrame(paint); };
    const controller = new AbortController();
    for (const event of ['selectionchange','scroll','resize','focus','blur','transitionend']) {
      window.addEventListener(event, queue, { capture: true, passive: true, signal: controller.signal });
    }
    const observer = new ResizeObserver(queue);
    observer.observe(root);
    return () => {
      controller.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
      root.classList.remove('customSelection');
    };
  }, []);
  return <div aria-hidden="true" ref={layer} className="selectionLayer" />;
}
