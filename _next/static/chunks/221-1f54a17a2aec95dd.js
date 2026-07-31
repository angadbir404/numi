"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [221], {
        432: (e, t, r) => {
            r.d(t, {
                A: () => a
            });
            let a = (0, r(73659).A)("handshake", [
                ["path", {
                    d: "m11 17 2 2a1 1 0 1 0 3-3",
                    key: "efffak"
                }],
                ["path", {
                    d: "m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4",
                    key: "9pr0kb"
                }],
                ["path", {
                    d: "m21 3 1 11h-2",
                    key: "1tisrp"
                }],
                ["path", {
                    d: "M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3",
                    key: "1uvwmv"
                }],
                ["path", {
                    d: "M3 4h8",
                    key: "1ep09j"
                }]
            ])
        },
        593: (e, t, r) => {
            r.d(t, {
                s: () => d
            });
            var a = r(80722),
                n = r(63233),
                l = r(83516);

            function o(e, t) {
                [...t].reverse().forEach(r => {
                    let a = e.getVariant(r);
                    a && (0, n.U)(e, a), e.variantChildren && e.variantChildren.forEach(e => {
                        o(e, t)
                    })
                })
            }

            function s() {
                let e = !1,
                    t = new Set,
                    r = {
                        subscribe: e => (t.add(e), () => void t.delete(e)),
                        start(r, n) {
                            (0, a.V)(e, "controls.start() should only be called after a component has mounted. Consider calling within a useEffect hook.");
                            let o = [];
                            return t.forEach(e => {
                                o.push((0, l._)(e, r, {
                                    transitionOverride: n
                                }))
                            }), Promise.all(o)
                        },
                        set: r => ((0, a.V)(e, "controls.set() should only be called after a component has mounted. Consider calling within a useEffect hook."), t.forEach(e => {
                            var t, a;
                            t = e, Array.isArray(a = r) ? o(t, a) : "string" == typeof a ? o(t, [a]) : (0, n.U)(t, a)
                        })),
                        stop() {
                            t.forEach(e => {
                                e.values.forEach(e => e.stop())
                            })
                        },
                        mount: () => (e = !0, () => {
                            e = !1, r.stop()
                        })
                    };
                return r
            }
            var i = r(91610),
                h = r(84211);
            let d = function() {
                let e = (0, i.M)(s);
                return (0, h.E)(e.mount, []), e
            }
        },
        4315: (e, t, r) => {
            r.d(t, {
                A: () => a
            });
            let a = (0, r(73659).A)("badge-check", [
                ["path", {
                    d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
                    key: "3c2336"
                }],
                ["path", {
                    d: "m9 12 2 2 4-4",
                    key: "dzmm74"
                }]
            ])
        },
        13157: (e, t, r) => {
            r.d(t, {
                A: () => a
            });
            let a = (0, r(73659).A)("snowflake", [
                ["path", {
                    d: "m10 20-1.25-2.5L6 18",
                    key: "18frcb"
                }],
                ["path", {
                    d: "M10 4 8.75 6.5 6 6",
                    key: "7mghy3"
                }],
                ["path", {
                    d: "m14 20 1.25-2.5L18 18",
                    key: "1chtki"
                }],
                ["path", {
                    d: "m14 4 1.25 2.5L18 6",
                    key: "1b4wsy"
                }],
                ["path", {
                    d: "m17 21-3-6h-4",
                    key: "15hhxa"
                }],
                ["path", {
                    d: "m17 3-3 6 1.5 3",
                    key: "11697g"
                }],
                ["path", {
                    d: "M2 12h6.5L10 9",
                    key: "kv9z4n"
                }],
                ["path", {
                    d: "m20 10-1.5 2 1.5 2",
                    key: "1swlpi"
                }],
                ["path", {
                    d: "M22 12h-6.5L14 15",
                    key: "1mxi28"
                }],
                ["path", {
                    d: "m4 10 1.5 2L4 14",
                    key: "k9enpj"
                }],
                ["path", {
                    d: "m7 21 3-6-1.5-3",
                    key: "j8hb9u"
                }],
                ["path", {
                    d: "m7 3 3 6h4",
                    key: "1otusx"
                }]
            ])
        },
        33495: (e, t, r) => {
            r.d(t, {
                A: () => a
            });
            let a = (0, r(73659).A)("plus", [
                ["path", {
                    d: "M5 12h14",
                    key: "1ays0h"
                }],
                ["path", {
                    d: "M12 5v14",
                    key: "s699le"
                }]
            ])
        },
        36141: (e, t, r) => {
            r.d(t, {
                A: () => a
            });
            let a = (0, r(73659).A)("arrow-up-right", [
                ["path", {
                    d: "M7 7h10v10",
                    key: "1tivn9"
                }],
                ["path", {
                    d: "M7 17 17 7",
                    key: "1vkiza"
                }]
            ])
        },
        37667: (e, t, r) => {
            r.d(t, {
                A: () => a
            });
            let a = (0, r(73659).A)("arrow-right", [
                ["path", {
                    d: "M5 12h14",
                    key: "1ays0h"
                }],
                ["path", {
                    d: "m12 5 7 7-7 7",
                    key: "xquz4c"
                }]
            ])
        },
        41646: (e, t, r) => {
            r.d(t, {
                A: () => a
            });
            let a = (0, r(73659).A)("notebook", [
                ["path", {
                    d: "M2 6h4",
                    key: "aawbzj"
                }],
                ["path", {
                    d: "M2 10h4",
                    key: "l0bgd4"
                }],
                ["path", {
                    d: "M2 14h4",
                    key: "1gsvsf"
                }],
                ["path", {
                    d: "M2 18h4",
                    key: "1bu2t1"
                }],
                ["rect", {
                    width: "16",
                    height: "20",
                    x: "4",
                    y: "2",
                    rx: "2",
                    key: "1nb95v"
                }],
                ["path", {
                    d: "M16 2v20",
                    key: "rotuqe"
                }]
            ])
        },
        45953: (e, t, r) => {
            r.d(t, {
                A: () => a
            });
            let a = (0, r(73659).A)("figma", [
                ["path", {
                    d: "M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z",
                    key: "1340ok"
                }],
                ["path", {
                    d: "M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z",
                    key: "1hz3m3"
                }],
                ["path", {
                    d: "M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z",
                    key: "1oz8n2"
                }],
                ["path", {
                    d: "M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z",
                    key: "1ff65i"
                }],
                ["path", {
                    d: "M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z",
                    key: "pdip6e"
                }]
            ])
        },
        60459: (e, t, r) => {
            r.d(t, {
                A: () => a
            });
            let a = (0, r(73659).A)("star", [
                ["path", {
                    d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
                    key: "r04s7s"
                }]
            ])
        },
        61239: (e, t, r) => {
            r.d(t, {
                v: () => o
            });
            var a = r(94050);
            let n = e => {
                    let t, r = new Set,
                        a = (e, a) => {
                            let n = "function" == typeof e ? e(t) : e;
                            if (!Object.is(n, t)) {
                                let e = t;
                                t = (null != a ? a : "object" != typeof n || null === n) ? n : Object.assign({}, t, n), r.forEach(r => r(t, e))
                            }
                        },
                        n = () => t,
                        l = {
                            setState: a,
                            getState: n,
                            getInitialState: () => o,
                            subscribe: e => (r.add(e), () => r.delete(e))
                        },
                        o = t = e(a, n, l);
                    return l
                },
                l = e => {
                    let t = (e => e ? n(e) : n)(e),
                        r = e => (function(e, t = e => e) {
                            let r = a.useSyncExternalStore(e.subscribe, () => t(e.getState()), () => t(e.getInitialState()));
                            return a.useDebugValue(r), r
                        })(t, e);
                    return Object.assign(r, t), r
                },
                o = e => e ? l(e) : l
        },
        73659: (e, t, r) => {
            r.d(t, {
                A: () => i
            });
            var a = r(94050);
            let n = e => {
                    let t = e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, r) => r ? r.toUpperCase() : t.toLowerCase());
                    return t.charAt(0).toUpperCase() + t.slice(1)
                },
                l = function() {
                    for (var e = arguments.length, t = Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                    return t.filter((e, t, r) => !!e && "" !== e.trim() && r.indexOf(e) === t).join(" ").trim()
                };
            var o = {
                xmlns: "http://www.w3.org/2000/svg",
                width: 24,
                height: 24,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: 2,
                strokeLinecap: "round",
                strokeLinejoin: "round"
            };
            let s = (0, a.forwardRef)((e, t) => {
                    let {
                        color: r = "currentColor",
                        size: n = 24,
                        strokeWidth: s = 2,
                        absoluteStrokeWidth: i,
                        className: h = "",
                        children: d,
                        iconNode: c,
                        ...u
                    } = e;
                    return (0, a.createElement)("svg", {
                        ref: t,
                        ...o,
                        width: n,
                        height: n,
                        stroke: r,
                        strokeWidth: i ? 24 * Number(s) / Number(n) : s,
                        className: l("lucide", h),
                        ...!d && !(e => {
                            for (let t in e)
                                if (t.startsWith("aria-") || "role" === t || "title" === t) return !0
                        })(u) && {
                            "aria-hidden": "true"
                        },
                        ...u
                    }, [...c.map(e => {
                        let [t, r] = e;
                        return (0, a.createElement)(t, r)
                    }), ...Array.isArray(d) ? d : [d]])
                }),
                i = (e, t) => {
                    let r = (0, a.forwardRef)((r, o) => {
                        let {
                            className: i,
                            ...h
                        } = r;
                        return (0, a.createElement)(s, {
                            ref: o,
                            iconNode: t,
                            className: l("lucide-".concat(n(e).replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()), "lucide-".concat(e), i),
                            ...h
                        })
                    });
                    return r.displayName = n(e), r
                }
        },
        90911: (e, t, r) => {
            r.d(t, {
                A: () => a
            });
            let a = (0, r(73659).A)("clock", [
                ["circle", {
                    cx: "12",
                    cy: "12",
                    r: "10",
                    key: "1mglay"
                }],
                ["polyline", {
                    points: "12 6 12 12 16 14",
                    key: "68esgv"
                }]
            ])
        },
        93638: (e, t, r) => {
            r.d(t, {
                eh: () => a
            });
            let a = e => (t, r, a) => {
                let n = a.subscribe;
                return a.subscribe = (e, t, r) => {
                    let l = e;
                    if (t) {
                        let n = (null == r ? void 0 : r.equalityFn) || Object.is,
                            o = e(a.getState());
                        l = r => {
                            let a = e(r);
                            if (!n(o, a)) {
                                let e = o;
                                t(o = a, e)
                            }
                        }, (null == r ? void 0 : r.fireImmediately) && t(o, o)
                    }
                    return n(l)
                }, e(t, r, a)
            }
        },
        97162: (e, t, r) => {
            r.d(t, {
                N: () => g
            });
            var a = r(54698),
                n = r(94050),
                l = r(64894),
                o = r(91610),
                s = r(84211),
                i = r(16288),
                h = r(85165),
                d = r(9145);
            class c extends n.Component {
                getSnapshotBeforeUpdate(e) {
                    let t = this.props.childRef.current;
                    if (t && e.isPresent && !this.props.isPresent) {
                        let e = t.offsetParent,
                            r = (0, h.s)(e) && e.offsetWidth || 0,
                            a = this.props.sizeRef.current;
                        a.height = t.offsetHeight || 0, a.width = t.offsetWidth || 0, a.top = t.offsetTop, a.left = t.offsetLeft, a.right = r - a.width - a.left
                    }
                    return null
                }
                componentDidUpdate() {}
                render() {
                    return this.props.children
                }
            }

            function u(e) {
                let {
                    children: t,
                    isPresent: r,
                    anchorX: l
                } = e, o = (0, n.useId)(), s = (0, n.useRef)(null), i = (0, n.useRef)({
                    width: 0,
                    height: 0,
                    top: 0,
                    left: 0,
                    right: 0
                }), {
                    nonce: h
                } = (0, n.useContext)(d.Q);
                return (0, n.useInsertionEffect)(() => {
                    let {
                        width: e,
                        height: t,
                        top: a,
                        left: n,
                        right: d
                    } = i.current;
                    if (r || !s.current || !e || !t) return;
                    s.current.dataset.motionPopId = o;
                    let c = document.createElement("style");
                    return h && (c.nonce = h), document.head.appendChild(c), c.sheet && c.sheet.insertRule('\n          [data-motion-pop-id="'.concat(o, '"] {\n            position: absolute !important;\n            width: ').concat(e, "px !important;\n            height: ").concat(t, "px !important;\n            ").concat("left" === l ? "left: ".concat(n) : "right: ".concat(d), "px !important;\n            top: ").concat(a, "px !important;\n          }\n        ")), () => {
                        document.head.contains(c) && document.head.removeChild(c)
                    }
                }, [r]), (0, a.jsx)(c, {
                    isPresent: r,
                    childRef: s,
                    sizeRef: i,
                    children: n.cloneElement(t, {
                        ref: s
                    })
                })
            }
            let p = e => {
                let {
                    children: t,
                    initial: r,
                    isPresent: l,
                    onExitComplete: s,
                    custom: h,
                    presenceAffectsLayout: d,
                    mode: c,
                    anchorX: p
                } = e, m = (0, o.M)(f), y = (0, n.useId)(), k = !0, g = (0, n.useMemo)(() => (k = !1, {
                    id: y,
                    initial: r,
                    isPresent: l,
                    custom: h,
                    onExitComplete: e => {
                        for (let t of (m.set(e, !0), m.values()))
                            if (!t) return;
                        s && s()
                    },
                    register: e => (m.set(e, !1), () => m.delete(e))
                }), [l, m, s]);
                return d && k && (g = { ...g
                }), (0, n.useMemo)(() => {
                    m.forEach((e, t) => m.set(t, !1))
                }, [l]), n.useEffect(() => {
                    l || m.size || !s || s()
                }, [l]), "popLayout" === c && (t = (0, a.jsx)(u, {
                    isPresent: l,
                    anchorX: p,
                    children: t
                })), (0, a.jsx)(i.t.Provider, {
                    value: g,
                    children: t
                })
            };

            function f() {
                return new Map
            }
            var m = r(27335);
            let y = e => e.key || "";

            function k(e) {
                let t = [];
                return n.Children.forEach(e, e => {
                    (0, n.isValidElement)(e) && t.push(e)
                }), t
            }
            let g = e => {
                let {
                    children: t,
                    custom: r,
                    initial: i = !0,
                    onExitComplete: h,
                    presenceAffectsLayout: d = !0,
                    mode: c = "sync",
                    propagate: u = !1,
                    anchorX: f = "left"
                } = e, [g, v] = (0, m.xQ)(u), A = (0, n.useMemo)(() => k(t), [t]), b = u && !g ? [] : A.map(y), w = (0, n.useRef)(!0), M = (0, n.useRef)(A), E = (0, o.M)(() => new Map), [x, C] = (0, n.useState)(A), [j, z] = (0, n.useState)(A);
                (0, s.E)(() => {
                    w.current = !1, M.current = A;
                    for (let e = 0; e < j.length; e++) {
                        let t = y(j[e]);
                        b.includes(t) ? E.delete(t) : !0 !== E.get(t) && E.set(t, !1)
                    }
                }, [j, b.length, b.join("-")]);
                let L = [];
                if (A !== x) {
                    let e = [...A];
                    for (let t = 0; t < j.length; t++) {
                        let r = j[t],
                            a = y(r);
                        b.includes(a) || (e.splice(t, 0, r), L.push(r))
                    }
                    return "wait" === c && L.length && (e = L), z(k(e)), C(A), null
                }
                let {
                    forceRender: R
                } = (0, n.useContext)(l.L);
                return (0, a.jsx)(a.Fragment, {
                    children: j.map(e => {
                        let t = y(e),
                            n = (!u || !!g) && (A === j || b.includes(t));
                        return (0, a.jsx)(p, {
                            isPresent: n,
                            initial: (!w.current || !!i) && void 0,
                            custom: r,
                            presenceAffectsLayout: d,
                            mode: c,
                            onExitComplete: n ? void 0 : () => {
                                if (!E.has(t)) return;
                                E.set(t, !0);
                                let e = !0;
                                E.forEach(t => {
                                    t || (e = !1)
                                }), e && (null == R || R(), z(M.current), u && (null == v || v()), h && h())
                            },
                            anchorX: f,
                            children: e
                        }, t)
                    })
                })
            }
        }
    }
]);