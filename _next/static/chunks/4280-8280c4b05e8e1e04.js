"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [4280], {
        1903: (e, t, n) => {
            n.d(t, {
                A: () => H
            });
            var r, o, a = function() {
                return (a = Object.assign || function(e) {
                    for (var t, n = 1, r = arguments.length; n < r; n++)
                        for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
                    return e
                }).apply(this, arguments)
            };

            function c(e, t) {
                var n = {};
                for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && 0 > t.indexOf(r) && (n[r] = e[r]);
                if (null != e && "function" == typeof Object.getOwnPropertySymbols)
                    for (var o = 0, r = Object.getOwnPropertySymbols(e); o < r.length; o++) 0 > t.indexOf(r[o]) && Object.prototype.propertyIsEnumerable.call(e, r[o]) && (n[r[o]] = e[r[o]]);
                return n
            }
            Object.create;
            Object.create;
            var i = ("function" == typeof SuppressedError && SuppressedError, n(94050)),
                u = "right-scroll-bar-position",
                l = "width-before-scroll-bar";

            function s(e, t) {
                return "function" == typeof e ? e(t) : e && (e.current = t), e
            }
            var d = "undefined" != typeof window ? i.useLayoutEffect : i.useEffect,
                f = new WeakMap;

            function v(e) {
                return e
            }
            var p = function(e) {
                    void 0 === e && (e = {});
                    var t, n, r, o = (void 0 === t && (t = v), n = [], r = !1, {
                        read: function() {
                            if (r) throw Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
                            return n.length ? n[n.length - 1] : null
                        },
                        useMedium: function(e) {
                            var o = t(e, r);
                            return n.push(o),
                                function() {
                                    n = n.filter(function(e) {
                                        return e !== o
                                    })
                                }
                        },
                        assignSyncMedium: function(e) {
                            for (r = !0; n.length;) {
                                var t = n;
                                n = [], t.forEach(e)
                            }
                            n = {
                                push: function(t) {
                                    return e(t)
                                },
                                filter: function() {
                                    return n
                                }
                            }
                        },
                        assignMedium: function(e) {
                            r = !0;
                            var t = [];
                            if (n.length) {
                                var o = n;
                                n = [], o.forEach(e), t = n
                            }
                            var a = function() {
                                    var n = t;
                                    t = [], n.forEach(e)
                                },
                                c = function() {
                                    return Promise.resolve().then(a)
                                };
                            c(), n = {
                                push: function(e) {
                                    t.push(e), c()
                                },
                                filter: function(e) {
                                    return t = t.filter(e), n
                                }
                            }
                        }
                    });
                    return o.options = a({
                        async: !0,
                        ssr: !1
                    }, e), o
                }(),
                h = function() {},
                m = i.forwardRef(function(e, t) {
                    var n, r, o, u, l = i.useRef(null),
                        v = i.useState({
                            onScrollCapture: h,
                            onWheelCapture: h,
                            onTouchMoveCapture: h
                        }),
                        m = v[0],
                        g = v[1],
                        y = e.forwardProps,
                        E = e.children,
                        w = e.className,
                        b = e.removeScrollBar,
                        S = e.enabled,
                        C = e.shards,
                        k = e.sideCar,
                        N = e.noRelative,
                        A = e.noIsolation,
                        L = e.inert,
                        R = e.allowPinchZoom,
                        M = e.as,
                        T = e.gapMode,
                        x = c(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]),
                        O = (n = [l, t], r = function(e) {
                            return n.forEach(function(t) {
                                return s(t, e)
                            })
                        }, (o = (0, i.useState)(function() {
                            return {
                                value: null,
                                callback: r,
                                facade: {
                                    get current() {
                                        return o.value
                                    },
                                    set current(value) {
                                        var e = o.value;
                                        e !== value && (o.value = value, o.callback(value, e))
                                    }
                                }
                            }
                        })[0]).callback = r, u = o.facade, d(function() {
                            var e = f.get(u);
                            if (e) {
                                var t = new Set(e),
                                    r = new Set(n),
                                    o = u.current;
                                t.forEach(function(e) {
                                    r.has(e) || s(e, null)
                                }), r.forEach(function(e) {
                                    t.has(e) || s(e, o)
                                })
                            }
                            f.set(u, n)
                        }, [n]), u),
                        P = a(a({}, x), m);
                    return i.createElement(i.Fragment, null, S && i.createElement(k, {
                        sideCar: p,
                        removeScrollBar: b,
                        shards: C,
                        noRelative: N,
                        noIsolation: A,
                        inert: L,
                        setCallbacks: g,
                        allowPinchZoom: !!R,
                        lockRef: l,
                        gapMode: T
                    }), y ? i.cloneElement(i.Children.only(E), a(a({}, P), {
                        ref: O
                    })) : i.createElement(void 0 === M ? "div" : M, a({}, P, {
                        className: w,
                        ref: O
                    }), E))
                });
            m.defaultProps = {
                enabled: !0,
                removeScrollBar: !0,
                inert: !1
            }, m.classNames = {
                fullWidth: l,
                zeroRight: u
            };
            var g = function(e) {
                var t = e.sideCar,
                    n = c(e, ["sideCar"]);
                if (!t) throw Error("Sidecar: please provide `sideCar` property to import the right car");
                var r = t.read();
                if (!r) throw Error("Sidecar medium not found");
                return i.createElement(r, a({}, n))
            };
            g.isSideCarExport = !0;
            var y = function() {
                    var e = 0,
                        t = null;
                    return {
                        add: function(r) {
                            if (0 == e && (t = function() {
                                    if (!document) return null;
                                    var e = document.createElement("style");
                                    e.type = "text/css";
                                    var t = o || n.nc;
                                    return t && e.setAttribute("nonce", t), e
                                }())) {
                                var a, c;
                                (a = t).styleSheet ? a.styleSheet.cssText = r : a.appendChild(document.createTextNode(r)), c = t, (document.head || document.getElementsByTagName("head")[0]).appendChild(c)
                            }
                            e++
                        },
                        remove: function() {
                            --e || !t || (t.parentNode && t.parentNode.removeChild(t), t = null)
                        }
                    }
                },
                E = function() {
                    var e = y();
                    return function(t, n) {
                        i.useEffect(function() {
                            return e.add(t),
                                function() {
                                    e.remove()
                                }
                        }, [t && n])
                    }
                },
                w = function() {
                    var e = E();
                    return function(t) {
                        return e(t.styles, t.dynamic), null
                    }
                },
                b = {
                    left: 0,
                    top: 0,
                    right: 0,
                    gap: 0
                },
                S = function(e) {
                    return parseInt(e || "", 10) || 0
                },
                C = function(e) {
                    var t = window.getComputedStyle(document.body),
                        n = t["padding" === e ? "paddingLeft" : "marginLeft"],
                        r = t["padding" === e ? "paddingTop" : "marginTop"],
                        o = t["padding" === e ? "paddingRight" : "marginRight"];
                    return [S(n), S(r), S(o)]
                },
                k = function(e) {
                    if (void 0 === e && (e = "margin"), "undefined" == typeof window) return b;
                    var t = C(e),
                        n = document.documentElement.clientWidth,
                        r = window.innerWidth;
                    return {
                        left: t[0],
                        top: t[1],
                        right: t[2],
                        gap: Math.max(0, r - n + t[2] - t[0])
                    }
                },
                N = w(),
                A = "data-scroll-locked",
                L = function(e, t, n, r) {
                    var o = e.left,
                        a = e.top,
                        c = e.right,
                        i = e.gap;
                    return void 0 === n && (n = "margin"), "\n  .".concat("with-scroll-bars-hidden", " {\n   overflow: hidden ").concat(r, ";\n   padding-right: ").concat(i, "px ").concat(r, ";\n  }\n  body[").concat(A, "] {\n    overflow: hidden ").concat(r, ";\n    overscroll-behavior: contain;\n    ").concat([t && "position: relative ".concat(r, ";"), "margin" === n && "\n    padding-left: ".concat(o, "px;\n    padding-top: ").concat(a, "px;\n    padding-right: ").concat(c, "px;\n    margin-left:0;\n    margin-top:0;\n    margin-right: ").concat(i, "px ").concat(r, ";\n    "), "padding" === n && "padding-right: ".concat(i, "px ").concat(r, ";")].filter(Boolean).join(""), "\n  }\n  \n  .").concat(u, " {\n    right: ").concat(i, "px ").concat(r, ";\n  }\n  \n  .").concat(l, " {\n    margin-right: ").concat(i, "px ").concat(r, ";\n  }\n  \n  .").concat(u, " .").concat(u, " {\n    right: 0 ").concat(r, ";\n  }\n  \n  .").concat(l, " .").concat(l, " {\n    margin-right: 0 ").concat(r, ";\n  }\n  \n  body[").concat(A, "] {\n    ").concat("--removed-body-scroll-bar-size", ": ").concat(i, "px;\n  }\n")
                },
                R = function() {
                    var e = parseInt(document.body.getAttribute(A) || "0", 10);
                    return isFinite(e) ? e : 0
                },
                M = function() {
                    i.useEffect(function() {
                        return document.body.setAttribute(A, (R() + 1).toString()),
                            function() {
                                var e = R() - 1;
                                e <= 0 ? document.body.removeAttribute(A) : document.body.setAttribute(A, e.toString())
                            }
                    }, [])
                },
                T = function(e) {
                    var t = e.noRelative,
                        n = e.noImportant,
                        r = e.gapMode,
                        o = void 0 === r ? "margin" : r;
                    M();
                    var a = i.useMemo(function() {
                        return k(o)
                    }, [o]);
                    return i.createElement(N, {
                        styles: L(a, !t, o, n ? "" : "!important")
                    })
                },
                x = !1;
            if ("undefined" != typeof window) try {
                var O = Object.defineProperty({}, "passive", {
                    get: function() {
                        return x = !0, !0
                    }
                });
                window.addEventListener("test", O, O), window.removeEventListener("test", O, O)
            } catch (e) {
                x = !1
            }
            var P = !!x && {
                    passive: !1
                },
                W = function(e, t) {
                    if (!(e instanceof Element)) return !1;
                    var n = window.getComputedStyle(e);
                    return "hidden" !== n[t] && (n.overflowY !== n.overflowX || "TEXTAREA" === e.tagName || "visible" !== n[t])
                },
                I = function(e, t) {
                    var n = t.ownerDocument,
                        r = t;
                    do {
                        if ("undefined" != typeof ShadowRoot && r instanceof ShadowRoot && (r = r.host), F(e, r)) {
                            var o = j(e, r);
                            if (o[1] > o[2]) return !0
                        }
                        r = r.parentNode
                    } while (r && r !== n.body);
                    return !1
                },
                F = function(e, t) {
                    return "v" === e ? W(t, "overflowY") : W(t, "overflowX")
                },
                j = function(e, t) {
                    return "v" === e ? [t.scrollTop, t.scrollHeight, t.clientHeight] : [t.scrollLeft, t.scrollWidth, t.clientWidth]
                },
                D = function(e, t, n, r, o) {
                    var a, c = (a = window.getComputedStyle(t).direction, "h" === e && "rtl" === a ? -1 : 1),
                        i = c * r,
                        u = n.target,
                        l = t.contains(u),
                        s = !1,
                        d = i > 0,
                        f = 0,
                        v = 0;
                    do {
                        if (!u) break;
                        var p = j(e, u),
                            h = p[0],
                            m = p[1] - p[2] - c * h;
                        (h || m) && F(e, u) && (f += m, v += h);
                        var g = u.parentNode;
                        u = g && g.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? g.host : g
                    } while (!l && u !== document.body || l && (t.contains(u) || t === u));
                    return d && (o && 1 > Math.abs(f) || !o && i > f) ? s = !0 : !d && (o && 1 > Math.abs(v) || !o && -i > v) && (s = !0), s
                },
                _ = function(e) {
                    return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0]
                },
                B = function(e) {
                    return [e.deltaX, e.deltaY]
                },
                K = function(e) {
                    return e && "current" in e ? e.current : e
                },
                U = 0,
                X = [];
            let Y = (r = function(e) {
                var t = i.useRef([]),
                    n = i.useRef([0, 0]),
                    r = i.useRef(),
                    o = i.useState(U++)[0],
                    a = i.useState(w)[0],
                    c = i.useRef(e);
                i.useEffect(function() {
                    c.current = e
                }, [e]), i.useEffect(function() {
                    if (e.inert) {
                        document.body.classList.add("block-interactivity-".concat(o));
                        var t = (function(e, t, n) {
                            if (n || 2 == arguments.length)
                                for (var r, o = 0, a = t.length; o < a; o++) !r && o in t || (r || (r = Array.prototype.slice.call(t, 0, o)), r[o] = t[o]);
                            return e.concat(r || Array.prototype.slice.call(t))
                        })([e.lockRef.current], (e.shards || []).map(K), !0).filter(Boolean);
                        return t.forEach(function(e) {
                                return e.classList.add("allow-interactivity-".concat(o))
                            }),
                            function() {
                                document.body.classList.remove("block-interactivity-".concat(o)), t.forEach(function(e) {
                                    return e.classList.remove("allow-interactivity-".concat(o))
                                })
                            }
                    }
                }, [e.inert, e.lockRef.current, e.shards]);
                var u = i.useCallback(function(e, t) {
                        if ("touches" in e && 2 === e.touches.length || "wheel" === e.type && e.ctrlKey) return !c.current.allowPinchZoom;
                        var o, a = _(e),
                            i = n.current,
                            u = "deltaX" in e ? e.deltaX : i[0] - a[0],
                            l = "deltaY" in e ? e.deltaY : i[1] - a[1],
                            s = e.target,
                            d = Math.abs(u) > Math.abs(l) ? "h" : "v";
                        if ("touches" in e && "h" === d && "range" === s.type) return !1;
                        var f = I(d, s);
                        if (!f) return !0;
                        if (f ? o = d : (o = "v" === d ? "h" : "v", f = I(d, s)), !f) return !1;
                        if (!r.current && "changedTouches" in e && (u || l) && (r.current = o), !o) return !0;
                        var v = r.current || o;
                        return D(v, t, e, "h" === v ? u : l, !0)
                    }, []),
                    l = i.useCallback(function(e) {
                        if (X.length && X[X.length - 1] === a) {
                            var n = "deltaY" in e ? B(e) : _(e),
                                r = t.current.filter(function(t) {
                                    var r;
                                    return t.name === e.type && (t.target === e.target || e.target === t.shadowParent) && (r = t.delta, r[0] === n[0] && r[1] === n[1])
                                })[0];
                            if (r && r.should) {
                                e.cancelable && e.preventDefault();
                                return
                            }
                            if (!r) {
                                var o = (c.current.shards || []).map(K).filter(Boolean).filter(function(t) {
                                    return t.contains(e.target)
                                });
                                (o.length > 0 ? u(e, o[0]) : !c.current.noIsolation) && e.cancelable && e.preventDefault()
                            }
                        }
                    }, []),
                    s = i.useCallback(function(e, n, r, o) {
                        var a = {
                            name: e,
                            delta: n,
                            target: r,
                            should: o,
                            shadowParent: function(e) {
                                for (var t = null; null !== e;) e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
                                return t
                            }(r)
                        };
                        t.current.push(a), setTimeout(function() {
                            t.current = t.current.filter(function(e) {
                                return e !== a
                            })
                        }, 1)
                    }, []),
                    d = i.useCallback(function(e) {
                        n.current = _(e), r.current = void 0
                    }, []),
                    f = i.useCallback(function(t) {
                        s(t.type, B(t), t.target, u(t, e.lockRef.current))
                    }, []),
                    v = i.useCallback(function(t) {
                        s(t.type, _(t), t.target, u(t, e.lockRef.current))
                    }, []);
                i.useEffect(function() {
                    return X.push(a), e.setCallbacks({
                            onScrollCapture: f,
                            onWheelCapture: f,
                            onTouchMoveCapture: v
                        }), document.addEventListener("wheel", l, P), document.addEventListener("touchmove", l, P), document.addEventListener("touchstart", d, P),
                        function() {
                            X = X.filter(function(e) {
                                return e !== a
                            }), document.removeEventListener("wheel", l, P), document.removeEventListener("touchmove", l, P), document.removeEventListener("touchstart", d, P)
                        }
                }, []);
                var p = e.removeScrollBar,
                    h = e.inert;
                return i.createElement(i.Fragment, null, h ? i.createElement(a, {
                    styles: "\n  .block-interactivity-".concat(o, " {pointer-events: none;}\n  .allow-interactivity-").concat(o, " {pointer-events: all;}\n")
                }) : null, p ? i.createElement(T, {
                    noRelative: e.noRelative,
                    gapMode: e.gapMode
                }) : null)
            }, p.useMedium(r), g);
            var Z = i.forwardRef(function(e, t) {
                return i.createElement(m, a({}, e, {
                    ref: t,
                    sideCar: Y
                }))
            });
            Z.classNames = m.classNames;
            let H = Z
        },
        3707: (e, t, n) => {
            n.d(t, {
                c: () => o
            });
            var r = n(94050);

            function o(e) {
                let t = r.useRef(e);
                return r.useEffect(() => {
                    t.current = e
                }), r.useMemo(() => (...e) => t.current ?.(...e), [])
            }
        },
        43664: (e, t, n) => {
            n.d(t, {
                Eq: () => l
            });
            var r = new WeakMap,
                o = new WeakMap,
                a = {},
                c = 0,
                i = function(e) {
                    return e && (e.host || i(e.parentNode))
                },
                u = function(e, t, n, u) {
                    var l = (Array.isArray(e) ? e : [e]).map(function(e) {
                        if (t.contains(e)) return e;
                        var n = i(e);
                        return n && t.contains(n) ? n : (console.error("aria-hidden", e, "in not contained inside", t, ". Doing nothing"), null)
                    }).filter(function(e) {
                        return !!e
                    });
                    a[n] || (a[n] = new WeakMap);
                    var s = a[n],
                        d = [],
                        f = new Set,
                        v = new Set(l),
                        p = function(e) {
                            !e || f.has(e) || (f.add(e), p(e.parentNode))
                        };
                    l.forEach(p);
                    var h = function(e) {
                        !e || v.has(e) || Array.prototype.forEach.call(e.children, function(e) {
                            if (f.has(e)) h(e);
                            else try {
                                var t = e.getAttribute(u),
                                    a = null !== t && "false" !== t,
                                    c = (r.get(e) || 0) + 1,
                                    i = (s.get(e) || 0) + 1;
                                r.set(e, c), s.set(e, i), d.push(e), 1 === c && a && o.set(e, !0), 1 === i && e.setAttribute(n, "true"), a || e.setAttribute(u, "true")
                            } catch (t) {
                                console.error("aria-hidden: cannot operate on ", e, t)
                            }
                        })
                    };
                    return h(t), f.clear(), c++,
                        function() {
                            d.forEach(function(e) {
                                var t = r.get(e) - 1,
                                    a = s.get(e) - 1;
                                r.set(e, t), s.set(e, a), t || (o.has(e) || e.removeAttribute(u), o.delete(e)), a || e.removeAttribute(n)
                            }), --c || (r = new WeakMap, r = new WeakMap, o = new WeakMap, a = {})
                        }
                },
                l = function(e, t, n) {
                    void 0 === n && (n = "data-aria-hidden");
                    var r = Array.from(Array.isArray(e) ? e : [e]),
                        o = t || ("undefined" == typeof document ? null : (Array.isArray(e) ? e[0] : e).ownerDocument.body);
                    return o ? (r.push.apply(r, Array.from(o.querySelectorAll("[aria-live], script"))), u(r, o, n, "aria-hidden")) : function() {
                        return null
                    }
                }
        },
        43820: (e, t, n) => {
            n.d(t, {
                n: () => d
            });
            var r = n(94050),
                o = n(40352),
                a = n(86164),
                c = n(3707),
                i = n(54698),
                u = "focusScope.autoFocusOnMount",
                l = "focusScope.autoFocusOnUnmount",
                s = {
                    bubbles: !1,
                    cancelable: !0
                },
                d = r.forwardRef((e, t) => {
                    let {
                        loop: n = !1,
                        trapped: d = !1,
                        onMountAutoFocus: m,
                        onUnmountAutoFocus: g,
                        ...y
                    } = e, [E, w] = r.useState(null), b = (0, c.c)(m), S = (0, c.c)(g), C = r.useRef(null), k = (0, o.s)(t, e => w(e)), N = r.useRef({
                        paused: !1,
                        pause() {
                            this.paused = !0
                        },
                        resume() {
                            this.paused = !1
                        }
                    }).current;
                    r.useEffect(() => {
                        if (d) {
                            let e = function(e) {
                                    if (N.paused || !E) return;
                                    let t = e.target;
                                    E.contains(t) ? C.current = t : p(C.current, {
                                        select: !0
                                    })
                                },
                                t = function(e) {
                                    if (N.paused || !E) return;
                                    let t = e.relatedTarget;
                                    null !== t && (E.contains(t) || p(C.current, {
                                        select: !0
                                    }))
                                };
                            document.addEventListener("focusin", e), document.addEventListener("focusout", t);
                            let n = new MutationObserver(function(e) {
                                if (document.activeElement === document.body)
                                    for (let t of e) t.removedNodes.length > 0 && p(E)
                            });
                            return E && n.observe(E, {
                                childList: !0,
                                subtree: !0
                            }), () => {
                                document.removeEventListener("focusin", e), document.removeEventListener("focusout", t), n.disconnect()
                            }
                        }
                    }, [d, E, N.paused]), r.useEffect(() => {
                        if (E) {
                            h.add(N);
                            let e = document.activeElement;
                            if (!E.contains(e)) {
                                let t = new CustomEvent(u, s);
                                E.addEventListener(u, b), E.dispatchEvent(t), t.defaultPrevented || (function(e) {
                                    let {
                                        select: t = !1
                                    } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, n = document.activeElement;
                                    for (let r of e)
                                        if (p(r, {
                                                select: t
                                            }), document.activeElement !== n) return
                                }(f(E).filter(e => "A" !== e.tagName), {
                                    select: !0
                                }), document.activeElement === e && p(E))
                            }
                            return () => {
                                E.removeEventListener(u, b), setTimeout(() => {
                                    let t = new CustomEvent(l, s);
                                    E.addEventListener(l, S), E.dispatchEvent(t), t.defaultPrevented || p(null != e ? e : document.body, {
                                        select: !0
                                    }), E.removeEventListener(l, S), h.remove(N)
                                }, 0)
                            }
                        }
                    }, [E, b, S, N]);
                    let A = r.useCallback(e => {
                        if (!n && !d || N.paused) return;
                        let t = "Tab" === e.key && !e.altKey && !e.ctrlKey && !e.metaKey,
                            r = document.activeElement;
                        if (t && r) {
                            let t = e.currentTarget,
                                [o, a] = function(e) {
                                    let t = f(e);
                                    return [v(t, e), v(t.reverse(), e)]
                                }(t);
                            o && a ? e.shiftKey || r !== a ? e.shiftKey && r === o && (e.preventDefault(), n && p(a, {
                                select: !0
                            })) : (e.preventDefault(), n && p(o, {
                                select: !0
                            })) : r === t && e.preventDefault()
                        }
                    }, [n, d, N.paused]);
                    return (0, i.jsx)(a.sG.div, {
                        tabIndex: -1,
                        ...y,
                        ref: k,
                        onKeyDown: A
                    })
                });

            function f(e) {
                let t = [],
                    n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
                        acceptNode: e => {
                            let t = "INPUT" === e.tagName && "hidden" === e.type;
                            return e.disabled || e.hidden || t ? NodeFilter.FILTER_SKIP : e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
                        }
                    });
                for (; n.nextNode();) t.push(n.currentNode);
                return t
            }

            function v(e, t) {
                for (let n of e)
                    if (! function(e, t) {
                            let {
                                upTo: n
                            } = t;
                            if ("hidden" === getComputedStyle(e).visibility) return !0;
                            for (; e && (void 0 === n || e !== n);) {
                                if ("none" === getComputedStyle(e).display) return !0;
                                e = e.parentElement
                            }
                            return !1
                        }(n, {
                            upTo: t
                        })) return n
            }

            function p(e) {
                let {
                    select: t = !1
                } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                if (e && e.focus) {
                    var n;
                    let r = document.activeElement;
                    e.focus({
                        preventScroll: !0
                    }), e !== r && (n = e) instanceof HTMLInputElement && "select" in n && t && e.select()
                }
            }
            d.displayName = "FocusScope";
            var h = function() {
                let e = [];
                return {
                    add(t) {
                        let n = e[0];
                        t !== n && (null == n || n.pause()), (e = m(e, t)).unshift(t)
                    },
                    remove(t) {
                        var n;
                        null == (n = (e = m(e, t))[0]) || n.resume()
                    }
                }
            }();

            function m(e, t) {
                let n = [...e],
                    r = n.indexOf(t);
                return -1 !== r && n.splice(r, 1), n
            }
        },
        66751: (e, t, n) => {
            n.d(t, {
                U: () => a
            });
            var r = n(94050),
                o = n(3707);

            function a(e, t = globalThis ?.document) {
                let n = (0, o.c)(e);
                r.useEffect(() => {
                    let e = e => {
                        "Escape" === e.key && n(e)
                    };
                    return t.addEventListener("keydown", e, {
                        capture: !0
                    }), () => t.removeEventListener("keydown", e, {
                        capture: !0
                    })
                }, [n, t])
            }
        },
        69990: (e, t, n) => {
            n.d(t, {
                Z: () => u
            });
            var r = n(94050),
                o = n(76671),
                a = n(86164),
                c = n(99817),
                i = n(54698),
                u = r.forwardRef((e, t) => {
                    var n, u;
                    let {
                        container: l,
                        ...s
                    } = e, [d, f] = r.useState(!1);
                    (0, c.N)(() => f(!0), []);
                    let v = l || d && (null == (u = globalThis) || null == (n = u.document) ? void 0 : n.body);
                    return v ? o.createPortal((0, i.jsx)(a.sG.div, { ...s,
                        ref: t
                    }), v) : null
                });
            u.displayName = "Portal"
        },
        73659: (e, t, n) => {
            n.d(t, {
                A: () => u
            });
            var r = n(94050);
            let o = e => {
                    let t = e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) => n ? n.toUpperCase() : t.toLowerCase());
                    return t.charAt(0).toUpperCase() + t.slice(1)
                },
                a = function() {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return t.filter((e, t, n) => !!e && "" !== e.trim() && n.indexOf(e) === t).join(" ").trim()
                };
            var c = {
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
            let i = (0, r.forwardRef)((e, t) => {
                    let {
                        color: n = "currentColor",
                        size: o = 24,
                        strokeWidth: i = 2,
                        absoluteStrokeWidth: u,
                        className: l = "",
                        children: s,
                        iconNode: d,
                        ...f
                    } = e;
                    return (0, r.createElement)("svg", {
                        ref: t,
                        ...c,
                        width: o,
                        height: o,
                        stroke: n,
                        strokeWidth: u ? 24 * Number(i) / Number(o) : i,
                        className: a("lucide", l),
                        ...!s && !(e => {
                            for (let t in e)
                                if (t.startsWith("aria-") || "role" === t || "title" === t) return !0
                        })(f) && {
                            "aria-hidden": "true"
                        },
                        ...f
                    }, [...d.map(e => {
                        let [t, n] = e;
                        return (0, r.createElement)(t, n)
                    }), ...Array.isArray(s) ? s : [s]])
                }),
                u = (e, t) => {
                    let n = (0, r.forwardRef)((n, c) => {
                        let {
                            className: u,
                            ...l
                        } = n;
                        return (0, r.createElement)(i, {
                            ref: c,
                            iconNode: t,
                            className: a("lucide-".concat(o(e).replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()), "lucide-".concat(e), u),
                            ...l
                        })
                    });
                    return n.displayName = o(e), n
                }
        }
    }
]);