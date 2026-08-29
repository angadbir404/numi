"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7272], {
        430: (t, e, i) => {
            i.d(e, {
                G: () => u
            });
            var n = i(99668),
                s = i(1622),
                r = i(80502),
                a = i(42019),
                o = i(90991),
                l = i(40205),
                h = i(25691);

            function u(t, e, {
                clamp: i = !0,
                ease: d,
                mixer: c
            } = {}) {
                let p = t.length;
                if ((0, a.V)(p === e.length, "Both input and output ranges must be the same length", "range-length"), 1 === p) return () => e[0];
                if (2 === p && e[0] === e[1]) return () => e[1];
                let m = t[0] === t[1];
                t[0] > t[p - 1] && (t = [...t].reverse(), e = [...e].reverse());
                let f = function(t, e, i) {
                        let a = [],
                            o = i || n.W.mix || h.j,
                            l = t.length - 1;
                        for (let i = 0; i < l; i++) {
                            let n = o(t[i], t[i + 1]);
                            if (e) {
                                let t = Array.isArray(e) ? e[i] || s.l : e;
                                n = (0, r.F)(t, n)
                            }
                            a.push(n)
                        }
                        return a
                    }(e, d, c),
                    v = f.length,
                    g = i => {
                        if (m && i < t[0]) return e[0];
                        let n = 0;
                        if (v > 1)
                            for (; n < t.length - 2 && !(i < t[n + 1]); n++);
                        let s = (0, o.q)(t[n], t[n + 1], i);
                        return f[n](s)
                    };
                return i ? e => g((0, l.q)(t[0], t[p - 1], e)) : g
            }
        },
        1193: (t, e, i) => {
            i.d(e, {
                z: () => a
            });
            var n = i(63410),
                s = i(49979),
                r = i(26501);

            function a(t, e, i) {
                let a = (0, n.S)(t) ? t : (0, s.OQ)(t);
                return a.start((0, r.f)("", a, e, i)), a.animation
            }
        },
        1622: (t, e, i) => {
            i.d(e, {
                l: () => n
            });
            let n = t => t
        },
        2656: (t, e, i) => {
            i.d(e, {
                h: () => s
            });
            var n = i(91138);

            function s(t) {
                return (0, n.x)(t) && "svg" === t.tagName
            }
        },
        2954: (t, e, i) => {
            i.d(e, {
                k: () => n
            });
            let {
                schedule: n
            } = (0, i(68647).I)(queueMicrotask, !1)
        },
        4816: (t, e, i) => {
            i.d(e, {
                L: () => a,
                m: () => r
            });
            var n = i(70077),
                s = i(58356);

            function r(t, e) {
                return (0, n.FY)((0, n.bS)(t.getBoundingClientRect(), e))
            }

            function a(t, e, i) {
                let n = r(t, i),
                    {
                        scroll: a
                    } = e;
                return a && ((0, s.Ql)(n.x, a.offset.x), (0, s.Ql)(n.y, a.offset.y)), n
            }
        },
        5776: (t, e, i) => {
            i.d(e, {
                J: () => o,
                D: () => a
            });
            let n = new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "ignoreStrict", "viewport"]);

            function s(t) {
                return t.startsWith("while") || t.startsWith("drag") && "draggable" !== t || t.startsWith("layout") || t.startsWith("onTap") || t.startsWith("onPan") || t.startsWith("onLayout") || n.has(t)
            }
            let r = t => !s(t);

            function a(t) {
                "function" == typeof t && (r = e => e.startsWith("on") ? !s(e) : t(e))
            }
            try {
                a(require("@emotion/is-prop-valid").default)
            } catch {}

            function o(t, e, i) {
                let n = {};
                for (let a in t)("values" !== a || "object" != typeof t.values) && (r(a) || !0 === i && s(a) || !e && !s(a) || t.draggable && a.startsWith("onDrag")) && (n[a] = t[a]);
                return n
            }
        },
        6354: (t, e, i) => {
            i.d(e, {
                a: () => n
            });
            let n = t => Math.round(1e5 * t) / 1e5
        },
        6383: (t, e, i) => {
            i.d(e, {
                Q: () => n
            });
            let n = {
                value: null,
                addProjectionMetrics: null
            }
        },
        7073: (t, e, i) => {
            i.d(e, {
                B: () => o
            });
            var n = i(44490),
                s = i(59767);
            let r = {
                    offset: "stroke-dashoffset",
                    array: "stroke-dasharray"
                },
                a = {
                    offset: "strokeDashoffset",
                    array: "strokeDasharray"
                };

            function o(t, {
                attrX: e,
                attrY: i,
                attrScale: o,
                pathLength: l,
                pathSpacing: h = 1,
                pathOffset: u = 0,
                ...d
            }, c, p, m) {
                if ((0, n.O)(t, d, p), c) {
                    t.style.viewBox && (t.attrs.viewBox = t.style.viewBox);
                    return
                }
                t.attrs = t.style, t.style = {};
                let {
                    attrs: f,
                    style: v
                } = t;
                f.transform && (v.transform = f.transform, delete f.transform), (v.transform || f.transformOrigin) && (v.transformOrigin = f.transformOrigin ?? "50% 50%", delete f.transformOrigin), v.transform && (v.transformBox = m ?.transformBox ?? "fill-box", delete f.transformBox), void 0 !== e && (f.x = e), void 0 !== i && (f.y = i), void 0 !== o && (f.scale = o), void 0 !== l && function(t, e, i = 1, n = 0, o = !0) {
                    t.pathLength = 1;
                    let l = o ? r : a;
                    t[l.offset] = s.px.transform(-n);
                    let h = s.px.transform(e),
                        u = s.px.transform(i);
                    t[l.array] = `${h} ${u}`
                }(f, l, h, u, !1)
            }
        },
        7118: (t, e, i) => {
            i.d(e, {
                s: () => s
            });
            var n = i(47316);

            function s(t) {
                return (0, n.G)(t) && "offsetHeight" in t
            }
        },
        8475: (t, e, i) => {
            i.d(e, {
                j: () => s,
                p: () => a
            });
            let n = t => e => "string" == typeof e && e.startsWith(t),
                s = n("--"),
                r = n("var(--"),
                a = t => !!r(t) && o.test(t.split("/*")[0].trim()),
                o = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu
        },
        8852: (t, e, i) => {
            i.d(e, {
                x: () => a
            });
            var n = i(63410),
                s = i(96195),
                r = i(51451);

            function a(t, e, i) {
                let a = (0, r.x)(t, e, i);
                for (let i in t)((0, n.S)(t[i]) || (0, n.S)(e[i])) && (a[-1 !== s.U.indexOf(i) ? "attr" + i.charAt(0).toUpperCase() + i.substring(1) : i] = t[i]);
                return a
            }
        },
        9093: (t, e, i) => {
            i.d(e, {
                E: () => s
            });
            var n = i(94050);
            let s = i(79597).B ? n.useLayoutEffect : n.useEffect
        },
        9218: (t, e, i) => {
            i.d(e, {
                w: () => n
            });

            function n(t) {
                return "string" == typeof t || Array.isArray(t)
            }
        },
        11407: (t, e, i) => {
            i.d(e, {
                J: () => n
            });
            let n = (0, i(66996).p)(() => void 0 !== window.ScrollTimeline)
        },
        11923: (t, e, i) => {
            i.d(e, {
                B: () => k
            });
            var n = i(20862),
                s = i(42244),
                r = i(19346),
                a = i(63410),
                o = i(96195),
                l = i(49979),
                h = i(34473),
                u = i(51731),
                d = i(59004),
                c = i(64529);
            let p = [...d.T, h.y, u.f];
            var m = i(25836),
                f = i(2954),
                v = i(93617),
                g = i(98317),
                y = i(52923),
                x = i(73321),
                w = i(47207),
                T = i(79597);
            let P = {
                    current: null
                },
                b = {
                    current: !1
                };
            var S = i(69678),
                A = i(90288),
                V = i(71552);
            let M = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"];
            class k {
                scrapeMotionValuesFromProps(t, e, i) {
                    return {}
                }
                constructor({
                    parent: t,
                    props: e,
                    presenceContext: i,
                    reducedMotionConfig: o,
                    blockInitialAnimation: l,
                    visualState: h
                }, u = {}) {
                    this.current = null, this.children = new Set, this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.values = new Map, this.KeyframeResolver = n.h, this.features = {}, this.valueSubscriptions = new Map, this.prevMotionValues = {}, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
                        this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection))
                    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
                        let t = s.k.now();
                        this.renderScheduledAt < t && (this.renderScheduledAt = t, r.Gt.render(this.render, !1, !0))
                    };
                    let {
                        latestValues: d,
                        renderState: c
                    } = h;
                    this.latestValues = d, this.baseTarget = { ...d
                    }, this.initialValues = e.initial ? { ...d
                    } : {}, this.renderState = c, this.parent = t, this.props = e, this.presenceContext = i, this.depth = t ? t.depth + 1 : 0, this.reducedMotionConfig = o, this.options = u, this.blockInitialAnimation = !!l, this.isControllingVariants = (0, A.e)(e), this.isVariantNode = (0, A.O)(e), this.isVariantNode && (this.variantChildren = new Set), this.manuallyAnimateOnMount = !!(t && t.current);
                    let {
                        willChange: p,
                        ...m
                    } = this.scrapeMotionValuesFromProps(e, {}, this);
                    for (let t in m) {
                        let e = m[t];
                        void 0 !== d[t] && (0, a.S)(e) && e.set(d[t])
                    }
                }
                mount(t) {
                    this.current = t, S.C.set(t, this), this.projection && !this.projection.instance && this.projection.mount(t), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((t, e) => this.bindToMotionValue(e, t)), b.current || function() {
                        if (b.current = !0, T.B)
                            if (window.matchMedia) {
                                let t = window.matchMedia("(prefers-reduced-motion)"),
                                    e = () => P.current = t.matches;
                                t.addEventListener("change", e), e()
                            } else P.current = !1
                    }(), this.shouldReduceMotion = "never" !== this.reducedMotionConfig && ("always" === this.reducedMotionConfig || P.current), this.parent ?.addChild(this), this.update(this.props, this.presenceContext)
                }
                unmount() {
                    for (let t in this.projection && this.projection.unmount(), (0, r.WG)(this.notifyUpdate), (0, r.WG)(this.render), this.valueSubscriptions.forEach(t => t()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent ?.removeChild(this), this.events) this.events[t].clear();
                    for (let t in this.features) {
                        let e = this.features[t];
                        e && (e.unmount(), e.isMounted = !1)
                    }
                    this.current = null
                }
                addChild(t) {
                    this.children.add(t), this.enteringChildren ?? (this.enteringChildren = new Set), this.enteringChildren.add(t)
                }
                removeChild(t) {
                    this.children.delete(t), this.enteringChildren && this.enteringChildren.delete(t)
                }
                bindToMotionValue(t, e) {
                    let i;
                    this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)();
                    let n = o.f.has(t);
                    n && this.onBindTransform && this.onBindTransform();
                    let s = e.on("change", e => {
                        this.latestValues[t] = e, this.props.onUpdate && r.Gt.preRender(this.notifyUpdate), n && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender()
                    });
                    window.MotionCheckAppearSync && (i = window.MotionCheckAppearSync(this, t, e)), this.valueSubscriptions.set(t, () => {
                        s(), i && i(), e.owner && e.stop()
                    })
                }
                sortNodePosition(t) {
                    return this.current && this.sortInstanceNodePosition && this.type === t.type ? this.sortInstanceNodePosition(this.current, t.current) : 0
                }
                updateFeatures() {
                    let t = "animation";
                    for (t in x.B) {
                        let e = x.B[t];
                        if (!e) continue;
                        let {
                            isEnabled: i,
                            Feature: n
                        } = e;
                        if (!this.features[t] && n && i(this.props) && (this.features[t] = new n(this)), this.features[t]) {
                            let e = this.features[t];
                            e.isMounted ? e.update() : (e.mount(), e.isMounted = !0)
                        }
                    }
                }
                triggerBuild() {
                    this.build(this.renderState, this.latestValues, this.props)
                }
                measureViewportBox() {
                    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : (0, w.ge)()
                }
                getStaticValue(t) {
                    return this.latestValues[t]
                }
                setStaticValue(t, e) {
                    this.latestValues[t] = e
                }
                update(t, e) {
                    (t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = t, this.prevPresenceContext = this.presenceContext, this.presenceContext = e;
                    for (let e = 0; e < M.length; e++) {
                        let i = M[e];
                        this.propEventSubscriptions[i] && (this.propEventSubscriptions[i](), delete this.propEventSubscriptions[i]);
                        let n = t["on" + i];
                        n && (this.propEventSubscriptions[i] = this.on(i, n))
                    }
                    this.prevMotionValues = function(t, e, i) {
                        for (let n in e) {
                            let s = e[n],
                                r = i[n];
                            if ((0, a.S)(s)) t.addValue(n, s);
                            else if ((0, a.S)(r)) t.addValue(n, (0, l.OQ)(s, {
                                owner: t
                            }));
                            else if (r !== s)
                                if (t.hasValue(n)) {
                                    let e = t.getValue(n);
                                    !0 === e.liveStyle ? e.jump(s) : e.hasAnimated || e.set(s)
                                } else {
                                    let e = t.getStaticValue(n);
                                    t.addValue(n, (0, l.OQ)(void 0 !== e ? e : s, {
                                        owner: t
                                    }))
                                }
                        }
                        for (let n in i) void 0 === e[n] && t.removeValue(n);
                        return e
                    }(this, this.scrapeMotionValuesFromProps(t, this.prevProps, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue()
                }
                getProps() {
                    return this.props
                }
                getVariant(t) {
                    return this.props.variants ? this.props.variants[t] : void 0
                }
                getDefaultTransition() {
                    return this.props.transition
                }
                getTransformPagePoint() {
                    return this.props.transformPagePoint
                }
                getClosestVariantNode() {
                    return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0
                }
                addVariantChild(t) {
                    let e = this.getClosestVariantNode();
                    if (e) return e.variantChildren && e.variantChildren.add(t), () => e.variantChildren.delete(t)
                }
                addValue(t, e) {
                    let i = this.values.get(t);
                    e !== i && (i && this.removeValue(t), this.bindToMotionValue(t, e), this.values.set(t, e), this.latestValues[t] = e.get())
                }
                removeValue(t) {
                    this.values.delete(t);
                    let e = this.valueSubscriptions.get(t);
                    e && (e(), this.valueSubscriptions.delete(t)), delete this.latestValues[t], this.removeValueFromRenderState(t, this.renderState)
                }
                hasValue(t) {
                    return this.values.has(t)
                }
                getValue(t, e) {
                    if (this.props.values && this.props.values[t]) return this.props.values[t];
                    let i = this.values.get(t);
                    return void 0 === i && void 0 !== e && (i = (0, l.OQ)(null === e ? void 0 : e, {
                        owner: this
                    }), this.addValue(t, i)), i
                }
                readValue(t, e) {
                    let i = void 0 === this.latestValues[t] && this.current ? this.getBaseTargetFromProps(this.props, t) ?? this.readValueFromInstance(this.current, t, this.options) : this.latestValues[t];
                    if (null != i) {
                        if ("string" == typeof i && ((0, v.i)(i) || (0, g.$)(i))) i = parseFloat(i);
                        else {
                            let n;
                            n = i, !p.find((0, c.w)(n)) && u.f.test(e) && (i = (0, m.J)(t, e))
                        }
                        this.setBaseTarget(t, (0, a.S)(i) ? i.get() : i)
                    }
                    return (0, a.S)(i) ? i.get() : i
                }
                setBaseTarget(t, e) {
                    this.baseTarget[t] = e
                }
                getBaseTarget(t) {
                    let e, {
                        initial: i
                    } = this.props;
                    if ("string" == typeof i || "object" == typeof i) {
                        let n = (0, V.a)(this.props, i, this.presenceContext ?.custom);
                        n && (e = n[t])
                    }
                    if (i && void 0 !== e) return e;
                    let n = this.getBaseTargetFromProps(this.props, t);
                    return void 0 === n || (0, a.S)(n) ? void 0 !== this.initialValues[t] && void 0 === e ? void 0 : this.baseTarget[t] : n
                }
                on(t, e) {
                    return this.events[t] || (this.events[t] = new y.v), this.events[t].add(e)
                }
                notify(t, ...e) {
                    this.events[t] && this.events[t].notify(...e)
                }
                scheduleRenderMicrotask() {
                    f.k.render(this.render)
                }
            }
        },
        12735: (t, e, i) => {
            i.d(e, {
                B: () => l
            });
            var n = i(40205),
                s = i(64946),
                r = i(6354),
                a = i(81773);
            let o = { ...s.ai,
                    transform: t => Math.round((0, n.q)(0, 255, t))
                },
                l = {
                    test: (0, a.$)("rgb", "red"),
                    parse: (0, a.q)("red", "green", "blue"),
                    transform: ({
                        red: t,
                        green: e,
                        blue: i,
                        alpha: n = 1
                    }) => "rgba(" + o.transform(t) + ", " + o.transform(e) + ", " + o.transform(i) + ", " + (0, r.a)(s.X4.transform(n)) + ")"
                }
        },
        14404: (t, e, i) => {
            i.d(e, {
                M: () => s
            });
            var n = i(94050);

            function s(t) {
                let e = (0, n.useRef)(null);
                return null === e.current && (e.current = t()), e.current
            }
        },
        15098: (t, e, i) => {
            i.d(e, {
                u: () => s
            });
            var n = i(12735);
            let s = {
                test: (0, i(81773).$)("#"),
                parse: function(t) {
                    let e = "",
                        i = "",
                        n = "",
                        s = "";
                    return t.length > 5 ? (e = t.substring(1, 3), i = t.substring(3, 5), n = t.substring(5, 7), s = t.substring(7, 9)) : (e = t.substring(1, 2), i = t.substring(2, 3), n = t.substring(3, 4), s = t.substring(4, 5), e += e, i += i, n += n, s += s), {
                        red: parseInt(e, 16),
                        green: parseInt(i, 16),
                        blue: parseInt(n, 16),
                        alpha: s ? parseInt(s, 16) / 255 : 1
                    }
                },
                transform: n.B.transform
            }
        },
        17493: (t, e, i) => {
            i.d(e, {
                K: () => n
            });

            function n(t, e, i) {
                if (t instanceof EventTarget) return [t];
                if ("string" == typeof t) {
                    let n = document;
                    e && (n = e.current);
                    let s = i ?.[t] ?? n.querySelectorAll(t);
                    return s ? Array.from(s) : []
                }
                return Array.from(t)
            }
        },
        17508: (t, e, i) => {
            i.d(e, {
                h: () => n
            });
            let n = t => Array.isArray(t) && "number" != typeof t[0]
        },
        18709: (t, e, i) => {
            i.d(e, {
                Y: () => n,
                t: () => s
            });
            let n = 2e4;

            function s(t) {
                let e = 0,
                    i = t.next(e);
                for (; !i.done && e < n;) e += 50, i = t.next(e);
                return e >= n ? 1 / 0 : e
            }
        },
        19346: (t, e, i) => {
            i.d(e, {
                Gt: () => s,
                PP: () => o,
                WG: () => r,
                uv: () => a
            });
            var n = i(1622);
            let {
                schedule: s,
                cancel: r,
                state: a,
                steps: o
            } = (0, i(68647).I)("undefined" != typeof requestAnimationFrame ? requestAnimationFrame : n.l, !0)
        },
        20862: (t, e, i) => {
            i.d(e, {
                h: () => c,
                q: () => d
            });
            var n = i(86197),
                s = i(19346);
            let r = new Set,
                a = !1,
                o = !1,
                l = !1;

            function h() {
                if (o) {
                    let t = Array.from(r).filter(t => t.needsMeasurement),
                        e = new Set(t.map(t => t.element)),
                        i = new Map;
                    e.forEach(t => {
                        let e = (0, n.W9)(t);
                        e.length && (i.set(t, e), t.render())
                    }), t.forEach(t => t.measureInitialState()), e.forEach(t => {
                        t.render();
                        let e = i.get(t);
                        e && e.forEach(([e, i]) => {
                            t.getValue(e) ?.set(i)
                        })
                    }), t.forEach(t => t.measureEndState()), t.forEach(t => {
                        void 0 !== t.suspendedScrollY && window.scrollTo(0, t.suspendedScrollY)
                    })
                }
                o = !1, a = !1, r.forEach(t => t.complete(l)), r.clear()
            }

            function u() {
                r.forEach(t => {
                    t.readKeyframes(), t.needsMeasurement && (o = !0)
                })
            }

            function d() {
                l = !0, u(), h(), l = !1
            }
            class c {
                constructor(t, e, i, n, s, r = !1) {
                    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...t], this.onComplete = e, this.name = i, this.motionValue = n, this.element = s, this.isAsync = r
                }
                scheduleResolve() {
                    this.state = "scheduled", this.isAsync ? (r.add(this), a || (a = !0, s.Gt.read(u), s.Gt.resolveKeyframes(h))) : (this.readKeyframes(), this.complete())
                }
                readKeyframes() {
                    let {
                        unresolvedKeyframes: t,
                        name: e,
                        element: i,
                        motionValue: n
                    } = this;
                    if (null === t[0]) {
                        let s = n ?.get(),
                            r = t[t.length - 1];
                        if (void 0 !== s) t[0] = s;
                        else if (i && e) {
                            let n = i.readValue(e, r);
                            null != n && (t[0] = n)
                        }
                        void 0 === t[0] && (t[0] = r), n && void 0 === s && n.set(t[0])
                    }
                    for (let e = 1; e < t.length; e++) t[e] ?? (t[e] = t[e - 1])
                }
                setFinalKeyframe() {}
                measureInitialState() {}
                renderEndStyles() {}
                measureEndState() {}
                complete(t = !1) {
                    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t), r.delete(this)
                }
                cancel() {
                    "scheduled" === this.state && (r.delete(this), this.state = "pending")
                }
                resume() {
                    "pending" === this.state && this.scheduleResolve()
                }
            }
        },
        21187: (t, e, i) => {
            i.d(e, {
                X: () => s
            });
            let n = t => null !== t;

            function s(t, {
                repeat: e,
                repeatType: i = "loop"
            }, r, a = 1) {
                let o = t.filter(n),
                    l = a < 0 || e && "loop" !== i && e % 2 == 1 ? 0 : o.length - 1;
                return l && void 0 !== r ? r : o[l]
            }
        },
        24490: (t, e, i) => {
            i.d(e, {
                V: () => n
            });
            let n = t => e => e <= .5 ? t(2 * e) / 2 : (2 - t(2 * (1 - e))) / 2
        },
        24870: (t, e, i) => {
            i.d(e, {
                Z: () => s
            });
            var n = i(43174);

            function s(t) {
                let e = [0];
                return (0, n.f)(e, t.length - 1), e
            }
        },
        25054: (t, e, i) => {
            i.d(e, {
                D: () => n
            });
            let n = t => Array.isArray(t) && "number" == typeof t[0]
        },
        25379: (t, e, i) => {
            function n(t, e) {
                -1 === t.indexOf(e) && t.push(e)
            }

            function s(t, e) {
                let i = t.indexOf(e);
                i > -1 && t.splice(i, 1)
            }
            i.d(e, {
                Ai: () => s,
                Kq: () => n
            })
        },
        25691: (t, e, i) => {
            i.d(e, {
                j: () => S
            });
            var n = i(80502),
                s = i(42019),
                r = i(8475),
                a = i(34473),
                o = i(51731),
                l = i(15098),
                h = i(92875);

            function u(t, e, i) {
                return (i < 0 && (i += 1), i > 1 && (i -= 1), i < 1 / 6) ? t + (e - t) * 6 * i : i < .5 ? e : i < 2 / 3 ? t + (e - t) * (2 / 3 - i) * 6 : t
            }
            var d = i(12735);

            function c(t, e) {
                return i => i > 0 ? e : t
            }
            var p = i(47581);
            let m = (t, e, i) => {
                    let n = t * t,
                        s = i * (e * e - n) + n;
                    return s < 0 ? 0 : Math.sqrt(s)
                },
                f = [l.u, d.B, h.V];

            function v(t) {
                let e = f.find(e => e.test(t));
                if ((0, s.$)(!!e, `'${t}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !e) return !1;
                let i = e.parse(t);
                return e === h.V && (i = function({
                    hue: t,
                    saturation: e,
                    lightness: i,
                    alpha: n
                }) {
                    t /= 360, i /= 100;
                    let s = 0,
                        r = 0,
                        a = 0;
                    if (e /= 100) {
                        let n = i < .5 ? i * (1 + e) : i + e - i * e,
                            o = 2 * i - n;
                        s = u(o, n, t + 1 / 3), r = u(o, n, t), a = u(o, n, t - 1 / 3)
                    } else s = r = a = i;
                    return {
                        red: Math.round(255 * s),
                        green: Math.round(255 * r),
                        blue: Math.round(255 * a),
                        alpha: n
                    }
                }(i)), i
            }
            let g = (t, e) => {
                    let i = v(t),
                        n = v(e);
                    if (!i || !n) return c(t, e);
                    let s = { ...i
                    };
                    return t => (s.red = m(i.red, n.red, t), s.green = m(i.green, n.green, t), s.blue = m(i.blue, n.blue, t), s.alpha = (0, p.k)(i.alpha, n.alpha, t), d.B.transform(s))
                },
                y = new Set(["none", "hidden"]);

            function x(t, e) {
                return i => (0, p.k)(t, e, i)
            }

            function w(t) {
                return "number" == typeof t ? x : "string" == typeof t ? (0, r.p)(t) ? c : a.y.test(t) ? g : b : Array.isArray(t) ? T : "object" == typeof t ? a.y.test(t) ? g : P : c
            }

            function T(t, e) {
                let i = [...t],
                    n = i.length,
                    s = t.map((t, i) => w(t)(t, e[i]));
                return t => {
                    for (let e = 0; e < n; e++) i[e] = s[e](t);
                    return i
                }
            }

            function P(t, e) {
                let i = { ...t,
                        ...e
                    },
                    n = {};
                for (let s in i) void 0 !== t[s] && void 0 !== e[s] && (n[s] = w(t[s])(t[s], e[s]));
                return t => {
                    for (let e in n) i[e] = n[e](t);
                    return i
                }
            }
            let b = (t, e) => {
                let i = o.f.createTransformer(e),
                    r = (0, o.V)(t),
                    a = (0, o.V)(e);
                return r.indexes.var.length === a.indexes.var.length && r.indexes.color.length === a.indexes.color.length && r.indexes.number.length >= a.indexes.number.length ? y.has(t) && !a.values.length || y.has(e) && !r.values.length ? function(t, e) {
                    return y.has(t) ? i => i <= 0 ? t : e : i => i >= 1 ? e : t
                }(t, e) : (0, n.F)(T(function(t, e) {
                    let i = [],
                        n = {
                            color: 0,
                            var: 0,
                            number: 0
                        };
                    for (let s = 0; s < e.values.length; s++) {
                        let r = e.types[s],
                            a = t.indexes[r][n[r]],
                            o = t.values[a] ?? 0;
                        i[s] = o, n[r]++
                    }
                    return i
                }(r, a), a.values), i) : ((0, s.$)(!0, `Complex values '${t}' and '${e}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), c(t, e))
            };

            function S(t, e, i) {
                return "number" == typeof t && "number" == typeof e && "number" == typeof i ? (0, p.k)(t, e, i) : w(t)(t, e)
            }
        },
        25836: (t, e, i) => {
            i.d(e, {
                J: () => a
            });
            var n = i(51731),
                s = i(42220),
                r = i(37687);

            function a(t, e) {
                let i = (0, r.D)(t);
                return i !== s.p && (i = n.f), i.getAnimatableNone ? i.getAnimatableNone(e) : void 0
            }
        },
        26083: (t, e, i) => {
            i.d(e, {
                l: () => p
            });
            var n = i(96195),
                s = i(37687),
                r = i(47207),
                a = i(69715),
                o = i(63483),
                l = i(7073);
            let h = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]);
            var u = i(83572),
                d = i(58617),
                c = i(8852);
            class p extends a.b {
                constructor() {
                    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = r.ge
                }
                getBaseTargetFromProps(t, e) {
                    return t[e]
                }
                readValueFromInstance(t, e) {
                    if (n.f.has(e)) {
                        let t = (0, s.D)(e);
                        return t && t.default || 0
                    }
                    return e = h.has(e) ? e : (0, o.I)(e), t.getAttribute(e)
                }
                scrapeMotionValuesFromProps(t, e, i) {
                    return (0, c.x)(t, e, i)
                }
                build(t, e, i) {
                    (0, l.B)(t, e, this.isSVGTag, i.transformTemplate, i.style)
                }
                renderInstance(t, e, i, n) {
                    for (let i in (0, d.e)(t, e, void 0, n), e.attrs) t.setAttribute(h.has(i) ? i : (0, o.I)(i), e.attrs[i])
                }
                mount(t) {
                    this.isSVGTag = (0, u.n)(t.tagName), super.mount(t)
                }
            }
        },
        26501: (t, e, i) => {
            i.d(e, {
                f: () => q
            });
            var n = i(95030);

            function s(t) {
                t.duration = 0, t.type = "keyframes"
            }
            var r = i(19346),
                a = i(59677),
                o = i(99668),
                l = i(1622),
                h = i(42244),
                u = i(21187),
                d = i(20862),
                c = i(95548),
                p = i(42019),
                m = i(11407),
                f = i(40083),
                v = i(63633),
                g = i(6383),
                y = i(25054),
                x = i(66996);
            let w = {},
                T = function(t, e) {
                    let i = (0, x.p)(t);
                    return () => w[e] ?? i()
                }(() => {
                    try {
                        document.createElement("div").animate({
                            opacity: 0
                        }, {
                            easing: "linear(0, 1)"
                        })
                    } catch (t) {
                        return !1
                    }
                    return !0
                }, "linearEasing");
            var P = i(41214);
            let b = ([t, e, i, n]) => `cubic-bezier(${t}, ${e}, ${i}, ${n})`,
                S = {
                    linear: "linear",
                    ease: "ease",
                    easeIn: "ease-in",
                    easeOut: "ease-out",
                    easeInOut: "ease-in-out",
                    circIn: b([0, .65, .55, 1]),
                    circOut: b([.55, 0, 1, .45]),
                    backIn: b([.31, .01, .66, -.59]),
                    backOut: b([.33, 1.53, .69, .99])
                };
            var A = i(70017);
            class V extends f.q {
                constructor(t) {
                    if (super(), this.finishedTime = null, this.isStopped = !1, !t) return;
                    let {
                        element: e,
                        name: i,
                        keyframes: n,
                        pseudoElement: s,
                        allowFlatten: r = !1,
                        finalKeyframe: a,
                        onComplete: o
                    } = t;
                    this.isPseudoElement = !!s, this.allowFlatten = r, this.options = t, (0, p.V)("string" != typeof t.type, 'Mini animate() doesn\'t support "type" as a string.', "mini-spring");
                    let l = function({
                        type: t,
                        ...e
                    }) {
                        return (0, A.W)(t) && T() ? t.applyToOptions(e) : (e.duration ?? (e.duration = 300), e.ease ?? (e.ease = "easeOut"), e)
                    }(t);
                    this.animation = function(t, e, i, {
                        delay: n = 0,
                        duration: s = 300,
                        repeat: r = 0,
                        repeatType: a = "loop",
                        ease: o = "easeOut",
                        times: l
                    } = {}, h) {
                        let u = {
                            [e]: i
                        };
                        l && (u.offset = l);
                        let d = function t(e, i) {
                            if (e) return "function" == typeof e ? T() ? (0, P.K)(e, i) : "ease-out" : (0, y.D)(e) ? b(e) : Array.isArray(e) ? e.map(e => t(e, i) || S.easeOut) : S[e]
                        }(o, s);
                        Array.isArray(d) && (u.easing = d), g.Q.value && v.q.waapi++;
                        let c = {
                            delay: n,
                            duration: s,
                            easing: Array.isArray(d) ? "linear" : d,
                            fill: "both",
                            iterations: r + 1,
                            direction: "reverse" === a ? "alternate" : "normal"
                        };
                        h && (c.pseudoElement = h);
                        let p = t.animate(u, c);
                        return g.Q.value && p.finished.finally(() => {
                            v.q.waapi--
                        }), p
                    }(e, i, n, l, s), !1 === l.autoplay && this.animation.pause(), this.animation.onfinish = () => {
                        if (this.finishedTime = this.time, !s) {
                            let t = (0, u.X)(n, this.options, a, this.speed);
                            this.updateMotionValue ? this.updateMotionValue(t) : function(t, e, i) {
                                e.startsWith("--") ? t.style.setProperty(e, i) : t.style[e] = i
                            }(e, i, t), this.animation.cancel()
                        }
                        o ?.(), this.notifyFinished()
                    }
                }
                play() {
                    this.isStopped || (this.animation.play(), "finished" === this.state && this.updateFinished())
                }
                pause() {
                    this.animation.pause()
                }
                complete() {
                    this.animation.finish ?.()
                }
                cancel() {
                    try {
                        this.animation.cancel()
                    } catch (t) {}
                }
                stop() {
                    if (this.isStopped) return;
                    this.isStopped = !0;
                    let {
                        state: t
                    } = this;
                    "idle" !== t && "finished" !== t && (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel())
                }
                commitStyles() {
                    this.isPseudoElement || this.animation.commitStyles ?.()
                }
                get duration() {
                    let t = this.animation.effect ?.getComputedTiming ?.().duration || 0;
                    return (0, c.X)(Number(t))
                }
                get iterationDuration() {
                    let {
                        delay: t = 0
                    } = this.options || {};
                    return this.duration + (0, c.X)(t)
                }
                get time() {
                    return (0, c.X)(Number(this.animation.currentTime) || 0)
                }
                set time(t) {
                    this.finishedTime = null, this.animation.currentTime = (0, c.f)(t)
                }
                get speed() {
                    return this.animation.playbackRate
                }
                set speed(t) {
                    t < 0 && (this.finishedTime = null), this.animation.playbackRate = t
                }
                get state() {
                    return null !== this.finishedTime ? "finished" : this.animation.playState
                }
                get startTime() {
                    return Number(this.animation.startTime)
                }
                set startTime(t) {
                    this.animation.startTime = t
                }
                attachTimeline({
                    timeline: t,
                    observe: e
                }) {
                    return (this.allowFlatten && this.animation.effect ?.updateTiming({
                        easing: "linear"
                    }), this.animation.onfinish = null, t && (0, m.J)()) ? (this.animation.timeline = t, l.l) : e(this)
                }
            }
            var M = i(55989),
                k = i(87682),
                E = i(41819),
                D = i(82463);
            let C = {
                anticipate: k.b,
                backInOut: E.ZZ,
                circInOut: D.tn
            };
            class R extends V {
                constructor(t) {
                    ! function(t) {
                        "string" == typeof t.ease && t.ease in C && (t.ease = C[t.ease])
                    }(t), (0, M.E)(t), super(t), t.startTime && (this.startTime = t.startTime), this.options = t
                }
                updateMotionValue(t) {
                    let {
                        motionValue: e,
                        onUpdate: i,
                        onComplete: n,
                        element: s,
                        ...r
                    } = this.options;
                    if (!e) return;
                    if (void 0 !== t) return void e.set(t);
                    let o = new a.s({ ...r,
                            autoplay: !1
                        }),
                        l = (0, c.f)(this.finishedTime ?? this.time);
                    e.setWithVelocity(o.sample(l - 10).value, o.sample(l).value, 10), o.stop()
                }
            }
            var j = i(51731);
            let L = (t, e) => "zIndex" !== e && !!("number" == typeof t || Array.isArray(t) || "string" == typeof t && (j.f.test(t) || "0" === t) && !t.startsWith("url(")),
                B = new Set(["opacity", "clipPath", "filter", "transform"]),
                F = (0, x.p)(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
            class O extends f.q {
                constructor({
                    autoplay: t = !0,
                    delay: e = 0,
                    type: i = "keyframes",
                    repeat: n = 0,
                    repeatDelay: s = 0,
                    repeatType: r = "loop",
                    keyframes: a,
                    name: o,
                    motionValue: l,
                    element: u,
                    ...c
                }) {
                    super(), this.stop = () => {
                        this._animation && (this._animation.stop(), this.stopTimeline ?.()), this.keyframeResolver ?.cancel()
                    }, this.createdAt = h.k.now();
                    let p = {
                            autoplay: t,
                            delay: e,
                            type: i,
                            repeat: n,
                            repeatDelay: s,
                            repeatType: r,
                            name: o,
                            motionValue: l,
                            element: u,
                            ...c
                        },
                        m = u ?.KeyframeResolver || d.h;
                    this.keyframeResolver = new m(a, (t, e, i) => this.onKeyframesResolved(t, e, p, !i), o, l, u), this.keyframeResolver ?.scheduleResolve()
                }
                onKeyframesResolved(t, e, i, n) {
                    this.keyframeResolver = void 0;
                    let {
                        name: r,
                        type: d,
                        velocity: c,
                        delay: m,
                        isHandoff: f,
                        onUpdate: v
                    } = i;
                    this.resolvedAt = h.k.now(), ! function(t, e, i, n) {
                        let s = t[0];
                        if (null === s) return !1;
                        if ("display" === e || "visibility" === e) return !0;
                        let r = t[t.length - 1],
                            a = L(s, e),
                            o = L(r, e);
                        return (0, p.$)(a === o, `You are trying to animate ${e} from "${s}" to "${r}". "${a?r:s}" is not an animatable value.`, "value-not-animatable"), !!a && !!o && (function(t) {
                            let e = t[0];
                            if (1 === t.length) return !0;
                            for (let i = 0; i < t.length; i++)
                                if (t[i] !== e) return !0
                        }(t) || ("spring" === i || (0, A.W)(i)) && n)
                    }(t, r, d, c) && ((o.W.instantAnimations || !m) && v ?.((0, u.X)(t, i, e)), t[0] = t[t.length - 1], s(i), i.repeat = 0);
                    let g = {
                            startTime: n ? this.resolvedAt && this.resolvedAt - this.createdAt > 40 ? this.resolvedAt : this.createdAt : void 0,
                            finalKeyframe: e,
                            ...i,
                            keyframes: t
                        },
                        y = !f && function(t) {
                            let {
                                motionValue: e,
                                name: i,
                                repeatDelay: n,
                                repeatType: s,
                                damping: r,
                                type: a
                            } = t;
                            if (!(e ?.owner ?.current instanceof HTMLElement)) return !1;
                            let {
                                onUpdate: o,
                                transformTemplate: l
                            } = e.owner.getProps();
                            return F() && i && B.has(i) && ("transform" !== i || !l) && !o && !n && "mirror" !== s && 0 !== r && "inertia" !== a
                        }(g) ? new R({ ...g,
                            element: g.motionValue.owner.current
                        }) : new a.s(g);
                    y.finished.then(() => this.notifyFinished()).catch(l.l), this.pendingTimeline && (this.stopTimeline = y.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = y
                }
                get finished() {
                    return this._animation ? this.animation.finished : this._finished
                }
                then(t, e) {
                    return this.finished.finally(t).then(() => {})
                }
                get animation() {
                    return this._animation || (this.keyframeResolver ?.resume(), (0, d.q)()), this._animation
                }
                get duration() {
                    return this.animation.duration
                }
                get iterationDuration() {
                    return this.animation.iterationDuration
                }
                get time() {
                    return this.animation.time
                }
                set time(t) {
                    this.animation.time = t
                }
                get speed() {
                    return this.animation.speed
                }
                get state() {
                    return this.animation.state
                }
                set speed(t) {
                    this.animation.speed = t
                }
                get startTime() {
                    return this.animation.startTime
                }
                attachTimeline(t) {
                    return this._animation ? this.stopTimeline = this.animation.attachTimeline(t) : this.pendingTimeline = t, () => this.stop()
                }
                play() {
                    this.animation.play()
                }
                pause() {
                    this.animation.pause()
                }
                complete() {
                    this.animation.complete()
                }
                cancel() {
                    this._animation && this.animation.cancel(), this.keyframeResolver ?.cancel()
                }
            }
            let I = t => null !== t;
            var U = i(96195);
            let W = {
                    type: "spring",
                    stiffness: 500,
                    damping: 25,
                    restSpeed: 10
                },
                $ = {
                    type: "keyframes",
                    duration: .8
                },
                N = {
                    type: "keyframes",
                    ease: [.25, .1, .35, 1],
                    duration: .3
                },
                q = (t, e, i, l = {}, h, u) => d => {
                    let p = (0, n.r)(l, t) || {},
                        m = p.delay || l.delay || 0,
                        {
                            elapsed: f = 0
                        } = l;
                    f -= (0, c.f)(m);
                    let v = {
                        keyframes: Array.isArray(i) ? i : [null, i],
                        ease: "easeOut",
                        velocity: e.getVelocity(),
                        ...p,
                        delay: -f,
                        onUpdate: t => {
                            e.set(t), p.onUpdate && p.onUpdate(t)
                        },
                        onComplete: () => {
                            d(), p.onComplete && p.onComplete()
                        },
                        name: t,
                        motionValue: e,
                        element: u ? void 0 : h
                    };
                    ! function({
                        when: t,
                        delay: e,
                        delayChildren: i,
                        staggerChildren: n,
                        staggerDirection: s,
                        repeat: r,
                        repeatType: a,
                        repeatDelay: o,
                        from: l,
                        elapsed: h,
                        ...u
                    }) {
                        return !!Object.keys(u).length
                    }(p) && Object.assign(v, ((t, {
                        keyframes: e
                    }) => e.length > 2 ? $ : U.f.has(t) ? t.startsWith("scale") ? {
                        type: "spring",
                        stiffness: 550,
                        damping: 0 === e[1] ? 2 * Math.sqrt(550) : 30,
                        restSpeed: 10
                    } : W : N)(t, v)), v.duration && (v.duration = (0, c.f)(v.duration)), v.repeatDelay && (v.repeatDelay = (0, c.f)(v.repeatDelay)), void 0 !== v.from && (v.keyframes[0] = v.from);
                    let g = !1;
                    if (!1 !== v.type && (0 !== v.duration || v.repeatDelay) || (s(v), 0 === v.delay && (g = !0)), (o.W.instantAnimations || o.W.skipAnimations) && (g = !0, s(v), v.delay = 0), v.allowFlatten = !p.type && !p.ease, g && !u && void 0 !== e.get()) {
                        let t = function(t, {
                            repeat: e,
                            repeatType: i = "loop"
                        }, n) {
                            let s = t.filter(I),
                                r = e && "loop" !== i && e % 2 == 1 ? 0 : s.length - 1;
                            return s[r]
                        }(v.keyframes, p);
                        if (void 0 !== t) return void r.Gt.update(() => {
                            v.onUpdate(t), v.onComplete()
                        })
                    }
                    return p.isSync ? new a.s(v) : new O(v)
                }
        },
        26966: (t, e, i) => {
            i.d(e, {
                $: () => n
            });
            let n = new Set(["width", "height", "top", "left", "right", "bottom", ...i(96195).U])
        },
        27911: (t, e, i) => {
            i.d(e, {
                Ib: () => c,
                ry: () => d,
                zs: () => u
            });
            let n = t => 180 * t / Math.PI,
                s = t => a(n(Math.atan2(t[1], t[0]))),
                r = {
                    x: 4,
                    y: 5,
                    translateX: 4,
                    translateY: 5,
                    scaleX: 0,
                    scaleY: 3,
                    scale: t => (Math.abs(t[0]) + Math.abs(t[3])) / 2,
                    rotate: s,
                    rotateZ: s,
                    skewX: t => n(Math.atan(t[1])),
                    skewY: t => n(Math.atan(t[2])),
                    skew: t => (Math.abs(t[1]) + Math.abs(t[2])) / 2
                },
                a = t => ((t %= 360) < 0 && (t += 360), t),
                o = t => Math.sqrt(t[0] * t[0] + t[1] * t[1]),
                l = t => Math.sqrt(t[4] * t[4] + t[5] * t[5]),
                h = {
                    x: 12,
                    y: 13,
                    z: 14,
                    translateX: 12,
                    translateY: 13,
                    translateZ: 14,
                    scaleX: o,
                    scaleY: l,
                    scale: t => (o(t) + l(t)) / 2,
                    rotateX: t => a(n(Math.atan2(t[6], t[5]))),
                    rotateY: t => a(n(Math.atan2(-t[2], t[0]))),
                    rotateZ: s,
                    rotate: s,
                    skewX: t => n(Math.atan(t[4])),
                    skewY: t => n(Math.atan(t[1])),
                    skew: t => (Math.abs(t[1]) + Math.abs(t[4])) / 2
                };

            function u(t) {
                return +!!t.includes("scale")
            }

            function d(t, e) {
                let i, n;
                if (!t || "none" === t) return u(e);
                let s = t.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
                if (s) i = h, n = s;
                else {
                    let e = t.match(/^matrix\(([-\d.e\s,]+)\)$/u);
                    i = r, n = e
                }
                if (!n) return u(e);
                let a = i[e],
                    o = n[1].split(",").map(p);
                return "function" == typeof a ? a(o) : o[a]
            }
            let c = (t, e) => {
                let {
                    transform: i = "none"
                } = getComputedStyle(t);
                return d(i, e)
            };

            function p(t) {
                return parseFloat(t.trim())
            }
        },
        32183: (t, e, i) => {
            i.d(e, {
                X: () => r
            });
            var n = i(95548),
                s = i(18709);

            function r(t, e = 100, i) {
                let a = i({ ...t,
                        keyframes: [0, e]
                    }),
                    o = Math.min((0, s.t)(a), s.Y);
                return {
                    type: "keyframes",
                    ease: t => a.next(o * t).value / e,
                    duration: (0, n.X)(o)
                }
            }
        },
        33807: (t, e, i) => {
            i.d(e, {
                N: () => n
            });

            function n(t) {
                return null !== t && "object" == typeof t && "function" == typeof t.start
            }
        },
        33821: (t, e, i) => {
            i.d(e, {
                B: () => r
            });
            var n = i(99442),
                s = i(84672);

            function r({
                keyframes: t,
                velocity: e = 0,
                power: i = .8,
                timeConstant: r = 325,
                bounceDamping: a = 10,
                bounceStiffness: o = 500,
                modifyTarget: l,
                min: h,
                max: u,
                restDelta: d = .5,
                restSpeed: c
            }) {
                let p, m, f = t[0],
                    v = {
                        done: !1,
                        value: f
                    },
                    g = i * e,
                    y = f + g,
                    x = void 0 === l ? y : l(y);
                x !== y && (g = x - f);
                let w = t => -g * Math.exp(-t / r),
                    T = t => x + w(t),
                    P = t => {
                        let e = w(t),
                            i = T(t);
                        v.done = Math.abs(e) <= d, v.value = v.done ? x : i
                    },
                    b = t => {
                        let e;
                        if (e = v.value, void 0 !== h && e < h || void 0 !== u && e > u) {
                            var i;
                            p = t, m = (0, n.o)({
                                keyframes: [v.value, (i = v.value, void 0 === h ? u : void 0 === u || Math.abs(h - i) < Math.abs(u - i) ? h : u)],
                                velocity: (0, s.Y)(T, t, v.value),
                                damping: a,
                                stiffness: o,
                                restDelta: d,
                                restSpeed: c
                            })
                        }
                    };
                return b(0), {
                    calculatedDuration: null,
                    next: t => {
                        let e = !1;
                        return (m || void 0 !== p || (e = !0, P(t), b(t)), void 0 !== p && t >= p) ? m.next(t - p) : (e || P(t), v)
                    }
                }
            }
        },
        34473: (t, e, i) => {
            i.d(e, {
                y: () => a
            });
            var n = i(15098),
                s = i(92875),
                r = i(12735);
            let a = {
                test: t => r.B.test(t) || n.u.test(t) || s.V.test(t),
                parse: t => r.B.test(t) ? r.B.parse(t) : s.V.test(t) ? s.V.parse(t) : n.u.parse(t),
                transform: t => "string" == typeof t ? t : t.hasOwnProperty("red") ? r.B.transform(t) : s.V.transform(t),
                getAnimatableNone: t => {
                    let e = a.parse(t);
                    return e.alpha = 0, a.transform(e)
                }
            }
        },
        37476: (t, e, i) => {
            i.d(e, {
                f: () => n
            });

            function n(t, e) {
                return e ? 1e3 / e * t : 0
            }
        },
        37687: (t, e, i) => {
            i.d(e, {
                D: () => a
            });
            var n = i(34473),
                s = i(42220);
            let r = { ...i(65366).W,
                    color: n.y,
                    backgroundColor: n.y,
                    outlineColor: n.y,
                    fill: n.y,
                    stroke: n.y,
                    borderColor: n.y,
                    borderTopColor: n.y,
                    borderRightColor: n.y,
                    borderBottomColor: n.y,
                    borderLeftColor: n.y,
                    filter: s.p,
                    WebkitFilter: s.p
                },
                a = t => r[t]
        },
        39637: (t, e, i) => {
            i.d(e, {
                n: () => n
            });
            let n = "data-" + (0, i(63483).I)("framerAppearId")
        },
        40083: (t, e, i) => {
            i.d(e, {
                q: () => n
            });
            class n {
                constructor() {
                    this.updateFinished()
                }
                get finished() {
                    return this._finished
                }
                updateFinished() {
                    this._finished = new Promise(t => {
                        this.resolve = t
                    })
                }
                notifyFinished() {
                    this.resolve()
                }
                then(t, e) {
                    return this.finished.then(t, e)
                }
            }
        },
        40205: (t, e, i) => {
            i.d(e, {
                q: () => n
            });
            let n = (t, e, i) => i > e ? e : i < t ? t : i
        },
        41214: (t, e, i) => {
            i.d(e, {
                K: () => n
            });
            let n = (t, e, i = 10) => {
                let n = "",
                    s = Math.max(Math.round(e / i), 2);
                for (let e = 0; e < s; e++) n += Math.round(1e4 * t(e / (s - 1))) / 1e4 + ", ";
                return `linear(${n.substring(0,n.length-2)})`
            }
        },
        41819: (t, e, i) => {
            i.d(e, {
                Sz: () => a,
                ZZ: () => l,
                dg: () => o
            });
            var n = i(73960),
                s = i(24490),
                r = i(99137);
            let a = (0, n.A)(.33, 1.53, .69, .99),
                o = (0, r.G)(a),
                l = (0, s.V)(o)
        },
        42019: (t, e, i) => {
            i.d(e, {
                $: () => n,
                V: () => s
            });
            let n = () => {},
                s = () => {}
        },
        42220: (t, e, i) => {
            i.d(e, {
                p: () => l
            });
            var n = i(51731),
                s = i(77479);
            let r = new Set(["brightness", "contrast", "saturate", "opacity"]);

            function a(t) {
                let [e, i] = t.slice(0, -1).split("(");
                if ("drop-shadow" === e) return t;
                let [n] = i.match(s.S) || [];
                if (!n) return t;
                let a = i.replace(n, ""),
                    o = +!!r.has(e);
                return n !== i && (o *= 100), e + "(" + o + a + ")"
            }
            let o = /\b([a-z-]*)\(.*?\)/gu,
                l = { ...n.f,
                    getAnimatableNone: t => {
                        let e = t.match(o);
                        return e ? e.map(a).join(" ") : t
                    }
                }
        },
        42244: (t, e, i) => {
            let n;
            i.d(e, {
                k: () => o
            });
            var s = i(99668),
                r = i(19346);

            function a() {
                n = void 0
            }
            let o = {
                now: () => (void 0 === n && o.set(r.uv.isProcessing || s.W.useManualTiming ? r.uv.timestamp : performance.now()), n),
                set: t => {
                    n = t, queueMicrotask(a)
                }
            }
        },
        43174: (t, e, i) => {
            i.d(e, {
                f: () => r
            });
            var n = i(90991),
                s = i(47581);

            function r(t, e) {
                let i = t[t.length - 1];
                for (let r = 1; r <= e; r++) {
                    let a = (0, n.q)(0, e, r);
                    t.push((0, s.k)(i, 1, a))
                }
            }
        },
        44058: (t, e, i) => {
            i.d(e, {
                t: () => n
            });
            let n = (0, i(94050).createContext)(null)
        },
        44490: (t, e, i) => {
            i.d(e, {
                O: () => h
            });
            var n = i(96195),
                s = i(8475);
            let r = (t, e) => e && "number" == typeof t ? e.transform(t) : t;
            var a = i(65366);
            let o = {
                    x: "translateX",
                    y: "translateY",
                    z: "translateZ",
                    transformPerspective: "perspective"
                },
                l = n.U.length;

            function h(t, e, i) {
                let {
                    style: h,
                    vars: u,
                    transformOrigin: d
                } = t, c = !1, p = !1;
                for (let t in e) {
                    let i = e[t];
                    if (n.f.has(t)) {
                        c = !0;
                        continue
                    }
                    if ((0, s.j)(t)) {
                        u[t] = i;
                        continue
                    } {
                        let e = r(i, a.W[t]);
                        t.startsWith("origin") ? (p = !0, d[t] = e) : h[t] = e
                    }
                }
                if (!e.transform && (c || i ? h.transform = function(t, e, i) {
                        let s = "",
                            h = !0;
                        for (let u = 0; u < l; u++) {
                            let l = n.U[u],
                                d = t[l];
                            if (void 0 === d) continue;
                            let c = !0;
                            if (!(c = "number" == typeof d ? d === +!!l.startsWith("scale") : 0 === parseFloat(d)) || i) {
                                let t = r(d, a.W[l]);
                                if (!c) {
                                    h = !1;
                                    let e = o[l] || l;
                                    s += `${e}(${t}) `
                                }
                                i && (e[l] = t)
                            }
                        }
                        return s = s.trim(), i ? s = i(e, h ? "" : s) : h && (s = "none"), s
                    }(e, t.transform, i) : h.transform && (h.transform = "none")), p) {
                    let {
                        originX: t = "50%",
                        originY: e = "50%",
                        originZ: i = 0
                    } = d;
                    h.transformOrigin = `${t} ${e} ${i}`
                }
            }
        },
        46813: (t, e, i) => {
            i.d(e, {
                p: () => n
            });
            let n = t => Array.isArray(t)
        },
        47207: (t, e, i) => {
            i.d(e, {
                ge: () => a,
                xU: () => s
            });
            let n = () => ({
                    translate: 0,
                    scale: 1,
                    origin: 0,
                    originPoint: 0
                }),
                s = () => ({
                    x: n(),
                    y: n()
                }),
                r = () => ({
                    min: 0,
                    max: 0
                }),
                a = () => ({
                    x: r(),
                    y: r()
                })
        },
        47272: (t, e, i) => {
            i.d(e, {
                P: () => iP
            });
            var n = i(94050),
                s = i(91966),
                r = i(26083);
            let a = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];

            function o(t) {
                if ("string" != typeof t || t.includes("-"));
                else if (a.indexOf(t) > -1 || /[A-Z]/u.test(t)) return !0;
                return !1
            }
            var l = i(54698),
                h = i(88652);
            let u = (0, n.createContext)({
                strict: !1
            });
            var d = i(82195);
            let c = (0, n.createContext)({});
            var p = i(90288),
                m = i(9218);

            function f(t) {
                return Array.isArray(t) ? t.join(" ") : t
            }
            var v = i(63410),
                g = i(56264),
                y = i(44490);
            let x = () => ({
                style: {},
                transform: {},
                transformOrigin: {},
                vars: {}
            });

            function w(t, e, i) {
                for (let n in e)(0, v.S)(e[n]) || (0, g.z)(n, i) || (t[n] = e[n])
            }
            var T = i(7073);
            let P = () => ({ ...x(),
                attrs: {}
            });
            var b = i(83572),
                S = i(5776),
                A = i(33807),
                V = i(44058),
                M = i(71552),
                k = i(14404);

            function E(t) {
                return (0, v.S)(t) ? t.get() : t
            }
            let D = t => (e, i) => {
                    let s = (0, n.useContext)(c),
                        r = (0, n.useContext)(V.t),
                        a = () => (function(t, e, i, n) {
                            let {
                                scrapeMotionValuesFromProps: s,
                                createRenderState: r
                            } = t;
                            return {
                                latestValues: function(t, e, i, n) {
                                    let s = {},
                                        r = n(t, {});
                                    for (let t in r) s[t] = E(r[t]);
                                    let {
                                        initial: a,
                                        animate: o
                                    } = t, l = (0, p.e)(t), h = (0, p.O)(t);
                                    e && h && !l && !1 !== t.inherit && (void 0 === a && (a = e.initial), void 0 === o && (o = e.animate));
                                    let u = !!i && !1 === i.initial,
                                        d = (u = u || !1 === a) ? o : a;
                                    if (d && "boolean" != typeof d && !(0, A.N)(d)) {
                                        let e = Array.isArray(d) ? d : [d];
                                        for (let i = 0; i < e.length; i++) {
                                            let n = (0, M.a)(t, e[i]);
                                            if (n) {
                                                let {
                                                    transitionEnd: t,
                                                    transition: e,
                                                    ...i
                                                } = n;
                                                for (let t in i) {
                                                    let e = i[t];
                                                    if (Array.isArray(e)) {
                                                        let t = u ? e.length - 1 : 0;
                                                        e = e[t]
                                                    }
                                                    null !== e && (s[t] = e)
                                                }
                                                for (let e in t) s[e] = t[e]
                                            }
                                        }
                                    }
                                    return s
                                }(e, i, n, s),
                                renderState: r()
                            }
                        })(t, e, s, r);
                    return i ? a() : (0, k.M)(a)
                },
                C = D({
                    scrapeMotionValuesFromProps: i(51451).x,
                    createRenderState: x
                }),
                R = D({
                    scrapeMotionValuesFromProps: i(8852).x,
                    createRenderState: P
                });
            var j = i(79597),
                L = i(73321);
            let B = Symbol.for("motionComponentSymbol");

            function F(t) {
                return t && "object" == typeof t && Object.prototype.hasOwnProperty.call(t, "current")
            }
            var O = i(39637);
            let I = (0, n.createContext)({});
            var U = i(9093);

            function W(t) {
                var e, i;
                let {
                    forwardMotionProps: s = !1
                } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, r = arguments.length > 2 ? arguments[2] : void 0, a = arguments.length > 3 ? arguments[3] : void 0;
                r && function(t) {
                    for (let e in t) L.B[e] = { ...L.B[e],
                        ...t[e]
                    }
                }(r);
                let g = o(t) ? R : C;

                function A(e, i) {
                    var r;
                    let A, M = { ...(0, n.useContext)(d.Q),
                            ...e,
                            layoutId: function(t) {
                                let {
                                    layoutId: e
                                } = t, i = (0, n.useContext)(h.L).id;
                                return i && void 0 !== e ? i + "-" + e : e
                            }(e)
                        },
                        {
                            isStatic: k
                        } = M,
                        E = function(t) {
                            let {
                                initial: e,
                                animate: i
                            } = function(t, e) {
                                if ((0, p.e)(t)) {
                                    let {
                                        initial: e,
                                        animate: i
                                    } = t;
                                    return {
                                        initial: !1 === e || (0, m.w)(e) ? e : void 0,
                                        animate: (0, m.w)(i) ? i : void 0
                                    }
                                }
                                return !1 !== t.inherit ? e : {}
                            }(t, (0, n.useContext)(c));
                            return (0, n.useMemo)(() => ({
                                initial: e,
                                animate: i
                            }), [f(e), f(i)])
                        }(e),
                        D = g(e, k);
                    if (!k && j.B) {
                        (0, n.useContext)(u).strict;
                        let e = function(t) {
                            let {
                                drag: e,
                                layout: i
                            } = L.B;
                            if (!e && !i) return {};
                            let n = { ...e,
                                ...i
                            };
                            return {
                                MeasureLayout: (null == e ? void 0 : e.isEnabled(t)) || (null == i ? void 0 : i.isEnabled(t)) ? n.MeasureLayout : void 0,
                                ProjectionNode: n.ProjectionNode
                            }
                        }(M);
                        A = e.MeasureLayout, E.visualElement = function(t, e, i, s, r) {
                            var a, o, l, h;
                            let {
                                visualElement: p
                            } = (0, n.useContext)(c), m = (0, n.useContext)(u), f = (0, n.useContext)(V.t), v = (0, n.useContext)(d.Q).reducedMotion, g = (0, n.useRef)(null);
                            s = s || m.renderer, !g.current && s && (g.current = s(t, {
                                visualState: e,
                                parent: p,
                                props: i,
                                presenceContext: f,
                                blockInitialAnimation: !!f && !1 === f.initial,
                                reducedMotionConfig: v
                            }));
                            let y = g.current,
                                x = (0, n.useContext)(I);
                            y && !y.projection && r && ("html" === y.type || "svg" === y.type) && function(t, e, i, n) {
                                let {
                                    layoutId: s,
                                    layout: r,
                                    drag: a,
                                    dragConstraints: o,
                                    layoutScroll: l,
                                    layoutRoot: h,
                                    layoutCrossfade: u
                                } = e;
                                t.projection = new i(t.latestValues, e["data-framer-portal-id"] ? void 0 : function t(e) {
                                    if (e) return !1 !== e.options.allowProjection ? e.projection : t(e.parent)
                                }(t.parent)), t.projection.setOptions({
                                    layoutId: s,
                                    layout: r,
                                    alwaysMeasureLayout: !!a || o && F(o),
                                    visualElement: t,
                                    animationType: "string" == typeof r ? r : "both",
                                    initialPromotionConfig: n,
                                    crossfade: u,
                                    layoutScroll: l,
                                    layoutRoot: h
                                })
                            }(g.current, i, r, x);
                            let w = (0, n.useRef)(!1);
                            (0, n.useInsertionEffect)(() => {
                                y && w.current && y.update(i, f)
                            });
                            let T = i[O.n],
                                P = (0, n.useRef)(!!T && !(null == (a = (o = window).MotionHandoffIsComplete) ? void 0 : a.call(o, T)) && (null == (l = (h = window).MotionHasOptimisedAnimation) ? void 0 : l.call(h, T)));
                            return (0, U.E)(() => {
                                y && (w.current = !0, window.MotionIsMounted = !0, y.updateFeatures(), y.scheduleRenderMicrotask(), P.current && y.animationState && y.animationState.animateChanges())
                            }), (0, n.useEffect)(() => {
                                y && (!P.current && y.animationState && y.animationState.animateChanges(), P.current && (queueMicrotask(() => {
                                    var t, e;
                                    null == (t = (e = window).MotionHandoffMarkAsComplete) || t.call(e, T)
                                }), P.current = !1), y.enteringChildren = void 0)
                            }), y
                        }(t, D, M, a, e.ProjectionNode)
                    }
                    return (0, l.jsxs)(c.Provider, {
                        value: E,
                        children: [A && E.visualElement ? (0, l.jsx)(A, {
                            visualElement: E.visualElement,
                            ...M
                        }) : null, function(t, e, i, s, r) {
                            let {
                                latestValues: a
                            } = s, l = arguments.length > 5 && void 0 !== arguments[5] && arguments[5], h = (o(t) ? function(t, e, i, s) {
                                let r = (0, n.useMemo)(() => {
                                    let i = P();
                                    return (0, T.B)(i, e, (0, b.n)(s), t.transformTemplate, t.style), { ...i.attrs,
                                        style: { ...i.style
                                        }
                                    }
                                }, [e]);
                                if (t.style) {
                                    let e = {};
                                    w(e, t.style, t), r.style = { ...e,
                                        ...r.style
                                    }
                                }
                                return r
                            } : function(t, e) {
                                let i = {},
                                    s = function(t, e) {
                                        let i = t.style || {},
                                            s = {};
                                        return w(s, i, t), Object.assign(s, function(t, e) {
                                            let {
                                                transformTemplate: i
                                            } = t;
                                            return (0, n.useMemo)(() => {
                                                let t = x();
                                                return (0, y.O)(t, e, i), Object.assign({}, t.vars, t.style)
                                            }, [e])
                                        }(t, e)), s
                                    }(t, e);
                                return t.drag && !1 !== t.dragListener && (i.draggable = !1, s.userSelect = s.WebkitUserSelect = s.WebkitTouchCallout = "none", s.touchAction = !0 === t.drag ? "none" : "pan-".concat("x" === t.drag ? "y" : "x")), void 0 === t.tabIndex && (t.onTap || t.onTapStart || t.whileTap) && (i.tabIndex = 0), i.style = s, i
                            })(e, a, r, t), u = (0, S.J)(e, "string" == typeof t, l), d = t !== n.Fragment ? { ...u,
                                ...h,
                                ref: i
                            } : {}, {
                                children: c
                            } = e, p = (0, n.useMemo)(() => (0, v.S)(c) ? c.get() : c, [c]);
                            return (0, n.createElement)(t, { ...d,
                                children: p
                            })
                        }(t, e, (r = E.visualElement, (0, n.useCallback)(t => {
                            t && D.onMount && D.onMount(t), r && (t ? r.mount(t) : r.unmount()), i && ("function" == typeof i ? i(t) : F(i) && (i.current = t))
                        }, [r])), D, k, s)]
                    })
                }
                A.displayName = "motion.".concat("string" == typeof t ? t : "create(".concat(null != (i = null != (e = t.displayName) ? e : t.name) ? i : "", ")"));
                let M = (0, n.forwardRef)(A);
                return M[B] = t, M
            }
            var $ = i(59884),
                N = i(89804);

            function q(t, e, i, n = 0, s = 1) {
                let r = Array.from(t).sort((t, e) => t.sortNodePosition(e)).indexOf(e),
                    a = t.size,
                    o = (a - 1) * n;
                return "function" == typeof i ? i(r, a) : 1 === s ? r * n : o - r * n
            }

            function G(t, e, i = {}) {
                let n = (0, $.K)(t, e, "exit" === i.type ? t.presenceContext ?.custom : void 0),
                    {
                        transition: s = t.getDefaultTransition() || {}
                    } = n || {};
                i.transitionOverride && (s = i.transitionOverride);
                let r = n ? () => Promise.all((0, N.$)(t, n, i)) : () => Promise.resolve(),
                    a = t.variantChildren && t.variantChildren.size ? (n = 0) => {
                        let {
                            delayChildren: r = 0,
                            staggerChildren: a,
                            staggerDirection: o
                        } = s;
                        return function(t, e, i = 0, n = 0, s = 0, r = 1, a) {
                            let o = [];
                            for (let l of t.variantChildren) l.notify("AnimationStart", e), o.push(G(l, e, { ...a,
                                delay: i + ("function" == typeof n ? 0 : n) + q(t.variantChildren, l, n, s, r)
                            }).then(() => l.notify("AnimationComplete", e)));
                            return Promise.all(o)
                        }(t, e, n, r, a, o, i)
                    } : () => Promise.resolve(),
                    {
                        when: o
                    } = s;
                if (!o) return Promise.all([r(), a(i.delay)]); {
                    let [t, e] = "beforeChildren" === o ? [r, a] : [a, r];
                    return t().then(() => e())
                }
            }
            var X = i(46813);

            function K(t, e) {
                if (!Array.isArray(e)) return !1;
                let i = e.length;
                if (i !== t.length) return !1;
                for (let n = 0; n < i; n++)
                    if (e[n] !== t[n]) return !1;
                return !0
            }
            var H = i(63169);
            let Y = H._.length,
                z = [...H.U].reverse(),
                Q = H.U.length;

            function Z(t = !1) {
                return {
                    isActive: t,
                    protectedKeys: {},
                    needsAnimating: {},
                    prevResolvedValues: {}
                }
            }

            function _() {
                return {
                    animate: Z(!0),
                    whileInView: Z(),
                    whileHover: Z(),
                    whileTap: Z(),
                    whileDrag: Z(),
                    whileFocus: Z(),
                    exit: Z()
                }
            }
            class J {
                constructor(t) {
                    this.isMounted = !1, this.node = t
                }
                update() {}
            }
            class tt extends J {
                constructor(t) {
                    super(t), t.animationState || (t.animationState = function(t) {
                        let e = e => Promise.all(e.map(({
                                animation: e,
                                options: i
                            }) => (function(t, e, i = {}) {
                                let n;
                                if (t.notify("AnimationStart", e), Array.isArray(e)) n = Promise.all(e.map(e => G(t, e, i)));
                                else if ("string" == typeof e) n = G(t, e, i);
                                else {
                                    let s = "function" == typeof e ? (0, $.K)(t, e, i.custom) : e;
                                    n = Promise.all((0, N.$)(t, s, i))
                                }
                                return n.then(() => {
                                    t.notify("AnimationComplete", e)
                                })
                            })(t, e, i))),
                            i = _(),
                            n = !0,
                            s = e => (i, n) => {
                                let s = (0, $.K)(t, n, "exit" === e ? t.presenceContext ?.custom : void 0);
                                if (s) {
                                    let {
                                        transition: t,
                                        transitionEnd: e,
                                        ...n
                                    } = s;
                                    i = { ...i,
                                        ...n,
                                        ...e
                                    }
                                }
                                return i
                            };

                        function r(r) {
                            let {
                                props: a
                            } = t, o = function t(e) {
                                if (!e) return;
                                if (!e.isControllingVariants) {
                                    let i = e.parent && t(e.parent) || {};
                                    return void 0 !== e.props.initial && (i.initial = e.props.initial), i
                                }
                                let i = {};
                                for (let t = 0; t < Y; t++) {
                                    let n = H._[t],
                                        s = e.props[n];
                                    ((0, m.w)(s) || !1 === s) && (i[n] = s)
                                }
                                return i
                            }(t.parent) || {}, l = [], h = new Set, u = {}, d = 1 / 0;
                            for (let e = 0; e < Q; e++) {
                                var c, p;
                                let f = z[e],
                                    v = i[f],
                                    g = void 0 !== a[f] ? a[f] : o[f],
                                    y = (0, m.w)(g),
                                    x = f === r ? v.isActive : null;
                                !1 === x && (d = e);
                                let w = g === o[f] && g !== a[f] && y;
                                if (w && n && t.manuallyAnimateOnMount && (w = !1), v.protectedKeys = { ...u
                                    }, !v.isActive && null === x || !g && !v.prevProp || (0, A.N)(g) || "boolean" == typeof g) continue;
                                let T = (c = v.prevProp, "string" == typeof(p = g) ? p !== c : !!Array.isArray(p) && !K(p, c)),
                                    P = T || f === r && v.isActive && !w && y || e > d && y,
                                    b = !1,
                                    S = Array.isArray(g) ? g : [g],
                                    V = S.reduce(s(f), {});
                                !1 === x && (V = {});
                                let {
                                    prevResolvedValues: M = {}
                                } = v, k = { ...M,
                                    ...V
                                }, E = e => {
                                    P = !0, h.has(e) && (b = !0, h.delete(e)), v.needsAnimating[e] = !0;
                                    let i = t.getValue(e);
                                    i && (i.liveStyle = !1)
                                };
                                for (let t in k) {
                                    let e = V[t],
                                        i = M[t];
                                    if (!u.hasOwnProperty(t))((0, X.p)(e) && (0, X.p)(i) ? K(e, i) : e === i) ? void 0 !== e && h.has(t) ? E(t) : v.protectedKeys[t] = !0 : null != e ? E(t) : h.add(t)
                                }
                                v.prevProp = g, v.prevResolvedValues = V, v.isActive && (u = { ...u,
                                    ...V
                                }), n && t.blockInitialAnimation && (P = !1);
                                let D = w && T,
                                    C = !D || b;
                                P && C && l.push(...S.map(e => {
                                    let i = {
                                        type: f
                                    };
                                    if ("string" == typeof e && n && !D && t.manuallyAnimateOnMount && t.parent) {
                                        let {
                                            parent: n
                                        } = t, s = (0, $.K)(n, e);
                                        if (n.enteringChildren && s) {
                                            let {
                                                delayChildren: e
                                            } = s.transition || {};
                                            i.delay = q(n.enteringChildren, t, e)
                                        }
                                    }
                                    return {
                                        animation: e,
                                        options: i
                                    }
                                }))
                            }
                            if (h.size) {
                                let e = {};
                                if ("boolean" != typeof a.initial) {
                                    let i = (0, $.K)(t, Array.isArray(a.initial) ? a.initial[0] : a.initial);
                                    i && i.transition && (e.transition = i.transition)
                                }
                                h.forEach(i => {
                                    let n = t.getBaseTarget(i),
                                        s = t.getValue(i);
                                    s && (s.liveStyle = !0), e[i] = n ?? null
                                }), l.push({
                                    animation: e
                                })
                            }
                            let f = !!l.length;
                            return n && (!1 === a.initial || a.initial === a.animate) && !t.manuallyAnimateOnMount && (f = !1), n = !1, f ? e(l) : Promise.resolve()
                        }
                        return {
                            animateChanges: r,
                            setActive: function(e, n) {
                                if (i[e].isActive === n) return Promise.resolve();
                                t.variantChildren ?.forEach(t => t.animationState ?.setActive(e, n)), i[e].isActive = n;
                                let s = r(e);
                                for (let t in i) i[t].protectedKeys = {};
                                return s
                            },
                            setAnimateFunction: function(i) {
                                e = i(t)
                            },
                            getState: () => i,
                            reset: () => {
                                i = _()
                            }
                        }
                    }(t))
                }
                updateAnimationControlsSubscription() {
                    let {
                        animate: t
                    } = this.node.getProps();
                    (0, A.N)(t) && (this.unmountControls = t.subscribe(this.node))
                }
                mount() {
                    this.updateAnimationControlsSubscription()
                }
                update() {
                    let {
                        animate: t
                    } = this.node.getProps(), {
                        animate: e
                    } = this.node.prevProps || {};
                    t !== e && this.updateAnimationControlsSubscription()
                }
                unmount() {
                    this.node.animationState.reset(), this.unmountControls ?.()
                }
            }
            let te = 0;
            class ti extends J {
                constructor() {
                    super(...arguments), this.id = te++
                }
                update() {
                    if (!this.node.presenceContext) return;
                    let {
                        isPresent: t,
                        onExitComplete: e
                    } = this.node.presenceContext, {
                        isPresent: i
                    } = this.node.prevPresenceContext || {};
                    if (!this.node.animationState || t === i) return;
                    let n = this.node.animationState.setActive("exit", !t);
                    e && !t && n.then(() => {
                        e(this.id)
                    })
                }
                mount() {
                    let {
                        register: t,
                        onExitComplete: e
                    } = this.node.presenceContext || {};
                    e && e(this.id), t && (this.unmount = t(this.id))
                }
                unmount() {}
            }
            var tn = i(1622);
            let ts = {
                x: !1,
                y: !1
            };
            var tr = i(59767),
                ta = i(19346),
                to = i(47581),
                tl = i(42019),
                th = i(26501);

            function tu(t, e, i, n = {
                passive: !0
            }) {
                return t.addEventListener(e, i, n), () => t.removeEventListener(e, i)
            }
            let td = t => "mouse" === t.pointerType ? "number" != typeof t.button || t.button <= 0 : !1 !== t.isPrimary;

            function tc(t) {
                return {
                    point: {
                        x: t.pageX,
                        y: t.pageY
                    }
                }
            }

            function tp(t, e, i, n) {
                return tu(t, e, t => td(t) && i(t, tc(t)), n)
            }
            var tm = i(70077);

            function tf(t) {
                return t.max - t.min
            }

            function tv(t, e, i, n = .5) {
                t.origin = n, t.originPoint = (0, to.k)(e.min, e.max, t.origin), t.scale = tf(i) / tf(e), t.translate = (0, to.k)(i.min, i.max, t.origin) - t.originPoint, (t.scale >= .9999 && t.scale <= 1.0001 || isNaN(t.scale)) && (t.scale = 1), (t.translate >= -.01 && t.translate <= .01 || isNaN(t.translate)) && (t.translate = 0)
            }

            function tg(t, e, i, n) {
                tv(t.x, e.x, i.x, n ? n.originX : void 0), tv(t.y, e.y, i.y, n ? n.originY : void 0)
            }

            function ty(t, e, i) {
                t.min = i.min + e.min, t.max = t.min + tf(e)
            }

            function tx(t, e, i) {
                t.min = e.min - i.min, t.max = t.min + tf(e)
            }

            function tw(t, e, i) {
                tx(t.x, e.x, i.x), tx(t.y, e.y, i.y)
            }
            var tT = i(47207);

            function tP(t) {
                return [t("x"), t("y")]
            }
            var tb = i(4816);
            let tS = ({
                current: t
            }) => t ? t.ownerDocument.defaultView : null;
            var tA = i(99639),
                tV = i(80502),
                tM = i(95548);
            let tk = (t, e) => Math.abs(t - e);
            class tE {
                constructor(t, e, {
                    transformPagePoint: i,
                    contextWindow: n = window,
                    dragSnapToOrigin: s = !1,
                    distanceThreshold: r = 3
                } = {}) {
                    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.updatePoint = () => {
                            if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                            let t = tR(this.lastMoveEventInfo, this.history),
                                e = null !== this.startEvent,
                                i = function(t, e) {
                                    return Math.sqrt(tk(t.x, e.x) ** 2 + tk(t.y, e.y) ** 2)
                                }(t.offset, {
                                    x: 0,
                                    y: 0
                                }) >= this.distanceThreshold;
                            if (!e && !i) return;
                            let {
                                point: n
                            } = t, {
                                timestamp: s
                            } = ta.uv;
                            this.history.push({ ...n,
                                timestamp: s
                            });
                            let {
                                onStart: r,
                                onMove: a
                            } = this.handlers;
                            e || (r && r(this.lastMoveEvent, t), this.startEvent = this.lastMoveEvent), a && a(this.lastMoveEvent, t)
                        }, this.handlePointerMove = (t, e) => {
                            this.lastMoveEvent = t, this.lastMoveEventInfo = tD(e, this.transformPagePoint), ta.Gt.update(this.updatePoint, !0)
                        }, this.handlePointerUp = (t, e) => {
                            this.end();
                            let {
                                onEnd: i,
                                onSessionEnd: n,
                                resumeAnimation: s
                            } = this.handlers;
                            if (this.dragSnapToOrigin && s && s(), !(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                            let r = tR("pointercancel" === t.type ? this.lastMoveEventInfo : tD(e, this.transformPagePoint), this.history);
                            this.startEvent && i && i(t, r), n && n(t, r)
                        }, !td(t)) return;
                    this.dragSnapToOrigin = s, this.handlers = e, this.transformPagePoint = i, this.distanceThreshold = r, this.contextWindow = n || window;
                    let a = tD(tc(t), this.transformPagePoint),
                        {
                            point: o
                        } = a,
                        {
                            timestamp: l
                        } = ta.uv;
                    this.history = [{ ...o,
                        timestamp: l
                    }];
                    let {
                        onSessionStart: h
                    } = e;
                    h && h(t, tR(a, this.history)), this.removeListeners = (0, tV.F)(tp(this.contextWindow, "pointermove", this.handlePointerMove), tp(this.contextWindow, "pointerup", this.handlePointerUp), tp(this.contextWindow, "pointercancel", this.handlePointerUp))
                }
                updateHandlers(t) {
                    this.handlers = t
                }
                end() {
                    this.removeListeners && this.removeListeners(), (0, ta.WG)(this.updatePoint)
                }
            }

            function tD(t, e) {
                return e ? {
                    point: e(t.point)
                } : t
            }

            function tC(t, e) {
                return {
                    x: t.x - e.x,
                    y: t.y - e.y
                }
            }

            function tR({
                point: t
            }, e) {
                return {
                    point: t,
                    delta: tC(t, tj(e)),
                    offset: tC(t, e[0]),
                    velocity: function(t, e) {
                        if (t.length < 2) return {
                            x: 0,
                            y: 0
                        };
                        let i = t.length - 1,
                            n = null,
                            s = tj(t);
                        for (; i >= 0 && (n = t[i], !(s.timestamp - n.timestamp > (0, tM.f)(.1)));) i--;
                        if (!n) return {
                            x: 0,
                            y: 0
                        };
                        let r = (0, tM.X)(s.timestamp - n.timestamp);
                        if (0 === r) return {
                            x: 0,
                            y: 0
                        };
                        let a = {
                            x: (s.x - n.x) / r,
                            y: (s.y - n.y) / r
                        };
                        return a.x === 1 / 0 && (a.x = 0), a.y === 1 / 0 && (a.y = 0), a
                    }(e, .1)
                }
            }

            function tj(t) {
                return t[t.length - 1]
            }
            var tL = i(90991),
                tB = i(40205);

            function tF(t, e, i) {
                return {
                    min: void 0 !== e ? t.min + e : void 0,
                    max: void 0 !== i ? t.max + i - (t.max - t.min) : void 0
                }
            }

            function tO(t, e) {
                let i = e.min - t.min,
                    n = e.max - t.max;
                return e.max - e.min < t.max - t.min && ([i, n] = [n, i]), {
                    min: i,
                    max: n
                }
            }

            function tI(t, e, i) {
                return {
                    min: tU(t, e),
                    max: tU(t, i)
                }
            }

            function tU(t, e) {
                return "number" == typeof t ? t : t[e] || 0
            }
            let tW = new WeakMap;
            class t$ {
                constructor(t) {
                    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = {
                        x: 0,
                        y: 0
                    }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = (0, tT.ge)(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = t
                }
                start(t, {
                    snapToCursor: e = !1,
                    distanceThreshold: i
                } = {}) {
                    let {
                        presenceContext: n
                    } = this.visualElement;
                    if (n && !1 === n.isPresent) return;
                    let s = t => {
                            let {
                                dragSnapToOrigin: i
                            } = this.getProps();
                            i ? this.pauseAnimation() : this.stopAnimation(), e && this.snapToCursor(tc(t).point)
                        },
                        r = (t, e) => {
                            let {
                                drag: i,
                                dragPropagation: n,
                                onDragStart: s
                            } = this.getProps();
                            if (i && !n && (this.openDragLock && this.openDragLock(), this.openDragLock = function(t) {
                                    if ("x" === t || "y" === t)
                                        if (ts[t]) return null;
                                        else return ts[t] = !0, () => {
                                            ts[t] = !1
                                        };
                                    return ts.x || ts.y ? null : (ts.x = ts.y = !0, () => {
                                        ts.x = ts.y = !1
                                    })
                                }(i), !this.openDragLock)) return;
                            this.latestPointerEvent = t, this.latestPanInfo = e, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), tP(t => {
                                let e = this.getAxisMotionValue(t).get() || 0;
                                if (tr.KN.test(e)) {
                                    let {
                                        projection: i
                                    } = this.visualElement;
                                    if (i && i.layout) {
                                        let n = i.layout.layoutBox[t];
                                        n && (e = tf(n) * (parseFloat(e) / 100))
                                    }
                                }
                                this.originPoint[t] = e
                            }), s && ta.Gt.postRender(() => s(t, e)), (0, tA.g)(this.visualElement, "transform");
                            let {
                                animationState: r
                            } = this.visualElement;
                            r && r.setActive("whileDrag", !0)
                        },
                        a = (t, e) => {
                            this.latestPointerEvent = t, this.latestPanInfo = e;
                            let {
                                dragPropagation: i,
                                dragDirectionLock: n,
                                onDirectionLock: s,
                                onDrag: r
                            } = this.getProps();
                            if (!i && !this.openDragLock) return;
                            let {
                                offset: a
                            } = e;
                            if (n && null === this.currentDirection) {
                                this.currentDirection = function(t, e = 10) {
                                    let i = null;
                                    return Math.abs(t.y) > e ? i = "y" : Math.abs(t.x) > e && (i = "x"), i
                                }(a), null !== this.currentDirection && s && s(this.currentDirection);
                                return
                            }
                            this.updateAxis("x", e.point, a), this.updateAxis("y", e.point, a), this.visualElement.render(), r && r(t, e)
                        },
                        o = (t, e) => {
                            this.latestPointerEvent = t, this.latestPanInfo = e, this.stop(t, e), this.latestPointerEvent = null, this.latestPanInfo = null
                        },
                        l = () => tP(t => "paused" === this.getAnimationState(t) && this.getAxisMotionValue(t).animation ?.play()),
                        {
                            dragSnapToOrigin: h
                        } = this.getProps();
                    this.panSession = new tE(t, {
                        onSessionStart: s,
                        onStart: r,
                        onMove: a,
                        onSessionEnd: o,
                        resumeAnimation: l
                    }, {
                        transformPagePoint: this.visualElement.getTransformPagePoint(),
                        dragSnapToOrigin: h,
                        distanceThreshold: i,
                        contextWindow: tS(this.visualElement)
                    })
                }
                stop(t, e) {
                    let i = t || this.latestPointerEvent,
                        n = e || this.latestPanInfo,
                        s = this.isDragging;
                    if (this.cancel(), !s || !n || !i) return;
                    let {
                        velocity: r
                    } = n;
                    this.startAnimation(r);
                    let {
                        onDragEnd: a
                    } = this.getProps();
                    a && ta.Gt.postRender(() => a(i, n))
                }
                cancel() {
                    this.isDragging = !1;
                    let {
                        projection: t,
                        animationState: e
                    } = this.visualElement;
                    t && (t.isAnimationBlocked = !1), this.panSession && this.panSession.end(), this.panSession = void 0;
                    let {
                        dragPropagation: i
                    } = this.getProps();
                    !i && this.openDragLock && (this.openDragLock(), this.openDragLock = null), e && e.setActive("whileDrag", !1)
                }
                updateAxis(t, e, i) {
                    let {
                        drag: n
                    } = this.getProps();
                    if (!i || !tN(t, n, this.currentDirection)) return;
                    let s = this.getAxisMotionValue(t),
                        r = this.originPoint[t] + i[t];
                    this.constraints && this.constraints[t] && (r = function(t, {
                        min: e,
                        max: i
                    }, n) {
                        return void 0 !== e && t < e ? t = n ? (0, to.k)(e, t, n.min) : Math.max(t, e) : void 0 !== i && t > i && (t = n ? (0, to.k)(i, t, n.max) : Math.min(t, i)), t
                    }(r, this.constraints[t], this.elastic[t])), s.set(r)
                }
                resolveConstraints() {
                    let {
                        dragConstraints: t,
                        dragElastic: e
                    } = this.getProps(), i = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : this.visualElement.projection ?.layout, n = this.constraints;
                    t && F(t) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : t && i ? this.constraints = function(t, {
                        top: e,
                        left: i,
                        bottom: n,
                        right: s
                    }) {
                        return {
                            x: tF(t.x, i, s),
                            y: tF(t.y, e, n)
                        }
                    }(i.layoutBox, t) : this.constraints = !1, this.elastic = function(t = .35) {
                        return !1 === t ? t = 0 : !0 === t && (t = .35), {
                            x: tI(t, "left", "right"),
                            y: tI(t, "top", "bottom")
                        }
                    }(e), n !== this.constraints && i && this.constraints && !this.hasMutatedConstraints && tP(t => {
                        !1 !== this.constraints && this.getAxisMotionValue(t) && (this.constraints[t] = function(t, e) {
                            let i = {};
                            return void 0 !== e.min && (i.min = e.min - t.min), void 0 !== e.max && (i.max = e.max - t.min), i
                        }(i.layoutBox[t], this.constraints[t]))
                    })
                }
                resolveRefConstraints() {
                    var t;
                    let {
                        dragConstraints: e,
                        onMeasureDragConstraints: i
                    } = this.getProps();
                    if (!e || !F(e)) return !1;
                    let n = e.current;
                    (0, tl.V)(null !== n, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
                    let {
                        projection: s
                    } = this.visualElement;
                    if (!s || !s.layout) return !1;
                    let r = (0, tb.L)(n, s.root, this.visualElement.getTransformPagePoint()),
                        a = (t = s.layout.layoutBox, {
                            x: tO(t.x, r.x),
                            y: tO(t.y, r.y)
                        });
                    if (i) {
                        let t = i((0, tm.pA)(a));
                        this.hasMutatedConstraints = !!t, t && (a = (0, tm.FY)(t))
                    }
                    return a
                }
                startAnimation(t) {
                    let {
                        drag: e,
                        dragMomentum: i,
                        dragElastic: n,
                        dragTransition: s,
                        dragSnapToOrigin: r,
                        onDragTransitionEnd: a
                    } = this.getProps(), o = this.constraints || {};
                    return Promise.all(tP(a => {
                        if (!tN(a, e, this.currentDirection)) return;
                        let l = o && o[a] || {};
                        r && (l = {
                            min: 0,
                            max: 0
                        });
                        let h = {
                            type: "inertia",
                            velocity: i ? t[a] : 0,
                            bounceStiffness: n ? 200 : 1e6,
                            bounceDamping: n ? 40 : 1e7,
                            timeConstant: 750,
                            restDelta: 1,
                            restSpeed: 10,
                            ...s,
                            ...l
                        };
                        return this.startAxisValueAnimation(a, h)
                    })).then(a)
                }
                startAxisValueAnimation(t, e) {
                    let i = this.getAxisMotionValue(t);
                    return (0, tA.g)(this.visualElement, t), i.start((0, th.f)(t, i, 0, e, this.visualElement, !1))
                }
                stopAnimation() {
                    tP(t => this.getAxisMotionValue(t).stop())
                }
                pauseAnimation() {
                    tP(t => this.getAxisMotionValue(t).animation ?.pause())
                }
                getAnimationState(t) {
                    return this.getAxisMotionValue(t).animation ?.state
                }
                getAxisMotionValue(t) {
                    let e = `_drag${t.toUpperCase()}`,
                        i = this.visualElement.getProps();
                    return i[e] || this.visualElement.getValue(t, (i.initial ? i.initial[t] : void 0) || 0)
                }
                snapToCursor(t) {
                    tP(e => {
                        let {
                            drag: i
                        } = this.getProps();
                        if (!tN(e, i, this.currentDirection)) return;
                        let {
                            projection: n
                        } = this.visualElement, s = this.getAxisMotionValue(e);
                        if (n && n.layout) {
                            let {
                                min: i,
                                max: r
                            } = n.layout.layoutBox[e];
                            s.set(t[e] - (0, to.k)(i, r, .5))
                        }
                    })
                }
                scalePositionWithinConstraints() {
                    if (!this.visualElement.current) return;
                    let {
                        drag: t,
                        dragConstraints: e
                    } = this.getProps(), {
                        projection: i
                    } = this.visualElement;
                    if (!F(e) || !i || !this.constraints) return;
                    this.stopAnimation();
                    let n = {
                        x: 0,
                        y: 0
                    };
                    tP(t => {
                        let e = this.getAxisMotionValue(t);
                        if (e && !1 !== this.constraints) {
                            let i = e.get();
                            n[t] = function(t, e) {
                                let i = .5,
                                    n = tf(t),
                                    s = tf(e);
                                return s > n ? i = (0, tL.q)(e.min, e.max - n, t.min) : n > s && (i = (0, tL.q)(t.min, t.max - s, e.min)), (0, tB.q)(0, 1, i)
                            }({
                                min: i,
                                max: i
                            }, this.constraints[t])
                        }
                    });
                    let {
                        transformTemplate: s
                    } = this.visualElement.getProps();
                    this.visualElement.current.style.transform = s ? s({}, "") : "none", i.root && i.root.updateScroll(), i.updateLayout(), this.resolveConstraints(), tP(e => {
                        if (!tN(e, t, null)) return;
                        let i = this.getAxisMotionValue(e),
                            {
                                min: s,
                                max: r
                            } = this.constraints[e];
                        i.set((0, to.k)(s, r, n[e]))
                    })
                }
                addListeners() {
                    if (!this.visualElement.current) return;
                    tW.set(this.visualElement, this);
                    let t = tp(this.visualElement.current, "pointerdown", t => {
                            let {
                                drag: e,
                                dragListener: i = !0
                            } = this.getProps();
                            e && i && this.start(t)
                        }),
                        e = () => {
                            let {
                                dragConstraints: t
                            } = this.getProps();
                            F(t) && t.current && (this.constraints = this.resolveRefConstraints())
                        },
                        {
                            projection: i
                        } = this.visualElement,
                        n = i.addEventListener("measure", e);
                    i && !i.layout && (i.root && i.root.updateScroll(), i.updateLayout()), ta.Gt.read(e);
                    let s = tu(window, "resize", () => this.scalePositionWithinConstraints()),
                        r = i.addEventListener("didUpdate", ({
                            delta: t,
                            hasLayoutChanged: e
                        }) => {
                            this.isDragging && e && (tP(e => {
                                let i = this.getAxisMotionValue(e);
                                i && (this.originPoint[e] += t[e].translate, i.set(i.get() + t[e].translate))
                            }), this.visualElement.render())
                        });
                    return () => {
                        s(), t(), n(), r && r()
                    }
                }
                getProps() {
                    let t = this.visualElement.getProps(),
                        {
                            drag: e = !1,
                            dragDirectionLock: i = !1,
                            dragPropagation: n = !1,
                            dragConstraints: s = !1,
                            dragElastic: r = .35,
                            dragMomentum: a = !0
                        } = t;
                    return { ...t,
                        drag: e,
                        dragDirectionLock: i,
                        dragPropagation: n,
                        dragConstraints: s,
                        dragElastic: r,
                        dragMomentum: a
                    }
                }
            }

            function tN(t, e, i) {
                return (!0 === e || e === t) && (null === i || i === t)
            }
            class tq extends J {
                constructor(t) {
                    super(t), this.removeGroupControls = tn.l, this.removeListeners = tn.l, this.controls = new t$(t)
                }
                mount() {
                    let {
                        dragControls: t
                    } = this.node.getProps();
                    t && (this.removeGroupControls = t.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || tn.l
                }
                unmount() {
                    this.removeGroupControls(), this.removeListeners()
                }
            }
            let tG = t => (e, i) => {
                t && ta.Gt.postRender(() => t(e, i))
            };
            class tX extends J {
                constructor() {
                    super(...arguments), this.removePointerDownListener = tn.l
                }
                onPointerDown(t) {
                    this.session = new tE(t, this.createPanHandlers(), {
                        transformPagePoint: this.node.getTransformPagePoint(),
                        contextWindow: tS(this.node)
                    })
                }
                createPanHandlers() {
                    let {
                        onPanSessionStart: t,
                        onPanStart: e,
                        onPan: i,
                        onPanEnd: n
                    } = this.node.getProps();
                    return {
                        onSessionStart: tG(t),
                        onStart: tG(e),
                        onMove: i,
                        onEnd: (t, e) => {
                            delete this.session, n && ta.Gt.postRender(() => n(t, e))
                        }
                    }
                }
                mount() {
                    this.removePointerDownListener = tp(this.node.current, "pointerdown", t => this.onPointerDown(t))
                }
                update() {
                    this.session && this.session.updateHandlers(this.createPanHandlers())
                }
                unmount() {
                    this.removePointerDownListener(), this.session && this.session.end()
                }
            }
            var tK = i(2954),
                tH = i(93245);
            let tY = {
                hasAnimatedSinceResize: !0,
                hasEverUpdated: !1
            };

            function tz(t, e) {
                return e.max === e.min ? 0 : t / (e.max - e.min) * 100
            }
            let tQ = {
                correct: (t, e) => {
                    if (!e.target) return t;
                    if ("string" == typeof t)
                        if (!tr.px.test(t)) return t;
                        else t = parseFloat(t);
                    let i = tz(t, e.target.x),
                        n = tz(t, e.target.y);
                    return `${i}% ${n}%`
                }
            };
            var tZ = i(51731),
                t_ = i(80160);
            let tJ = !1;
            class t0 extends n.Component {
                componentDidMount() {
                    let {
                        visualElement: t,
                        layoutGroup: e,
                        switchLayoutGroup: i,
                        layoutId: n
                    } = this.props, {
                        projection: s
                    } = t;
                    (0, t_.$)(t9), s && (e.group && e.group.add(s), i && i.register && n && i.register(s), tJ && s.root.didUpdate(), s.addEventListener("animationComplete", () => {
                        this.safeToRemove()
                    }), s.setOptions({ ...s.options,
                        onExitComplete: () => this.safeToRemove()
                    })), tY.hasEverUpdated = !0
                }
                getSnapshotBeforeUpdate(t) {
                    let {
                        layoutDependency: e,
                        visualElement: i,
                        drag: n,
                        isPresent: s
                    } = this.props, {
                        projection: r
                    } = i;
                    return r && (r.isPresent = s, tJ = !0, n || t.layoutDependency !== e || void 0 === e || t.isPresent !== s ? r.willUpdate() : this.safeToRemove(), t.isPresent !== s && (s ? r.promote() : r.relegate() || ta.Gt.postRender(() => {
                        let t = r.getStack();
                        t && t.members.length || this.safeToRemove()
                    }))), null
                }
                componentDidUpdate() {
                    let {
                        projection: t
                    } = this.props.visualElement;
                    t && (t.root.didUpdate(), tK.k.postRender(() => {
                        !t.currentAnimation && t.isLead() && this.safeToRemove()
                    }))
                }
                componentWillUnmount() {
                    let {
                        visualElement: t,
                        layoutGroup: e,
                        switchLayoutGroup: i
                    } = this.props, {
                        projection: n
                    } = t;
                    tJ = !0, n && (n.scheduleCheckAfterUnmount(), e && e.group && e.group.remove(n), i && i.deregister && i.deregister(n))
                }
                safeToRemove() {
                    let {
                        safeToRemove: t
                    } = this.props;
                    t && t()
                }
                render() {
                    return null
                }
            }

            function t1(t) {
                let [e, i] = (0, tH.xQ)(), s = (0, n.useContext)(h.L);
                return (0, l.jsx)(t0, { ...t,
                    layoutGroup: s,
                    switchLayoutGroup: (0, n.useContext)(I),
                    isPresent: e,
                    safeToRemove: i
                })
            }
            let t9 = {
                borderRadius: { ...tQ,
                    applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"]
                },
                borderTopLeftRadius: tQ,
                borderTopRightRadius: tQ,
                borderBottomLeftRadius: tQ,
                borderBottomRightRadius: tQ,
                boxShadow: {
                    correct: (t, {
                        treeScale: e,
                        projectionDelta: i
                    }) => {
                        let n = tZ.f.parse(t);
                        if (n.length > 5) return t;
                        let s = tZ.f.createTransformer(t),
                            r = +("number" != typeof n[0]),
                            a = i.x.scale * e.x,
                            o = i.y.scale * e.y;
                        n[0 + r] /= a, n[1 + r] /= o;
                        let l = (0, to.k)(a, o, .5);
                        return "number" == typeof n[2 + r] && (n[2 + r] /= l), "number" == typeof n[3 + r] && (n[3 + r] /= l), s(n)
                    }
                }
            };
            var t4 = i(6383),
                t5 = i(91138),
                t2 = i(2656),
                t3 = i(95030),
                t6 = i(42244),
                t7 = i(63633),
                t8 = i(49979),
                et = i(52923),
                ee = i(1193),
                ei = i(96263),
                en = i(25379);
            let es = (t, e) => t.depth - e.depth;
            class er {
                constructor() {
                    this.children = [], this.isDirty = !1
                }
                add(t) {
                    (0, en.Kq)(this.children, t), this.isDirty = !0
                }
                remove(t) {
                    (0, en.Ai)(this.children, t), this.isDirty = !0
                }
                forEach(t) {
                    this.isDirty && this.children.sort(es), this.isDirty = !1, this.children.forEach(t)
                }
            }
            var ea = i(82463);
            let eo = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"],
                el = eo.length,
                eh = t => "string" == typeof t ? parseFloat(t) : t,
                eu = t => "number" == typeof t || tr.px.test(t);

            function ed(t, e) {
                return void 0 !== t[e] ? t[e] : t.borderRadius
            }
            let ec = em(0, .5, ea.yT),
                ep = em(.5, .95, tn.l);

            function em(t, e, i) {
                return n => n < t ? 0 : n > e ? 1 : i((0, tL.q)(t, e, n))
            }

            function ef(t, e) {
                t.min = e.min, t.max = e.max
            }

            function ev(t, e) {
                ef(t.x, e.x), ef(t.y, e.y)
            }

            function eg(t, e) {
                t.translate = e.translate, t.scale = e.scale, t.originPoint = e.originPoint, t.origin = e.origin
            }
            var ey = i(58356);

            function ex(t, e, i, n, s) {
                return t -= e, t = (0, ey.hq)(t, 1 / i, n), void 0 !== s && (t = (0, ey.hq)(t, 1 / s, n)), t
            }

            function ew(t, e, [i, n, s], r, a) {
                ! function(t, e = 0, i = 1, n = .5, s, r = t, a = t) {
                    if (tr.KN.test(e) && (e = parseFloat(e), e = (0, to.k)(a.min, a.max, e / 100) - a.min), "number" != typeof e) return;
                    let o = (0, to.k)(r.min, r.max, n);
                    t === r && (o -= e), t.min = ex(t.min, e, i, o, s), t.max = ex(t.max, e, i, o, s)
                }(t, e[i], e[n], e[s], e.scale, r, a)
            }
            let eT = ["x", "scaleX", "originX"],
                eP = ["y", "scaleY", "originY"];

            function eb(t, e, i, n) {
                ew(t.x, e, eT, i ? i.x : void 0, n ? n.x : void 0), ew(t.y, e, eP, i ? i.y : void 0, n ? n.y : void 0)
            }

            function eS(t) {
                return 0 === t.translate && 1 === t.scale
            }

            function eA(t) {
                return eS(t.x) && eS(t.y)
            }

            function eV(t, e) {
                return t.min === e.min && t.max === e.max
            }

            function eM(t, e) {
                return Math.round(t.min) === Math.round(e.min) && Math.round(t.max) === Math.round(e.max)
            }

            function ek(t, e) {
                return eM(t.x, e.x) && eM(t.y, e.y)
            }

            function eE(t) {
                return tf(t.x) / tf(t.y)
            }

            function eD(t, e) {
                return t.translate === e.translate && t.scale === e.scale && t.originPoint === e.originPoint
            }
            class eC {
                constructor() {
                    this.members = []
                }
                add(t) {
                    (0, en.Kq)(this.members, t), t.scheduleRender()
                }
                remove(t) {
                    if ((0, en.Ai)(this.members, t), t === this.prevLead && (this.prevLead = void 0), t === this.lead) {
                        let t = this.members[this.members.length - 1];
                        t && this.promote(t)
                    }
                }
                relegate(t) {
                    let e, i = this.members.findIndex(e => t === e);
                    if (0 === i) return !1;
                    for (let t = i; t >= 0; t--) {
                        let i = this.members[t];
                        if (!1 !== i.isPresent) {
                            e = i;
                            break
                        }
                    }
                    return !!e && (this.promote(e), !0)
                }
                promote(t, e) {
                    let i = this.lead;
                    if (t !== i && (this.prevLead = i, this.lead = t, t.show(), i)) {
                        i.instance && i.scheduleRender(), t.scheduleRender(), t.resumeFrom = i, e && (t.resumeFrom.preserveOpacity = !0), i.snapshot && (t.snapshot = i.snapshot, t.snapshot.latestValues = i.animationValues || i.latestValues), t.root && t.root.isUpdating && (t.isLayoutDirty = !0);
                        let {
                            crossfade: n
                        } = t.options;
                        !1 === n && i.hide()
                    }
                }
                exitAnimationComplete() {
                    this.members.forEach(t => {
                        let {
                            options: e,
                            resumingFrom: i
                        } = t;
                        e.onExitComplete && e.onExitComplete(), i && i.options.onExitComplete && i.options.onExitComplete()
                    })
                }
                scheduleRender() {
                    this.members.forEach(t => {
                        t.instance && t.scheduleRender(!1)
                    })
                }
                removeLeadSnapshot() {
                    this.lead && this.lead.snapshot && (this.lead.snapshot = void 0)
                }
            }
            var eR = i(84507);
            let ej = {
                    nodes: 0,
                    calculatedTargetDeltas: 0,
                    calculatedProjections: 0
                },
                eL = ["", "X", "Y", "Z"],
                eB = 0;

            function eF(t, e, i, n) {
                let {
                    latestValues: s
                } = e;
                s[t] && (i[t] = s[t], e.setStaticValue(t, 0), n && (n[t] = 0))
            }

            function eO({
                attachResizeListener: t,
                defaultParent: e,
                measureScroll: i,
                checkIsScrollRoot: n,
                resetTransform: s
            }) {
                return class {
                    constructor(t = {}, i = e ?.()) {
                        this.id = eB++, this.animationId = 0, this.animationCommitId = 0, this.children = new Set, this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = {
                            x: 1,
                            y: 1
                        }, this.eventHandlers = new Map, this.hasTreeAnimated = !1, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
                            this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots())
                        }, this.updateProjection = () => {
                            this.projectionUpdateScheduled = !1, t4.Q.value && (ej.nodes = ej.calculatedTargetDeltas = ej.calculatedProjections = 0), this.nodes.forEach(eW), this.nodes.forEach(eH), this.nodes.forEach(eY), this.nodes.forEach(e$), t4.Q.addProjectionMetrics && t4.Q.addProjectionMetrics(ej)
                        }, this.resolvedRelativeTargetAt = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = new Map, this.latestValues = t, this.root = i ? i.root || i : this, this.path = i ? [...i.path, i] : [], this.parent = i, this.depth = i ? i.depth + 1 : 0;
                        for (let t = 0; t < this.path.length; t++) this.path[t].shouldResetTransform = !0;
                        this.root === this && (this.nodes = new er)
                    }
                    addEventListener(t, e) {
                        return this.eventHandlers.has(t) || this.eventHandlers.set(t, new et.v), this.eventHandlers.get(t).add(e)
                    }
                    notifyListeners(t, ...e) {
                        let i = this.eventHandlers.get(t);
                        i && i.notify(...e)
                    }
                    hasListeners(t) {
                        return this.eventHandlers.has(t)
                    }
                    mount(e) {
                        if (this.instance) return;
                        this.isSVG = (0, t5.x)(e) && !(0, t2.h)(e), this.instance = e;
                        let {
                            layoutId: i,
                            layout: n,
                            visualElement: s
                        } = this.options;
                        if (s && !s.current && s.mount(e), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (n || i) && (this.isLayoutDirty = !0), t) {
                            let i, n = 0,
                                s = () => this.root.updateBlockedByResize = !1;
                            ta.Gt.read(() => {
                                n = window.innerWidth
                            }), t(e, () => {
                                let t = window.innerWidth;
                                t !== n && (n = t, this.root.updateBlockedByResize = !0, i && i(), i = function(t, e) {
                                    let i = t6.k.now(),
                                        n = ({
                                            timestamp: e
                                        }) => {
                                            let s = e - i;
                                            s >= 250 && ((0, ta.WG)(n), t(s - 250))
                                        };
                                    return ta.Gt.setup(n, !0), () => (0, ta.WG)(n)
                                }(s, 250), tY.hasAnimatedSinceResize && (tY.hasAnimatedSinceResize = !1, this.nodes.forEach(eK)))
                            })
                        }
                        i && this.root.registerSharedNode(i, this), !1 !== this.options.animate && s && (i || n) && this.addEventListener("didUpdate", ({
                            delta: t,
                            hasLayoutChanged: e,
                            hasRelativeLayoutChanged: i,
                            layout: n
                        }) => {
                            if (this.isTreeAnimationBlocked()) {
                                this.target = void 0, this.relativeTarget = void 0;
                                return
                            }
                            let r = this.options.transition || s.getDefaultTransition() || e0,
                                {
                                    onLayoutAnimationStart: a,
                                    onLayoutAnimationComplete: o
                                } = s.getProps(),
                                l = !this.targetLayout || !ek(this.targetLayout, n),
                                h = !e && i;
                            if (this.options.layoutRoot || this.resumeFrom || h || e && (l || !this.currentAnimation)) {
                                this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
                                let e = { ...(0, t3.r)(r, "layout"),
                                    onPlay: a,
                                    onComplete: o
                                };
                                (s.shouldReduceMotion || this.options.layoutRoot) && (e.delay = 0, e.type = !1), this.startAnimation(e), this.setAnimationOrigin(t, h)
                            } else e || eK(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
                            this.targetLayout = n
                        })
                    }
                    unmount() {
                        this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
                        let t = this.getStack();
                        t && t.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), (0, ta.WG)(this.updateProjection)
                    }
                    blockUpdate() {
                        this.updateManuallyBlocked = !0
                    }
                    unblockUpdate() {
                        this.updateManuallyBlocked = !1
                    }
                    isUpdateBlocked() {
                        return this.updateManuallyBlocked || this.updateBlockedByResize
                    }
                    isTreeAnimationBlocked() {
                        return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1
                    }
                    startUpdate() {
                        !this.isUpdateBlocked() && (this.isUpdating = !0, this.nodes && this.nodes.forEach(ez), this.animationId++)
                    }
                    getTransformTemplate() {
                        let {
                            visualElement: t
                        } = this.options;
                        return t && t.getProps().transformTemplate
                    }
                    willUpdate(t = !0) {
                        if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
                            this.options.onExitComplete && this.options.onExitComplete();
                            return
                        }
                        if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && function t(e) {
                                if (e.hasCheckedOptimisedAppear = !0, e.root === e) return;
                                let {
                                    visualElement: i
                                } = e.options;
                                if (!i) return;
                                let n = (0, ei.P)(i);
                                if (window.MotionHasOptimisedAnimation(n, "transform")) {
                                    let {
                                        layout: t,
                                        layoutId: i
                                    } = e.options;
                                    window.MotionCancelOptimisedAnimation(n, "transform", ta.Gt, !(t || i))
                                }
                                let {
                                    parent: s
                                } = e;
                                s && !s.hasCheckedOptimisedAppear && t(s)
                            }(this), this.root.isUpdating || this.root.startUpdate(), this.isLayoutDirty) return;
                        this.isLayoutDirty = !0;
                        for (let t = 0; t < this.path.length; t++) {
                            let e = this.path[t];
                            e.shouldResetTransform = !0, e.updateScroll("snapshot"), e.options.layoutRoot && e.willUpdate(!1)
                        }
                        let {
                            layoutId: e,
                            layout: i
                        } = this.options;
                        if (void 0 === e && !i) return;
                        let n = this.getTransformTemplate();
                        this.prevTransformTemplateValue = n ? n(this.latestValues, "") : void 0, this.updateSnapshot(), t && this.notifyListeners("willUpdate")
                    }
                    update() {
                        if (this.updateScheduled = !1, this.isUpdateBlocked()) {
                            this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(eq);
                            return
                        }
                        if (this.animationId <= this.animationCommitId) return void this.nodes.forEach(eG);
                        this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(eX), this.nodes.forEach(eI), this.nodes.forEach(eU)) : this.nodes.forEach(eG), this.clearAllSnapshots();
                        let t = t6.k.now();
                        ta.uv.delta = (0, tB.q)(0, 1e3 / 60, t - ta.uv.timestamp), ta.uv.timestamp = t, ta.uv.isProcessing = !0, ta.PP.update.process(ta.uv), ta.PP.preRender.process(ta.uv), ta.PP.render.process(ta.uv), ta.uv.isProcessing = !1
                    }
                    didUpdate() {
                        this.updateScheduled || (this.updateScheduled = !0, tK.k.read(this.scheduleUpdate))
                    }
                    clearAllSnapshots() {
                        this.nodes.forEach(eN), this.sharedNodes.forEach(eQ)
                    }
                    scheduleUpdateProjection() {
                        this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, ta.Gt.preRender(this.updateProjection, !1, !0))
                    }
                    scheduleCheckAfterUnmount() {
                        ta.Gt.postRender(() => {
                            this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed()
                        })
                    }
                    updateSnapshot() {
                        !this.snapshot && this.instance && (this.snapshot = this.measure(), !this.snapshot || tf(this.snapshot.measuredBox.x) || tf(this.snapshot.measuredBox.y) || (this.snapshot = void 0))
                    }
                    updateLayout() {
                        if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)) return;
                        if (this.resumeFrom && !this.resumeFrom.instance)
                            for (let t = 0; t < this.path.length; t++) this.path[t].updateScroll();
                        let t = this.layout;
                        this.layout = this.measure(!1), this.layoutCorrected = (0, tT.ge)(), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
                        let {
                            visualElement: e
                        } = this.options;
                        e && e.notify("LayoutMeasure", this.layout.layoutBox, t ? t.layoutBox : void 0)
                    }
                    updateScroll(t = "measure") {
                        let e = !!(this.options.layoutScroll && this.instance);
                        if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === t && (e = !1), e && this.instance) {
                            let e = n(this.instance);
                            this.scroll = {
                                animationId: this.root.animationId,
                                phase: t,
                                isRoot: e,
                                offset: i(this.instance),
                                wasRoot: this.scroll ? this.scroll.isRoot : e
                            }
                        }
                    }
                    resetTransform() {
                        if (!s) return;
                        let t = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout,
                            e = this.projectionDelta && !eA(this.projectionDelta),
                            i = this.getTransformTemplate(),
                            n = i ? i(this.latestValues, "") : void 0,
                            r = n !== this.prevTransformTemplateValue;
                        t && this.instance && (e || (0, eR.HD)(this.latestValues) || r) && (s(this.instance, n), this.shouldResetTransform = !1, this.scheduleRender())
                    }
                    measure(t = !0) {
                        var e;
                        let i = this.measurePageBox(),
                            n = this.removeElementScroll(i);
                        return t && (n = this.removeTransform(n)), e4((e = n).x), e4(e.y), {
                            animationId: this.root.animationId,
                            measuredBox: i,
                            layoutBox: n,
                            latestValues: {},
                            source: this.id
                        }
                    }
                    measurePageBox() {
                        let {
                            visualElement: t
                        } = this.options;
                        if (!t) return (0, tT.ge)();
                        let e = t.measureViewportBox();
                        if (!(this.scroll ?.wasRoot || this.path.some(e2))) {
                            let {
                                scroll: t
                            } = this.root;
                            t && ((0, ey.Ql)(e.x, t.offset.x), (0, ey.Ql)(e.y, t.offset.y))
                        }
                        return e
                    }
                    removeElementScroll(t) {
                        let e = (0, tT.ge)();
                        if (ev(e, t), this.scroll ?.wasRoot) return e;
                        for (let i = 0; i < this.path.length; i++) {
                            let n = this.path[i],
                                {
                                    scroll: s,
                                    options: r
                                } = n;
                            n !== this.root && s && r.layoutScroll && (s.wasRoot && ev(e, t), (0, ey.Ql)(e.x, s.offset.x), (0, ey.Ql)(e.y, s.offset.y))
                        }
                        return e
                    }
                    applyTransform(t, e = !1) {
                        let i = (0, tT.ge)();
                        ev(i, t);
                        for (let t = 0; t < this.path.length; t++) {
                            let n = this.path[t];
                            !e && n.options.layoutScroll && n.scroll && n !== n.root && (0, ey.Ww)(i, {
                                x: -n.scroll.offset.x,
                                y: -n.scroll.offset.y
                            }), (0, eR.HD)(n.latestValues) && (0, ey.Ww)(i, n.latestValues)
                        }
                        return (0, eR.HD)(this.latestValues) && (0, ey.Ww)(i, this.latestValues), i
                    }
                    removeTransform(t) {
                        let e = (0, tT.ge)();
                        ev(e, t);
                        for (let t = 0; t < this.path.length; t++) {
                            let i = this.path[t];
                            if (!i.instance || !(0, eR.HD)(i.latestValues)) continue;
                            (0, eR.vk)(i.latestValues) && i.updateSnapshot();
                            let n = (0, tT.ge)();
                            ev(n, i.measurePageBox()), eb(e, i.latestValues, i.snapshot ? i.snapshot.layoutBox : void 0, n)
                        }
                        return (0, eR.HD)(this.latestValues) && eb(e, this.latestValues), e
                    }
                    setTargetDelta(t) {
                        this.targetDelta = t, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0
                    }
                    setOptions(t) {
                        this.options = { ...this.options,
                            ...t,
                            crossfade: void 0 === t.crossfade || t.crossfade
                        }
                    }
                    clearMeasurements() {
                        this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1
                    }
                    forceRelativeParentToResolveTarget() {
                        this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== ta.uv.timestamp && this.relativeParent.resolveTargetDelta(!0)
                    }
                    resolveTargetDelta(t = !1) {
                        let e = this.getLead();
                        this.isProjectionDirty || (this.isProjectionDirty = e.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = e.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = e.isSharedProjectionDirty);
                        let i = !!this.resumingFrom || this !== e;
                        if (!(t || i && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent ?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize)) return;
                        let {
                            layout: n,
                            layoutId: s
                        } = this.options;
                        if (this.layout && (n || s)) {
                            if (this.resolvedRelativeTargetAt = ta.uv.timestamp, !this.targetDelta && !this.relativeTarget) {
                                let t = this.getClosestProjectingParent();
                                t && t.layout && 1 !== this.animationProgress ? (this.relativeParent = t, this.forceRelativeParentToResolveTarget(), this.relativeTarget = (0, tT.ge)(), this.relativeTargetOrigin = (0, tT.ge)(), tw(this.relativeTargetOrigin, this.layout.layoutBox, t.layout.layoutBox), ev(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
                            }
                            if (this.relativeTarget || this.targetDelta) {
                                if (this.target || (this.target = (0, tT.ge)(), this.targetWithTransforms = (0, tT.ge)()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target) {
                                    var r, a, o;
                                    this.forceRelativeParentToResolveTarget(), r = this.target, a = this.relativeTarget, o = this.relativeParent.target, ty(r.x, a.x, o.x), ty(r.y, a.y, o.y)
                                } else this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : ev(this.target, this.layout.layoutBox), (0, ey.o4)(this.target, this.targetDelta)) : ev(this.target, this.layout.layoutBox);
                                if (this.attemptToResolveRelativeTarget) {
                                    this.attemptToResolveRelativeTarget = !1;
                                    let t = this.getClosestProjectingParent();
                                    t && !!t.resumingFrom == !!this.resumingFrom && !t.options.layoutScroll && t.target && 1 !== this.animationProgress ? (this.relativeParent = t, this.forceRelativeParentToResolveTarget(), this.relativeTarget = (0, tT.ge)(), this.relativeTargetOrigin = (0, tT.ge)(), tw(this.relativeTargetOrigin, this.target, t.target), ev(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
                                }
                                t4.Q.value && ej.calculatedTargetDeltas++
                            }
                        }
                    }
                    getClosestProjectingParent() {
                        if (!(!this.parent || (0, eR.vk)(this.parent.latestValues) || (0, eR.vF)(this.parent.latestValues)))
                            if (this.parent.isProjecting()) return this.parent;
                            else return this.parent.getClosestProjectingParent()
                    }
                    isProjecting() {
                        return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout)
                    }
                    calcProjection() {
                        let t = this.getLead(),
                            e = !!this.resumingFrom || this !== t,
                            i = !0;
                        if ((this.isProjectionDirty || this.parent ?.isProjectionDirty) && (i = !1), e && (this.isSharedProjectionDirty || this.isTransformDirty) && (i = !1), this.resolvedRelativeTargetAt === ta.uv.timestamp && (i = !1), i) return;
                        let {
                            layout: n,
                            layoutId: s
                        } = this.options;
                        if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(n || s)) return;
                        ev(this.layoutCorrected, this.layout.layoutBox);
                        let r = this.treeScale.x,
                            a = this.treeScale.y;
                        (0, ey.OU)(this.layoutCorrected, this.treeScale, this.path, e), t.layout && !t.target && (1 !== this.treeScale.x || 1 !== this.treeScale.y) && (t.target = t.layout.layoutBox, t.targetWithTransforms = (0, tT.ge)());
                        let {
                            target: o
                        } = t;
                        if (!o) {
                            this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
                            return
                        }
                        this.projectionDelta && this.prevProjectionDelta ? (eg(this.prevProjectionDelta.x, this.projectionDelta.x), eg(this.prevProjectionDelta.y, this.projectionDelta.y)) : this.createProjectionDeltas(), tg(this.projectionDelta, this.layoutCorrected, o, this.latestValues), this.treeScale.x === r && this.treeScale.y === a && eD(this.projectionDelta.x, this.prevProjectionDelta.x) && eD(this.projectionDelta.y, this.prevProjectionDelta.y) || (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", o)), t4.Q.value && ej.calculatedProjections++
                    }
                    hide() {
                        this.isVisible = !1
                    }
                    show() {
                        this.isVisible = !0
                    }
                    scheduleRender(t = !0) {
                        if (this.options.visualElement ?.scheduleRender(), t) {
                            let t = this.getStack();
                            t && t.scheduleRender()
                        }
                        this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0)
                    }
                    createProjectionDeltas() {
                        this.prevProjectionDelta = (0, tT.xU)(), this.projectionDelta = (0, tT.xU)(), this.projectionDeltaWithTransform = (0, tT.xU)()
                    }
                    setAnimationOrigin(t, e = !1) {
                        let i, n = this.snapshot,
                            s = n ? n.latestValues : {},
                            r = { ...this.latestValues
                            },
                            a = (0, tT.xU)();
                        this.relativeParent && this.relativeParent.options.layoutRoot || (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !e;
                        let o = (0, tT.ge)(),
                            l = (n ? n.source : void 0) !== (this.layout ? this.layout.source : void 0),
                            h = this.getStack(),
                            u = !h || h.members.length <= 1,
                            d = !!(l && !u && !0 === this.options.crossfade && !this.path.some(eJ));
                        this.animationProgress = 0, this.mixTargetDelta = e => {
                            let n = e / 1e3;
                            if (eZ(a.x, t.x, n), eZ(a.y, t.y, n), this.setTargetDelta(a), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout) {
                                var h, c, p, m, f, v;
                                tw(o, this.layout.layoutBox, this.relativeParent.layout.layoutBox), p = this.relativeTarget, m = this.relativeTargetOrigin, f = o, v = n, e_(p.x, m.x, f.x, v), e_(p.y, m.y, f.y, v), i && (h = this.relativeTarget, c = i, eV(h.x, c.x) && eV(h.y, c.y)) && (this.isProjectionDirty = !1), i || (i = (0, tT.ge)()), ev(i, this.relativeTarget)
                            }
                            l && (this.animationValues = r, function(t, e, i, n, s, r) {
                                s ? (t.opacity = (0, to.k)(0, i.opacity ?? 1, ec(n)), t.opacityExit = (0, to.k)(e.opacity ?? 1, 0, ep(n))) : r && (t.opacity = (0, to.k)(e.opacity ?? 1, i.opacity ?? 1, n));
                                for (let s = 0; s < el; s++) {
                                    let r = `border${eo[s]}Radius`,
                                        a = ed(e, r),
                                        o = ed(i, r);
                                    (void 0 !== a || void 0 !== o) && (a || (a = 0), o || (o = 0), 0 === a || 0 === o || eu(a) === eu(o) ? (t[r] = Math.max((0, to.k)(eh(a), eh(o), n), 0), (tr.KN.test(o) || tr.KN.test(a)) && (t[r] += "%")) : t[r] = o)
                                }(e.rotate || i.rotate) && (t.rotate = (0, to.k)(e.rotate || 0, i.rotate || 0, n))
                            }(r, s, this.latestValues, n, d, u)), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = n
                        }, this.mixTargetDelta(1e3 * !!this.options.layoutRoot)
                    }
                    startAnimation(t) {
                        this.notifyListeners("animationStart"), this.currentAnimation ?.stop(), this.resumingFrom ?.currentAnimation ?.stop(), this.pendingAnimation && ((0, ta.WG)(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = ta.Gt.update(() => {
                            tY.hasAnimatedSinceResize = !0, t7.q.layout++, this.motionValue || (this.motionValue = (0, t8.OQ)(0)), this.currentAnimation = (0, ee.z)(this.motionValue, [0, 1e3], { ...t,
                                velocity: 0,
                                isSync: !0,
                                onUpdate: e => {
                                    this.mixTargetDelta(e), t.onUpdate && t.onUpdate(e)
                                },
                                onStop: () => {
                                    t7.q.layout--
                                },
                                onComplete: () => {
                                    t7.q.layout--, t.onComplete && t.onComplete(), this.completeAnimation()
                                }
                            }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0
                        })
                    }
                    completeAnimation() {
                        this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
                        let t = this.getStack();
                        t && t.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete")
                    }
                    finishAnimation() {
                        this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(1e3), this.currentAnimation.stop()), this.completeAnimation()
                    }
                    applyTransformsToTarget() {
                        let t = this.getLead(),
                            {
                                targetWithTransforms: e,
                                target: i,
                                layout: n,
                                latestValues: s
                            } = t;
                        if (e && i && n) {
                            if (this !== t && this.layout && n && e5(this.options.animationType, this.layout.layoutBox, n.layoutBox)) {
                                i = this.target || (0, tT.ge)();
                                let e = tf(this.layout.layoutBox.x);
                                i.x.min = t.target.x.min, i.x.max = i.x.min + e;
                                let n = tf(this.layout.layoutBox.y);
                                i.y.min = t.target.y.min, i.y.max = i.y.min + n
                            }
                            ev(e, i), (0, ey.Ww)(e, s), tg(this.projectionDeltaWithTransform, this.layoutCorrected, e, s)
                        }
                    }
                    registerSharedNode(t, e) {
                        this.sharedNodes.has(t) || this.sharedNodes.set(t, new eC), this.sharedNodes.get(t).add(e);
                        let i = e.options.initialPromotionConfig;
                        e.promote({
                            transition: i ? i.transition : void 0,
                            preserveFollowOpacity: i && i.shouldPreserveFollowOpacity ? i.shouldPreserveFollowOpacity(e) : void 0
                        })
                    }
                    isLead() {
                        let t = this.getStack();
                        return !t || t.lead === this
                    }
                    getLead() {
                        let {
                            layoutId: t
                        } = this.options;
                        return t && this.getStack() ?.lead || this
                    }
                    getPrevLead() {
                        let {
                            layoutId: t
                        } = this.options;
                        return t ? this.getStack() ?.prevLead : void 0
                    }
                    getStack() {
                        let {
                            layoutId: t
                        } = this.options;
                        if (t) return this.root.sharedNodes.get(t)
                    }
                    promote({
                        needsReset: t,
                        transition: e,
                        preserveFollowOpacity: i
                    } = {}) {
                        let n = this.getStack();
                        n && n.promote(this, i), t && (this.projectionDelta = void 0, this.needsReset = !0), e && this.setOptions({
                            transition: e
                        })
                    }
                    relegate() {
                        let t = this.getStack();
                        return !!t && t.relegate(this)
                    }
                    resetSkewAndRotation() {
                        let {
                            visualElement: t
                        } = this.options;
                        if (!t) return;
                        let e = !1,
                            {
                                latestValues: i
                            } = t;
                        if ((i.z || i.rotate || i.rotateX || i.rotateY || i.rotateZ || i.skewX || i.skewY) && (e = !0), !e) return;
                        let n = {};
                        i.z && eF("z", t, n, this.animationValues);
                        for (let e = 0; e < eL.length; e++) eF(`rotate${eL[e]}`, t, n, this.animationValues), eF(`skew${eL[e]}`, t, n, this.animationValues);
                        for (let e in t.render(), n) t.setStaticValue(e, n[e]), this.animationValues && (this.animationValues[e] = n[e]);
                        t.scheduleRender()
                    }
                    applyProjectionStyles(t, e) {
                        if (!this.instance || this.isSVG) return;
                        if (!this.isVisible) {
                            t.visibility = "hidden";
                            return
                        }
                        let i = this.getTransformTemplate();
                        if (this.needsReset) {
                            this.needsReset = !1, t.visibility = "", t.opacity = "", t.pointerEvents = E(e ?.pointerEvents) || "", t.transform = i ? i(this.latestValues, "") : "none";
                            return
                        }
                        let n = this.getLead();
                        if (!this.projectionDelta || !this.layout || !n.target) {
                            this.options.layoutId && (t.opacity = void 0 !== this.latestValues.opacity ? this.latestValues.opacity : 1, t.pointerEvents = E(e ?.pointerEvents) || ""), this.hasProjected && !(0, eR.HD)(this.latestValues) && (t.transform = i ? i({}, "") : "none", this.hasProjected = !1);
                            return
                        }
                        t.visibility = "";
                        let s = n.animationValues || n.latestValues;
                        this.applyTransformsToTarget();
                        let r = function(t, e, i) {
                            let n = "",
                                s = t.x.translate / e.x,
                                r = t.y.translate / e.y,
                                a = i ?.z || 0;
                            if ((s || r || a) && (n = `translate3d(${s}px, ${r}px, ${a}px) `), (1 !== e.x || 1 !== e.y) && (n += `scale(${1/e.x}, ${1/e.y}) `), i) {
                                let {
                                    transformPerspective: t,
                                    rotate: e,
                                    rotateX: s,
                                    rotateY: r,
                                    skewX: a,
                                    skewY: o
                                } = i;
                                t && (n = `perspective(${t}px) ${n}`), e && (n += `rotate(${e}deg) `), s && (n += `rotateX(${s}deg) `), r && (n += `rotateY(${r}deg) `), a && (n += `skewX(${a}deg) `), o && (n += `skewY(${o}deg) `)
                            }
                            let o = t.x.scale * e.x,
                                l = t.y.scale * e.y;
                            return (1 !== o || 1 !== l) && (n += `scale(${o}, ${l})`), n || "none"
                        }(this.projectionDeltaWithTransform, this.treeScale, s);
                        i && (r = i(s, r)), t.transform = r;
                        let {
                            x: a,
                            y: o
                        } = this.projectionDelta;
                        for (let e in t.transformOrigin = `${100*a.origin}% ${100*o.origin}% 0`, n.animationValues ? t.opacity = n === this ? s.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : s.opacityExit : t.opacity = n === this ? void 0 !== s.opacity ? s.opacity : "" : void 0 !== s.opacityExit ? s.opacityExit : 0, t_.H) {
                            if (void 0 === s[e]) continue;
                            let {
                                correct: i,
                                applyTo: a,
                                isCSSVariable: o
                            } = t_.H[e], l = "none" === r ? s[e] : i(s[e], n);
                            if (a) {
                                let e = a.length;
                                for (let i = 0; i < e; i++) t[a[i]] = l
                            } else o ? this.options.visualElement.renderState.vars[e] = l : t[e] = l
                        }
                        this.options.layoutId && (t.pointerEvents = n === this ? E(e ?.pointerEvents) || "" : "none")
                    }
                    clearSnapshot() {
                        this.resumeFrom = this.snapshot = void 0
                    }
                    resetTree() {
                        this.root.nodes.forEach(t => t.currentAnimation ?.stop()), this.root.nodes.forEach(eq), this.root.sharedNodes.clear()
                    }
                }
            }

            function eI(t) {
                t.updateLayout()
            }

            function eU(t) {
                let e = t.resumeFrom ?.snapshot || t.snapshot;
                if (t.isLead() && t.layout && e && t.hasListeners("didUpdate")) {
                    let {
                        layoutBox: i,
                        measuredBox: n
                    } = t.layout, {
                        animationType: s
                    } = t.options, r = e.source !== t.layout.source;
                    "size" === s ? tP(t => {
                        let n = r ? e.measuredBox[t] : e.layoutBox[t],
                            s = tf(n);
                        n.min = i[t].min, n.max = n.min + s
                    }) : e5(s, e.layoutBox, i) && tP(n => {
                        let s = r ? e.measuredBox[n] : e.layoutBox[n],
                            a = tf(i[n]);
                        s.max = s.min + a, t.relativeTarget && !t.currentAnimation && (t.isProjectionDirty = !0, t.relativeTarget[n].max = t.relativeTarget[n].min + a)
                    });
                    let a = (0, tT.xU)();
                    tg(a, i, e.layoutBox);
                    let o = (0, tT.xU)();
                    r ? tg(o, t.applyTransform(n, !0), e.measuredBox) : tg(o, i, e.layoutBox);
                    let l = !eA(a),
                        h = !1;
                    if (!t.resumeFrom) {
                        let n = t.getClosestProjectingParent();
                        if (n && !n.resumeFrom) {
                            let {
                                snapshot: s,
                                layout: r
                            } = n;
                            if (s && r) {
                                let a = (0, tT.ge)();
                                tw(a, e.layoutBox, s.layoutBox);
                                let o = (0, tT.ge)();
                                tw(o, i, r.layoutBox), ek(a, o) || (h = !0), n.options.layoutRoot && (t.relativeTarget = o, t.relativeTargetOrigin = a, t.relativeParent = n)
                            }
                        }
                    }
                    t.notifyListeners("didUpdate", {
                        layout: i,
                        snapshot: e,
                        delta: o,
                        layoutDelta: a,
                        hasLayoutChanged: l,
                        hasRelativeLayoutChanged: h
                    })
                } else if (t.isLead()) {
                    let {
                        onExitComplete: e
                    } = t.options;
                    e && e()
                }
                t.options.transition = void 0
            }

            function eW(t) {
                t4.Q.value && ej.nodes++, t.parent && (t.isProjecting() || (t.isProjectionDirty = t.parent.isProjectionDirty), t.isSharedProjectionDirty || (t.isSharedProjectionDirty = !!(t.isProjectionDirty || t.parent.isProjectionDirty || t.parent.isSharedProjectionDirty)), t.isTransformDirty || (t.isTransformDirty = t.parent.isTransformDirty))
            }

            function e$(t) {
                t.isProjectionDirty = t.isSharedProjectionDirty = t.isTransformDirty = !1
            }

            function eN(t) {
                t.clearSnapshot()
            }

            function eq(t) {
                t.clearMeasurements()
            }

            function eG(t) {
                t.isLayoutDirty = !1
            }

            function eX(t) {
                let {
                    visualElement: e
                } = t.options;
                e && e.getProps().onBeforeLayoutMeasure && e.notify("BeforeLayoutMeasure"), t.resetTransform()
            }

            function eK(t) {
                t.finishAnimation(), t.targetDelta = t.relativeTarget = t.target = void 0, t.isProjectionDirty = !0
            }

            function eH(t) {
                t.resolveTargetDelta()
            }

            function eY(t) {
                t.calcProjection()
            }

            function ez(t) {
                t.resetSkewAndRotation()
            }

            function eQ(t) {
                t.removeLeadSnapshot()
            }

            function eZ(t, e, i) {
                t.translate = (0, to.k)(e.translate, 0, i), t.scale = (0, to.k)(e.scale, 1, i), t.origin = e.origin, t.originPoint = e.originPoint
            }

            function e_(t, e, i, n) {
                t.min = (0, to.k)(e.min, i.min, n), t.max = (0, to.k)(e.max, i.max, n)
            }

            function eJ(t) {
                return t.animationValues && void 0 !== t.animationValues.opacityExit
            }
            let e0 = {
                    duration: .45,
                    ease: [.4, 0, .1, 1]
                },
                e1 = t => "undefined" != typeof navigator && navigator.userAgent && navigator.userAgent.toLowerCase().includes(t),
                e9 = e1("applewebkit/") && !e1("chrome/") ? Math.round : tn.l;

            function e4(t) {
                t.min = e9(t.min), t.max = e9(t.max)
            }

            function e5(t, e, i) {
                return "position" === t || "preserve-aspect" === t && !(.2 >= Math.abs(eE(e) - eE(i)))
            }

            function e2(t) {
                return t !== t.root && t.scroll ?.wasRoot
            }
            let e3 = eO({
                    attachResizeListener: (t, e) => tu(t, "resize", e),
                    measureScroll: () => ({
                        x: document.documentElement.scrollLeft || document.body.scrollLeft,
                        y: document.documentElement.scrollTop || document.body.scrollTop
                    }),
                    checkIsScrollRoot: () => !0
                }),
                e6 = {
                    current: void 0
                },
                e7 = eO({
                    measureScroll: t => ({
                        x: t.scrollLeft,
                        y: t.scrollTop
                    }),
                    defaultParent: () => {
                        if (!e6.current) {
                            let t = new e3({});
                            t.mount(window), t.setOptions({
                                layoutScroll: !0
                            }), e6.current = t
                        }
                        return e6.current
                    },
                    resetTransform: (t, e) => {
                        t.style.transform = void 0 !== e ? e : "none"
                    },
                    checkIsScrollRoot: t => "fixed" === window.getComputedStyle(t).position
                });
            var e8 = i(17493);

            function it(t, e) {
                let i = (0, e8.K)(t),
                    n = new AbortController;
                return [i, {
                    passive: !0,
                    ...e,
                    signal: n.signal
                }, () => n.abort()]
            }

            function ie(t) {
                return !("touch" === t.pointerType || ts.x || ts.y)
            }

            function ii(t, e, i) {
                let {
                    props: n
                } = t;
                t.animationState && n.whileHover && t.animationState.setActive("whileHover", "Start" === i);
                let s = n["onHover" + i];
                s && ta.Gt.postRender(() => s(e, tc(e)))
            }
            class is extends J {
                mount() {
                    let {
                        current: t
                    } = this.node;
                    t && (this.unmount = function(t, e, i = {}) {
                        let [n, s, r] = it(t, i), a = t => {
                            if (!ie(t)) return;
                            let {
                                target: i
                            } = t, n = e(i, t);
                            if ("function" != typeof n || !i) return;
                            let r = t => {
                                ie(t) && (n(t), i.removeEventListener("pointerleave", r))
                            };
                            i.addEventListener("pointerleave", r, s)
                        };
                        return n.forEach(t => {
                            t.addEventListener("pointerenter", a, s)
                        }), r
                    }(t, (t, e) => (ii(this.node, e, "Start"), t => ii(this.node, t, "End"))))
                }
                unmount() {}
            }
            class ir extends J {
                constructor() {
                    super(...arguments), this.isActive = !1
                }
                onFocus() {
                    let t = !1;
                    try {
                        t = this.node.current.matches(":focus-visible")
                    } catch (e) {
                        t = !0
                    }
                    t && this.node.animationState && (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0)
                }
                onBlur() {
                    this.isActive && this.node.animationState && (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1)
                }
                mount() {
                    this.unmount = (0, tV.F)(tu(this.node.current, "focus", () => this.onFocus()), tu(this.node.current, "blur", () => this.onBlur()))
                }
                unmount() {}
            }
            var ia = i(7118);
            let io = (t, e) => !!e && (t === e || io(t, e.parentElement)),
                il = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]),
                ih = new WeakSet;

            function iu(t) {
                return e => {
                    "Enter" === e.key && t(e)
                }
            }

            function id(t, e) {
                t.dispatchEvent(new PointerEvent("pointer" + e, {
                    isPrimary: !0,
                    bubbles: !0
                }))
            }

            function ic(t) {
                return td(t) && !(ts.x || ts.y)
            }

            function ip(t, e, i) {
                let {
                    props: n
                } = t;
                if (t.current instanceof HTMLButtonElement && t.current.disabled) return;
                t.animationState && n.whileTap && t.animationState.setActive("whileTap", "Start" === i);
                let s = n["onTap" + ("End" === i ? "" : i)];
                s && ta.Gt.postRender(() => s(e, tc(e)))
            }
            class im extends J {
                mount() {
                    let {
                        current: t
                    } = this.node;
                    t && (this.unmount = function(t, e, i = {}) {
                        let [n, s, r] = it(t, i), a = t => {
                            let n = t.currentTarget;
                            if (!ic(t)) return;
                            ih.add(n);
                            let r = e(n, t),
                                a = (t, e) => {
                                    window.removeEventListener("pointerup", o), window.removeEventListener("pointercancel", l), ih.has(n) && ih.delete(n), ic(t) && "function" == typeof r && r(t, {
                                        success: e
                                    })
                                },
                                o = t => {
                                    a(t, n === window || n === document || i.useGlobalTarget || io(n, t.target))
                                },
                                l = t => {
                                    a(t, !1)
                                };
                            window.addEventListener("pointerup", o, s), window.addEventListener("pointercancel", l, s)
                        };
                        return n.forEach(t => {
                            ((i.useGlobalTarget ? window : t).addEventListener("pointerdown", a, s), (0, ia.s)(t)) && (t.addEventListener("focus", t => ((t, e) => {
                                let i = t.currentTarget;
                                if (!i) return;
                                let n = iu(() => {
                                    if (ih.has(i)) return;
                                    id(i, "down");
                                    let t = iu(() => {
                                        id(i, "up")
                                    });
                                    i.addEventListener("keyup", t, e), i.addEventListener("blur", () => id(i, "cancel"), e)
                                });
                                i.addEventListener("keydown", n, e), i.addEventListener("blur", () => i.removeEventListener("keydown", n), e)
                            })(t, s)), il.has(t.tagName) || -1 !== t.tabIndex || t.hasAttribute("tabindex") || (t.tabIndex = 0))
                        }), r
                    }(t, (t, e) => (ip(this.node, e, "Start"), (t, {
                        success: e
                    }) => ip(this.node, t, e ? "End" : "Cancel")), {
                        useGlobalTarget: this.node.props.globalTapTarget
                    }))
                }
                unmount() {}
            }
            let iv = new WeakMap,
                ig = new WeakMap,
                iy = t => {
                    let e = iv.get(t.target);
                    e && e(t)
                },
                ix = t => {
                    t.forEach(iy)
                },
                iw = {
                    some: 0,
                    all: 1
                };
            class iT extends J {
                constructor() {
                    super(...arguments), this.hasEnteredView = !1, this.isInView = !1
                }
                startObserver() {
                    this.unmount();
                    let {
                        viewport: t = {}
                    } = this.node.getProps(), {
                        root: e,
                        margin: i,
                        amount: n = "some",
                        once: s
                    } = t, r = {
                        root: e ? e.current : void 0,
                        rootMargin: i,
                        threshold: "number" == typeof n ? n : iw[n]
                    }, a = t => {
                        let {
                            isIntersecting: e
                        } = t;
                        if (this.isInView === e || (this.isInView = e, s && !e && this.hasEnteredView)) return;
                        e && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", e);
                        let {
                            onViewportEnter: i,
                            onViewportLeave: n
                        } = this.node.getProps(), r = e ? i : n;
                        r && r(t)
                    };
                    var o = this.node.current;
                    let l = function({
                        root: t,
                        ...e
                    }) {
                        let i = t || document;
                        ig.has(i) || ig.set(i, {});
                        let n = ig.get(i),
                            s = JSON.stringify(e);
                        return n[s] || (n[s] = new IntersectionObserver(ix, {
                            root: t,
                            ...e
                        })), n[s]
                    }(r);
                    return iv.set(o, a), l.observe(o), () => {
                        iv.delete(o), l.unobserve(o)
                    }
                }
                mount() {
                    this.startObserver()
                }
                update() {
                    if ("undefined" == typeof IntersectionObserver) return;
                    let {
                        props: t,
                        prevProps: e
                    } = this.node;
                    ["amount", "margin", "root"].some(function({
                        viewport: t = {}
                    }, {
                        viewport: e = {}
                    } = {}) {
                        return i => t[i] !== e[i]
                    }(t, e)) && this.startObserver()
                }
                unmount() {}
            }
            let iP = function(t, e) {
                if ("undefined" == typeof Proxy) return W;
                let i = new Map,
                    n = (i, n) => W(i, n, t, e);
                return new Proxy((t, e) => n(t, e), {
                    get: (s, r) => "create" === r ? n : (i.has(r) || i.set(r, W(r, void 0, t, e)), i.get(r))
                })
            }({
                animation: {
                    Feature: tt
                },
                exit: {
                    Feature: ti
                },
                inView: {
                    Feature: iT
                },
                tap: {
                    Feature: im
                },
                focus: {
                    Feature: ir
                },
                hover: {
                    Feature: is
                },
                pan: {
                    Feature: tX
                },
                drag: {
                    Feature: tq,
                    ProjectionNode: e7,
                    MeasureLayout: t1
                },
                layout: {
                    ProjectionNode: e7,
                    MeasureLayout: t1
                }
            }, (t, e) => o(t) ? new r.l(e) : new s.M(e, {
                allowProjection: t !== n.Fragment
            }))
        },
        47316: (t, e, i) => {
            i.d(e, {
                G: () => n
            });

            function n(t) {
                return "object" == typeof t && null !== t
            }
        },
        47581: (t, e, i) => {
            i.d(e, {
                k: () => n
            });
            let n = (t, e, i) => t + (e - t) * i
        },
        49544: (t, e, i) => {
            i.d(e, {
                i: () => y
            });
            var n = i(73960);
            let s = (0, n.A)(.42, 0, 1, 1),
                r = (0, n.A)(0, 0, .58, 1),
                a = (0, n.A)(.42, 0, .58, 1);
            var o = i(17508),
                l = i(42019),
                h = i(1622),
                u = i(87682),
                d = i(41819),
                c = i(82463),
                p = i(25054);
            let m = {
                    linear: h.l,
                    easeIn: s,
                    easeInOut: a,
                    easeOut: r,
                    circIn: c.po,
                    circInOut: c.tn,
                    circOut: c.yT,
                    backIn: d.dg,
                    backInOut: d.ZZ,
                    backOut: d.Sz,
                    anticipate: u.b
                },
                f = t => {
                    if ((0, p.D)(t)) {
                        (0, l.V)(4 === t.length, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
                        let [e, i, s, r] = t;
                        return (0, n.A)(e, i, s, r)
                    }
                    return "string" == typeof t ? ((0, l.V)(void 0 !== m[t], `Invalid easing type '${t}'`, "invalid-easing-type"), m[t]) : t
                };
            var v = i(430),
                g = i(24870);

            function y({
                duration: t = 300,
                keyframes: e,
                times: i,
                ease: n = "easeInOut"
            }) {
                var s;
                let r = (0, o.h)(n) ? n.map(f) : f(n),
                    l = {
                        done: !1,
                        value: e[0]
                    },
                    h = (s = i && i.length === e.length ? i : (0, g.Z)(e), s.map(e => e * t)),
                    u = (0, v.G)(h, e, {
                        ease: Array.isArray(r) ? r : e.map(() => r || a).splice(0, e.length - 1)
                    });
                return {
                    calculatedDuration: t,
                    next: e => (l.value = u(e), l.done = e >= t, l)
                }
            }
        },
        49979: (t, e, i) => {
            i.d(e, {
                OQ: () => h,
                bt: () => o
            });
            var n = i(52923),
                s = i(37476),
                r = i(42244),
                a = i(19346);
            let o = {
                current: void 0
            };
            class l {
                constructor(t, e = {}) {
                    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = t => {
                        let e = r.k.now();
                        if (this.updatedAt !== e && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(t), this.current !== this.prev && (this.events.change ?.notify(this.current), this.dependents))
                            for (let t of this.dependents) t.dirty()
                    }, this.hasAnimated = !1, this.setCurrent(t), this.owner = e.owner
                }
                setCurrent(t) {
                    this.current = t, this.updatedAt = r.k.now(), null === this.canTrackVelocity && void 0 !== t && (this.canTrackVelocity = !isNaN(parseFloat(this.current)))
                }
                setPrevFrameValue(t = this.current) {
                    this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt
                }
                onChange(t) {
                    return this.on("change", t)
                }
                on(t, e) {
                    this.events[t] || (this.events[t] = new n.v);
                    let i = this.events[t].add(e);
                    return "change" === t ? () => {
                        i(), a.Gt.read(() => {
                            this.events.change.getSize() || this.stop()
                        })
                    } : i
                }
                clearListeners() {
                    for (let t in this.events) this.events[t].clear()
                }
                attach(t, e) {
                    this.passiveEffect = t, this.stopPassiveEffect = e
                }
                set(t) {
                    this.passiveEffect ? this.passiveEffect(t, this.updateAndNotify) : this.updateAndNotify(t)
                }
                setWithVelocity(t, e, i) {
                    this.set(e), this.prev = void 0, this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt - i
                }
                jump(t, e = !0) {
                    this.updateAndNotify(t), this.prev = t, this.prevUpdatedAt = this.prevFrameValue = void 0, e && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
                }
                dirty() {
                    this.events.change ?.notify(this.current)
                }
                addDependent(t) {
                    this.dependents || (this.dependents = new Set), this.dependents.add(t)
                }
                removeDependent(t) {
                    this.dependents && this.dependents.delete(t)
                }
                get() {
                    return o.current && o.current.push(this), this.current
                }
                getPrevious() {
                    return this.prev
                }
                getVelocity() {
                    let t = r.k.now();
                    if (!this.canTrackVelocity || void 0 === this.prevFrameValue || t - this.updatedAt > 30) return 0;
                    let e = Math.min(this.updatedAt - this.prevUpdatedAt, 30);
                    return (0, s.f)(parseFloat(this.current) - parseFloat(this.prevFrameValue), e)
                }
                start(t) {
                    return this.stop(), new Promise(e => {
                        this.hasAnimated = !0, this.animation = t(e), this.events.animationStart && this.events.animationStart.notify()
                    }).then(() => {
                        this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation()
                    })
                }
                stop() {
                    this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation()
                }
                isAnimating() {
                    return !!this.animation
                }
                clearAnimation() {
                    delete this.animation
                }
                destroy() {
                    this.dependents ?.clear(), this.events.destroy ?.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
                }
            }

            function h(t, e) {
                return new l(t, e)
            }
        },
        51451: (t, e, i) => {
            i.d(e, {
                x: () => r
            });
            var n = i(63410),
                s = i(56264);

            function r(t, e, i) {
                let {
                    style: r
                } = t, a = {};
                for (let o in r)((0, n.S)(r[o]) || e.style && (0, n.S)(e.style[o]) || (0, s.z)(o, t) || i ?.getValue(o) ?.liveStyle !== void 0) && (a[o] = r[o]);
                return a
            }
        },
        51731: (t, e, i) => {
            i.d(e, {
                V: () => u,
                f: () => m
            });
            var n = i(34473);
            let s = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
            var r = i(77479),
                a = i(6354);
            let o = "number",
                l = "color",
                h = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;

            function u(t) {
                let e = t.toString(),
                    i = [],
                    s = {
                        color: [],
                        number: [],
                        var: []
                    },
                    r = [],
                    a = 0,
                    u = e.replace(h, t => (n.y.test(t) ? (s.color.push(a), r.push(l), i.push(n.y.parse(t))) : t.startsWith("var(") ? (s.var.push(a), r.push("var"), i.push(t)) : (s.number.push(a), r.push(o), i.push(parseFloat(t))), ++a, "${}")).split("${}");
                return {
                    values: i,
                    split: u,
                    indexes: s,
                    types: r
                }
            }

            function d(t) {
                return u(t).values
            }

            function c(t) {
                let {
                    split: e,
                    types: i
                } = u(t), s = e.length;
                return t => {
                    let r = "";
                    for (let h = 0; h < s; h++)
                        if (r += e[h], void 0 !== t[h]) {
                            let e = i[h];
                            e === o ? r += (0, a.a)(t[h]) : e === l ? r += n.y.transform(t[h]) : r += t[h]
                        }
                    return r
                }
            }
            let p = t => "number" == typeof t ? 0 : n.y.test(t) ? n.y.getAnimatableNone(t) : t,
                m = {
                    test: function(t) {
                        return isNaN(t) && "string" == typeof t && (t.match(r.S) ?.length || 0) + (t.match(s) ?.length || 0) > 0
                    },
                    parse: d,
                    createTransformer: c,
                    getAnimatableNone: function(t) {
                        let e = d(t);
                        return c(t)(e.map(p))
                    }
                }
        },
        52923: (t, e, i) => {
            i.d(e, {
                v: () => s
            });
            var n = i(25379);
            class s {
                constructor() {
                    this.subscriptions = []
                }
                add(t) {
                    return (0, n.Kq)(this.subscriptions, t), () => (0, n.Ai)(this.subscriptions, t)
                }
                notify(t, e, i) {
                    let n = this.subscriptions.length;
                    if (n)
                        if (1 === n) this.subscriptions[0](t, e, i);
                        else
                            for (let s = 0; s < n; s++) {
                                let n = this.subscriptions[s];
                                n && n(t, e, i)
                            }
                }
                getSize() {
                    return this.subscriptions.length
                }
                clear() {
                    this.subscriptions.length = 0
                }
            }
        },
        55989: (t, e, i) => {
            i.d(e, {
                E: () => o
            });
            var n = i(33821),
                s = i(49544),
                r = i(99442);
            let a = {
                decay: n.B,
                inertia: n.B,
                tween: s.i,
                keyframes: s.i,
                spring: r.o
            };

            function o(t) {
                "string" == typeof t.type && (t.type = a[t.type])
            }
        },
        56264: (t, e, i) => {
            i.d(e, {
                z: () => r
            });
            var n = i(96195),
                s = i(80160);

            function r(t, {
                layout: e,
                layoutId: i
            }) {
                return n.f.has(t) || t.startsWith("origin") || (e || void 0 !== i) && (!!s.H[t] || "opacity" === t)
            }
        },
        58356: (t, e, i) => {
            i.d(e, {
                OU: () => h,
                Ql: () => u,
                Ww: () => c,
                hq: () => r,
                o4: () => l
            });
            var n = i(47581),
                s = i(84507);

            function r(t, e, i) {
                return i + e * (t - i)
            }

            function a(t, e, i, n, s) {
                return void 0 !== s && (t = n + s * (t - n)), n + i * (t - n) + e
            }

            function o(t, e = 0, i = 1, n, s) {
                t.min = a(t.min, e, i, n, s), t.max = a(t.max, e, i, n, s)
            }

            function l(t, {
                x: e,
                y: i
            }) {
                o(t.x, e.translate, e.scale, e.originPoint), o(t.y, i.translate, i.scale, i.originPoint)
            }

            function h(t, e, i, n = !1) {
                let r, a, o = i.length;
                if (o) {
                    e.x = e.y = 1;
                    for (let h = 0; h < o; h++) {
                        a = (r = i[h]).projectionDelta;
                        let {
                            visualElement: o
                        } = r.options;
                        (!o || !o.props.style || "contents" !== o.props.style.display) && (n && r.options.layoutScroll && r.scroll && r !== r.root && c(t, {
                            x: -r.scroll.offset.x,
                            y: -r.scroll.offset.y
                        }), a && (e.x *= a.x.scale, e.y *= a.y.scale, l(t, a)), n && (0, s.HD)(r.latestValues) && c(t, r.latestValues))
                    }
                    e.x < 1.0000000000001 && e.x > .999999999999 && (e.x = 1), e.y < 1.0000000000001 && e.y > .999999999999 && (e.y = 1)
                }
            }

            function u(t, e) {
                t.min = t.min + e, t.max = t.max + e
            }

            function d(t, e, i, s, r = .5) {
                let a = (0, n.k)(t.min, t.max, r);
                o(t, e, i, a, s)
            }

            function c(t, e) {
                d(t.x, e.x, e.scaleX, e.scale, e.originX), d(t.y, e.y, e.scaleY, e.scale, e.originY)
            }
        },
        58617: (t, e, i) => {
            i.d(e, {
                e: () => n
            });

            function n(t, {
                style: e,
                vars: i
            }, n, s) {
                let r, a = t.style;
                for (r in e) a[r] = e[r];
                for (r in s ?.applyProjectionStyles(a, n), i) a.setProperty(r, i[r])
            }
        },
        59004: (t, e, i) => {
            i.d(e, {
                T: () => a,
                n: () => o
            });
            var n = i(64946),
                s = i(59767),
                r = i(64529);
            let a = [n.ai, s.px, s.KN, s.uj, s.vw, s.vh, {
                    test: t => "auto" === t,
                    parse: t => t
                }],
                o = t => a.find((0, r.w)(t))
        },
        59677: (t, e, i) => {
            i.d(e, {
                s: () => y
            });
            var n = i(80502),
                s = i(40205),
                r = i(95548),
                a = i(42244),
                o = i(63633),
                l = i(25691),
                h = i(19346);
            let u = t => {
                let e = ({
                    timestamp: e
                }) => t(e);
                return {
                    start: (t = !0) => h.Gt.update(e, t),
                    stop: () => (0, h.WG)(e),
                    now: () => h.uv.isProcessing ? h.uv.timestamp : a.k.now()
                }
            };
            var d = i(33821),
                c = i(49544),
                p = i(18709),
                m = i(21187),
                f = i(55989),
                v = i(40083);
            let g = t => t / 100;
            class y extends v.q {
                constructor(t) {
                    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.stop = () => {
                        let {
                            motionValue: t
                        } = this.options;
                        t && t.updatedAt !== a.k.now() && this.tick(a.k.now()), this.isStopped = !0, "idle" !== this.state && (this.teardown(), this.options.onStop ?.())
                    }, o.q.mainThread++, this.options = t, this.initAnimation(), this.play(), !1 === t.autoplay && this.pause()
                }
                initAnimation() {
                    let {
                        options: t
                    } = this;
                    (0, f.E)(t);
                    let {
                        type: e = c.i,
                        repeat: i = 0,
                        repeatDelay: s = 0,
                        repeatType: r,
                        velocity: a = 0
                    } = t, {
                        keyframes: o
                    } = t, h = e || c.i;
                    h !== c.i && "number" != typeof o[0] && (this.mixKeyframes = (0, n.F)(g, (0, l.j)(o[0], o[1])), o = [0, 100]);
                    let u = h({ ...t,
                        keyframes: o
                    });
                    "mirror" === r && (this.mirroredGenerator = h({ ...t,
                        keyframes: [...o].reverse(),
                        velocity: -a
                    })), null === u.calculatedDuration && (u.calculatedDuration = (0, p.t)(u));
                    let {
                        calculatedDuration: d
                    } = u;
                    this.calculatedDuration = d, this.resolvedDuration = d + s, this.totalDuration = this.resolvedDuration * (i + 1) - s, this.generator = u
                }
                updateTime(t) {
                    let e = Math.round(t - this.startTime) * this.playbackSpeed;
                    null !== this.holdTime ? this.currentTime = this.holdTime : this.currentTime = e
                }
                tick(t, e = !1) {
                    let {
                        generator: i,
                        totalDuration: n,
                        mixKeyframes: r,
                        mirroredGenerator: a,
                        resolvedDuration: o,
                        calculatedDuration: l
                    } = this;
                    if (null === this.startTime) return i.next(0);
                    let {
                        delay: h = 0,
                        keyframes: u,
                        repeat: c,
                        repeatType: p,
                        repeatDelay: f,
                        type: v,
                        onUpdate: g,
                        finalKeyframe: y
                    } = this.options;
                    this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - n / this.speed, this.startTime)), e ? this.currentTime = t : this.updateTime(t);
                    let x = this.currentTime - h * (this.playbackSpeed >= 0 ? 1 : -1),
                        w = this.playbackSpeed >= 0 ? x < 0 : x > n;
                    this.currentTime = Math.max(x, 0), "finished" === this.state && null === this.holdTime && (this.currentTime = n);
                    let T = this.currentTime,
                        P = i;
                    if (c) {
                        let t = Math.min(this.currentTime, n) / o,
                            e = Math.floor(t),
                            i = t % 1;
                        !i && t >= 1 && (i = 1), 1 === i && e--, (e = Math.min(e, c + 1)) % 2 && ("reverse" === p ? (i = 1 - i, f && (i -= f / o)) : "mirror" === p && (P = a)), T = (0, s.q)(0, 1, i) * o
                    }
                    let b = w ? {
                        done: !1,
                        value: u[0]
                    } : P.next(T);
                    r && (b.value = r(b.value));
                    let {
                        done: S
                    } = b;
                    w || null === l || (S = this.playbackSpeed >= 0 ? this.currentTime >= n : this.currentTime <= 0);
                    let A = null === this.holdTime && ("finished" === this.state || "running" === this.state && S);
                    return A && v !== d.B && (b.value = (0, m.X)(u, this.options, y, this.speed)), g && g(b.value), A && this.finish(), b
                }
                then(t, e) {
                    return this.finished.then(t, e)
                }
                get duration() {
                    return (0, r.X)(this.calculatedDuration)
                }
                get iterationDuration() {
                    let {
                        delay: t = 0
                    } = this.options || {};
                    return this.duration + (0, r.X)(t)
                }
                get time() {
                    return (0, r.X)(this.currentTime)
                }
                set time(t) {
                    t = (0, r.f)(t), this.currentTime = t, null === this.startTime || null !== this.holdTime || 0 === this.playbackSpeed ? this.holdTime = t : this.driver && (this.startTime = this.driver.now() - t / this.playbackSpeed), this.driver ?.start(!1)
                }
                get speed() {
                    return this.playbackSpeed
                }
                set speed(t) {
                    this.updateTime(a.k.now());
                    let e = this.playbackSpeed !== t;
                    this.playbackSpeed = t, e && (this.time = (0, r.X)(this.currentTime))
                }
                play() {
                    if (this.isStopped) return;
                    let {
                        driver: t = u,
                        startTime: e
                    } = this.options;
                    this.driver || (this.driver = t(t => this.tick(t))), this.options.onPlay ?.();
                    let i = this.driver.now();
                    "finished" === this.state ? (this.updateFinished(), this.startTime = i) : null !== this.holdTime ? this.startTime = i - this.holdTime : this.startTime || (this.startTime = e ?? i), "finished" === this.state && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start()
                }
                pause() {
                    this.state = "paused", this.updateTime(a.k.now()), this.holdTime = this.currentTime
                }
                complete() {
                    "running" !== this.state && this.play(), this.state = "finished", this.holdTime = null
                }
                finish() {
                    this.notifyFinished(), this.teardown(), this.state = "finished", this.options.onComplete ?.()
                }
                cancel() {
                    this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), this.options.onCancel ?.()
                }
                teardown() {
                    this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null, o.q.mainThread--
                }
                stopDriver() {
                    this.driver && (this.driver.stop(), this.driver = void 0)
                }
                sample(t) {
                    return this.startTime = 0, this.tick(t, !0)
                }
                attachTimeline(t) {
                    return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), this.driver ?.stop(), t.observe(this)
                }
            }
        },
        59767: (t, e, i) => {
            i.d(e, {
                KN: () => r,
                gQ: () => h,
                px: () => a,
                uj: () => s,
                vh: () => o,
                vw: () => l
            });
            let n = t => ({
                    test: e => "string" == typeof e && e.endsWith(t) && 1 === e.split(" ").length,
                    parse: parseFloat,
                    transform: e => `${e}${t}`
                }),
                s = n("deg"),
                r = n("%"),
                a = n("px"),
                o = n("vh"),
                l = n("vw"),
                h = { ...r,
                    parse: t => r.parse(t) / 100,
                    transform: t => r.transform(100 * t)
                }
        },
        59884: (t, e, i) => {
            i.d(e, {
                K: () => s
            });
            var n = i(71552);

            function s(t, e, i) {
                let s = t.getProps();
                return (0, n.a)(s, e, void 0 !== i ? i : s.custom, t)
            }
        },
        63169: (t, e, i) => {
            i.d(e, {
                U: () => n,
                _: () => s
            });
            let n = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"],
                s = ["initial", ...n]
        },
        63410: (t, e, i) => {
            i.d(e, {
                S: () => n
            });
            let n = t => !!(t && t.getVelocity)
        },
        63483: (t, e, i) => {
            i.d(e, {
                I: () => n
            });
            let n = t => t.replace(/([a-z])([A-Z])/gu, "$1-$2").toLowerCase()
        },
        63633: (t, e, i) => {
            i.d(e, {
                q: () => n
            });
            let n = {
                layout: 0,
                mainThread: 0,
                waapi: 0
            }
        },
        64529: (t, e, i) => {
            i.d(e, {
                w: () => n
            });
            let n = t => e => e.test(t)
        },
        64946: (t, e, i) => {
            i.d(e, {
                X4: () => r,
                ai: () => s,
                hs: () => a
            });
            var n = i(40205);
            let s = {
                    test: t => "number" == typeof t,
                    parse: parseFloat,
                    transform: t => t
                },
                r = { ...s,
                    transform: t => (0, n.q)(0, 1, t)
                },
                a = { ...s,
                    default: 1
                }
        },
        65366: (t, e, i) => {
            i.d(e, {
                W: () => o
            });
            var n = i(64946);
            let s = { ...n.ai,
                transform: Math.round
            };
            var r = i(59767);
            let a = {
                    rotate: r.uj,
                    rotateX: r.uj,
                    rotateY: r.uj,
                    rotateZ: r.uj,
                    scale: n.hs,
                    scaleX: n.hs,
                    scaleY: n.hs,
                    scaleZ: n.hs,
                    skew: r.uj,
                    skewX: r.uj,
                    skewY: r.uj,
                    distance: r.px,
                    translateX: r.px,
                    translateY: r.px,
                    translateZ: r.px,
                    x: r.px,
                    y: r.px,
                    z: r.px,
                    perspective: r.px,
                    transformPerspective: r.px,
                    opacity: n.X4,
                    originX: r.gQ,
                    originY: r.gQ,
                    originZ: r.px
                },
                o = {
                    borderWidth: r.px,
                    borderTopWidth: r.px,
                    borderRightWidth: r.px,
                    borderBottomWidth: r.px,
                    borderLeftWidth: r.px,
                    borderRadius: r.px,
                    radius: r.px,
                    borderTopLeftRadius: r.px,
                    borderTopRightRadius: r.px,
                    borderBottomRightRadius: r.px,
                    borderBottomLeftRadius: r.px,
                    width: r.px,
                    maxWidth: r.px,
                    height: r.px,
                    maxHeight: r.px,
                    top: r.px,
                    right: r.px,
                    bottom: r.px,
                    left: r.px,
                    padding: r.px,
                    paddingTop: r.px,
                    paddingRight: r.px,
                    paddingBottom: r.px,
                    paddingLeft: r.px,
                    margin: r.px,
                    marginTop: r.px,
                    marginRight: r.px,
                    marginBottom: r.px,
                    marginLeft: r.px,
                    backgroundPositionX: r.px,
                    backgroundPositionY: r.px,
                    ...a,
                    zIndex: s,
                    fillOpacity: n.X4,
                    strokeOpacity: n.X4,
                    numOctaves: s
                }
        },
        66996: (t, e, i) => {
            i.d(e, {
                p: () => n
            });

            function n(t) {
                let e;
                return () => (void 0 === e && (e = t()), e)
            }
        },
        68647: (t, e, i) => {
            i.d(e, {
                I: () => a
            });
            var n = i(99668);
            let s = ["setup", "read", "resolveKeyframes", "preUpdate", "update", "preRender", "render", "postRender"];
            var r = i(6383);

            function a(t, e) {
                let i = !1,
                    a = !0,
                    o = {
                        delta: 0,
                        timestamp: 0,
                        isProcessing: !1
                    },
                    l = () => i = !0,
                    h = s.reduce((t, i) => (t[i] = function(t, e) {
                        let i = new Set,
                            n = new Set,
                            s = !1,
                            a = !1,
                            o = new WeakSet,
                            l = {
                                delta: 0,
                                timestamp: 0,
                                isProcessing: !1
                            },
                            h = 0;

                        function u(e) {
                            o.has(e) && (d.schedule(e), t()), h++, e(l)
                        }
                        let d = {
                            schedule: (t, e = !1, r = !1) => {
                                let a = r && s ? i : n;
                                return e && o.add(t), a.has(t) || a.add(t), t
                            },
                            cancel: t => {
                                n.delete(t), o.delete(t)
                            },
                            process: t => {
                                if (l = t, s) {
                                    a = !0;
                                    return
                                }
                                s = !0, [i, n] = [n, i], i.forEach(u), e && r.Q.value && r.Q.value.frameloop[e].push(h), h = 0, i.clear(), s = !1, a && (a = !1, d.process(t))
                            }
                        };
                        return d
                    }(l, e ? i : void 0), t), {}),
                    {
                        setup: u,
                        read: d,
                        resolveKeyframes: c,
                        preUpdate: p,
                        update: m,
                        preRender: f,
                        render: v,
                        postRender: g
                    } = h,
                    y = () => {
                        let s = n.W.useManualTiming ? o.timestamp : performance.now();
                        i = !1, n.W.useManualTiming || (o.delta = a ? 1e3 / 60 : Math.max(Math.min(s - o.timestamp, 40), 1)), o.timestamp = s, o.isProcessing = !0, u.process(o), d.process(o), c.process(o), p.process(o), m.process(o), f.process(o), v.process(o), g.process(o), o.isProcessing = !1, i && e && (a = !1, t(y))
                    };
                return {
                    schedule: s.reduce((e, n) => {
                        let s = h[n];
                        return e[n] = (e, n = !1, r = !1) => (!i && (i = !0, a = !0, o.isProcessing || t(y)), s.schedule(e, n, r)), e
                    }, {}),
                    cancel: t => {
                        for (let e = 0; e < s.length; e++) h[s[e]].cancel(t)
                    },
                    state: o,
                    steps: h
                }
            }
        },
        69678: (t, e, i) => {
            i.d(e, {
                C: () => n
            });
            let n = new WeakMap
        },
        69715: (t, e, i) => {
            i.d(e, {
                b: () => y
            });
            var n = i(26966),
                s = i(59004),
                r = i(42019),
                a = i(93617),
                o = i(8475);
            let l = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
            var h = i(20862),
                u = i(98317),
                d = i(51731),
                c = i(25836);
            let p = new Set(["auto", "none", "0"]);
            var m = i(86197);
            class f extends h.h {
                constructor(t, e, i, n, s) {
                    super(t, e, i, n, s, !0)
                }
                readKeyframes() {
                    let {
                        unresolvedKeyframes: t,
                        element: e,
                        name: i
                    } = this;
                    if (!e || !e.current) return;
                    super.readKeyframes();
                    for (let i = 0; i < t.length; i++) {
                        let n = t[i];
                        if ("string" == typeof n && (n = n.trim(), (0, o.p)(n))) {
                            let s = function t(e, i, n = 1) {
                                (0, r.V)(n <= 4, `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
                                let [s, h] = function(t) {
                                    let e = l.exec(t);
                                    if (!e) return [, ];
                                    let [, i, n, s] = e;
                                    return [`--${i??n}`, s]
                                }(e);
                                if (!s) return;
                                let u = window.getComputedStyle(i).getPropertyValue(s);
                                if (u) {
                                    let t = u.trim();
                                    return (0, a.i)(t) ? parseFloat(t) : t
                                }
                                return (0, o.p)(h) ? t(h, i, n + 1) : h
                            }(n, e.current);
                            void 0 !== s && (t[i] = s), i === t.length - 1 && (this.finalKeyframe = n)
                        }
                    }
                    if (this.resolveNoneKeyframes(), !n.$.has(i) || 2 !== t.length) return;
                    let [h, u] = t, d = (0, s.n)(h), c = (0, s.n)(u);
                    if (d !== c)
                        if ((0, m.E4)(d) && (0, m.E4)(c))
                            for (let e = 0; e < t.length; e++) {
                                let i = t[e];
                                "string" == typeof i && (t[e] = parseFloat(i))
                            } else m.Hr[i] && (this.needsMeasurement = !0)
                }
                resolveNoneKeyframes() {
                    let {
                        unresolvedKeyframes: t,
                        name: e
                    } = this, i = [];
                    for (let e = 0; e < t.length; e++) {
                        var n;
                        (null === t[e] || ("number" == typeof(n = t[e]) ? 0 === n : null === n || "none" === n || "0" === n || (0, u.$)(n))) && i.push(e)
                    }
                    i.length && function(t, e, i) {
                        let n, s = 0;
                        for (; s < t.length && !n;) {
                            let e = t[s];
                            "string" == typeof e && !p.has(e) && (0, d.V)(e).values.length && (n = t[s]), s++
                        }
                        if (n && i)
                            for (let s of e) t[s] = (0, c.J)(i, n)
                    }(t, i, e)
                }
                measureInitialState() {
                    let {
                        element: t,
                        unresolvedKeyframes: e,
                        name: i
                    } = this;
                    if (!t || !t.current) return;
                    "height" === i && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = m.Hr[i](t.measureViewportBox(), window.getComputedStyle(t.current)), e[0] = this.measuredOrigin;
                    let n = e[e.length - 1];
                    void 0 !== n && t.getValue(i, n).jump(n, !1)
                }
                measureEndState() {
                    let {
                        element: t,
                        name: e,
                        unresolvedKeyframes: i
                    } = this;
                    if (!t || !t.current) return;
                    let n = t.getValue(e);
                    n && n.jump(this.measuredOrigin, !1);
                    let s = i.length - 1,
                        r = i[s];
                    i[s] = m.Hr[e](t.measureViewportBox(), window.getComputedStyle(t.current)), null !== r && void 0 === this.finalKeyframe && (this.finalKeyframe = r), this.removedTransforms ?.length && this.removedTransforms.forEach(([e, i]) => {
                        t.getValue(e).set(i)
                    }), this.resolveNoneKeyframes()
                }
            }
            var v = i(63410),
                g = i(11923);
            class y extends g.B {
                constructor() {
                    super(...arguments), this.KeyframeResolver = f
                }
                sortInstanceNodePosition(t, e) {
                    return 2 & t.compareDocumentPosition(e) ? 1 : -1
                }
                getBaseTargetFromProps(t, e) {
                    return t.style ? t.style[e] : void 0
                }
                removeValueFromRenderState(t, {
                    vars: e,
                    style: i
                }) {
                    delete e[t], delete i[t]
                }
                handleChildMotionValue() {
                    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
                    let {
                        children: t
                    } = this.props;
                    (0, v.S)(t) && (this.childSubscription = t.on("change", t => {
                        this.current && (this.current.textContent = `${t}`)
                    }))
                }
            }
        },
        70017: (t, e, i) => {
            i.d(e, {
                W: () => n
            });

            function n(t) {
                return "function" == typeof t && "applyToOptions" in t
            }
        },
        70077: (t, e, i) => {
            function n({
                top: t,
                left: e,
                right: i,
                bottom: n
            }) {
                return {
                    x: {
                        min: e,
                        max: i
                    },
                    y: {
                        min: t,
                        max: n
                    }
                }
            }

            function s({
                x: t,
                y: e
            }) {
                return {
                    top: e.min,
                    right: t.max,
                    bottom: e.max,
                    left: t.min
                }
            }

            function r(t, e) {
                if (!e) return t;
                let i = e({
                        x: t.left,
                        y: t.top
                    }),
                    n = e({
                        x: t.right,
                        y: t.bottom
                    });
                return {
                    top: i.y,
                    left: i.x,
                    bottom: n.y,
                    right: n.x
                }
            }
            i.d(e, {
                FY: () => n,
                bS: () => r,
                pA: () => s
            })
        },
        71552: (t, e, i) => {
            function n(t) {
                let e = [{}, {}];
                return t ?.values.forEach((t, i) => {
                    e[0][i] = t.get(), e[1][i] = t.getVelocity()
                }), e
            }

            function s(t, e, i, s) {
                if ("function" == typeof e) {
                    let [r, a] = n(s);
                    e = e(void 0 !== i ? i : t.custom, r, a)
                }
                if ("string" == typeof e && (e = t.variants && t.variants[e]), "function" == typeof e) {
                    let [r, a] = n(s);
                    e = e(void 0 !== i ? i : t.custom, r, a)
                }
                return e
            }
            i.d(e, {
                a: () => s
            })
        },
        73321: (t, e, i) => {
            i.d(e, {
                B: () => s
            });
            let n = {
                    animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"],
                    exit: ["exit"],
                    drag: ["drag", "dragControls"],
                    focus: ["whileFocus"],
                    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
                    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
                    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
                    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
                    layout: ["layout", "layoutId"]
                },
                s = {};
            for (let t in n) s[t] = {
                isEnabled: e => n[t].some(t => !!e[t])
            }
        },
        73960: (t, e, i) => {
            i.d(e, {
                A: () => r
            });
            var n = i(1622);
            let s = (t, e, i) => (((1 - 3 * i + 3 * e) * t + (3 * i - 6 * e)) * t + 3 * e) * t;

            function r(t, e, i, r) {
                return t === e && i === r ? n.l : n => 0 === n || 1 === n ? n : s(function(t, e, i, n, r) {
                    let a, o, l = 0;
                    do(a = s(o = e + (i - e) / 2, n, r) - t) > 0 ? i = o : e = o; while (Math.abs(a) > 1e-7 && ++l < 12);
                    return o
                }(n, 0, 1, t, i), e, r)
            }
        },
        77479: (t, e, i) => {
            i.d(e, {
                S: () => n
            });
            let n = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu
        },
        79597: (t, e, i) => {
            i.d(e, {
                B: () => n
            });
            let n = "undefined" != typeof window
        },
        80160: (t, e, i) => {
            i.d(e, {
                $: () => r,
                H: () => s
            });
            var n = i(8475);
            let s = {};

            function r(t) {
                for (let e in t) s[e] = t[e], (0, n.j)(e) && (s[e].isCSSVariable = !0)
            }
        },
        80502: (t, e, i) => {
            i.d(e, {
                F: () => s
            });
            let n = (t, e) => i => e(t(i)),
                s = (...t) => t.reduce(n)
        },
        81773: (t, e, i) => {
            i.d(e, {
                $: () => r,
                q: () => a
            });
            var n = i(77479);
            let s = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
                r = (t, e) => i => !!("string" == typeof i && s.test(i) && i.startsWith(t) || e && null != i && Object.prototype.hasOwnProperty.call(i, e)),
                a = (t, e, i) => s => {
                    if ("string" != typeof s) return s;
                    let [r, a, o, l] = s.match(n.S);
                    return {
                        [t]: parseFloat(r),
                        [e]: parseFloat(a),
                        [i]: parseFloat(o),
                        alpha: void 0 !== l ? parseFloat(l) : 1
                    }
                }
        },
        82195: (t, e, i) => {
            i.d(e, {
                Q: () => n
            });
            let n = (0, i(94050).createContext)({
                transformPagePoint: t => t,
                isStatic: !1,
                reducedMotion: "never"
            })
        },
        82463: (t, e, i) => {
            i.d(e, {
                po: () => r,
                tn: () => o,
                yT: () => a
            });
            var n = i(24490),
                s = i(99137);
            let r = t => 1 - Math.sin(Math.acos(t)),
                a = (0, s.G)(r),
                o = (0, n.V)(r)
        },
        83572: (t, e, i) => {
            i.d(e, {
                n: () => n
            });
            let n = t => "string" == typeof t && "svg" === t.toLowerCase()
        },
        84507: (t, e, i) => {
            function n(t) {
                return void 0 === t || 1 === t
            }

            function s({
                scale: t,
                scaleX: e,
                scaleY: i
            }) {
                return !n(t) || !n(e) || !n(i)
            }

            function r(t) {
                return s(t) || a(t) || t.z || t.rotate || t.rotateX || t.rotateY || t.skewX || t.skewY
            }

            function a(t) {
                var e, i;
                return (e = t.x) && "0%" !== e || (i = t.y) && "0%" !== i
            }
            i.d(e, {
                HD: () => r,
                vF: () => a,
                vk: () => s
            })
        },
        84672: (t, e, i) => {
            i.d(e, {
                Y: () => s
            });
            var n = i(37476);

            function s(t, e, i) {
                let s = Math.max(e - 5, 0);
                return (0, n.f)(i - t(s), e - s)
            }
        },
        86197: (t, e, i) => {
            i.d(e, {
                E4: () => o,
                Hr: () => d,
                W9: () => u
            });
            var n = i(27911),
                s = i(96195),
                r = i(64946),
                a = i(59767);
            let o = t => t === r.ai || t === a.px,
                l = new Set(["x", "y", "z"]),
                h = s.U.filter(t => !l.has(t));

            function u(t) {
                let e = [];
                return h.forEach(i => {
                    let n = t.getValue(i);
                    void 0 !== n && (e.push([i, n.get()]), n.set(+!!i.startsWith("scale")))
                }), e
            }
            let d = {
                width: ({
                    x: t
                }, {
                    paddingLeft: e = "0",
                    paddingRight: i = "0"
                }) => t.max - t.min - parseFloat(e) - parseFloat(i),
                height: ({
                    y: t
                }, {
                    paddingTop: e = "0",
                    paddingBottom: i = "0"
                }) => t.max - t.min - parseFloat(e) - parseFloat(i),
                top: (t, {
                    top: e
                }) => parseFloat(e),
                left: (t, {
                    left: e
                }) => parseFloat(e),
                bottom: ({
                    y: t
                }, {
                    top: e
                }) => parseFloat(e) + (t.max - t.min),
                right: ({
                    x: t
                }, {
                    left: e
                }) => parseFloat(e) + (t.max - t.min),
                x: (t, {
                    transform: e
                }) => (0, n.ry)(e, "x"),
                y: (t, {
                    transform: e
                }) => (0, n.ry)(e, "y")
            };
            d.translateX = d.x, d.translateY = d.y
        },
        87682: (t, e, i) => {
            i.d(e, {
                b: () => s
            });
            var n = i(41819);
            let s = t => (t *= 2) < 1 ?.5 * (0, n.dg)(t) : .5 * (2 - Math.pow(2, -10 * (t - 1)))
        },
        88652: (t, e, i) => {
            i.d(e, {
                L: () => n
            });
            let n = (0, i(94050).createContext)({})
        },
        89804: (t, e, i) => {
            i.d(e, {
                $: () => c
            });
            var n = i(95030),
                s = i(19346),
                r = i(26966),
                a = i(49979),
                o = i(46813),
                l = i(59884),
                h = i(99639),
                u = i(96263),
                d = i(26501);

            function c(t, e, {
                delay: i = 0,
                transitionOverride: p,
                type: m
            } = {}) {
                let {
                    transition: f = t.getDefaultTransition(),
                    transitionEnd: v,
                    ...g
                } = e;
                p && (f = p);
                let y = [],
                    x = m && t.animationState && t.animationState.getState()[m];
                for (let e in g) {
                    let a = t.getValue(e, t.latestValues[e] ?? null),
                        o = g[e];
                    if (void 0 === o || x && function({
                            protectedKeys: t,
                            needsAnimating: e
                        }, i) {
                            let n = t.hasOwnProperty(i) && !0 !== e[i];
                            return e[i] = !1, n
                        }(x, e)) continue;
                    let l = {
                            delay: i,
                            ...(0, n.r)(f || {}, e)
                        },
                        c = a.get();
                    if (void 0 !== c && !a.isAnimating && !Array.isArray(o) && o === c && !l.velocity) continue;
                    let p = !1;
                    if (window.MotionHandoffAnimation) {
                        let i = (0, u.P)(t);
                        if (i) {
                            let t = window.MotionHandoffAnimation(i, e, s.Gt);
                            null !== t && (l.startTime = t, p = !0)
                        }
                    }(0, h.g)(t, e), a.start((0, d.f)(e, a, o, t.shouldReduceMotion && r.$.has(e) ? {
                        type: !1
                    } : l, t, p));
                    let m = a.animation;
                    m && y.push(m)
                }
                return v && Promise.all(y).then(() => {
                    s.Gt.update(() => {
                        v && function(t, e) {
                            let {
                                transitionEnd: i = {},
                                transition: n = {},
                                ...s
                            } = (0, l.K)(t, e) || {};
                            for (let e in s = { ...s,
                                    ...i
                                }) {
                                var r;
                                let i = (r = s[e], (0, o.p)(r) ? r[r.length - 1] || 0 : r);
                                t.hasValue(e) ? t.getValue(e).set(i) : t.addValue(e, (0, a.OQ)(i))
                            }
                        }(t, v)
                    })
                }), y
            }
        },
        90288: (t, e, i) => {
            i.d(e, {
                O: () => o,
                e: () => a
            });
            var n = i(33807),
                s = i(9218),
                r = i(63169);

            function a(t) {
                return (0, n.N)(t.animate) || r._.some(e => (0, s.w)(t[e]))
            }

            function o(t) {
                return !!(a(t) || t.variants)
            }
        },
        90991: (t, e, i) => {
            i.d(e, {
                q: () => n
            });
            let n = (t, e, i) => {
                let n = e - t;
                return 0 === n ? 1 : (i - t) / n
            }
        },
        91138: (t, e, i) => {
            i.d(e, {
                x: () => s
            });
            var n = i(47316);

            function s(t) {
                return (0, n.G)(t) && "ownerSVGElement" in t
            }
        },
        91966: (t, e, i) => {
            i.d(e, {
                M: () => d
            });
            var n = i(96195),
                s = i(27911),
                r = i(8475),
                a = i(4816),
                o = i(69715),
                l = i(44490),
                h = i(58617),
                u = i(51451);
            class d extends o.b {
                constructor() {
                    super(...arguments), this.type = "html", this.renderInstance = h.e
                }
                readValueFromInstance(t, e) {
                    if (n.f.has(e)) return this.projection ?.isProjecting ? (0, s.zs)(e) : (0, s.Ib)(t, e); {
                        let i = window.getComputedStyle(t),
                            n = ((0, r.j)(e) ? i.getPropertyValue(e) : i[e]) || 0;
                        return "string" == typeof n ? n.trim() : n
                    }
                }
                measureInstanceViewportBox(t, {
                    transformPagePoint: e
                }) {
                    return (0, a.m)(t, e)
                }
                build(t, e, i) {
                    (0, l.O)(t, e, i.transformTemplate)
                }
                scrapeMotionValuesFromProps(t, e, i) {
                    return (0, u.x)(t, e, i)
                }
            }
        },
        92875: (t, e, i) => {
            i.d(e, {
                V: () => o
            });
            var n = i(64946),
                s = i(59767),
                r = i(6354),
                a = i(81773);
            let o = {
                test: (0, a.$)("hsl", "hue"),
                parse: (0, a.q)("hue", "saturation", "lightness"),
                transform: ({
                    hue: t,
                    saturation: e,
                    lightness: i,
                    alpha: a = 1
                }) => "hsla(" + Math.round(t) + ", " + s.KN.transform((0, r.a)(e)) + ", " + s.KN.transform((0, r.a)(i)) + ", " + (0, r.a)(n.X4.transform(a)) + ")"
            }
        },
        93245: (t, e, i) => {
            i.d(e, {
                xQ: () => r
            });
            var n = i(94050),
                s = i(44058);

            function r() {
                let t = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
                    e = (0, n.useContext)(s.t);
                if (null === e) return [!0, null];
                let {
                    isPresent: i,
                    onExitComplete: r,
                    register: a
                } = e, o = (0, n.useId)();
                (0, n.useEffect)(() => {
                    if (t) return a(o)
                }, [t]);
                let l = (0, n.useCallback)(() => t && r && r(o), [o, r, t]);
                return !i && r ? [!1, l] : [!0]
            }
        },
        93617: (t, e, i) => {
            i.d(e, {
                i: () => n
            });
            let n = t => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t)
        },
        95030: (t, e, i) => {
            i.d(e, {
                r: () => n
            });

            function n(t, e) {
                return t ?.[e] ?? t ?.default ?? t
            }
        },
        95548: (t, e, i) => {
            i.d(e, {
                X: () => s,
                f: () => n
            });
            let n = t => 1e3 * t,
                s = t => t / 1e3
        },
        96195: (t, e, i) => {
            i.d(e, {
                U: () => n,
                f: () => s
            });
            let n = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"],
                s = new Set(n)
        },
        96263: (t, e, i) => {
            i.d(e, {
                P: () => s
            });
            var n = i(39637);

            function s(t) {
                return t.props[n.n]
            }
        },
        98317: (t, e, i) => {
            i.d(e, {
                $: () => n
            });
            let n = t => /^0[^.\s]+$/u.test(t)
        },
        99137: (t, e, i) => {
            i.d(e, {
                G: () => n
            });
            let n = t => e => 1 - t(1 - e)
        },
        99442: (t, e, i) => {
            i.d(e, {
                o: () => f
            });
            var n = i(40205),
                s = i(95548),
                r = i(41214),
                a = i(18709),
                o = i(32183),
                l = i(84672);
            let h = {
                stiffness: 100,
                damping: 10,
                mass: 1,
                velocity: 0,
                duration: 800,
                bounce: .3,
                visualDuration: .3,
                restSpeed: {
                    granular: .01,
                    default: 2
                },
                restDelta: {
                    granular: .005,
                    default: .5
                },
                minDuration: .01,
                maxDuration: 10,
                minDamping: .05,
                maxDamping: 1
            };
            var u = i(42019);

            function d(t, e) {
                return t * Math.sqrt(1 - e * e)
            }
            let c = ["duration", "bounce"],
                p = ["stiffness", "damping", "mass"];

            function m(t, e) {
                return e.some(e => void 0 !== t[e])
            }

            function f(t = h.visualDuration, e = h.bounce) {
                let i, o = "object" != typeof t ? {
                        visualDuration: t,
                        keyframes: [0, 1],
                        bounce: e
                    } : t,
                    {
                        restSpeed: v,
                        restDelta: g
                    } = o,
                    y = o.keyframes[0],
                    x = o.keyframes[o.keyframes.length - 1],
                    w = {
                        done: !1,
                        value: y
                    },
                    {
                        stiffness: T,
                        damping: P,
                        mass: b,
                        duration: S,
                        velocity: A,
                        isResolvedFromDuration: V
                    } = function(t) {
                        let e = {
                            velocity: h.velocity,
                            stiffness: h.stiffness,
                            damping: h.damping,
                            mass: h.mass,
                            isResolvedFromDuration: !1,
                            ...t
                        };
                        if (!m(t, p) && m(t, c))
                            if (t.visualDuration) {
                                let i = 2 * Math.PI / (1.2 * t.visualDuration),
                                    s = i * i,
                                    r = 2 * (0, n.q)(.05, 1, 1 - (t.bounce || 0)) * Math.sqrt(s);
                                e = { ...e,
                                    mass: h.mass,
                                    stiffness: s,
                                    damping: r
                                }
                            } else {
                                let i = function({
                                    duration: t = h.duration,
                                    bounce: e = h.bounce,
                                    velocity: i = h.velocity,
                                    mass: r = h.mass
                                }) {
                                    let a, o;
                                    (0, u.$)(t <= (0, s.f)(h.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
                                    let l = 1 - e;
                                    l = (0, n.q)(h.minDamping, h.maxDamping, l), t = (0, n.q)(h.minDuration, h.maxDuration, (0, s.X)(t)), l < 1 ? (a = e => {
                                        let n = e * l,
                                            s = n * t;
                                        return .001 - (n - i) / d(e, l) * Math.exp(-s)
                                    }, o = e => {
                                        let n = e * l * t,
                                            s = Math.pow(l, 2) * Math.pow(e, 2) * t,
                                            r = Math.exp(-n),
                                            o = d(Math.pow(e, 2), l);
                                        return (n * i + i - s) * r * (-a(e) + .001 > 0 ? -1 : 1) / o
                                    }) : (a = e => -.001 + Math.exp(-e * t) * ((e - i) * t + 1), o = e => t * t * (i - e) * Math.exp(-e * t));
                                    let c = function(t, e, i) {
                                        let n = i;
                                        for (let i = 1; i < 12; i++) n -= t(n) / e(n);
                                        return n
                                    }(a, o, 5 / t);
                                    if (t = (0, s.f)(t), isNaN(c)) return {
                                        stiffness: h.stiffness,
                                        damping: h.damping,
                                        duration: t
                                    }; {
                                        let e = Math.pow(c, 2) * r;
                                        return {
                                            stiffness: e,
                                            damping: 2 * l * Math.sqrt(r * e),
                                            duration: t
                                        }
                                    }
                                }(t);
                                (e = { ...e,
                                    ...i,
                                    mass: h.mass
                                }).isResolvedFromDuration = !0
                            }
                        return e
                    }({ ...o,
                        velocity: -(0, s.X)(o.velocity || 0)
                    }),
                    M = A || 0,
                    k = P / (2 * Math.sqrt(T * b)),
                    E = x - y,
                    D = (0, s.X)(Math.sqrt(T / b)),
                    C = 5 > Math.abs(E);
                if (v || (v = C ? h.restSpeed.granular : h.restSpeed.default), g || (g = C ? h.restDelta.granular : h.restDelta.default), k < 1) {
                    let t = d(D, k);
                    i = e => x - Math.exp(-k * D * e) * ((M + k * D * E) / t * Math.sin(t * e) + E * Math.cos(t * e))
                } else if (1 === k) i = t => x - Math.exp(-D * t) * (E + (M + D * E) * t);
                else {
                    let t = D * Math.sqrt(k * k - 1);
                    i = e => {
                        let i = Math.exp(-k * D * e),
                            n = Math.min(t * e, 300);
                        return x - i * ((M + k * D * E) * Math.sinh(n) + t * E * Math.cosh(n)) / t
                    }
                }
                let R = {
                    calculatedDuration: V && S || null,
                    next: t => {
                        let e = i(t);
                        if (V) w.done = t >= S;
                        else {
                            let n = 0 === t ? M : 0;
                            k < 1 && (n = 0 === t ? (0, s.f)(M) : (0, l.Y)(i, t, e));
                            let r = Math.abs(x - e) <= g;
                            w.done = Math.abs(n) <= v && r
                        }
                        return w.value = w.done ? x : e, w
                    },
                    toString: () => {
                        let t = Math.min((0, a.t)(R), a.Y),
                            e = (0, r.K)(e => R.next(t * e).value, t, 30);
                        return t + "ms " + e
                    },
                    toTransition: () => {}
                };
                return R
            }
            f.applyToOptions = t => {
                let e = (0, o.X)(t, 100, f);
                return t.ease = e.ease, t.duration = (0, s.f)(e.duration), t.type = "keyframes", t
            }
        },
        99639: (t, e, i) => {
            i.d(e, {
                g: () => r
            });
            var n = i(99668),
                s = i(63410);

            function r(t, e) {
                let i = t.getValue("willChange");
                if ((0, s.S)(i) && i.add) return i.add(e);
                if (!i && n.W.WillChange) {
                    let i = new n.W.WillChange("auto");
                    t.addValue("willChange", i), i.add(e)
                }
            }
        },
        99668: (t, e, i) => {
            i.d(e, {
                W: () => n
            });
            let n = {}
        }
    }
]);