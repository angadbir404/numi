"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [744], {
        300: (e, t, n) => {
            n.d(t, {
                P: () => u
            });
            var r = n(94050),
                o = n(91723),
                l = n(54963),
                i = n(41596);

            function u(e) {
                let {
                    open: t = !1,
                    onOpenChange: n,
                    elements: u
                } = e, c = (0, l.B)(), s = r.useRef({}), [a] = r.useState(() => (function() {
                    let e = new Map;
                    return {
                        emit(t, n) {
                            e.get(t) ?.forEach(e => e(n))
                        },
                        on(t, n) {
                            e.has(t) || e.set(t, new Set), e.get(t).add(n)
                        },
                        off(t, n) {
                            e.get(t) ?.delete(n)
                        }
                    }
                })()), f = null != (0, i.R1)(), [d, p] = r.useState(u.reference), v = (0, o.D)((e, t, r) => {
                    s.current.openEvent = e ? t : void 0, a.emit("openchange", {
                        open: e,
                        event: t,
                        reason: r,
                        nested: f
                    }), n ?.(e, t, r)
                }), m = r.useMemo(() => ({
                    setPositionReference: p
                }), []), h = r.useMemo(() => ({
                    reference: d || u.reference || null,
                    floating: u.floating || null,
                    domReference: u.reference
                }), [d, u.reference, u.floating]);
                return r.useMemo(() => ({
                    dataRef: s,
                    open: t,
                    onOpenChange: v,
                    elements: h,
                    events: a,
                    floatingId: c,
                    refs: m
                }), [t, v, h, a, c, m])
            }
        },
        4065: (e, t, n) => {
            function r(e) {
                return "nativeEvent" in e
            }

            function o(e, t) {
                let n = ["mouse", "pen"];
                return t || n.push("", void 0), n.includes(e)
            }
            n.d(t, {
                Go: () => o,
                O_: () => r
            })
        },
        4599: (e, t, n) => {
            n.d(t, {
                n: () => l
            });
            var r = n(94050);
            let o = {};

            function l(e, t) {
                let n = r.useRef(o);
                return n.current === o && (n.current = e(t)), n
            }
        },
        8681: (e, t, n) => {
            n.d(t, {
                TooltipRoot: () => A
            });
            var r = n(94050),
                o = n(76671),
                l = n(92058),
                i = n(300),
                u = n(48766),
                c = n(48363),
                s = n(39830),
                a = n(46727),
                f = n(9513);

            function d(e, t, n = !0) {
                return e.filter(e => e.parentId === t && (!n || e.context ?.open)).flatMap(t => [t, ...d(e, t.id, n)])
            }

            function p(e, t) {
                let [n, r] = e, o = !1, l = t.length;
                for (let e = 0, i = l - 1; e < l; i = e++) {
                    let [l, u] = t[e] || [0, 0], [c, s] = t[i] || [0, 0];
                    u >= r != s >= r && n <= (c - l) * (r - u) / (s - u) + l && (o = !o)
                }
                return o
            }
            var v = n(87410),
                m = n(91601);
            let h = v.cX && v.nr;
            var g = n(91723),
                y = n(4065),
                E = n(41596);
            let b = {
                    pointerdown: "onPointerDown",
                    mousedown: "onMouseDown",
                    click: "onClick"
                },
                x = {
                    pointerdown: "onPointerDownCapture",
                    mousedown: "onMouseDownCapture",
                    click: "onClickCapture"
                },
                R = e => ({
                    escapeKey: "boolean" == typeof e ? e : e ?.escapeKey ?? !1,
                    outsidePress: "boolean" == typeof e ? e : e ?.outsidePress ?? !0
                });
            var w = n(71860);

            function C(e) {
                return null != e && null != e.clientX
            }
            var S = n(70424);

            function k(e, t, n) {
                let r = new Map,
                    o = "item" === n,
                    l = {};
                for (let t in "floating" === n && (l.tabIndex = -1, l[S.Ed] = ""), e) o && e && (t === S.XA || t === S.WS) || (l[t] = e[t]);
                for (let i = 0; i < t.length; i += 1) {
                    let u, c = t[i] ?.[n];
                    (u = "function" == typeof c ? e ? c(e) : null : c) && M(l, u, o, r)
                }
                return M(l, e, o, r), l
            }

            function M(e, t, n, r) {
                for (let o in t) {
                    let l = t[o];
                    n && (o === S.XA || o === S.WS) || (o.startsWith("on") ? (r.has(o) || r.set(o, []), "function" == typeof l && (r.get(o) ?.push(l), e[o] = (...e) => r.get(o) ?.map(t => t(...e)).find(e => void 0 !== e))) : e[o] = l)
                }
            }
            var P = n(48015),
                T = n(63688),
                I = n(34702),
                L = n(54698);

            function A(e) {
                let {
                    disabled: t = !1,
                    defaultOpen: n = !1,
                    onOpenChange: v,
                    open: S,
                    delay: M,
                    closeDelay: A,
                    hoverable: D = !0,
                    trackCursorAxis: O = "none",
                    actionsRef: q,
                    onOpenChangeComplete: B
                } = e, W = null != M ? M : 600, _ = null != A ? A : 0, [H, K] = r.useState(null), [j, Y] = r.useState(null), [N, U] = r.useState(), X = r.useRef(null), [F, G] = function(e) {
                    let {
                        controlled: t,
                        default: n,
                        name: o,
                        state: l = "value"
                    } = e, {
                        current: i
                    } = r.useRef(void 0 !== t), [u, c] = r.useState(n), s = r.useCallback(e => {
                        i || c(e)
                    }, []);
                    return [i ? t : u, s]
                }({
                    controlled: S,
                    default: n,
                    name: "Tooltip",
                    state: "open"
                }), $ = (0, g.D)(v), Z = (0, g.D)((e, t, n) => {
                    let r = "trigger-hover" === n,
                        l = e && "trigger-focus" === n,
                        i = !e && ("trigger-press" === n || "escape-key" === n);

                    function u() {
                        $(e, t, n), G(e)
                    }
                    r ? o.flushSync(u) : u(), l || i ? U(l ? "focus" : "dismiss") : "trigger-hover" === n && U(void 0)
                });
                F && t && Z(!1, void 0, "disabled");
                let {
                    mounted: V,
                    setMounted: z,  
                    transitionStatus: J
                } = function(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                        n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                        [l, i] = r.useState(e && t ? "idle" : void 0),
                        [u, c] = r.useState(e);
                    return e && !u && (c(!0), i("starting")), e || !u || "ending" === l || n || i("ending"), e || u || "ending" !== l || i(void 0), (0, w.O)(() => {
                        if (!e && u && "ending" !== l && n) {
                            let e = P.K.request(() => {
                                i("ending")
                            });
                            return () => {
                                P.K.cancel(e)
                            }
                        }
                    }, [e, u, l, n]), (0, w.O)(() => {
                        if (!e || t) return;
                        let n = P.K.request(() => {
                            o.flushSync(() => {
                                i(void 0)
                            })
                        });
                        return () => {
                            P.K.cancel(n)
                        }
                    }, [t, e]), (0, w.O)(() => {
                        if (!e || !t) return;
                        e && u && "idle" !== l && i("starting");
                        let n = P.K.request(() => {
                            i("idle")
                        });
                        return () => {
                            P.K.cancel(n)
                        }
                    }, [t, e, u, i, l]), r.useMemo(() => ({
                        mounted: u,
                        setMounted: c,
                        transitionStatus: l
                    }), [u, l])
                }(F), Q = (0, g.D)(() => {
                    z(!1), null == B || B(!1)
                });
                (0, T.v)({
                    enabled: !q,
                    open: F,
                    ref: X,
                    onComplete() {
                        F || Q()
                    }
                }), r.useImperativeHandle(q, () => ({
                    unmount: Q
                }), [Q]);
                let ee = (0, i.P)({
                        elements: {
                            reference: H,
                            floating: j
                        },
                        open: F,
                        onOpenChange(e, t, n) {
                            Z(e, t, function(e) {
                                if (e) return ({
                                    "focus-out": "focus-out",
                                    "escape-key": "escape-key",
                                    "outside-press": "outside-press",
                                    "list-navigation": "list-navigation",
                                    click: "trigger-press",
                                    hover: "trigger-hover",
                                    focus: "trigger-focus",
                                    "reference-press": "trigger-press",
                                    "safe-polygon": "trigger-hover",
                                    "ancestor-scroll": void 0
                                })[e]
                            }(n))
                        }
                    }),
                    et = (0, I.n)(),
                    {
                        delayRef: en,
                        isInstantPhase: er,
                        hasProvider: eo
                    } = (0, u.c)(ee),
                    el = er ? "delay" : N,
                    ei = (0, c.M)(ee, {
                        enabled: !t,
                        mouseOnly: !0,
                        move: !1,
                        handleClose: D && "both" !== O ? function(e = {}) {
                            let {
                                buffer: t = .5,
                                blockPointerEvents: n = !1,
                                requireIntent: r = !0
                            } = e, o = new a.E, l = !1, i = null, u = null, c = performance.now(), v = ({
                                x: e,
                                y: n,
                                placement: a,
                                elements: v,
                                onClose: m,
                                nodeId: h,
                                tree: g
                            }) => function(y) {
                                function E() {
                                    o.clear(), m()
                                }
                                if (o.clear(), !v.domReference || !v.floating || null == a || null == e || null == n) return;
                                let {
                                    clientX: b,
                                    clientY: x
                                } = y, R = [b, x], w = (0, f.EW)(y), C = "mouseleave" === y.type, S = (0, f.gR)(v.floating, w), k = (0, f.gR)(v.domReference, w), M = v.domReference.getBoundingClientRect(), P = v.floating.getBoundingClientRect(), T = a.split("-")[0], I = e > P.right - P.width / 2, L = n > P.bottom - P.height / 2, A = R[0] >= M.x && R[0] <= M.x + M.width && R[1] >= M.y && R[1] <= M.y + M.height, D = P.width > M.width, O = P.height > M.height, q = (D ? M : P).left, B = (D ? M : P).right, W = (O ? M : P).top, _ = (O ? M : P).bottom;
                                if (S && (l = !0, !C)) return;
                                if (k && (l = !1), k && !C) {
                                    l = !0;
                                    return
                                }
                                if (C && (0, s.vq)(y.relatedTarget) && (0, f.gR)(v.floating, y.relatedTarget) || g && d(g.nodesRef.current, h).some(({
                                        context: e
                                    }) => e ?.open)) return;
                                if ("top" === T && n >= M.bottom - 1 || "bottom" === T && n <= M.top + 1 || "left" === T && e >= M.right - 1 || "right" === T && e <= M.left + 1) return E();
                                let H = [];
                                switch (T) {
                                    case "top":
                                        H = [
                                            [q, M.top + 1],
                                            [q, P.bottom - 1],
                                            [B, P.bottom - 1],
                                            [B, M.top + 1]
                                        ];
                                        break;
                                    case "bottom":
                                        H = [
                                            [q, P.top + 1],
                                            [q, M.bottom - 1],
                                            [B, M.bottom - 1],
                                            [B, P.top + 1]
                                        ];
                                        break;
                                    case "left":
                                        H = [
                                            [P.right - 1, _],
                                            [P.right - 1, W],
                                            [M.left + 1, W],
                                            [M.left + 1, _]
                                        ];
                                        break;
                                    case "right":
                                        H = [
                                            [M.right - 1, _],
                                            [M.right - 1, W],
                                            [P.left + 1, W],
                                            [P.left + 1, _]
                                        ]
                                }
                                if (!p([b, x], H)) {
                                    if (l && !A) return E();
                                    if (!C && r) {
                                        let e = function(e, t) {
                                            let n = performance.now(),
                                                r = n - c;
                                            if (null === i || null === u || 0 === r) return i = e, u = t, c = n, null;
                                            let o = e - i,
                                                l = t - u,
                                                s = Math.sqrt(o * o + l * l);
                                            return i = e, u = t, c = n, s / r
                                        }(y.clientX, y.clientY);
                                        if (null !== e && e < .1) return E()
                                    }
                                    p([b, x], function([e, n]) {
                                        switch (T) {
                                            case "top":
                                                {
                                                    let r = [
                                                        [P.left, I || D ? P.bottom - t : P.top],
                                                        [P.right, I ? D ? P.bottom - t : P.top : P.bottom - t]
                                                    ];
                                                    return [
                                                        [D ? e + t / 2 : I ? e + 4 * t : e - 4 * t, n + t + 1],
                                                        [D ? e - t / 2 : I ? e + 4 * t : e - 4 * t, n + t + 1], ...r
                                                    ]
                                                }
                                            case "bottom":
                                                {
                                                    let r = [
                                                        [P.left, I || D ? P.top + t : P.bottom],
                                                        [P.right, I ? D ? P.top + t : P.bottom : P.top + t]
                                                    ];
                                                    return [
                                                        [D ? e + t / 2 : I ? e + 4 * t : e - 4 * t, n - t],
                                                        [D ? e - t / 2 : I ? e + 4 * t : e - 4 * t, n - t], ...r
                                                    ]
                                                }
                                            case "left":
                                                return [
                                                    [L || O ? P.right - t : P.left, P.top],
                                                    [L ? O ? P.right - t : P.left : P.right - t, P.bottom],
                                                    [e + t + 1, O ? n + t / 2 : L ? n + 4 * t : n - 4 * t],
                                                    [e + t + 1, O ? n - t / 2 : L ? n + 4 * t : n - 4 * t]
                                                ];
                                            case "right":
                                                {
                                                    let r = [
                                                        [L || O ? P.left + t : P.right, P.top],
                                                        [L ? O ? P.left + t : P.right : P.left + t, P.bottom]
                                                    ];
                                                    return [
                                                        [e - t, O ? n + t / 2 : L ? n + 4 * t : n - 4 * t],
                                                        [e - t, O ? n - t / 2 : L ? n + 4 * t : n - 4 * t], ...r
                                                    ]
                                                }
                                            default:
                                                return []
                                        }
                                    }([e, n])) ? !l && r && o.start(40, E) : E()
                                }
                            };
                            return v.__options = {
                                blockPointerEvents: n
                            }, v
                        }() : null,
                        restMs() {
                            let e = null == et ? void 0 : et.delay,
                                t = "object" == typeof en.current ? en.current.open : void 0,
                                n = W;
                            if (eo)
                                if (0 !== t) {
                                    var r;
                                    n = null != (r = null != M ? M : e) ? r : W
                                } else n = 0;
                            return n
                        },
                        delay() {
                            let e = "object" == typeof en.current ? en.current.close : void 0,
                                t = _;
                            return null == A && eo && (t = e), {
                                close: t
                            }
                        }
                    }),
                    eu = function(e, t = {}) {
                        let {
                            open: n,
                            onOpenChange: o,
                            events: l,
                            dataRef: i,
                            elements: u
                        } = e, {
                            enabled: c = !0,
                            visibleOnly: d = !0
                        } = t, p = r.useRef(!1), v = (0, a.Z)(), g = r.useRef(!0);
                        r.useEffect(() => {
                            if (!c) return;
                            let e = (0, s.zk)(u.domReference);

                            function t() {
                                !n && (0, s.sb)(u.domReference) && u.domReference === (0, f.RS)((0, f.YE)(u.domReference)) && (p.current = !0)
                            }

                            function r() {
                                g.current = !0
                            }

                            function o() {
                                g.current = !1
                            }
                            return e.addEventListener("blur", t), h && (e.addEventListener("keydown", r, !0), e.addEventListener("pointerdown", o, !0)), () => {
                                e.removeEventListener("blur", t), h && (e.removeEventListener("keydown", r, !0), e.removeEventListener("pointerdown", o, !0))
                            }
                        }, [u.domReference, n, c]), r.useEffect(() => {
                            if (c) return l.on("openchange", e), () => {
                                l.off("openchange", e)
                            };

                            function e({
                                reason: e
                            }) {
                                ("reference-press" === e || "escape-key" === e) && (p.current = !0)
                            }
                        }, [l, c]);
                        let y = r.useMemo(() => ({
                            onMouseLeave() {
                                p.current = !1
                            },
                            onFocus(e) {
                                if (p.current) return;
                                let t = (0, f.EW)(e.nativeEvent);
                                if (d && (0, s.vq)(t)) {
                                    if (h && !e.relatedTarget) {
                                        if (!g.current && !(0, f.$u)(t)) return
                                    } else if (!(0, f.em)(t)) return
                                }
                                o(!0, e.nativeEvent, "focus")
                            },
                            onBlur(e) {
                                p.current = !1;
                                let t = e.relatedTarget,
                                    n = e.nativeEvent,
                                    r = (0, s.vq)(t) && t.hasAttribute((0, m.F)("focus-guard")) && "outside" === t.getAttribute("data-type");
                                v.start(0, () => {
                                    let e = (0, f.RS)(u.domReference ? u.domReference.ownerDocument : document);
                                    (t || e !== u.domReference) && ((0, f.gR)(i.current.floatingContext ?.refs.floating.current, e) || (0, f.gR)(u.domReference, e) || r || o(!1, n, "focus"))
                                })
                            }
                        }), [i, u.domReference, o, d, v]);
                        return r.useMemo(() => c ? {
                            reference: y
                        } : {}, [c, y])
                    }(ee, {
                        enabled: !t
                    }),
                    {
                        getReferenceProps: ec,
                        getFloatingProps: es
                    } = function(e = []) {
                        let t = e.map(e => e ?.reference),
                            n = e.map(e => e ?.floating),
                            o = e.map(e => e ?.item),
                            l = r.useCallback(t => k(t, e, "reference"), t),
                            i = r.useCallback(t => k(t, e, "floating"), n),
                            u = r.useCallback(t => k(t, e, "item"), o);
                        return r.useMemo(() => ({
                            getReferenceProps: l,
                            getFloatingProps: i,
                            getItemProps: u
                        }), [l, i, u])
                    }([ei, eu, function(e, t = {}) {
                        let {
                            open: n,
                            onOpenChange: o,
                            elements: l,
                            dataRef: i
                        } = e, {
                            enabled: u = !0,
                            escapeKey: c = !0,
                            outsidePress: p = !0,
                            outsidePressEvent: v = "pointerdown",
                            referencePress: h = !1,
                            referencePressEvent: w = "pointerdown",
                            ancestorScroll: C = !1,
                            bubbles: S,
                            capture: k
                        } = t, M = (0, E.cq)(), P = (0, g.D)("function" == typeof p ? p : () => !1), T = "function" == typeof p ? P : p, I = r.useRef(!1), {
                            escapeKey: L,
                            outsidePress: A
                        } = R(S), {
                            escapeKey: D,
                            outsidePress: O
                        } = R(k), q = r.useRef(!1), B = (0, a.Z)(), W = (0, g.D)(e => {
                            if (!n || !u || !c || "Escape" !== e.key || q.current) return;
                            let t = i.current.floatingContext ?.nodeId,
                                r = M ? d(M.nodesRef.current, t) : [];
                            if (!L && (e.stopPropagation(), r.length > 0)) {
                                let e = !0;
                                if (r.forEach(t => {
                                        t.context ?.open && !t.context.dataRef.current.__escapeKeyBubbles && (e = !1)
                                    }), !e) return
                            }
                            o(!1, (0, y.O_)(e) ? e.nativeEvent : e, "escape-key")
                        }), _ = (0, g.D)(e => {
                            let t = () => {
                                W(e), (0, f.EW)(e) ?.removeEventListener("keydown", t)
                            };
                            (0, f.EW)(e) ?.addEventListener("keydown", t)
                        }), H = (0, g.D)(e => {
                            let t = i.current.insideReactTree;
                            i.current.insideReactTree = !1;
                            let n = I.current;
                            if (I.current = !1, "click" === v && n || t || "function" == typeof T && !T(e)) return;
                            let r = (0, f.EW)(e),
                                u = `[${(0,m.F)("inert")}]`,
                                c = (0, f.YE)(l.floating).querySelectorAll(u),
                                a = (0, s.vq)(r) ? r : null;
                            for (; a && !(0, s.eu)(a);) {
                                let e = (0, s.$4)(a);
                                if ((0, s.eu)(e) || !(0, s.vq)(e)) break;
                                a = e
                            }
                            if (c.length && (0, s.vq)(r) && !(0, f.tZ)(r) && !(0, f.gR)(r, l.floating) && Array.from(c).every(e => !(0, f.gR)(a, e))) return;
                            if ((0, s.sb)(r)) {
                                let t = (0, s.eu)(r),
                                    n = (0, s.L9)(r),
                                    o = /auto|scroll/,
                                    l = t || o.test(n.overflowX),
                                    i = t || o.test(n.overflowY),
                                    u = l && r.clientWidth > 0 && r.scrollWidth > r.clientWidth,
                                    c = i && r.clientHeight > 0 && r.scrollHeight > r.clientHeight,
                                    a = "rtl" === n.direction,
                                    f = c && (a ? e.offsetX <= r.offsetWidth - r.clientWidth : e.offsetX > r.clientWidth),
                                    d = u && e.offsetY > r.clientHeight;
                                if (f || d) return
                            }
                            let p = i.current.floatingContext ?.nodeId,
                                h = M && d(M.nodesRef.current, p).some(t => (0, f.F2)(e, t.context ?.elements.floating));
                            if ((0, f.F2)(e, l.floating) || (0, f.F2)(e, l.domReference) || h) return;
                            let g = M ? d(M.nodesRef.current, p) : [];
                            if (g.length > 0) {
                                let e = !0;
                                if (g.forEach(t => {
                                        t.context ?.open && !t.context.dataRef.current.__outsidePressBubbles && (e = !1)
                                    }), !e) return
                            }
                            o(!1, e, "outside-press")
                        }), K = (0, g.D)(e => {
                            let t = () => {
                                H(e), (0, f.EW)(e) ?.removeEventListener(v, t)
                            };
                            (0, f.EW)(e) ?.addEventListener(v, t)
                        });
                        r.useEffect(() => {
                            if (!n || !u) return;
                            i.current.__escapeKeyBubbles = L, i.current.__outsidePressBubbles = A;
                            let e = new a.E;

                            function t(e) {
                                o(!1, e, "ancestor-scroll")
                            }

                            function r() {
                                e.clear(), q.current = !0
                            }

                            function d() {
                                e.start(5 * !!(0, s.Tc)(), () => {
                                    q.current = !1
                                })
                            }
                            let p = (0, f.YE)(l.floating);
                            c && (p.addEventListener("keydown", D ? _ : W, D), p.addEventListener("compositionstart", r), p.addEventListener("compositionend", d)), T && p.addEventListener(v, O ? K : H, O);
                            let m = [];
                            return C && ((0, s.vq)(l.domReference) && (m = (0, s.v9)(l.domReference)), (0, s.vq)(l.floating) && (m = m.concat((0, s.v9)(l.floating))), !(0, s.vq)(l.reference) && l.reference && l.reference.contextElement && (m = m.concat((0, s.v9)(l.reference.contextElement)))), (m = m.filter(e => e !== p.defaultView ?.visualViewport)).forEach(e => {
                                e.addEventListener("scroll", t, {
                                    passive: !0
                                })
                            }), () => {
                                c && (p.removeEventListener("keydown", D ? _ : W, D), p.removeEventListener("compositionstart", r), p.removeEventListener("compositionend", d)), T && p.removeEventListener(v, O ? K : H, O), m.forEach(e => {
                                    e.removeEventListener("scroll", t)
                                }), e.clear()
                            }
                        }, [i, l, c, T, v, n, o, C, u, L, A, W, D, _, H, O, K]), r.useEffect(() => {
                            i.current.insideReactTree = !1
                        }, [i, T, v]);
                        let j = r.useMemo(() => ({
                                onKeyDown: W,
                                ...h && {
                                    [b[w]]: e => {
                                        o(!1, e.nativeEvent, "reference-press")
                                    },
                                    ..."click" !== w && {
                                        onClick(e) {
                                            o(!1, e.nativeEvent, "reference-press")
                                        }
                                    }
                                }
                            }), [W, o, h, w]),
                            Y = r.useMemo(() => ({
                                onKeyDown: W,
                                onMouseDown() {
                                    I.current = !0
                                },
                                onMouseUp() {
                                    I.current = !0
                                },
                                [x[v]]: () => {
                                    i.current.insideReactTree = !0
                                },
                                onBlurCapture() {
                                    M || (i.current.insideReactTree = !0, B.start(0, () => {
                                        i.current.insideReactTree = !1
                                    }))
                                }
                            }), [W, v, i, M, B]);
                        return r.useMemo(() => u ? {
                            reference: j,
                            floating: Y
                        } : {}, [u, j, Y])
                    }(ee, {
                        enabled: !t,
                        referencePress: !0
                    }), function(e, t = {}) {
                        let {
                            open: n,
                            dataRef: o,
                            elements: {
                                floating: l,
                                domReference: i
                            },
                            refs: u
                        } = e, {
                            enabled: c = !0,
                            axis: a = "both",
                            x: d = null,
                            y: p = null
                        } = t, v = r.useRef(!1), m = r.useRef(null), [h, E] = r.useState(), [b, x] = r.useState([]), R = (0, g.D)((e, t) => {
                            if (!v.current && (!o.current.openEvent || C(o.current.openEvent))) {
                                var n;
                                let r, l, c;
                                u.setPositionReference((n = {
                                    x: e,
                                    y: t,
                                    axis: a,
                                    dataRef: o,
                                    pointerType: h
                                }, r = null, l = null, c = !1, {
                                    contextElement: i || void 0,
                                    getBoundingClientRect() {
                                        let e = i ?.getBoundingClientRect() || {
                                                width: 0,
                                                height: 0,
                                                x: 0,
                                                y: 0
                                            },
                                            t = "x" === n.axis || "both" === n.axis,
                                            o = "y" === n.axis || "both" === n.axis,
                                            u = ["mouseenter", "mousemove"].includes(n.dataRef.current.openEvent ?.type || "") && "touch" !== n.pointerType,
                                            s = e.width,
                                            a = e.height,
                                            f = e.x,
                                            d = e.y;
                                        return null == r && n.x && t && (r = e.x - n.x), null == l && n.y && o && (l = e.y - n.y), f -= r || 0, d -= l || 0, s = 0, a = 0, !c || u ? (s = "y" === n.axis ? e.width : 0, a = "x" === n.axis ? e.height : 0, f = t && null != n.x ? n.x : f, d = o && null != n.y ? n.y : d) : c && !u && (a = "x" === n.axis ? e.height : a, s = "y" === n.axis ? e.width : s), c = !0, {
                                            width: s,
                                            height: a,
                                            x: f,
                                            y: d,
                                            top: d,
                                            right: f + s,
                                            bottom: d + a,
                                            left: f
                                        }
                                    }
                                }))
                            }
                        }), S = (0, g.D)(e => {
                            null == d && null == p && (n ? m.current || x([]) : R(e.clientX, e.clientY))
                        }), k = (0, y.Go)(h) ? l : n, M = r.useCallback(() => {
                            if (!k || !c || null != d || null != p) return;
                            let e = (0, s.zk)(l);

                            function t(n) {
                                let r = (0, f.EW)(n);
                                (0, f.gR)(l, r) ? (e.removeEventListener("mousemove", t), m.current = null) : R(n.clientX, n.clientY)
                            }
                            if (!o.current.openEvent || C(o.current.openEvent)) {
                                e.addEventListener("mousemove", t);
                                let n = () => {
                                    e.removeEventListener("mousemove", t), m.current = null
                                };
                                return m.current = n, n
                            }
                            u.setPositionReference(i)
                        }, [k, c, d, p, l, o, u, i, R]);
                        r.useEffect(() => M(), [M, b]), r.useEffect(() => {
                            c && !l && (v.current = !1)
                        }, [c, l]), r.useEffect(() => {
                            !c && n && (v.current = !0)
                        }, [c, n]), (0, w.O)(() => {
                            c && (null != d || null != p) && (v.current = !1, R(d, p))
                        }, [c, d, p, R]);
                        let P = r.useMemo(() => {
                            function e(e) {
                                E(e.pointerType)
                            }
                            return {
                                onPointerDown: e,
                                onPointerEnter: e,
                                onMouseMove: S,
                                onMouseEnter: S
                            }
                        }, [S]);
                        return r.useMemo(() => c ? {
                            reference: P
                        } : {}, [c, P])
                    }(ee, {
                        enabled: !t && "none" !== O,
                        axis: "none" === O ? void 0 : O
                    })]),
                    ea = r.useMemo(() => ({
                        open: F,
                        setOpen: Z,
                        mounted: V,
                        setMounted: z,
                        setTriggerElement: K,
                        positionerElement: j,
                        setPositionerElement: Y,
                        popupRef: X,
                        triggerProps: ec(),
                        popupProps: es(),
                        floatingRootContext: ee,
                        instantType: el,
                        transitionStatus: J,
                        onOpenChangeComplete: B
                    }), [F, Z, V, z, K, j, Y, X, ec, es, ee, el, J, B]),
                    ef = r.useMemo(() => ({ ...ea,
                        delay: W,
                        closeDelay: _,
                        trackCursorAxis: O,
                        hoverable: D
                    }), [ea, W, _, O, D]);
                return (0, L.jsx)(l.B.Provider, {
                    value: ef,
                    children: e.children
                })
            }
        },
        9513: (e, t, n) => {
            n.d(t, {
                $u: () => d,
                EW: () => c,
                F2: () => s,
                RS: () => i,
                YE: () => f,
                em: () => p,
                gR: () => u,
                tZ: () => a
            });
            var r = n(39830),
                o = n(87410),
                l = n(70424);

            function i(e) {
                let t = e.activeElement;
                for (; t ?.shadowRoot ?.activeElement != null;) t = t.shadowRoot.activeElement;
                return t
            }

            function u(e, t) {
                if (!e || !t) return !1;
                let n = t.getRootNode ?.();
                if (e.contains(t)) return !0;
                if (n && (0, r.Ng)(n)) {
                    let n = t;
                    for (; n;) {
                        if (e === n) return !0;
                        n = n.parentNode || n.host
                    }
                }
                return !1
            }

            function c(e) {
                return "composedPath" in e ? e.composedPath()[0] : e.target
            }

            function s(e, t) {
                return null != t && ("composedPath" in e ? e.composedPath().includes(t) : null != e.target && t.contains(e.target))
            }

            function a(e) {
                return e.matches("html,body")
            }

            function f(e) {
                return e ?.ownerDocument || document
            }

            function d(e) {
                return (0, r.sb)(e) && e.matches(l.BT)
            }

            function p(e) {
                if (!e || o.KT) return !0;
                try {
                    return e.matches(":focus-visible")
                } catch (e) {
                    return !0
                }
            }
        },
        14805: (e, t, n) => {
            n.d(t, {
                TooltipPortal: () => m
            });
            var r = n(94050),
                o = n(92058),
                l = n(75410),
                i = n(76671),
                u = n(39830),
                c = n(54963),
                s = n(71860),
                a = n(91601),
                f = n(54698);
            let d = r.createContext(null),
                p = (0, a.F)("portal");

            function v(e) {
                let t = function(e = {}) {
                    let {
                        id: t,
                        root: n
                    } = e, o = (0, c.B)(), l = r.useContext(d), [i, a] = r.useState(null), f = r.useRef(null);
                    return (0, s.O)(() => () => {
                        i ?.remove(), queueMicrotask(() => {
                            f.current = null
                        })
                    }, [i]), (0, s.O)(() => {
                        if (!o || f.current) return;
                        let e = t ? document.getElementById(t) : null;
                        if (!e) return;
                        let n = document.createElement("div");
                        n.id = o, n.setAttribute(p, ""), e.appendChild(n), f.current = n, a(n)
                    }, [t, o]), (0, s.O)(() => {
                        if (null === n || !o || f.current) return;
                        let e = n || l ?.portalNode;
                        e && !(0, u.vq)(e) && (e = e.current), e = e || document.body;
                        let r = null;
                        t && ((r = document.createElement("div")).id = t, e.appendChild(r));
                        let i = document.createElement("div");
                        i.id = o, i.setAttribute(p, ""), (e = r || e).appendChild(i), f.current = i, a(i)
                    }, [t, n, o, l]), i
                }({
                    root: e.root
                });
                return t && i.createPortal(e.children, t)
            }

            function m(e) {
                let {
                    children: t,
                    keepMounted: n = !1,
                    container: r
                } = e, {
                    mounted: i
                } = (0, o.g)();
                return i || n ? (0, f.jsx)(l.$.Provider, {
                    value: n,
                    children: (0, f.jsx)(v, {
                        root: r,
                        children: t
                    })
                }) : null
            }
        },
        19964: (e, t, n) => {
            n.d(t, {
                GW: () => f,
                qV: () => a
            });
            var r = n(75125);
            let o = function(e) {
                    return e.open = "data-open", e.closed = "data-closed", e[e.startingStyle = r.T.startingStyle] = "startingStyle", e[e.endingStyle = r.T.endingStyle] = "endingStyle", e.anchorHidden = "data-anchor-hidden", e
                }({}),
                l = function(e) {
                    return e.popupOpen = "data-popup-open", e.pressed = "data-pressed", e
                }({}),
                i = {
                    [l.popupOpen]: ""
                };
            l.popupOpen, l.pressed;
            let u = {
                    [o.open]: ""
                },
                c = {
                    [o.closed]: ""
                },
                s = {
                    [o.anchorHidden]: ""
                },
                a = {
                    open: e => e ? i : null
                },
                f = {
                    open: e => e ? u : c,
                    anchorHidden: e => e ? s : null
                }
        },
        32152: (e, t, n) => {
            n.d(t, {
                S: () => l
            });
            var r = n(71860),
                o = n(4599);

            function l(e) {
                let t = (0, o.n)(i, e).current;
                return t.next = e, (0, r.O)(t.effect), t
            }

            function i(e) {
                let t = {
                    current: e,
                    next: e,
                    effect: () => {
                        t.current = t.next
                    }
                };
                return t
            }
        },
        34702: (e, t, n) => {
            n.d(t, {
                K: () => o,
                n: () => l
            });
            var r = n(94050);
            let o = r.createContext(void 0);

            function l() {
                return r.useContext(o)
            }
        },
        41596: (e, t, n) => {
            n.d(t, {
                R1: () => i,
                cq: () => u
            });
            var r = n(94050);
            n(54698);
            let o = r.createContext(null),
                l = r.createContext(null),
                i = () => r.useContext(o) ?.id || null,
                u = () => r.useContext(l)
        },
        42126: (e, t, n) => {
            n.d(t, {
                TooltipPositioner: () => S
            });
            var r = n(94050),
                o = n(92058),
                l = n(53002),
                i = n(73028),
                u = n(75743),
                c = n(39830),
                s = n(71860),
                a = n(41596),
                f = n(300),
                d = n(87937);
            let p = r.createContext(void 0);
            var v = n(32152),
                m = n(91723),
                h = n(9513);

            function g(e, t, n) {
                let r = "inline-start" === e || "inline-end" === e;
                return ({
                    top: "top",
                    right: r ? n ? "inline-start" : "inline-end" : "right",
                    bottom: "bottom",
                    left: r ? n ? "inline-end" : "inline-start" : "left"
                })[t]
            }

            function y(e, t, n) {
                let {
                    rects: r,
                    placement: o
                } = e;
                return {
                    side: g(t, (0, i.C0)(o), n),
                    align: (0, i.Sg)(o) || "center",
                    anchor: {
                        width: r.reference.width,
                        height: r.reference.height
                    },
                    positioner: {
                        width: r.floating.width,
                        height: r.floating.height
                    }
                }
            }

            function E(e) {
                return null != e && "current" in e
            }
            var b = n(19964),
                x = n(75410),
                R = n(74412),
                w = n(50642),
                C = n(54698);
            let S = r.forwardRef(function(e, t) {
                let {
                    render: n,
                    className: S,
                    anchor: k,
                    positionMethod: M = "absolute",
                    side: P = "top",
                    align: T = "center",
                    sideOffset: I = 0,
                    alignOffset: L = 0,
                    collisionBoundary: A = "clipping-ancestors",
                    collisionPadding: D = 5,
                    arrowPadding: O = 5,
                    sticky: q = !1,
                    trackAnchor: B = !0,
                    collisionAvoidance: W = w.Pe,
                    ..._
                } = e, {
                    open: H,
                    setPositionerElement: K,
                    mounted: j,
                    floatingRootContext: Y,
                    trackCursorAxis: N,
                    hoverable: U
                } = (0, o.g)(), X = function(e) {
                    var t, n;
                    let {
                        anchor: o,
                        positionMethod: l = "absolute",
                        side: b = "bottom",
                        sideOffset: x = 0,
                        align: R = "center",
                        alignOffset: w = 0,
                        collisionBoundary: C,
                        collisionPadding: S = 5,
                        sticky: k = !1,
                        arrowPadding: M = 5,
                        trackAnchor: P = !0,
                        keepMounted: T = !1,
                        floatingRootContext: I,
                        mounted: L,
                        collisionAvoidance: A,
                        shiftCrossAxis: D = !1,
                        nodeId: O,
                        adaptiveOrigin: q
                    } = e, B = A.side || "flip", W = A.align || "flip", _ = A.fallbackAxisSide || "end", H = "function" == typeof o ? o : void 0, K = (0, m.D)(H), j = H ? K : o, Y = (0, v.S)(o), N = "rtl" === function() {
                        var e;
                        let t = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
                            n = r.useContext(p);
                        if (void 0 === n && !t) throw Error("Base UI: DirectionContext is missing.");
                        return null != (e = null == n ? void 0 : n.direction) ? e : "ltr"
                    }(), U = {
                        top: "top",
                        right: "right",
                        bottom: "bottom",
                        left: "left",
                        "inline-end": N ? "left" : "right",
                        "inline-start": N ? "right" : "left"
                    }[b], X = "center" === R ? U : "".concat(U, "-").concat(R), F = {
                        boundary: "clipping-ancestors" === C ? "clippingAncestors" : C,
                        padding: S
                    }, G = r.useRef(null), $ = (0, v.S)(x), Z = (0, v.S)(w), V = [(0, u.cY)(e => {
                        let t = y(e, b, N),
                            n = "function" == typeof $.current ? $.current(t) : $.current,
                            r = "function" == typeof Z.current ? Z.current(t) : Z.current;
                        return {
                            mainAxis: n,
                            crossAxis: r,
                            alignmentAxis: r
                        }
                    }, ["function" != typeof x ? x : 0, "function" != typeof w ? w : 0, N, b])], z = "none" === W && "shift" !== B, J = !z && (k || D || "shift" === B), Q = "none" === B ? null : (0, u.UU)({ ...F,
                        mainAxis: !D && "flip" === B,
                        crossAxis: "flip" === W && "alignment",
                        fallbackAxisSideDirection: _
                    }), ee = z ? null : (0, u.BN)(e => {
                        let t = (0, h.YE)(e.elements.floating).documentElement;
                        return { ...F,
                            rootBoundary: D ? {
                                x: 0,
                                y: 0,
                                width: t.clientWidth,
                                height: t.clientHeight
                            } : void 0,
                            mainAxis: "none" !== W,
                            crossAxis: J,
                            limiter: k || D ? void 0 : (0, u.ER)(() => {
                                if (!G.current) return {};
                                let {
                                    height: e
                                } = G.current.getBoundingClientRect();
                                return {
                                    offset: e / 2 + ("number" == typeof S ? S : 0)
                                }
                            })
                        }
                    }, [F, k, D, S, W]);
                    "shift" === B || "shift" === W || "center" === R ? V.push(ee, Q) : V.push(Q, ee), V.push((0, u.Ej)({ ...F,
                        apply(e) {
                            let {
                                elements: {
                                    floating: t
                                },
                                rects: {
                                    reference: n
                                },
                                availableWidth: r,
                                availableHeight: o
                            } = e;
                            Object.entries({
                                "--available-width": "".concat(r, "px"),
                                "--available-height": "".concat(o, "px"),
                                "--anchor-width": "".concat(n.width, "px"),
                                "--anchor-height": "".concat(n.height, "px")
                            }).forEach(e => {
                                let [n, r] = e;
                                t.style.setProperty(n, r)
                            })
                        }
                    }), (0, u.UE)(() => ({
                        element: G.current || document.createElement("div"),
                        padding: M
                    }), [M]), (0, u.jD)(), {
                        name: "transformOrigin",
                        fn(e) {
                            var t, n, r;
                            let {
                                elements: o,
                                middlewareData: l,
                                placement: u,
                                rects: c,
                                y: s
                            } = e, a = (0, i.C0)(u), f = (0, i.TV)(a), d = G.current, p = (null == (t = l.arrow) ? void 0 : t.x) || 0, v = (null == (n = l.arrow) ? void 0 : n.y) || 0, m = (null == d ? void 0 : d.clientWidth) || 0, h = (null == d ? void 0 : d.clientHeight) || 0, g = p + m / 2, E = v + h / 2, R = Math.abs((null == (r = l.shift) ? void 0 : r.y) || 0), w = c.reference.height / 2, C = R > ("function" == typeof x ? x(y(e, b, N)) : x), S = {
                                top: "".concat(g, "px calc(100% + ").concat(x, "px)"),
                                bottom: "".concat(g, "px ").concat(-x, "px"),
                                left: "calc(100% + ".concat(x, "px) ").concat(E, "px"),
                                right: "".concat(-x, "px ").concat(E, "px")
                            }[a], k = "".concat(g, "px ").concat(c.reference.y + w - s, "px");
                            return o.floating.style.setProperty("--transform-origin", J && "y" === f && C ? k : S), {}
                        }
                    }, q);
                    let et = I;
                    !L && I && (et = { ...I,
                        elements: {
                            reference: null,
                            floating: null,
                            domReference: null
                        }
                    });
                    let en = r.useMemo(() => ({
                            elementResize: P && "undefined" != typeof ResizeObserver,
                            layoutShift: P && "undefined" != typeof IntersectionObserver
                        }), [P]),
                        {
                            refs: er,
                            elements: eo,
                            x: el,
                            y: ei,
                            middlewareData: eu,
                            update: ec,
                            placement: es,
                            context: ea,
                            isPositioned: ef,
                            floatingStyles: ed
                        } = function(e = {}) {
                            let {
                                nodeId: t
                            } = e, n = (0, f.P)({ ...e,
                                elements: {
                                    reference: null,
                                    floating: null,
                                    ...e.elements
                                }
                            }), o = e.rootContext || n, l = o.elements, [i, d] = r.useState(null), [p, v] = r.useState(null), m = l ?.domReference || i, h = r.useRef(null), g = (0, a.cq)();
                            (0, s.O)(() => {
                                m && (h.current = m)
                            }, [m]);
                            let y = (0, u.we)({ ...e,
                                    elements: { ...l,
                                        ...p && {
                                            reference: p
                                        }
                                    }
                                }),
                                E = r.useCallback(e => {
                                    let t = (0, c.vq)(e) ? {
                                        getBoundingClientRect: () => e.getBoundingClientRect(),
                                        getClientRects: () => e.getClientRects(),
                                        contextElement: e
                                    } : e;
                                    v(t), y.refs.setReference(t)
                                }, [y.refs]),
                                b = r.useCallback(e => {
                                    ((0, c.vq)(e) || null === e) && (h.current = e, d(e)), ((0, c.vq)(y.refs.reference.current) || null === y.refs.reference.current || null !== e && !(0, c.vq)(e)) && y.refs.setReference(e)
                                }, [y.refs]),
                                x = r.useMemo(() => ({ ...y.refs,
                                    setReference: b,
                                    setPositionReference: E,
                                    domReference: h
                                }), [y.refs, b, E]),
                                R = r.useMemo(() => ({ ...y.elements,
                                    domReference: m
                                }), [y.elements, m]),
                                w = r.useMemo(() => ({ ...y,
                                    ...o,
                                    refs: x,
                                    elements: R,
                                    nodeId: t
                                }), [y, x, R, t, o]);
                            return (0, s.O)(() => {
                                o.dataRef.current.floatingContext = w;
                                let e = g ?.nodesRef.current.find(e => e.id === t);
                                e && (e.context = w)
                            }), r.useMemo(() => ({ ...y,
                                context: w,
                                refs: x,
                                elements: R
                            }), [y, x, R, w])
                        }({
                            rootContext: et,
                            placement: X,
                            middleware: V,
                            strategy: l,
                            whileElementsMounted: T ? void 0 : function() {
                                for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                                return (0, d.ll)(...t, en)
                            },
                            nodeId: O
                        }),
                        {
                            sideX: ep,
                            sideY: ev
                        } = eu.adaptiveOrigin || {},
                        em = r.useMemo(() => q ? {
                            position: l,
                            [ep]: "".concat(el, "px"),
                            [ev]: "".concat(ei, "px")
                        } : ed, [q, ep, ev, l, el, ei, ed]),
                        eh = r.useRef(null);
                    (0, s.O)(() => {
                        if (!L) return;
                        let e = Y.current,
                            t = "function" == typeof e ? e() : e,
                            n = (E(t) ? t.current : t) || null;
                        n !== eh.current && (er.setPositionReference(n), eh.current = n)
                    }, [L, er, j, Y]), r.useEffect(() => {
                        if (!L) return;
                        let e = Y.current;
                        "function" != typeof e && E(e) && e.current !== eh.current && (er.setPositionReference(e.current), eh.current = e.current)
                    }, [L, er, j, Y]), r.useEffect(() => {
                        if (T && L && eo.domReference && eo.floating) return (0, d.ll)(eo.domReference, eo.floating, ec, en)
                    }, [T, L, eo, ec, en]);
                    let eg = g(b, (0, i.C0)(es), N),
                        ey = (0, i.Sg)(es) || "center",
                        eE = !!(null == (t = eu.hide) ? void 0 : t.referenceHidden),
                        eb = r.useMemo(() => {
                            var e, t;
                            return {
                                position: "absolute",
                                top: null == (e = eu.arrow) ? void 0 : e.y,
                                left: null == (t = eu.arrow) ? void 0 : t.x
                            }
                        }, [eu.arrow]),
                        ex = (null == (n = eu.arrow) ? void 0 : n.centerOffset) !== 0;
                    return r.useMemo(() => ({
                        positionerStyles: em,
                        arrowStyles: eb,
                        arrowRef: G,
                        arrowUncentered: ex,
                        side: eg,
                        align: ey,
                        anchorHidden: eE,
                        refs: er,
                        context: ea,
                        isPositioned: ef,
                        update: ec
                    }), [em, eb, G, ex, eg, ey, eE, er, ea, ef, ec])
                }({
                    anchor: k,
                    positionMethod: M,
                    floatingRootContext: Y,
                    mounted: j,
                    side: P,
                    sideOffset: I,
                    align: T,
                    alignOffset: L,
                    collisionBoundary: A,
                    collisionPadding: D,
                    sticky: q,
                    arrowPadding: O,
                    trackAnchor: B,
                    keepMounted: (0, x.a)(),
                    collisionAvoidance: W
                }), F = r.useMemo(() => {
                    let e = {};
                    return H && "both" !== N && U || (e.pointerEvents = "none"), {
                        role: "presentation",
                        hidden: !j,
                        style: { ...X.positionerStyles,
                            ...e
                        }
                    }
                }, [H, N, U, j, X.positionerStyles]), G = r.useMemo(() => ({
                    props: F,
                    ...X
                }), [F, X]), $ = r.useMemo(() => ({
                    open: H,
                    side: G.side,
                    align: G.align,
                    anchorHidden: G.anchorHidden
                }), [H, G.side, G.align, G.anchorHidden]), Z = r.useMemo(() => ({ ...$,
                    arrowRef: G.arrowRef,
                    arrowStyles: G.arrowStyles,
                    arrowUncentered: G.arrowUncentered
                }), [$, G.arrowRef, G.arrowStyles, G.arrowUncentered]), V = (0, R.o)("div", e, {
                    state: $,
                    props: [G.props, _],
                    ref: [t, K],
                    customStyleHookMapping: b.GW
                });
                return (0, C.jsx)(l.v.Provider, {
                    value: Z,
                    children: V
                })
            })
        },
        46727: (e, t, n) => {
            n.d(t, {
                E: () => l,
                Z: () => i
            });
            var r = n(4599),
                o = n(81162);
            class l {
                static create() {
                    return new l
                }
                start(e, t) {
                    this.clear(), this.currentId = setTimeout(() => {
                        this.currentId = 0, t()
                    }, e)
                }
                isStarted() {
                    return 0 !== this.currentId
                }
                constructor() {
                    this.currentId = 0, this.clear = () => {
                        0 !== this.currentId && (clearTimeout(this.currentId), this.currentId = 0)
                    }, this.disposeEffect = () => this.clear
                }
            }

            function i() {
                let e = (0, r.n)(l.create).current;
                return (0, o.y)(e.disposeEffect), e
            }
        },
        48015: (e, t, n) => {
            n.d(t, {
                K: () => u,
                N: () => c
            });
            var r = n(4599),
                o = n(81162);
            globalThis.requestAnimationFrame;
            class l {
                request(e) {
                    let t = this.nextId;
                    return this.nextId += 1, this.callbacks.push(e), this.callbacksCount += 1, this.isScheduled || (requestAnimationFrame(this.tick), this.isScheduled = !0), t
                }
                cancel(e) {
                    let t = e - this.startId;
                    t < 0 || t >= this.callbacks.length || (this.callbacks[t] = null, this.callbacksCount -= 1)
                }
                constructor() {
                    this.callbacks = [], this.callbacksCount = 0, this.nextId = 1, this.startId = 1, this.isScheduled = !1, this.tick = e => {
                        this.isScheduled = !1;
                        let t = this.callbacks,
                            n = this.callbacksCount;
                        if (this.callbacks = [], this.callbacksCount = 0, this.startId = this.nextId, n > 0)
                            for (let n = 0; n < t.length; n += 1) {
                                var r;
                                null == (r = t[n]) || r.call(t, e)
                            }
                    }
                }
            }
            let i = new l;
            class u {
                static create() {
                    return new u
                }
                static request(e) {
                    return i.request(e)
                }
                static cancel(e) {
                    return i.cancel(e)
                }
                request(e) {
                    this.cancel(), this.currentId = i.request(() => {
                        this.currentId = null, e()
                    })
                }
                constructor() {
                    this.currentId = null, this.cancel = () => {
                        null !== this.currentId && (i.cancel(this.currentId), this.currentId = null)
                    }, this.disposeEffect = () => this.cancel
                }
            }

            function c() {
                let e = (0, r.n)(u.create).current;
                return (0, o.y)(e.disposeEffect), e
            }
        },
        48363: (e, t, n) => {
            n.d(t, {
                M: () => m,
                u: () => p
            });
            var r = n(94050),
                o = n(39830),
                l = n(46727),
                i = n(32152),
                u = n(91723),
                c = n(71860),
                s = n(4065),
                a = n(9513),
                f = n(41596);
            let d = (0, n(91601).F)("safe-polygon");

            function p(e, t, n) {
                if (n && !(0, s.Go)(n)) return 0;
                if ("number" == typeof e) return e;
                if ("function" == typeof e) {
                    let n = e();
                    return "number" == typeof n ? n : n ?.[t]
                }
                return e ?.[t]
            }

            function v(e) {
                return "function" == typeof e ? e() : e
            }

            function m(e, t = {}) {
                let {
                    open: n,
                    onOpenChange: h,
                    dataRef: g,
                    events: y,
                    elements: E
                } = e, {
                    enabled: b = !0,
                    delay: x = 0,
                    handleClose: R = null,
                    mouseOnly: w = !1,
                    restMs: C = 0,
                    move: S = !0
                } = t, k = (0, f.cq)(), M = (0, f.R1)(), P = (0, i.S)(R), T = (0, i.S)(x), I = (0, i.S)(n), L = (0, i.S)(C), A = r.useRef(void 0), D = (0, l.Z)(), O = r.useRef(void 0), q = (0, l.Z)(), B = r.useRef(!0), W = r.useRef(!1), _ = r.useRef(() => {}), H = r.useRef(!1), K = (0, u.D)(() => {
                    let e = g.current.openEvent ?.type;
                    return e ?.includes("mouse") && "mousedown" !== e
                });
                r.useEffect(() => {
                    if (b) return y.on("openchange", e), () => {
                        y.off("openchange", e)
                    };

                    function e({
                        open: e
                    }) {
                        e || (D.clear(), q.clear(), B.current = !0, H.current = !1)
                    }
                }, [b, y, D, q]), r.useEffect(() => {
                    if (!b || !P.current || !n) return;

                    function e(e) {
                        K() && h(!1, e, "hover")
                    }
                    let t = (0, a.YE)(E.floating).documentElement;
                    return t.addEventListener("mouseleave", e), () => {
                        t.removeEventListener("mouseleave", e)
                    }
                }, [E.floating, n, h, b, P, K]);
                let j = r.useCallback((e, t = !0, n = "hover") => {
                        let r = p(T.current, "close", A.current);
                        r && !O.current ? D.start(r, () => h(!1, e, n)) : t && (D.clear(), h(!1, e, n))
                    }, [T, h, D]),
                    Y = (0, u.D)(() => {
                        _.current(), O.current = void 0
                    }),
                    N = (0, u.D)(() => {
                        if (W.current) {
                            let e = (0, a.YE)(E.floating).body;
                            e.style.pointerEvents = "", e.removeAttribute(d), W.current = !1
                        }
                    }),
                    U = (0, u.D)(() => !!g.current.openEvent && ["click", "mousedown"].includes(g.current.openEvent.type));
                r.useEffect(() => {
                    if (b && (0, o.vq)(E.domReference)) {
                        let o = E.domReference,
                            u = E.floating;
                        return n && o.addEventListener("mouseleave", r), S && o.addEventListener("mousemove", e, {
                            once: !0
                        }), o.addEventListener("mouseenter", e), o.addEventListener("mouseleave", t), u && (u.addEventListener("mouseleave", r), u.addEventListener("mouseenter", l), u.addEventListener("mouseleave", i)), () => {
                            n && o.removeEventListener("mouseleave", r), S && o.removeEventListener("mousemove", e), o.removeEventListener("mouseenter", e), o.removeEventListener("mouseleave", t), u && (u.removeEventListener("mouseleave", r), u.removeEventListener("mouseenter", l), u.removeEventListener("mouseleave", i))
                        }
                    }

                    function e(e) {
                        if (D.clear(), B.current = !1, w && !(0, s.Go)(A.current) || v(L.current) > 0 && !p(T.current, "open")) return;
                        let t = p(T.current, "open", A.current);
                        t ? D.start(t, () => {
                            I.current || h(!0, e, "hover")
                        }) : n || h(!0, e, "hover")
                    }

                    function t(e) {
                        if (U()) return void N();
                        _.current();
                        let t = (0, a.YE)(E.floating);
                        if (q.clear(), H.current = !1, P.current && g.current.floatingContext) {
                            n || D.clear(), O.current = P.current({ ...g.current.floatingContext,
                                tree: k,
                                x: e.clientX,
                                y: e.clientY,
                                onClose() {
                                    N(), Y(), U() || j(e, !0, "safe-polygon")
                                }
                            });
                            let r = O.current;
                            t.addEventListener("mousemove", r), _.current = () => {
                                t.removeEventListener("mousemove", r)
                            };
                            return
                        }
                        "touch" === A.current && (0, a.gR)(E.floating, e.relatedTarget) || j(e)
                    }

                    function r(e) {
                        !U() && g.current.floatingContext && P.current ?.({ ...g.current.floatingContext,
                            tree: k,
                            x: e.clientX,
                            y: e.clientY,
                            onClose() {
                                N(), Y(), U() || j(e)
                            }
                        })(e)
                    }

                    function l() {
                        D.clear()
                    }

                    function i(e) {
                        U() || j(e, !1)
                    }
                }, [E, b, e, w, S, j, Y, N, h, n, I, k, T, P, g, U, L, D, q]), (0, c.O)(() => {
                    if (b && n && P.current ?.__options ?.blockPointerEvents && K()) {
                        W.current = !0;
                        let e = E.floating;
                        if ((0, o.vq)(E.domReference) && e) {
                            let t = (0, a.YE)(E.floating).body;
                            t.setAttribute(d, "");
                            let n = E.domReference,
                                r = k ?.nodesRef.current.find(e => e.id === M) ?.context ?.elements.floating;
                            return r && (r.style.pointerEvents = ""), t.style.pointerEvents = "none", n.style.pointerEvents = "auto", e.style.pointerEvents = "auto", () => {
                                t.style.pointerEvents = "", n.style.pointerEvents = "", e.style.pointerEvents = ""
                            }
                        }
                    }
                }, [b, n, M, E, k, P, K]), (0, c.O)(() => {
                    n || (A.current = void 0, H.current = !1, Y(), N())
                }, [n, Y, N]), r.useEffect(() => () => {
                    Y(), D.clear(), q.clear(), N()
                }, [b, E.domReference, Y, N, D, q]);
                let X = r.useMemo(() => {
                    function e(e) {
                        A.current = e.pointerType
                    }
                    return {
                        onPointerDown: e,
                        onPointerEnter: e,
                        onMouseMove(e) {
                            let {
                                nativeEvent: t
                            } = e;

                            function r() {
                                B.current || I.current || h(!0, t, "hover")
                            }(!w || (0, s.Go)(A.current)) && !n && 0 !== v(L.current) && (H.current && e.movementX ** 2 + e.movementY ** 2 < 2 || (q.clear(), "touch" === A.current ? r() : (H.current = !0, q.start(v(L.current), r))))
                        }
                    }
                }, [w, h, n, I, L, q]);
                return r.useMemo(() => b ? {
                    reference: X
                } : {}, [b, X])
            }
        },
        48766: (e, t, n) => {
            n.d(t, {
                T: () => s,
                c: () => a
            });
            var r = n(94050),
                o = n(46727),
                l = n(71860),
                i = n(48363),
                u = n(54698);
            let c = r.createContext({
                hasProvider: !1,
                timeoutMs: 0,
                delayRef: {
                    current: 0
                },
                initialDelayRef: {
                    current: 0
                },
                timeout: new o.E,
                currentIdRef: {
                    current: null
                },
                currentContextRef: {
                    current: null
                }
            });

            function s(e) {
                let {
                    children: t,
                    delay: n,
                    timeoutMs: l = 0
                } = e, i = r.useRef(n), s = r.useRef(n), a = r.useRef(null), f = r.useRef(null), d = (0, o.Z)();
                return (0, u.jsx)(c.Provider, {
                    value: r.useMemo(() => ({
                        hasProvider: !0,
                        delayRef: i,
                        initialDelayRef: s,
                        currentIdRef: a,
                        timeoutMs: l,
                        currentContextRef: f,
                        timeout: d
                    }), [l, d]),
                    children: t
                })
            }

            function a(e, t = {}) {
                let {
                    open: n,
                    onOpenChange: o,
                    floatingId: u
                } = e, {
                    enabled: s = !0
                } = t, {
                    currentIdRef: f,
                    delayRef: d,
                    timeoutMs: p,
                    initialDelayRef: v,
                    currentContextRef: m,
                    hasProvider: h,
                    timeout: g
                } = r.useContext(c), [y, E] = r.useState(!1);
                return (0, l.O)(() => {
                    function e() {
                        E(!1), m.current ?.setIsInstantPhase(!1), f.current = null, m.current = null, d.current = v.current
                    }
                    if (s && f.current && !n && f.current === u) {
                        if (E(!1), p) return g.start(p, e), () => {
                            g.clear()
                        };
                        e()
                    }
                }, [s, n, u, f, d, p, v, m, g]), (0, l.O)(() => {
                    if (!s || !n) return;
                    let e = m.current,
                        t = f.current;
                    m.current = {
                        onOpenChange: o,
                        setIsInstantPhase: E
                    }, f.current = u, d.current = {
                        open: 0,
                        close: (0, i.u)(v.current, "close")
                    }, null !== t && t !== u ? (g.clear(), E(!0), e ?.setIsInstantPhase(!0), e ?.onOpenChange(!1)) : (E(!1), e ?.setIsInstantPhase(!1))
                }, [s, n, u, o, f, d, p, v, m, g]), (0, l.O)(() => () => {
                    m.current = null
                }, [m]), r.useMemo(() => ({
                    hasProvider: h,
                    delayRef: d,
                    isInstantPhase: y
                }), [h, d, y])
            }
        },
        50575: (e, t, n) => {
            n.d(t, {
                TooltipPopup: () => d
            });
            var r = n(94050),
                o = n(92058),
                l = n(53002),
                i = n(19964),
                u = n(75125),
                c = n(63688),
                s = n(74412),
                a = n(50642);
            let f = { ...i.GW,
                    ...u.G
                },
                d = r.forwardRef(function(e, t) {
                    let {
                        className: n,
                        render: i,
                        ...u
                    } = e, {
                        open: d,
                        instantType: p,
                        transitionStatus: v,
                        popupProps: m,
                        popupRef: h,
                        onOpenChangeComplete: g
                    } = (0, o.g)(), {
                        side: y,
                        align: E
                    } = (0, l.s)();
                    (0, c.v)({
                        open: d,
                        ref: h,
                        onComplete() {
                            d && (null == g || g(!0))
                        }
                    });
                    let b = r.useMemo(() => ({
                        open: d,
                        side: y,
                        align: E,
                        instant: p,
                        transitionStatus: v
                    }), [d, y, E, p, v]);
                    return (0, s.o)("div", e, {
                        state: b,
                        ref: [t, h],
                        props: [m, "starting" === v ? a.K2 : a.Ml, u],
                        customStyleHookMapping: f
                    })
                })
        },
        50642: (e, t, n) => {
            n.d(t, {
                K2: () => r,
                Ml: () => o,
                Pe: () => l
            });
            let r = {
                    style: {
                        transition: "none"
                    }
                },
                o = {},
                l = {
                    fallbackAxisSide: "end"
                }
        },
        52867: (e, t, n) => {
            n.d(t, {
                TooltipTrigger: () => u
            });
            var r = n(94050),
                o = n(92058),
                l = n(19964),
                i = n(74412);
            let u = r.forwardRef(function(e, t) {
                let {
                    className: n,
                    render: u,
                    ...c
                } = e, {
                    open: s,
                    setTriggerElement: a,
                    triggerProps: f
                } = (0, o.g)(), d = r.useMemo(() => ({
                    open: s
                }), [s]);
                return (0, i.o)("button", e, {
                    state: d,
                    ref: [t, a],
                    props: [f, c],
                    customStyleHookMapping: l.qV
                })
            })
        },
        53002: (e, t, n) => {
            n.d(t, {
                s: () => l,
                v: () => o
            });
            var r = n(94050);
            let o = r.createContext(void 0);

            function l() {
                let e = r.useContext(o);
                if (void 0 === e) throw Error("Base UI: TooltipPositionerContext is missing. TooltipPositioner parts must be placed within <Tooltip.Positioner>.");
                return e
            }
        },
        54963: (e, t, n) => {
            n.d(t, {
                B: () => u
            });
            var r = n(94050);
            let o = { ...n.t(r, 2)
                },
                l = 0,
                i = o.useId;

            function u(e, t) {
                if (void 0 !== i) {
                    let n = i();
                    return null != e ? e : t ? "".concat(t, "-").concat(n) : n
                }
                return function(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mui",
                        [n, o] = r.useState(e),
                        i = e || n;
                    return r.useEffect(() => {
                        null == n && (l += 1, o("".concat(t, "-").concat(l)))
                    }, [n, t]), i
                }(e, t)
            }
        },
        63688: (e, t, n) => {
            n.d(t, {
                v: () => s
            });
            var r = n(94050),
                o = n(76671),
                l = n(91723),
                i = n(46727),
                u = n(48015),
                c = n(32152);

            function s(e) {
                let {
                    enabled: t = !0,
                    open: n,
                    ref: s,
                    onComplete: a
                } = e, f = (0, c.S)(n), d = (0, l.D)(a), p = function(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                        n = (0, u.N)(),
                        r = (0, i.Z)();
                    return (0, l.D)(function(l) {
                        let i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
                        n.cancel(), r.clear();
                        let u = e.current;
                        u && ("function" != typeof u.getAnimations || globalThis.BASE_UI_ANIMATIONS_DISABLED ? l() : n.request(() => {
                            function e() {
                                u && Promise.allSettled(u.getAnimations().map(e => e.finished)).then(() => {
                                    null != i && i.aborted || o.flushSync(l)
                                })
                            }
                            t ? r.start(0, e) : e()
                        }))
                    })
                }(s, n);
                r.useEffect(() => {
                    t && p(() => {
                        n === f.current && d()
                    })
                }, [t, n, d, p, f])
            }
        },
        70424: (e, t, n) => {
            n.d(t, {
                BT: () => i,
                Ed: () => r,
                WS: () => l,
                XA: () => o
            });
            let r = "data-base-ui-focusable",
                o = "active",
                l = "selected",
                i = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])"
        },
        71860: (e, t, n) => {
            n.d(t, {
                O: () => o
            });
            var r = n(94050);
            let o = "undefined" != typeof document ? r.useLayoutEffect : () => {}
        },
        74412: (e, t, n) => {
            n.d(t, {
                o: () => g
            });
            var r = n(94050),
                o = n(4599);

            function l(e, t, n, r) {
                var l, c, s, a, f;
                let d = (0, o.n)(i).current;
                return l = d, c = e, s = t, a = n, f = r, (l.refs[0] !== c || l.refs[1] !== s || l.refs[2] !== a || l.refs[3] !== f) && u(d, [e, t, n, r]), d.callback
            }

            function i() {
                return {
                    callback: null,
                    cleanup: null,
                    refs: []
                }
            }

            function u(e, t) {
                if (e.refs = t, t.every(e => null == e)) {
                    e.callback = null;
                    return
                }
                e.callback = n => {
                    if (e.cleanup && (e.cleanup(), e.cleanup = null), null != n) {
                        let r = Array(t.length).fill(null);
                        for (let e = 0; e < t.length; e += 1) {
                            let o = t[e];
                            if (null != o) switch (typeof o) {
                                case "function":
                                    {
                                        let t = o(n);
                                        "function" == typeof t && (r[e] = t);
                                        break
                                    }
                                case "object":
                                    o.current = n
                            }
                        }
                        e.cleanup = () => {
                            for (let e = 0; e < t.length; e += 1) {
                                let n = t[e];
                                if (null != n) switch (typeof n) {
                                    case "function":
                                        {
                                            let t = r[e];
                                            "function" == typeof t ? t() : n(null);
                                            break
                                        }
                                    case "object":
                                        n.current = null
                                }
                            }
                        }
                    }
                }
            }
            let c = parseInt(r.version, 10);

            function s(e, t) {
                return e && !t ? e : !e && t ? t : e || t ? { ...e,
                    ...t
                } : void 0
            }
            let a = {};

            function f(e, t) {
                return d(t) ? t(e) : function(e, t) {
                    if (!t) return e;
                    for (let n in t) {
                        let r = t[n];
                        switch (n) {
                            case "style":
                                e[n] = s(e.style, r);
                                break;
                            case "className":
                                e[n] = v(e.className, r);
                                break;
                            default:
                                ! function(e, t) {
                                    let n = e.charCodeAt(0),
                                        r = e.charCodeAt(1),
                                        o = e.charCodeAt(2);
                                    return 111 === n && 110 === r && o >= 65 && o <= 90 && ("function" == typeof t || void 0 === t)
                                }(n, r) ? e[n] = r: e[n] = function(e, t) {
                                    return t ? e ? n => {
                                        var r;
                                        if (null != (r = n) && "object" == typeof r && "nativeEvent" in r) {
                                            ! function(e) {
                                                e.preventBaseUIHandler = () => {
                                                    e.baseUIHandlerPrevented = !0
                                                }
                                            }(n);
                                            let r = t(n);
                                            return n.baseUIHandlerPrevented || e ?.(n), r
                                        }
                                        let o = t(n);
                                        return e ?.(n), o
                                    } : t : e
                                }(e[n], r)
                        }
                    }
                    return e
                }(e, t)
            }

            function d(e) {
                return "function" == typeof e
            }

            function p(e, t) {
                return d(e) ? e(t) : e ?? a
            }

            function v(e, t) {
                return t ? e ? t + " " + e : t : e
            }
            var m = n(50642),
                h = n(54698);

            function g(e, t, n = {}) {
                let c = t.render,
                    d = function(e, t = {}) {
                        let n, {
                                className: c,
                                render: d
                            } = e,
                            {
                                state: h = m.Ml,
                                ref: g,
                                props: E,
                                disableStyleHooks: b,
                                customStyleHookMapping: x,
                                enabled: R = !0
                            } = t,
                            w = R ? "function" == typeof c ? c(h) : c : void 0;
                        !0 !== b && (n = r.useMemo(() => R ? function(e, t) {
                            let n = {};
                            for (let r in e) {
                                let o = e[r];
                                if (t ?.hasOwnProperty(r)) {
                                    let e = t[r](o);
                                    null != e && Object.assign(n, e);
                                    continue
                                }!0 === o ? n[`data-${r.toLowerCase()}`] = "" : o && (n[`data-${r.toLowerCase()}`] = o.toString())
                            }
                            return n
                        }(h, x) : m.Ml, [h, x, R]));
                        let C = R ? s(n, Array.isArray(E) ? function(e) {
                            if (0 === e.length) return a;
                            if (1 === e.length) return p(e[0], a);
                            let t = { ...p(e[0], a)
                            };
                            for (let n = 1; n < e.length; n += 1) t = f(t, e[n]);
                            return t
                        }(E) : E) ?? m.Ml : m.Ml;
                        return ("undefined" != typeof document && (R ? Array.isArray(g) ? C.ref = function(e) {
                            var t, n;
                            let r = (0, o.n)(i).current;
                            return t = r, n = e, (t.refs.length !== n.length || t.refs.some((e, t) => e !== n[t])) && u(r, e), r.callback
                        }([C.ref, y(d), ...g]) : C.ref = l(C.ref, y(d), g) : l(null, null)), R) ? (void 0 !== w && (C.className = v(C.className, w)), C) : m.Ml
                    }(t, n);
                return !1 === n.enabled ? null : function(e, t, n, o) {
                    var l, i, u;
                    if (t) {
                        let e;
                        if ("function" == typeof t) return t(n, o);
                        let i = (l = t.props, e = { ...p(n, a)
                        }, l && (e = f(e, l)), e);
                        return i.ref = n.ref, r.cloneElement(t, i)
                    }
                    if (e && "string" == typeof e) {
                        return i = e, u = n, "button" === i ? (0, h.jsx)("button", {
                            type: "button",
                            ...u
                        }) : "img" === i ? (0, h.jsx)("img", {
                            alt: "",
                            ...u
                        }) : r.createElement(i, u)
                    }
                    throw Error("Base UI: Render element or function are not defined.")
                }(e, c, d, n.state ?? m.Ml)
            }

            function y(e) {
                return e && "function" != typeof e ? c >= 19 ? e.props.ref : e.ref : null
            }
        },
        75125: (e, t, n) => {
            n.d(t, {
                G: () => i,
                T: () => r
            });
            let r = function(e) {
                    return e.startingStyle = "data-starting-style", e.endingStyle = "data-ending-style", e
                }({}),
                o = {
                    [r.startingStyle]: ""
                },
                l = {
                    [r.endingStyle]: ""
                },
                i = {
                    transitionStatus: e => "starting" === e ? o : "ending" === e ? l : null
                }
        },
        75410: (e, t, n) => {
            n.d(t, {
                $: () => o,
                a: () => l
            });
            var r = n(94050);
            let o = r.createContext(void 0);

            function l() {
                let e = r.useContext(o);
                if (void 0 === e) throw Error("Base UI: <Tooltip.Portal> is missing.");
                return e
            }
        },
        81162: (e, t, n) => {
            n.d(t, {
                y: () => l
            });
            var r = n(94050);
            let o = [];

            function l(e) {
                r.useEffect(e, o)
            }
        },
        84541: (e, t, n) => {
            n.d(t, {
                TooltipArrow: () => u
            });
            var r = n(94050),
                o = n(53002),
                l = n(19964),
                i = n(74412);
            let u = r.forwardRef(function(e, t) {
                let {
                    className: n,
                    render: u,
                    ...c
                } = e, {
                    open: s,
                    arrowRef: a,
                    side: f,
                    align: d,
                    arrowUncentered: p,
                    arrowStyles: v
                } = (0, o.s)(), m = r.useMemo(() => ({
                    open: s,
                    side: f,
                    align: d,
                    uncentered: p
                }), [s, f, d, p]);
                return (0, i.o)("div", e, {
                    state: m,
                    ref: [t, a],
                    props: [{
                        style: v,
                        "aria-hidden": !0
                    }, c],
                    customStyleHookMapping: l.GW
                })
            })
        },
        87410: (e, t, n) => {
            n.d(t, {
                KT: () => s,
                cX: () => c,
                nr: () => u
            });
            let r = "undefined" != typeof navigator,
                o = function() {
                    if ("undefined" == typeof navigator) return {
                        platform: "",
                        maxTouchPoints: -1
                    };
                    let e = navigator.userAgentData;
                    return e ?.platform ? {
                        platform: e.platform,
                        maxTouchPoints: navigator.maxTouchPoints
                    } : {
                        platform: navigator.platform,
                        maxTouchPoints: navigator.maxTouchPoints
                    }
                }(),
                l = function() {
                    if (!r) return "";
                    let e = navigator.userAgentData;
                    return e ?.platform ? e.platform : navigator.platform
                }(),
                i = function() {
                    if (!r) return "";
                    let e = navigator.userAgentData;
                    return e && Array.isArray(e.brands) ? e.brands.map(({
                        brand: e,
                        version: t
                    }) => `${e}/${t}`).join(" ") : navigator.userAgent
                }();
            "undefined" != typeof CSS && CSS.supports && CSS.supports("-webkit-backdrop-filter:none"), "MacIntel" === o.platform && o.maxTouchPoints > 1 || /iP(hone|ad|od)|iOS/.test(o.platform), r && /firefox/i.test(i);
            let u = r && /apple/i.test(navigator.vendor);
            r && /android/i.test(l) || /android/i.test(i);
            let c = r && l.toLowerCase().startsWith("mac") && !navigator.maxTouchPoints,
                s = i.includes("jsdom/")
        },
        91601: (e, t, n) => {
            n.d(t, {
                F: () => r
            });

            function r(e) {
                return `data-base-ui-${e}`
            }
        },
        91723: (e, t, n) => {
            n.d(t, {
                D: () => c
            });
            var r, o = n(94050),
                l = n(4599);
            let i = (r || (r = n.t(o, 2)))["useInsertionEffect".concat(Math.random().toFixed(1)).slice(0, -3)],
                u = i && i !== o.useLayoutEffect ? i : e => e();

            function c(e) {
                let t = (0, l.n)(s).current;
                return t.next = e, u(t.effect), t.trampoline
            }

            function s() {
                let e = {
                    next: void 0,
                    callback: a,
                    trampoline: function() {
                        for (var t, n = arguments.length, r = Array(n), o = 0; o < n; o++) r[o] = arguments[o];
                        return null == (t = e.callback) ? void 0 : t.call(e, ...r)
                    },
                    effect: () => {
                        e.callback = e.next
                    }
                };
                return e
            }

            function a() {}
        },
        92058: (e, t, n) => {
            n.d(t, {
                B: () => o,
                g: () => l
            });
            var r = n(94050);
            let o = r.createContext(void 0);

            function l() {
                let e = r.useContext(o);
                if (void 0 === e) throw Error("Base UI: TooltipRootContext is missing. Tooltip parts must be placed within <Tooltip.Root>.");
                return e
            }
        }
    }
]);