/* 1.5px monochrome thin-line SVG icons — strictly zero colorful emoji. */

const SVG_NS = 'http://www.w3.org/2000/svg';

const ICON_PATHS = Object.freeze({
    lens: [
        ['circle', { cx: '11', cy: '11', r: '6.5' }],
        ['line', { x1: '16', y1: '16', x2: '20.5', y2: '20.5' }],
        ['line', { x1: '8.5', y1: '11', x2: '13.5', y2: '11' }],
        ['line', { x1: '11', y1: '8.5', x2: '11', y2: '13.5' }],
    ],
    refresh: [
        ['path', { d: 'M20 11a8 8 0 1 0 2 5.3' }],
        ['polyline', { points: '20 4 20 11 13 11' }],
    ],
    close: [
        ['line', { x1: '6', y1: '6', x2: '18', y2: '18' }],
        ['line', { x1: '18', y1: '6', x2: '6', y2: '18' }],
    ],
    copy: [
        ['rect', { x: '9', y: '9', width: '11', height: '11', rx: '2' }],
        ['path', { d: 'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1' }],
    ],
    undo: [
        ['path', { d: 'M9 14 4 9l5-5' }],
        ['path', { d: 'M4 9h10.5a5.5 5.5 0 0 1 0 11H11' }],
    ],
    chevronDown: [
        ['polyline', { points: '6 9 12 15 18 9' }],
    ],
    sliders: [
        ['line', { x1: '4', y1: '7', x2: '20', y2: '7' }],
        ['line', { x1: '4', y1: '17', x2: '20', y2: '17' }],
        ['circle', { cx: '9', cy: '7', r: '2.2' }],
        ['circle', { cx: '15', cy: '17', r: '2.2' }],
    ],
    globe: [
        ['circle', { cx: '12', cy: '12', r: '9' }],
        ['ellipse', { cx: '12', cy: '12', rx: '4', ry: '9' }],
        ['line', { x1: '3', y1: '12', x2: '21', y2: '12' }],
    ],
    user: [
        ['circle', { cx: '12', cy: '8', r: '4' }],
        ['path', { d: 'M5 20a7 7 0 0 1 14 0' }],
    ],
    chat: [
        ['path', { d: 'M21 11.5a8.5 8.5 0 0 1-12.3 7.6L4 20l1.1-4.2A8.5 8.5 0 1 1 21 11.5z' }],
    ],
    spark: [
        ['path', { d: 'M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8' }],
    ],
});

export function createIcon(name, size = 15, className = 'scl-icon') {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.5');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    if (className) svg.setAttribute('class', className);
    const shapes = ICON_PATHS[name] || ICON_PATHS.lens;
    for (const [tag, attrs] of shapes) {
        const node = document.createElementNS(SVG_NS, tag);
        for (const [k, v] of Object.entries(attrs)) {
            node.setAttribute(k, v);
        }
        svg.appendChild(node);
    }
    return svg;
}

export function iconNames() {
    return Object.keys(ICON_PATHS);
}
