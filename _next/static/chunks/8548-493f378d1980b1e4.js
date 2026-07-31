"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [8548], {
        2518: (t, e, i) => {
            i.d(e, {
                V: () => o
            });
            var s = i(39725),
                n = i(99168),
                r = i(34827),
                a = i(21992);
            let o = {
                test: (0, a.$)("hsl", "hue"),
                parse: (0, a.q)("hue", "saturation", "lightness"),
                transform: ({
                    hue: t,
                    saturation: e,
                    lightness: i,
                    alpha: a = 1
                }) => "hsla(" + Math.round(t) + ", " + n.KN.transform((0, r.a)(e)) + ", " + n.KN.transform((0, r.a)(i)) + ", " + (0, r.a)(s.X4.transform(a)) + ")"
            }
        },
        3681: (t, e, i) => {
            i.d(e, {
                h: () => n
            });
            var s = i(40268);

            function n(t) {
                return (0, s.x)(t) && "svg" === t.tagName
            }
        },
        4591: (t, e, i) => {
            i.d(e, {
                B: () => n
            });
            let s = {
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
                n = {};
            for (let t in s) n[t] = {
                isEnabled: e => s[t].some(t => !!e[t])
            }
        },
        4865: (t, e, i) => {
            i.d(e, {
                p: () => s
            });

            function s(t) {
                let e;
                return () => (void 0 === e && (e = t()), e)
            }
        },
        5066: (t, e, i) => {
            i.d(e, {
                f: () => q
            });
            var s = i(6063),
                n = i(71525),
                r = i(7364),
                a = i(9663),
                o = i(37903),
                l = i(72019),
                h = i(41264),
                u = i(17771),
                d = i(57371),
                c = i(80722),
                p = i(90374),
                m = i(9260),
                f = i(40890),
                v = i(38310),
                g = i(47505),
                y = i(4865);
            let x = {},
                w = function(t, e) {
                    let i = (0, y.p)(t);
                    return () => x[e] ?? i()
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
            var T = i(52083);
            let b = ([t, e, i, s]) => `cubic-bezier(${t}, ${e}, ${i}, ${s})`,
                P = {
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
            var S = i(54658);
            class A extends m.q {
                constructor(t) {
                    if (super(), this.finishedTime = null, this.isStopped = !1, !t) return;
                    let {
                        element: e,
                        name: i,
                        keyframes: s,
                        pseudoElement: n,
                        allowFlatten: r = !1,
                        finalKeyframe: a,
                        onComplete: o
                    } = t;
                    this.isPseudoElement = !!n, this.allowFlatten = r, this.options = t, (0, c.V)("string" != typeof t.type, 'animateMini doesn\'t support "type" as a string. Did you mean to import { spring } from "motion"?');
                    let l = function({
                        type: t,
                        ...e
                    }) {
                        return (0, S.W)(t) && w() ? t.applyToOptions(e) : (e.duration ?? (e.duration = 300), e.ease ?? (e.ease = "easeOut"), e)
                    }(t);
                    this.animation = function(t, e, i, {
                        delay: s = 0,
                        duration: n = 300,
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
                            if (e) return "function" == typeof e ? w() ? (0, T.K)(e, i) : "ease-out" : (0, g.D)(e) ? b(e) : Array.isArray(e) ? e.map(e => t(e, i) || P.easeOut) : P[e]
                        }(o, n);
                        Array.isArray(d) && (u.easing = d), v.Q.value && f.q.waapi++;
                        let c = {
                            delay: s,
                            duration: n,
                            easing: Array.isArray(d) ? "linear" : d,
                            fill: "both",
                            iterations: r + 1,
                            direction: "reverse" === a ? "alternate" : "normal"
                        };
                        h && (c.pseudoElement = h);
                        let p = t.animate(u, c);
                        return v.Q.value && p.finished.finally(() => {
                            f.q.waapi--
                        }), p
                    }(e, i, s, l, n), !1 === l.autoplay && this.animation.pause(), this.animation.onfinish = () => {
                        if (this.finishedTime = this.time, !n) {
                            let t = (0, h.X)(s, this.options, a, this.speed);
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
                    return (0, d.X)(Number(t))
                }
                get time() {
                    return (0, d.X)(Number(this.animation.currentTime) || 0)
                }
                set time(t) {
                    this.finishedTime = null, this.animation.currentTime = (0, d.f)(t)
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
                    }), this.animation.onfinish = null, t && (0, p.J)()) ? (this.animation.timeline = t, o.l) : e(this)
                }
            }
            var V = i(36362),
                M = i(68757),
                k = i(47104),
                E = i(31964);
            let D = {
                anticipate: M.b,
                backInOut: k.ZZ,
                circInOut: E.tn
            };
            class C extends A {
                constructor(t) {
                    ! function(t) {
                        "string" == typeof t.ease && t.ease in D && (t.ease = D[t.ease])
                    }(t), (0, V.E)(t), super(t), t.startTime && (this.startTime = t.startTime), this.options = t
                }
                updateMotionValue(t) {
                    let {
                        motionValue: e,
                        onUpdate: i,
                        onComplete: s,
                        element: n,
                        ...a
                    } = this.options;
                    if (!e) return;
                    if (void 0 !== t) return void e.set(t);
                    let o = new r.s({ ...a,
                            autoplay: !1
                        }),
                        l = (0, d.f)(this.finishedTime ?? this.time);
                    e.setWithVelocity(o.sample(l - 10).value, o.sample(l).value, 10), o.stop()
                }
            }
            var R = i(85034);
            let j = (t, e) => "zIndex" !== e && !!("number" == typeof t || Array.isArray(t) || "string" == typeof t && (R.f.test(t) || "0" === t) && !t.startsWith("url("));
            var L = i(85165);
            let B = new Set(["opacity", "clipPath", "filter", "transform"]),
                F = (0, y.p)(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
            class O extends m.q {
                constructor({
                    autoplay: t = !0,
                    delay: e = 0,
                    type: i = "keyframes",
                    repeat: s = 0,
                    repeatDelay: n = 0,
                    repeatType: r = "loop",
                    keyframes: a,
                    name: o,
                    motionValue: h,
                    element: d,
                    ...c
                }) {
                    super(), this.stop = () => {
                        this._animation && (this._animation.stop(), this.stopTimeline ?.()), this.keyframeResolver ?.cancel()
                    }, this.createdAt = l.k.now();
                    let p = {
                            autoplay: t,
                            delay: e,
                            type: i,
                            repeat: s,
                            repeatDelay: n,
                            repeatType: r,
                            name: o,
                            motionValue: h,
                            element: d,
                            ...c
                        },
                        m = d ?.KeyframeResolver || u.h;
                    this.keyframeResolver = new m(a, (t, e, i) => this.onKeyframesResolved(t, e, p, !i), o, h, d), this.keyframeResolver ?.scheduleResolve()
                }
                onKeyframesResolved(t, e, i, s) {
                    this.keyframeResolver = void 0;
                    let {
                        name: n,
                        type: u,
                        velocity: d,
                        delay: p,
                        isHandoff: m,
                        onUpdate: f
                    } = i;
                    this.resolvedAt = l.k.now(), ! function(t, e, i, s) {
                        let n = t[0];
                        if (null === n) return !1;
                        if ("display" === e || "visibility" === e) return !0;
                        let r = t[t.length - 1],
                            a = j(n, e),
                            o = j(r, e);
                        return (0, c.$)(a === o, `You are trying to animate ${e} from "${n}" to "${r}". ${n} is not an animatable value - to enable this animation set ${n} to a value animatable to ${r} via the \`style\` property.`), !!a && !!o && (function(t) {
                            let e = t[0];
                            if (1 === t.length) return !0;
                            for (let i = 0; i < t.length; i++)
                                if (t[i] !== e) return !0
                        }(t) || ("spring" === i || (0, S.W)(i)) && s)
                    }(t, n, u, d) && ((a.W.instantAnimations || !p) && f ?.((0, h.X)(t, i, e)), t[0] = t[t.length - 1], i.duration = 0, i.repeat = 0);
                    let v = {
                            startTime: s ? this.resolvedAt && this.resolvedAt - this.createdAt > 40 ? this.resolvedAt : this.createdAt : void 0,
                            finalKeyframe: e,
                            ...i,
                            keyframes: t
                        },
                        g = !m && function(t) {
                            let {
                                motionValue: e,
                                name: i,
                                repeatDelay: s,
                                repeatType: n,
                                damping: r,
                                type: a
                            } = t;
                            if (!(0, L.s)(e ?.owner ?.current)) return !1;
                            let {
                                onUpdate: o,
                                transformTemplate: l
                            } = e.owner.getProps();
                            return F() && i && B.has(i) && ("transform" !== i || !l) && !o && !s && "mirror" !== n && 0 !== r && "inertia" !== a
                        }(v) ? new C({ ...v,
                            element: v.motionValue.owner.current
                        }) : new r.s(v);
                    g.finished.then(() => this.notifyFinished()).catch(o.l), this.pendingTimeline && (this.stopTimeline = g.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = g
                }
                get finished() {
                    return this._animation ? this.animation.finished : this._finished
                }
                then(t, e) {
                    return this.finished.finally(t).then(() => {})
                }
                get animation() {
                    return this._animation || (this.keyframeResolver ?.resume(), (0, u.q)()), this._animation
                }
                get duration() {
                    return this.animation.duration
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
            let U = t => null !== t;
            var I = i(33848);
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
                q = (t, e, i, o = {}, l, h) => u => {
                    let c = (0, s.r)(o, t) || {},
                        p = c.delay || o.delay || 0,
                        {
                            elapsed: m = 0
                        } = o;
                    m -= (0, d.f)(p);
                    let f = {
                        keyframes: Array.isArray(i) ? i : [null, i],
                        ease: "easeOut",
                        velocity: e.getVelocity(),
                        ...c,
                        delay: -m,
                        onUpdate: t => {
                            e.set(t), c.onUpdate && c.onUpdate(t)
                        },
                        onComplete: () => {
                            u(), c.onComplete && c.onComplete()
                        },
                        name: t,
                        motionValue: e,
                        element: h ? void 0 : l
                    };
                    ! function({
                        when: t,
                        delay: e,
                        delayChildren: i,
                        staggerChildren: s,
                        staggerDirection: n,
                        repeat: r,
                        repeatType: a,
                        repeatDelay: o,
                        from: l,
                        elapsed: h,
                        ...u
                    }) {
                        return !!Object.keys(u).length
                    }(c) && Object.assign(f, ((t, {
                        keyframes: e
                    }) => e.length > 2 ? $ : I.f.has(t) ? t.startsWith("scale") ? {
                        type: "spring",
                        stiffness: 550,
                        damping: 0 === e[1] ? 2 * Math.sqrt(550) : 30,
                        restSpeed: 10
                    } : W : N)(t, f)), f.duration && (f.duration = (0, d.f)(f.duration)), f.repeatDelay && (f.repeatDelay = (0, d.f)(f.repeatDelay)), void 0 !== f.from && (f.keyframes[0] = f.from);
                    let v = !1;
                    if (!1 !== f.type && (0 !== f.duration || f.repeatDelay) || (f.duration = 0, 0 === f.delay && (v = !0)), (a.W.instantAnimations || a.W.skipAnimations) && (v = !0, f.duration = 0, f.delay = 0), f.allowFlatten = !c.type && !c.ease, v && !h && void 0 !== e.get()) {
                        let t = function(t, {
                            repeat: e,
                            repeatType: i = "loop"
                        }, s) {
                            let n = t.filter(U),
                                r = e && "loop" !== i && e % 2 == 1 ? 0 : n.length - 1;
                            return n[r]
                        }(f.keyframes, c);
                        if (void 0 !== t) return void n.Gt.update(() => {
                            f.onUpdate(t), f.onComplete()
                        })
                    }
                    return c.isSync ? new r.s(f) : new O(f)
                }
        },
        5490: (t, e, i) => {
            i.d(e, {
                B: () => l
            });
            var s = i(40026),
                n = i(39725),
                r = i(34827),
                a = i(21992);
            let o = { ...n.ai,
                    transform: t => Math.round((0, s.q)(0, 255, t))
                },
                l = {
                    test: (0, a.$)("rgb", "red"),
                    parse: (0, a.q)("red", "green", "blue"),
                    transform: ({
                        red: t,
                        green: e,
                        blue: i,
                        alpha: s = 1
                    }) => "rgba(" + o.transform(t) + ", " + o.transform(e) + ", " + o.transform(i) + ", " + (0, r.a)(n.X4.transform(s)) + ")"
                }
        },
        6063: (t, e, i) => {
            i.d(e, {
                r: () => s
            });

            function s(t, e) {
                return t ?.[e] ?? t ?.default ?? t
            }
        },
        6502: (t, e, i) => {
            i.d(e, {
                v: () => n
            });
            var s = i(55144);
            class n {
                constructor() {
                    this.subscriptions = []
                }
                add(t) {
                    return (0, s.Kq)(this.subscriptions, t), () => (0, s.Ai)(this.subscriptions, t)
                }
                notify(t, e, i) {
                    let s = this.subscriptions.length;
                    if (s)
                        if (1 === s) this.subscriptions[0](t, e, i);
                        else
                            for (let n = 0; n < s; n++) {
                                let s = this.subscriptions[n];
                                s && s(t, e, i)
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
        7357: (t, e, i) => {
            i.d(e, {
                P: () => n
            });
            var s = i(88811);

            function n(t) {
                return t.props[s.n]
            }
        },
        7364: (t, e, i) => {
            i.d(e, {
                s: () => y
            });
            var s = i(89427),
                n = i(40026),
                r = i(57371),
                a = i(72019),
                o = i(40890),
                l = i(61778),
                h = i(71525);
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
            var d = i(79328),
                c = i(26476),
                p = i(40932),
                m = i(41264),
                f = i(36362),
                v = i(9260);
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
                        repeatDelay: n = 0,
                        repeatType: r,
                        velocity: a = 0
                    } = t, {
                        keyframes: o
                    } = t, h = e || c.i;
                    h !== c.i && "number" != typeof o[0] && (this.mixKeyframes = (0, s.F)(g, (0, l.j)(o[0], o[1])), o = [0, 100]);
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
                    this.calculatedDuration = d, this.resolvedDuration = d + n, this.totalDuration = this.resolvedDuration * (i + 1) - n, this.generator = u
                }
                updateTime(t) {
                    let e = Math.round(t - this.startTime) * this.playbackSpeed;
                    null !== this.holdTime ? this.currentTime = this.holdTime : this.currentTime = e
                }
                tick(t, e = !1) {
                    let {
                        generator: i,
                        totalDuration: s,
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
                    this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - s / this.speed, this.startTime)), e ? this.currentTime = t : this.updateTime(t);
                    let x = this.currentTime - h * (this.playbackSpeed >= 0 ? 1 : -1),
                        w = this.playbackSpeed >= 0 ? x < 0 : x > s;
                    this.currentTime = Math.max(x, 0), "finished" === this.state && null === this.holdTime && (this.currentTime = s);
                    let T = this.currentTime,
                        b = i;
                    if (c) {
                        let t = Math.min(this.currentTime, s) / o,
                            e = Math.floor(t),
                            i = t % 1;
                        !i && t >= 1 && (i = 1), 1 === i && e--, (e = Math.min(e, c + 1)) % 2 && ("reverse" === p ? (i = 1 - i, f && (i -= f / o)) : "mirror" === p && (b = a)), T = (0, n.q)(0, 1, i) * o
                    }
                    let P = w ? {
                        done: !1,
                        value: u[0]
                    } : b.next(T);
                    r && (P.value = r(P.value));
                    let {
                        done: S
                    } = P;
                    w || null === l || (S = this.playbackSpeed >= 0 ? this.currentTime >= s : this.currentTime <= 0);
                    let A = null === this.holdTime && ("finished" === this.state || "running" === this.state && S);
                    return A && v !== d.B && (P.value = (0, m.X)(u, this.options, y, this.speed)), g && g(P.value), A && this.finish(), P
                }
                then(t, e) {
                    return this.finished.then(t, e)
                }
                get duration() {
                    return (0, r.X)(this.calculatedDuration)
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
        7382: (t, e, i) => {
            i.d(e, {
                x: () => a
            });
            var s = i(30645),
                n = i(33848),
                r = i(35893);

            function a(t, e, i) {
                let a = (0, r.x)(t, e, i);
                for (let i in t)((0, s.S)(t[i]) || (0, s.S)(e[i])) && (a[-1 !== n.U.indexOf(i) ? "attr" + i.charAt(0).toUpperCase() + i.substring(1) : i] = t[i]);
                return a
            }
        },
        7606: (t, e, i) => {
            i.d(e, {
                y: () => a
            });
            var s = i(74513),
                n = i(2518),
                r = i(5490);
            let a = {
                test: t => r.B.test(t) || s.u.test(t) || n.V.test(t),
                parse: t => r.B.test(t) ? r.B.parse(t) : n.V.test(t) ? n.V.parse(t) : s.u.parse(t),
                transform: t => "string" == typeof t ? t : t.hasOwnProperty("red") ? r.B.transform(t) : n.V.transform(t)
            }
        },
        9145: (t, e, i) => {
            i.d(e, {
                Q: () => s
            });
            let s = (0, i(94050).createContext)({
                transformPagePoint: t => t,
                isStatic: !1,
                reducedMotion: "never"
            })
        },
        9260: (t, e, i) => {
            i.d(e, {
                q: () => s
            });
            class s {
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
        9663: (t, e, i) => {
            i.d(e, {
                W: () => s
            });
            let s = {}
        },
        10587: (t, e, i) => {
            i.d(e, {
                O: () => s,
                r: () => n
            });
            let s = {
                    current: null
                },
                n = {
                    current: !1
                }
        },
        15473: (t, e, i) => {
            i.d(e, {
                ge: () => a,
                xU: () => n
            });
            let s = () => ({
                    translate: 0,
                    scale: 1,
                    origin: 0,
                    originPoint: 0
                }),
                n = () => ({
                    x: s(),
                    y: s()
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
        16288: (t, e, i) => {
            i.d(e, {
                t: () => s
            });
            let s = (0, i(94050).createContext)(null)
        },
        17771: (t, e, i) => {
            i.d(e, {
                h: () => c,
                q: () => d
            });
            var s = i(70630),
                n = i(71525);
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
                        let e = (0, s.W9)(t);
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
                constructor(t, e, i, s, n, r = !1) {
                    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...t], this.onComplete = e, this.name = i, this.motionValue = s, this.element = n, this.isAsync = r
                }
                scheduleResolve() {
                    this.state = "scheduled", this.isAsync ? (r.add(this), a || (a = !0, n.Gt.read(u), n.Gt.resolveKeyframes(h))) : (this.readKeyframes(), this.complete())
                }
                readKeyframes() {
                    let {
                        unresolvedKeyframes: t,
                        name: e,
                        element: i,
                        motionValue: s
                    } = this;
                    if (null === t[0]) {
                        let n = s ?.get(),
                            r = t[t.length - 1];
                        if (void 0 !== n) t[0] = n;
                        else if (i && e) {
                            let s = i.readValue(e, r);
                            null != s && (t[0] = s)
                        }
                        void 0 === t[0] && (t[0] = r), s && void 0 === n && s.set(t[0])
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
        18057: (t, e, i) => {
            i.d(e, {
                G: () => u
            });
            var s = i(9663),
                n = i(37903),
                r = i(89427),
                a = i(80722),
                o = i(28278),
                l = i(40026),
                h = i(61778);

            function u(t, e, {
                clamp: i = !0,
                ease: d,
                mixer: c
            } = {}) {
                let p = t.length;
                if ((0, a.V)(p === e.length, "Both input and output ranges must be the same length"), 1 === p) return () => e[0];
                if (2 === p && e[0] === e[1]) return () => e[1];
                let m = t[0] === t[1];
                t[0] > t[p - 1] && (t = [...t].reverse(), e = [...e].reverse());
                let f = function(t, e, i) {
                        let a = [],
                            o = i || s.W.mix || h.j,
                            l = t.length - 1;
                        for (let i = 0; i < l; i++) {
                            let s = o(t[i], t[i + 1]);
                            if (e) {
                                let t = Array.isArray(e) ? e[i] || n.l : e;
                                s = (0, r.F)(t, s)
                            }
                            a.push(s)
                        }
                        return a
                    }(e, d, c),
                    v = f.length,
                    g = i => {
                        if (m && i < t[0]) return e[0];
                        let s = 0;
                        if (v > 1)
                            for (; s < t.length - 2 && !(i < t[s + 1]); s++);
                        let n = (0, o.q)(t[s], t[s + 1], i);
                        return f[s](n)
                    };
                return i ? e => g((0, l.q)(t[0], t[p - 1], e)) : g
            }
        },
        21677: (t, e, i) => {
            i.d(e, {
                l: () => p
            });
            var s = i(33848),
                n = i(47432),
                r = i(15473),
                a = i(78041),
                o = i(37093),
                l = i(35279);
            let h = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]);
            var u = i(95130),
                d = i(58351),
                c = i(7382);
            class p extends a.b {
                constructor() {
                    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = r.ge
                }
                getBaseTargetFromProps(t, e) {
                    return t[e]
                }
                readValueFromInstance(t, e) {
                    if (s.f.has(e)) {
                        let t = (0, n.D)(e);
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
                renderInstance(t, e, i, s) {
                    for (let i in (0, d.e)(t, e, void 0, s), e.attrs) t.setAttribute(h.has(i) ? i : (0, o.I)(i), e.attrs[i])
                }
                mount(t) {
                    this.isSVGTag = (0, u.n)(t.tagName), super.mount(t)
                }
            }
        },
        21992: (t, e, i) => {
            i.d(e, {
                $: () => r,
                q: () => a
            });
            var s = i(64940);
            let n = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
                r = (t, e) => i => !!("string" == typeof i && n.test(i) && i.startsWith(t) || e && null != i && Object.prototype.hasOwnProperty.call(i, e)),
                a = (t, e, i) => n => {
                    if ("string" != typeof n) return n;
                    let [r, a, o, l] = n.match(s.S);
                    return {
                        [t]: parseFloat(r),
                        [e]: parseFloat(a),
                        [i]: parseFloat(o),
                        alpha: void 0 !== l ? parseFloat(l) : 1
                    }
                }
        },
        22307: (t, e, i) => {
            i.d(e, {
                f: () => r
            });
            var s = i(28278),
                n = i(64684);

            function r(t, e) {
                let i = t[t.length - 1];
                for (let r = 1; r <= e; r++) {
                    let a = (0, s.q)(0, e, r);
                    t.push((0, n.k)(i, 1, a))
                }
            }
        },
        22506: (t, e, i) => {
            i.d(e, {
                I: () => a
            });
            var s = i(9663);
            let n = ["setup", "read", "resolveKeyframes", "preUpdate", "update", "preRender", "render", "postRender"];
            var r = i(38310);

            function a(t, e) {
                let i = !1,
                    a = !0,
                    o = {
                        delta: 0,
                        timestamp: 0,
                        isProcessing: !1
                    },
                    l = () => i = !0,
                    h = n.reduce((t, i) => (t[i] = function(t, e) {
                        let i = new Set,
                            s = new Set,
                            n = !1,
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
                                let a = r && n ? i : s;
                                return e && o.add(t), a.has(t) || a.add(t), t
                            },
                            cancel: t => {
                                s.delete(t), o.delete(t)
                            },
                            process: t => {
                                if (l = t, n) {
                                    a = !0;
                                    return
                                }
                                n = !0, [i, s] = [s, i], i.forEach(u), e && r.Q.value && r.Q.value.frameloop[e].push(h), h = 0, i.clear(), n = !1, a && (a = !1, d.process(t))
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
                        let n = s.W.useManualTiming ? o.timestamp : performance.now();
                        i = !1, s.W.useManualTiming || (o.delta = a ? 1e3 / 60 : Math.max(Math.min(n - o.timestamp, 40), 1)), o.timestamp = n, o.isProcessing = !0, u.process(o), d.process(o), c.process(o), p.process(o), m.process(o), f.process(o), v.process(o), g.process(o), o.isProcessing = !1, i && e && (a = !1, t(y))
                    };
                return {
                    schedule: n.reduce((e, s) => {
                        let n = h[s];
                        return e[s] = (e, s = !1, r = !1) => (!i && (i = !0, a = !0, o.isProcessing || t(y)), n.schedule(e, s, r)), e
                    }, {}),
                    cancel: t => {
                        for (let e = 0; e < n.length; e++) h[n[e]].cancel(t)
                    },
                    state: o,
                    steps: h
                }
            }
        },
        22527: (t, e, i) => {
            i.d(e, {
                A: () => r
            });
            var s = i(37903);
            let n = (t, e, i) => (((1 - 3 * i + 3 * e) * t + (3 * i - 6 * e)) * t + 3 * e) * t;

            function r(t, e, i, r) {
                return t === e && i === r ? s.l : s => 0 === s || 1 === s ? s : n(function(t, e, i, s, r) {
                    let a, o, l = 0;
                    do(a = n(o = e + (i - e) / 2, s, r) - t) > 0 ? i = o : e = o; while (Math.abs(a) > 1e-7 && ++l < 12);
                    return o
                }(s, 0, 1, t, i), e, r)
            }
        },
        26476: (t, e, i) => {
            i.d(e, {
                i: () => y
            });
            var s = i(22527);
            let n = (0, s.A)(.42, 0, 1, 1),
                r = (0, s.A)(0, 0, .58, 1),
                a = (0, s.A)(.42, 0, .58, 1);
            var o = i(43477),
                l = i(80722),
                h = i(37903),
                u = i(68757),
                d = i(47104),
                c = i(31964),
                p = i(47505);
            let m = {
                    linear: h.l,
                    easeIn: n,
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
                        (0, l.V)(4 === t.length, "Cubic bezier arrays must contain four numerical values.");
                        let [e, i, n, r] = t;
                        return (0, s.A)(e, i, n, r)
                    }
                    return "string" == typeof t ? ((0, l.V)(void 0 !== m[t], `Invalid easing type '${t}'`), m[t]) : t
                };
            var v = i(18057),
                g = i(94193);

            function y({
                duration: t = 300,
                keyframes: e,
                times: i,
                ease: s = "easeInOut"
            }) {
                var n;
                let r = (0, o.h)(s) ? s.map(f) : f(s),
                    l = {
                        done: !1,
                        value: e[0]
                    },
                    h = (n = i && i.length === e.length ? i : (0, g.Z)(e), n.map(e => e * t)),
                    u = (0, v.G)(h, e, {
                        ease: Array.isArray(r) ? r : e.map(() => r || a).splice(0, e.length - 1)
                    });
                return {
                    calculatedDuration: t,
                    next: e => (l.value = u(e), l.done = e >= t, l)
                }
            }
        },
        26926: (t, e, i) => {
            i.d(e, {
                B: () => V
            });
            var s = i(17771),
                n = i(72019),
                r = i(71525),
                a = i(30645),
                o = i(33848),
                l = i(75660),
                h = i(7606),
                u = i(85034),
                d = i(29379),
                c = i(34432);
            let p = [...d.T, h.y, u.f];
            var m = i(34167),
                f = i(93730),
                v = i(28660),
                g = i(6502),
                y = i(4591),
                x = i(15473),
                w = i(50668),
                T = i(10587),
                b = i(28992),
                P = i(83926),
                S = i(44994);
            let A = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"];
            class V {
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
                    this.current = null, this.children = new Set, this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.values = new Map, this.KeyframeResolver = s.h, this.features = {}, this.valueSubscriptions = new Map, this.prevMotionValues = {}, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
                        this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection))
                    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
                        let t = n.k.now();
                        this.renderScheduledAt < t && (this.renderScheduledAt = t, r.Gt.render(this.render, !1, !0))
                    };
                    let {
                        latestValues: d,
                        renderState: c
                    } = h;
                    this.latestValues = d, this.baseTarget = { ...d
                    }, this.initialValues = e.initial ? { ...d
                    } : {}, this.renderState = c, this.parent = t, this.props = e, this.presenceContext = i, this.depth = t ? t.depth + 1 : 0, this.reducedMotionConfig = o, this.options = u, this.blockInitialAnimation = !!l, this.isControllingVariants = (0, P.e)(e), this.isVariantNode = (0, P.O)(e), this.isVariantNode && (this.variantChildren = new Set), this.manuallyAnimateOnMount = !!(t && t.current);
                    let {
                        willChange: p,
                        ...m
                    } = this.scrapeMotionValuesFromProps(e, {}, this);
                    for (let t in m) {
                        let e = m[t];
                        void 0 !== d[t] && (0, a.S)(e) && e.set(d[t], !1)
                    }
                }
                mount(t) {
                    this.current = t, b.C.set(t, this), this.projection && !this.projection.instance && this.projection.mount(t), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((t, e) => this.bindToMotionValue(e, t)), T.r.current || (0, w.U)(), this.shouldReduceMotion = "never" !== this.reducedMotionConfig && ("always" === this.reducedMotionConfig || T.O.current), this.parent && this.parent.children.add(this), this.update(this.props, this.presenceContext)
                }
                unmount() {
                    for (let t in this.projection && this.projection.unmount(), (0, r.WG)(this.notifyUpdate), (0, r.WG)(this.render), this.valueSubscriptions.forEach(t => t()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent && this.parent.children.delete(this), this.events) this.events[t].clear();
                    for (let t in this.features) {
                        let e = this.features[t];
                        e && (e.unmount(), e.isMounted = !1)
                    }
                    this.current = null
                }
                bindToMotionValue(t, e) {
                    let i;
                    this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)();
                    let s = o.f.has(t);
                    s && this.onBindTransform && this.onBindTransform();
                    let n = e.on("change", e => {
                            this.latestValues[t] = e, this.props.onUpdate && r.Gt.preRender(this.notifyUpdate), s && this.projection && (this.projection.isTransformDirty = !0)
                        }),
                        a = e.on("renderRequest", this.scheduleRender);
                    window.MotionCheckAppearSync && (i = window.MotionCheckAppearSync(this, t, e)), this.valueSubscriptions.set(t, () => {
                        n(), a(), i && i(), e.owner && e.stop()
                    })
                }
                sortNodePosition(t) {
                    return this.current && this.sortInstanceNodePosition && this.type === t.type ? this.sortInstanceNodePosition(this.current, t.current) : 0
                }
                updateFeatures() {
                    let t = "animation";
                    for (t in y.B) {
                        let e = y.B[t];
                        if (!e) continue;
                        let {
                            isEnabled: i,
                            Feature: s
                        } = e;
                        if (!this.features[t] && s && i(this.props) && (this.features[t] = new s(this)), this.features[t]) {
                            let e = this.features[t];
                            e.isMounted ? e.update() : (e.mount(), e.isMounted = !0)
                        }
                    }
                }
                triggerBuild() {
                    this.build(this.renderState, this.latestValues, this.props)
                }
                measureViewportBox() {
                    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : (0, x.ge)()
                }
                getStaticValue(t) {
                    return this.latestValues[t]
                }
                setStaticValue(t, e) {
                    this.latestValues[t] = e
                }
                update(t, e) {
                    (t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = t, this.prevPresenceContext = this.presenceContext, this.presenceContext = e;
                    for (let e = 0; e < A.length; e++) {
                        let i = A[e];
                        this.propEventSubscriptions[i] && (this.propEventSubscriptions[i](), delete this.propEventSubscriptions[i]);
                        let s = t["on" + i];
                        s && (this.propEventSubscriptions[i] = this.on(i, s))
                    }
                    this.prevMotionValues = function(t, e, i) {
                        for (let s in e) {
                            let n = e[s],
                                r = i[s];
                            if ((0, a.S)(n)) t.addValue(s, n);
                            else if ((0, a.S)(r)) t.addValue(s, (0, l.OQ)(n, {
                                owner: t
                            }));
                            else if (r !== n)
                                if (t.hasValue(s)) {
                                    let e = t.getValue(s);
                                    !0 === e.liveStyle ? e.jump(n) : e.hasAnimated || e.set(n)
                                } else {
                                    let e = t.getStaticValue(s);
                                    t.addValue(s, (0, l.OQ)(void 0 !== e ? e : n, {
                                        owner: t
                                    }))
                                }
                        }
                        for (let s in i) void 0 === e[s] && t.removeValue(s);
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
                        if ("string" == typeof i && ((0, f.i)(i) || (0, v.$)(i))) i = parseFloat(i);
                        else {
                            let s;
                            s = i, !p.find((0, c.w)(s)) && u.f.test(e) && (i = (0, m.J)(t, e))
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
                        let s = (0, S.a)(this.props, i, this.presenceContext ?.custom);
                        s && (e = s[t])
                    }
                    if (i && void 0 !== e) return e;
                    let s = this.getBaseTargetFromProps(this.props, t);
                    return void 0 === s || (0, a.S)(s) ? void 0 !== this.initialValues[t] && void 0 === e ? void 0 : this.baseTarget[t] : s
                }
                on(t, e) {
                    return this.events[t] || (this.events[t] = new g.v), this.events[t].add(e)
                }
                notify(t, ...e) {
                    this.events[t] && this.events[t].notify(...e)
                }
            }
        },
        27335: (t, e, i) => {
            i.d(e, {
                xQ: () => r
            });
            var s = i(94050),
                n = i(16288);

            function r(t = !0) {
                let e = (0, s.useContext)(n.t);
                if (null === e) return [!0, null];
                let {
                    isPresent: i,
                    onExitComplete: a,
                    register: o
                } = e, l = (0, s.useId)();
                (0, s.useEffect)(() => {
                    if (t) return o(l)
                }, [t]);
                let h = (0, s.useCallback)(() => t && a && a(l), [l, a, t]);
                return !i && a ? [!1, h] : [!0]
            }
        },
        28278: (t, e, i) => {
            i.d(e, {
                q: () => s
            });
            let s = (t, e, i) => {
                let s = e - t;
                return 0 === s ? 1 : (i - t) / s
            }
        },
        28548: (t, e, i) => {
            i.d(e, {
                P: () => iT
            });
            var s, n, r = i(95185),
                a = i(83516),
                o = i(97779);

            function l(t, e) {
                if (!Array.isArray(e)) return !1;
                let i = e.length;
                if (i !== t.length) return !1;
                for (let s = 0; s < i; s++)
                    if (e[s] !== t[s]) return !1;
                return !0
            }
            var h = i(62120),
                u = i(76135);
            let d = u._.length;
            var c = i(57926);
            let p = [...u.U].reverse(),
                m = u.U.length;

            function f(t = !1) {
                return {
                    isActive: t,
                    protectedKeys: {},
                    needsAnimating: {},
                    prevResolvedValues: {}
                }
            }

            function v() {
                return {
                    animate: f(!0),
                    whileInView: f(),
                    whileHover: f(),
                    whileTap: f(),
                    whileDrag: f(),
                    whileFocus: f(),
                    exit: f()
                }
            }
            class g {
                constructor(t) {
                    this.isMounted = !1, this.node = t
                }
                update() {}
            }
            class y extends g {
                constructor(t) {
                    super(t), t.animationState || (t.animationState = function(t) {
                        let e = e => Promise.all(e.map(({
                                animation: e,
                                options: i
                            }) => (0, a._)(t, e, i))),
                            i = v(),
                            s = !0,
                            n = e => (i, s) => {
                                let n = (0, c.K)(t, s, "exit" === e ? t.presenceContext ?.custom : void 0);
                                if (n) {
                                    let {
                                        transition: t,
                                        transitionEnd: e,
                                        ...s
                                    } = n;
                                    i = { ...i,
                                        ...s,
                                        ...e
                                    }
                                }
                                return i
                            };

                        function f(a) {
                            let {
                                props: f
                            } = t, v = function t(e) {
                                if (!e) return;
                                if (!e.isControllingVariants) {
                                    let i = e.parent && t(e.parent) || {};
                                    return void 0 !== e.props.initial && (i.initial = e.props.initial), i
                                }
                                let i = {};
                                for (let t = 0; t < d; t++) {
                                    let s = u._[t],
                                        n = e.props[s];
                                    ((0, h.w)(n) || !1 === n) && (i[s] = n)
                                }
                                return i
                            }(t.parent) || {}, g = [], y = new Set, x = {}, w = 1 / 0;
                            for (let e = 0; e < m; e++) {
                                var T, b;
                                let u = p[e],
                                    d = i[u],
                                    c = void 0 !== f[u] ? f[u] : v[u],
                                    m = (0, h.w)(c),
                                    P = u === a ? d.isActive : null;
                                !1 === P && (w = e);
                                let S = c === v[u] && c !== f[u] && m;
                                if (S && s && t.manuallyAnimateOnMount && (S = !1), d.protectedKeys = { ...x
                                    }, !d.isActive && null === P || !c && !d.prevProp || (0, r.N)(c) || "boolean" == typeof c) continue;
                                let A = (T = d.prevProp, "string" == typeof(b = c) ? b !== T : !!Array.isArray(b) && !l(b, T)),
                                    V = A || u === a && d.isActive && !S && m || e > w && m,
                                    M = !1,
                                    k = Array.isArray(c) ? c : [c],
                                    E = k.reduce(n(u), {});
                                !1 === P && (E = {});
                                let {
                                    prevResolvedValues: D = {}
                                } = d, C = { ...D,
                                    ...E
                                }, R = e => {
                                    V = !0, y.has(e) && (M = !0, y.delete(e)), d.needsAnimating[e] = !0;
                                    let i = t.getValue(e);
                                    i && (i.liveStyle = !1)
                                };
                                for (let t in C) {
                                    let e = E[t],
                                        i = D[t];
                                    if (!x.hasOwnProperty(t))((0, o.p)(e) && (0, o.p)(i) ? l(e, i) : e === i) ? void 0 !== e && y.has(t) ? R(t) : d.protectedKeys[t] = !0 : null != e ? R(t) : y.add(t)
                                }
                                d.prevProp = c, d.prevResolvedValues = E, d.isActive && (x = { ...x,
                                    ...E
                                }), s && t.blockInitialAnimation && (V = !1);
                                let j = !(S && A) || M;
                                V && j && g.push(...k.map(t => ({
                                    animation: t,
                                    options: {
                                        type: u
                                    }
                                })))
                            }
                            if (y.size) {
                                let e = {};
                                if ("boolean" != typeof f.initial) {
                                    let i = (0, c.K)(t, Array.isArray(f.initial) ? f.initial[0] : f.initial);
                                    i && i.transition && (e.transition = i.transition)
                                }
                                y.forEach(i => {
                                    let s = t.getBaseTarget(i),
                                        n = t.getValue(i);
                                    n && (n.liveStyle = !0), e[i] = s ?? null
                                }), g.push({
                                    animation: e
                                })
                            }
                            let P = !!g.length;
                            return s && (!1 === f.initial || f.initial === f.animate) && !t.manuallyAnimateOnMount && (P = !1), s = !1, P ? e(g) : Promise.resolve()
                        }
                        return {
                            animateChanges: f,
                            setActive: function(e, s) {
                                if (i[e].isActive === s) return Promise.resolve();
                                t.variantChildren ?.forEach(t => t.animationState ?.setActive(e, s)), i[e].isActive = s;
                                let n = f(e);
                                for (let t in i) i[t].protectedKeys = {};
                                return n
                            },
                            setAnimateFunction: function(i) {
                                e = i(t)
                            },
                            getState: () => i,
                            reset: () => {
                                i = v(), s = !0
                            }
                        }
                    }(t))
                }
                updateAnimationControlsSubscription() {
                    let {
                        animate: t
                    } = this.node.getProps();
                    (0, r.N)(t) && (this.unmountControls = t.subscribe(this.node))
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
            let x = 0;
            class w extends g {
                constructor() {
                    super(...arguments), this.id = x++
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
                    let s = this.node.animationState.setActive("exit", !t);
                    e && !t && s.then(() => {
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
            var T = i(37903);
            let b = {
                x: !1,
                y: !1
            };
            var P = i(99168),
                S = i(71525),
                A = i(64684),
                V = i(80722),
                M = i(5066);

            function k(t, e, i, s = {
                passive: !0
            }) {
                return t.addEventListener(e, i, s), () => t.removeEventListener(e, i)
            }
            let E = t => "mouse" === t.pointerType ? "number" != typeof t.button || t.button <= 0 : !1 !== t.isPrimary;

            function D(t) {
                return {
                    point: {
                        x: t.pageX,
                        y: t.pageY
                    }
                }
            }

            function C(t, e, i, s) {
                return k(t, e, t => E(t) && i(t, D(t)), s)
            }
            var R = i(41015);

            function j(t) {
                return t.max - t.min
            }

            function L(t, e, i, s = .5) {
                t.origin = s, t.originPoint = (0, A.k)(e.min, e.max, t.origin), t.scale = j(i) / j(e), t.translate = (0, A.k)(i.min, i.max, t.origin) - t.originPoint, (t.scale >= .9999 && t.scale <= 1.0001 || isNaN(t.scale)) && (t.scale = 1), (t.translate >= -.01 && t.translate <= .01 || isNaN(t.translate)) && (t.translate = 0)
            }

            function B(t, e, i, s) {
                L(t.x, e.x, i.x, s ? s.originX : void 0), L(t.y, e.y, i.y, s ? s.originY : void 0)
            }

            function F(t, e, i) {
                t.min = i.min + e.min, t.max = t.min + j(e)
            }

            function O(t, e, i) {
                t.min = e.min - i.min, t.max = t.min + j(e)
            }

            function U(t, e, i) {
                O(t.x, e.x, i.x), O(t.y, e.y, i.y)
            }
            var I = i(15473);

            function W(t) {
                return [t("x"), t("y")]
            }
            var $ = i(65594);
            let N = ({
                current: t
            }) => t ? t.ownerDocument.defaultView : null;

            function q(t) {
                return t && "object" == typeof t && Object.prototype.hasOwnProperty.call(t, "current")
            }
            var G = i(43249),
                X = i(89427),
                K = i(57371);
            let H = (t, e) => Math.abs(t - e);
            class Y {
                constructor(t, e, {
                    transformPagePoint: i,
                    contextWindow: s,
                    dragSnapToOrigin: n = !1
                } = {}) {
                    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.updatePoint = () => {
                            if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                            let t = _(this.lastMoveEventInfo, this.history),
                                e = null !== this.startEvent,
                                i = function(t, e) {
                                    return Math.sqrt(H(t.x, e.x) ** 2 + H(t.y, e.y) ** 2)
                                }(t.offset, {
                                    x: 0,
                                    y: 0
                                }) >= 3;
                            if (!e && !i) return;
                            let {
                                point: s
                            } = t, {
                                timestamp: n
                            } = S.uv;
                            this.history.push({ ...s,
                                timestamp: n
                            });
                            let {
                                onStart: r,
                                onMove: a
                            } = this.handlers;
                            e || (r && r(this.lastMoveEvent, t), this.startEvent = this.lastMoveEvent), a && a(this.lastMoveEvent, t)
                        }, this.handlePointerMove = (t, e) => {
                            this.lastMoveEvent = t, this.lastMoveEventInfo = z(e, this.transformPagePoint), S.Gt.update(this.updatePoint, !0)
                        }, this.handlePointerUp = (t, e) => {
                            this.end();
                            let {
                                onEnd: i,
                                onSessionEnd: s,
                                resumeAnimation: n
                            } = this.handlers;
                            if (this.dragSnapToOrigin && n && n(), !(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                            let r = _("pointercancel" === t.type ? this.lastMoveEventInfo : z(e, this.transformPagePoint), this.history);
                            this.startEvent && i && i(t, r), s && s(t, r)
                        }, !E(t)) return;
                    this.dragSnapToOrigin = n, this.handlers = e, this.transformPagePoint = i, this.contextWindow = s || window;
                    let r = z(D(t), this.transformPagePoint),
                        {
                            point: a
                        } = r,
                        {
                            timestamp: o
                        } = S.uv;
                    this.history = [{ ...a,
                        timestamp: o
                    }];
                    let {
                        onSessionStart: l
                    } = e;
                    l && l(t, _(r, this.history)), this.removeListeners = (0, X.F)(C(this.contextWindow, "pointermove", this.handlePointerMove), C(this.contextWindow, "pointerup", this.handlePointerUp), C(this.contextWindow, "pointercancel", this.handlePointerUp))
                }
                updateHandlers(t) {
                    this.handlers = t
                }
                end() {
                    this.removeListeners && this.removeListeners(), (0, S.WG)(this.updatePoint)
                }
            }

            function z(t, e) {
                return e ? {
                    point: e(t.point)
                } : t
            }

            function Q(t, e) {
                return {
                    x: t.x - e.x,
                    y: t.y - e.y
                }
            }

            function _({
                point: t
            }, e) {
                return {
                    point: t,
                    delta: Q(t, Z(e)),
                    offset: Q(t, e[0]),
                    velocity: function(t, e) {
                        if (t.length < 2) return {
                            x: 0,
                            y: 0
                        };
                        let i = t.length - 1,
                            s = null,
                            n = Z(t);
                        for (; i >= 0 && (s = t[i], !(n.timestamp - s.timestamp > (0, K.f)(.1)));) i--;
                        if (!s) return {
                            x: 0,
                            y: 0
                        };
                        let r = (0, K.X)(n.timestamp - s.timestamp);
                        if (0 === r) return {
                            x: 0,
                            y: 0
                        };
                        let a = {
                            x: (n.x - s.x) / r,
                            y: (n.y - s.y) / r
                        };
                        return a.x === 1 / 0 && (a.x = 0), a.y === 1 / 0 && (a.y = 0), a
                    }(e, .1)
                }
            }

            function Z(t) {
                return t[t.length - 1]
            }
            var J = i(28278),
                tt = i(40026);

            function te(t, e, i) {
                return {
                    min: void 0 !== e ? t.min + e : void 0,
                    max: void 0 !== i ? t.max + i - (t.max - t.min) : void 0
                }
            }

            function ti(t, e) {
                let i = e.min - t.min,
                    s = e.max - t.max;
                return e.max - e.min < t.max - t.min && ([i, s] = [s, i]), {
                    min: i,
                    max: s
                }
            }

            function ts(t, e, i) {
                return {
                    min: tn(t, e),
                    max: tn(t, i)
                }
            }

            function tn(t, e) {
                return "number" == typeof t ? t : t[e] || 0
            }
            let tr = new WeakMap;
            class ta {
                constructor(t) {
                    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = {
                        x: 0,
                        y: 0
                    }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = (0, I.ge)(), this.visualElement = t
                }
                start(t, {
                    snapToCursor: e = !1
                } = {}) {
                    let {
                        presenceContext: i
                    } = this.visualElement;
                    if (i && !1 === i.isPresent) return;
                    let s = t => {
                            let {
                                dragSnapToOrigin: i
                            } = this.getProps();
                            i ? this.pauseAnimation() : this.stopAnimation(), e && this.snapToCursor(D(t).point)
                        },
                        n = (t, e) => {
                            let {
                                drag: i,
                                dragPropagation: s,
                                onDragStart: n
                            } = this.getProps();
                            if (i && !s && (this.openDragLock && this.openDragLock(), this.openDragLock = function(t) {
                                    if ("x" === t || "y" === t)
                                        if (b[t]) return null;
                                        else return b[t] = !0, () => {
                                            b[t] = !1
                                        };
                                    return b.x || b.y ? null : (b.x = b.y = !0, () => {
                                        b.x = b.y = !1
                                    })
                                }(i), !this.openDragLock)) return;
                            this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), W(t => {
                                let e = this.getAxisMotionValue(t).get() || 0;
                                if (P.KN.test(e)) {
                                    let {
                                        projection: i
                                    } = this.visualElement;
                                    if (i && i.layout) {
                                        let s = i.layout.layoutBox[t];
                                        s && (e = j(s) * (parseFloat(e) / 100))
                                    }
                                }
                                this.originPoint[t] = e
                            }), n && S.Gt.postRender(() => n(t, e)), (0, G.g)(this.visualElement, "transform");
                            let {
                                animationState: r
                            } = this.visualElement;
                            r && r.setActive("whileDrag", !0)
                        },
                        r = (t, e) => {
                            let {
                                dragPropagation: i,
                                dragDirectionLock: s,
                                onDirectionLock: n,
                                onDrag: r
                            } = this.getProps();
                            if (!i && !this.openDragLock) return;
                            let {
                                offset: a
                            } = e;
                            if (s && null === this.currentDirection) {
                                this.currentDirection = function(t, e = 10) {
                                    let i = null;
                                    return Math.abs(t.y) > e ? i = "y" : Math.abs(t.x) > e && (i = "x"), i
                                }(a), null !== this.currentDirection && n && n(this.currentDirection);
                                return
                            }
                            this.updateAxis("x", e.point, a), this.updateAxis("y", e.point, a), this.visualElement.render(), r && r(t, e)
                        },
                        a = (t, e) => this.stop(t, e),
                        o = () => W(t => "paused" === this.getAnimationState(t) && this.getAxisMotionValue(t).animation ?.play()),
                        {
                            dragSnapToOrigin: l
                        } = this.getProps();
                    this.panSession = new Y(t, {
                        onSessionStart: s,
                        onStart: n,
                        onMove: r,
                        onSessionEnd: a,
                        resumeAnimation: o
                    }, {
                        transformPagePoint: this.visualElement.getTransformPagePoint(),
                        dragSnapToOrigin: l,
                        contextWindow: N(this.visualElement)
                    })
                }
                stop(t, e) {
                    let i = this.isDragging;
                    if (this.cancel(), !i) return;
                    let {
                        velocity: s
                    } = e;
                    this.startAnimation(s);
                    let {
                        onDragEnd: n
                    } = this.getProps();
                    n && S.Gt.postRender(() => n(t, e))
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
                        drag: s
                    } = this.getProps();
                    if (!i || !to(t, s, this.currentDirection)) return;
                    let n = this.getAxisMotionValue(t),
                        r = this.originPoint[t] + i[t];
                    this.constraints && this.constraints[t] && (r = function(t, {
                        min: e,
                        max: i
                    }, s) {
                        return void 0 !== e && t < e ? t = s ? (0, A.k)(e, t, s.min) : Math.max(t, e) : void 0 !== i && t > i && (t = s ? (0, A.k)(i, t, s.max) : Math.min(t, i)), t
                    }(r, this.constraints[t], this.elastic[t])), n.set(r)
                }
                resolveConstraints() {
                    let {
                        dragConstraints: t,
                        dragElastic: e
                    } = this.getProps(), i = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : this.visualElement.projection ?.layout, s = this.constraints;
                    t && q(t) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : t && i ? this.constraints = function(t, {
                        top: e,
                        left: i,
                        bottom: s,
                        right: n
                    }) {
                        return {
                            x: te(t.x, i, n),
                            y: te(t.y, e, s)
                        }
                    }(i.layoutBox, t) : this.constraints = !1, this.elastic = function(t = .35) {
                        return !1 === t ? t = 0 : !0 === t && (t = .35), {
                            x: ts(t, "left", "right"),
                            y: ts(t, "top", "bottom")
                        }
                    }(e), s !== this.constraints && i && this.constraints && !this.hasMutatedConstraints && W(t => {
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
                    if (!e || !q(e)) return !1;
                    let s = e.current;
                    (0, V.V)(null !== s, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.");
                    let {
                        projection: n
                    } = this.visualElement;
                    if (!n || !n.layout) return !1;
                    let r = (0, $.L)(s, n.root, this.visualElement.getTransformPagePoint()),
                        a = (t = n.layout.layoutBox, {
                            x: ti(t.x, r.x),
                            y: ti(t.y, r.y)
                        });
                    if (i) {
                        let t = i((0, R.pA)(a));
                        this.hasMutatedConstraints = !!t, t && (a = (0, R.FY)(t))
                    }
                    return a
                }
                startAnimation(t) {
                    let {
                        drag: e,
                        dragMomentum: i,
                        dragElastic: s,
                        dragTransition: n,
                        dragSnapToOrigin: r,
                        onDragTransitionEnd: a
                    } = this.getProps(), o = this.constraints || {};
                    return Promise.all(W(a => {
                        if (!to(a, e, this.currentDirection)) return;
                        let l = o && o[a] || {};
                        r && (l = {
                            min: 0,
                            max: 0
                        });
                        let h = {
                            type: "inertia",
                            velocity: i ? t[a] : 0,
                            bounceStiffness: s ? 200 : 1e6,
                            bounceDamping: s ? 40 : 1e7,
                            timeConstant: 750,
                            restDelta: 1,
                            restSpeed: 10,
                            ...n,
                            ...l
                        };
                        return this.startAxisValueAnimation(a, h)
                    })).then(a)
                }
                startAxisValueAnimation(t, e) {
                    let i = this.getAxisMotionValue(t);
                    return (0, G.g)(this.visualElement, t), i.start((0, M.f)(t, i, 0, e, this.visualElement, !1))
                }
                stopAnimation() {
                    W(t => this.getAxisMotionValue(t).stop())
                }
                pauseAnimation() {
                    W(t => this.getAxisMotionValue(t).animation ?.pause())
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
                    W(e => {
                        let {
                            drag: i
                        } = this.getProps();
                        if (!to(e, i, this.currentDirection)) return;
                        let {
                            projection: s
                        } = this.visualElement, n = this.getAxisMotionValue(e);
                        if (s && s.layout) {
                            let {
                                min: i,
                                max: r
                            } = s.layout.layoutBox[e];
                            n.set(t[e] - (0, A.k)(i, r, .5))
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
                    if (!q(e) || !i || !this.constraints) return;
                    this.stopAnimation();
                    let s = {
                        x: 0,
                        y: 0
                    };
                    W(t => {
                        let e = this.getAxisMotionValue(t);
                        if (e && !1 !== this.constraints) {
                            let i = e.get();
                            s[t] = function(t, e) {
                                let i = .5,
                                    s = j(t),
                                    n = j(e);
                                return n > s ? i = (0, J.q)(e.min, e.max - s, t.min) : s > n && (i = (0, J.q)(t.min, t.max - n, e.min)), (0, tt.q)(0, 1, i)
                            }({
                                min: i,
                                max: i
                            }, this.constraints[t])
                        }
                    });
                    let {
                        transformTemplate: n
                    } = this.visualElement.getProps();
                    this.visualElement.current.style.transform = n ? n({}, "") : "none", i.root && i.root.updateScroll(), i.updateLayout(), this.resolveConstraints(), W(e => {
                        if (!to(e, t, null)) return;
                        let i = this.getAxisMotionValue(e),
                            {
                                min: n,
                                max: r
                            } = this.constraints[e];
                        i.set((0, A.k)(n, r, s[e]))
                    })
                }
                addListeners() {
                    if (!this.visualElement.current) return;
                    tr.set(this.visualElement, this);
                    let t = C(this.visualElement.current, "pointerdown", t => {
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
                            q(t) && t.current && (this.constraints = this.resolveRefConstraints())
                        },
                        {
                            projection: i
                        } = this.visualElement,
                        s = i.addEventListener("measure", e);
                    i && !i.layout && (i.root && i.root.updateScroll(), i.updateLayout()), S.Gt.read(e);
                    let n = k(window, "resize", () => this.scalePositionWithinConstraints()),
                        r = i.addEventListener("didUpdate", ({
                            delta: t,
                            hasLayoutChanged: e
                        }) => {
                            this.isDragging && e && (W(e => {
                                let i = this.getAxisMotionValue(e);
                                i && (this.originPoint[e] += t[e].translate, i.set(i.get() + t[e].translate))
                            }), this.visualElement.render())
                        });
                    return () => {
                        n(), t(), s(), r && r()
                    }
                }
                getProps() {
                    let t = this.visualElement.getProps(),
                        {
                            drag: e = !1,
                            dragDirectionLock: i = !1,
                            dragPropagation: s = !1,
                            dragConstraints: n = !1,
                            dragElastic: r = .35,
                            dragMomentum: a = !0
                        } = t;
                    return { ...t,
                        drag: e,
                        dragDirectionLock: i,
                        dragPropagation: s,
                        dragConstraints: n,
                        dragElastic: r,
                        dragMomentum: a
                    }
                }
            }

            function to(t, e, i) {
                return (!0 === e || e === t) && (null === i || i === t)
            }
            class tl extends g {
                constructor(t) {
                    super(t), this.removeGroupControls = T.l, this.removeListeners = T.l, this.controls = new ta(t)
                }
                mount() {
                    let {
                        dragControls: t
                    } = this.node.getProps();
                    t && (this.removeGroupControls = t.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || T.l
                }
                unmount() {
                    this.removeGroupControls(), this.removeListeners()
                }
            }
            let th = t => (e, i) => {
                t && S.Gt.postRender(() => t(e, i))
            };
            class tu extends g {
                constructor() {
                    super(...arguments), this.removePointerDownListener = T.l
                }
                onPointerDown(t) {
                    this.session = new Y(t, this.createPanHandlers(), {
                        transformPagePoint: this.node.getTransformPagePoint(),
                        contextWindow: N(this.node)
                    })
                }
                createPanHandlers() {
                    let {
                        onPanSessionStart: t,
                        onPanStart: e,
                        onPan: i,
                        onPanEnd: s
                    } = this.node.getProps();
                    return {
                        onSessionStart: th(t),
                        onStart: th(e),
                        onMove: i,
                        onEnd: (t, e) => {
                            delete this.session, s && S.Gt.postRender(() => s(t, e))
                        }
                    }
                }
                mount() {
                    this.removePointerDownListener = C(this.node.current, "pointerdown", t => this.onPointerDown(t))
                }
                update() {
                    this.session && this.session.updateHandlers(this.createPanHandlers())
                }
                unmount() {
                    this.removePointerDownListener(), this.session && this.session.end()
                }
            }
            var td = i(54698);
            let {
                schedule: tc
            } = (0, i(22506).I)(queueMicrotask, !1);
            var tp = i(94050),
                tm = i(27335),
                tf = i(64894);
            let tv = (0, tp.createContext)({}),
                tg = {
                    hasAnimatedSinceResize: !0,
                    hasEverUpdated: !1
                };

            function ty(t, e) {
                return e.max === e.min ? 0 : t / (e.max - e.min) * 100
            }
            let tx = {
                correct: (t, e) => {
                    if (!e.target) return t;
                    if ("string" == typeof t)
                        if (!P.px.test(t)) return t;
                        else t = parseFloat(t);
                    let i = ty(t, e.target.x),
                        s = ty(t, e.target.y);
                    return `${i}% ${s}%`
                }
            };
            var tw = i(85034),
                tT = i(91882);
            class tb extends tp.Component {
                componentDidMount() {
                    let {
                        visualElement: t,
                        layoutGroup: e,
                        switchLayoutGroup: i,
                        layoutId: s
                    } = this.props, {
                        projection: n
                    } = t;
                    (0, tT.$)(tS), n && (e.group && e.group.add(n), i && i.register && s && i.register(n), n.root.didUpdate(), n.addEventListener("animationComplete", () => {
                        this.safeToRemove()
                    }), n.setOptions({ ...n.options,
                        onExitComplete: () => this.safeToRemove()
                    })), tg.hasEverUpdated = !0
                }
                getSnapshotBeforeUpdate(t) {
                    let {
                        layoutDependency: e,
                        visualElement: i,
                        drag: s,
                        isPresent: n
                    } = this.props, {
                        projection: r
                    } = i;
                    return r && (r.isPresent = n, s || t.layoutDependency !== e || void 0 === e || t.isPresent !== n ? r.willUpdate() : this.safeToRemove(), t.isPresent !== n && (n ? r.promote() : r.relegate() || S.Gt.postRender(() => {
                        let t = r.getStack();
                        t && t.members.length || this.safeToRemove()
                    }))), null
                }
                componentDidUpdate() {
                    let {
                        projection: t
                    } = this.props.visualElement;
                    t && (t.root.didUpdate(), tc.postRender(() => {
                        !t.currentAnimation && t.isLead() && this.safeToRemove()
                    }))
                }
                componentWillUnmount() {
                    let {
                        visualElement: t,
                        layoutGroup: e,
                        switchLayoutGroup: i
                    } = this.props, {
                        projection: s
                    } = t;
                    s && (s.scheduleCheckAfterUnmount(), e && e.group && e.group.remove(s), i && i.deregister && i.deregister(s))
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

            function tP(t) {
                let [e, i] = (0, tm.xQ)(), s = (0, tp.useContext)(tf.L);
                return (0, td.jsx)(tb, { ...t,
                    layoutGroup: s,
                    switchLayoutGroup: (0, tp.useContext)(tv),
                    isPresent: e,
                    safeToRemove: i
                })
            }
            let tS = {
                borderRadius: { ...tx,
                    applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"]
                },
                borderTopLeftRadius: tx,
                borderTopRightRadius: tx,
                borderBottomLeftRadius: tx,
                borderBottomRightRadius: tx,
                boxShadow: {
                    correct: (t, {
                        treeScale: e,
                        projectionDelta: i
                    }) => {
                        let s = tw.f.parse(t);
                        if (s.length > 5) return t;
                        let n = tw.f.createTransformer(t),
                            r = +("number" != typeof s[0]),
                            a = i.x.scale * e.x,
                            o = i.y.scale * e.y;
                        s[0 + r] /= a, s[1 + r] /= o;
                        let l = (0, A.k)(a, o, .5);
                        return "number" == typeof s[2 + r] && (s[2 + r] /= l), "number" == typeof s[3 + r] && (s[3 + r] /= l), n(s)
                    }
                }
            };
            var tA = i(38310),
                tV = i(40268),
                tM = i(3681),
                tk = i(6063),
                tE = i(72019),
                tD = i(40890),
                tC = i(75660),
                tR = i(6502),
                tj = i(30463),
                tL = i(7357),
                tB = i(55144);
            let tF = (t, e) => t.depth - e.depth;
            class tO {
                constructor() {
                    this.children = [], this.isDirty = !1
                }
                add(t) {
                    (0, tB.Kq)(this.children, t), this.isDirty = !0
                }
                remove(t) {
                    (0, tB.Ai)(this.children, t), this.isDirty = !0
                }
                forEach(t) {
                    this.isDirty && this.children.sort(tF), this.isDirty = !1, this.children.forEach(t)
                }
            }
            var tU = i(30645);

            function tI(t) {
                return (0, tU.S)(t) ? t.get() : t
            }
            var tW = i(31964);
            let t$ = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"],
                tN = t$.length,
                tq = t => "string" == typeof t ? parseFloat(t) : t,
                tG = t => "number" == typeof t || P.px.test(t);

            function tX(t, e) {
                return void 0 !== t[e] ? t[e] : t.borderRadius
            }
            let tK = tY(0, .5, tW.yT),
                tH = tY(.5, .95, T.l);

            function tY(t, e, i) {
                return s => s < t ? 0 : s > e ? 1 : i((0, J.q)(t, e, s))
            }

            function tz(t, e) {
                t.min = e.min, t.max = e.max
            }

            function tQ(t, e) {
                tz(t.x, e.x), tz(t.y, e.y)
            }

            function t_(t, e) {
                t.translate = e.translate, t.scale = e.scale, t.originPoint = e.originPoint, t.origin = e.origin
            }
            var tZ = i(72442);

            function tJ(t, e, i, s, n) {
                return t -= e, t = (0, tZ.hq)(t, 1 / i, s), void 0 !== n && (t = (0, tZ.hq)(t, 1 / n, s)), t
            }

            function t0(t, e, [i, s, n], r, a) {
                ! function(t, e = 0, i = 1, s = .5, n, r = t, a = t) {
                    if (P.KN.test(e) && (e = parseFloat(e), e = (0, A.k)(a.min, a.max, e / 100) - a.min), "number" != typeof e) return;
                    let o = (0, A.k)(r.min, r.max, s);
                    t === r && (o -= e), t.min = tJ(t.min, e, i, o, n), t.max = tJ(t.max, e, i, o, n)
                }(t, e[i], e[s], e[n], e.scale, r, a)
            }
            let t1 = ["x", "scaleX", "originX"],
                t5 = ["y", "scaleY", "originY"];

            function t2(t, e, i, s) {
                t0(t.x, e, t1, i ? i.x : void 0, s ? s.x : void 0), t0(t.y, e, t5, i ? i.y : void 0, s ? s.y : void 0)
            }

            function t3(t) {
                return 0 === t.translate && 1 === t.scale
            }

            function t4(t) {
                return t3(t.x) && t3(t.y)
            }

            function t9(t, e) {
                return t.min === e.min && t.max === e.max
            }

            function t6(t, e) {
                return Math.round(t.min) === Math.round(e.min) && Math.round(t.max) === Math.round(e.max)
            }

            function t7(t, e) {
                return t6(t.x, e.x) && t6(t.y, e.y)
            }

            function t8(t) {
                return j(t.x) / j(t.y)
            }

            function et(t, e) {
                return t.translate === e.translate && t.scale === e.scale && t.originPoint === e.originPoint
            }
            class ee {
                constructor() {
                    this.members = []
                }
                add(t) {
                    (0, tB.Kq)(this.members, t), t.scheduleRender()
                }
                remove(t) {
                    if ((0, tB.Ai)(this.members, t), t === this.prevLead && (this.prevLead = void 0), t === this.lead) {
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
                            crossfade: s
                        } = t.options;
                        !1 === s && i.hide()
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
            var ei = i(45201);
            let es = {
                    nodes: 0,
                    calculatedTargetDeltas: 0,
                    calculatedProjections: 0
                },
                en = ["", "X", "Y", "Z"],
                er = {
                    visibility: "hidden"
                },
                ea = 0;

            function eo(t, e, i, s) {
                let {
                    latestValues: n
                } = e;
                n[t] && (i[t] = n[t], e.setStaticValue(t, 0), s && (s[t] = 0))
            }

            function el({
                attachResizeListener: t,
                defaultParent: e,
                measureScroll: i,
                checkIsScrollRoot: s,
                resetTransform: n
            }) {
                return class {
                    constructor(t = {}, i = e ?.()) {
                        this.id = ea++, this.animationId = 0, this.children = new Set, this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = {
                            x: 1,
                            y: 1
                        }, this.eventHandlers = new Map, this.hasTreeAnimated = !1, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
                            this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots())
                        }, this.updateProjection = () => {
                            this.projectionUpdateScheduled = !1, tA.Q.value && (es.nodes = es.calculatedTargetDeltas = es.calculatedProjections = 0), this.nodes.forEach(ed), this.nodes.forEach(ey), this.nodes.forEach(ex), this.nodes.forEach(ec), tA.Q.addProjectionMetrics && tA.Q.addProjectionMetrics(es)
                        }, this.resolvedRelativeTargetAt = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = new Map, this.latestValues = t, this.root = i ? i.root || i : this, this.path = i ? [...i.path, i] : [], this.parent = i, this.depth = i ? i.depth + 1 : 0;
                        for (let t = 0; t < this.path.length; t++) this.path[t].shouldResetTransform = !0;
                        this.root === this && (this.nodes = new tO)
                    }
                    addEventListener(t, e) {
                        return this.eventHandlers.has(t) || this.eventHandlers.set(t, new tR.v), this.eventHandlers.get(t).add(e)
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
                        this.isSVG = (0, tV.x)(e) && !(0, tM.h)(e), this.instance = e;
                        let {
                            layoutId: i,
                            layout: s,
                            visualElement: n
                        } = this.options;
                        if (n && !n.current && n.mount(e), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (s || i) && (this.isLayoutDirty = !0), t) {
                            let i, s = () => this.root.updateBlockedByResize = !1;
                            t(e, () => {
                                this.root.updateBlockedByResize = !0, i && i(), i = function(t, e) {
                                    let i = tE.k.now(),
                                        s = ({
                                            timestamp: e
                                        }) => {
                                            let n = e - i;
                                            n >= 250 && ((0, S.WG)(s), t(n - 250))
                                        };
                                    return S.Gt.setup(s, !0), () => (0, S.WG)(s)
                                }(s, 250), tg.hasAnimatedSinceResize && (tg.hasAnimatedSinceResize = !1, this.nodes.forEach(eg))
                            })
                        }
                        i && this.root.registerSharedNode(i, this), !1 !== this.options.animate && n && (i || s) && this.addEventListener("didUpdate", ({
                            delta: t,
                            hasLayoutChanged: e,
                            hasRelativeLayoutChanged: i,
                            layout: s
                        }) => {
                            if (this.isTreeAnimationBlocked()) {
                                this.target = void 0, this.relativeTarget = void 0;
                                return
                            }
                            let r = this.options.transition || n.getDefaultTransition() || eA,
                                {
                                    onLayoutAnimationStart: a,
                                    onLayoutAnimationComplete: o
                                } = n.getProps(),
                                l = !this.targetLayout || !t7(this.targetLayout, s),
                                h = !e && i;
                            if (this.options.layoutRoot || this.resumeFrom || h || e && (l || !this.currentAnimation)) {
                                this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
                                let e = { ...(0, tk.r)(r, "layout"),
                                    onPlay: a,
                                    onComplete: o
                                };
                                (n.shouldReduceMotion || this.options.layoutRoot) && (e.delay = 0, e.type = !1), this.startAnimation(e), this.setAnimationOrigin(t, h)
                            } else e || eg(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
                            this.targetLayout = s
                        })
                    }
                    unmount() {
                        this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
                        let t = this.getStack();
                        t && t.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), (0, S.WG)(this.updateProjection)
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
                        !this.isUpdateBlocked() && (this.isUpdating = !0, this.nodes && this.nodes.forEach(ew), this.animationId++)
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
                                let s = (0, tL.P)(i);
                                if (window.MotionHasOptimisedAnimation(s, "transform")) {
                                    let {
                                        layout: t,
                                        layoutId: i
                                    } = e.options;
                                    window.MotionCancelOptimisedAnimation(s, "transform", S.Gt, !(t || i))
                                }
                                let {
                                    parent: n
                                } = e;
                                n && !n.hasCheckedOptimisedAppear && t(n)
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
                        let s = this.getTransformTemplate();
                        this.prevTransformTemplateValue = s ? s(this.latestValues, "") : void 0, this.updateSnapshot(), t && this.notifyListeners("willUpdate")
                    }
                    update() {
                        if (this.updateScheduled = !1, this.isUpdateBlocked()) {
                            this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(em);
                            return
                        }
                        this.isUpdating || this.nodes.forEach(ef), this.isUpdating = !1, this.nodes.forEach(ev), this.nodes.forEach(eh), this.nodes.forEach(eu), this.clearAllSnapshots();
                        let t = tE.k.now();
                        S.uv.delta = (0, tt.q)(0, 1e3 / 60, t - S.uv.timestamp), S.uv.timestamp = t, S.uv.isProcessing = !0, S.PP.update.process(S.uv), S.PP.preRender.process(S.uv), S.PP.render.process(S.uv), S.uv.isProcessing = !1
                    }
                    didUpdate() {
                        this.updateScheduled || (this.updateScheduled = !0, tc.read(this.scheduleUpdate))
                    }
                    clearAllSnapshots() {
                        this.nodes.forEach(ep), this.sharedNodes.forEach(eT)
                    }
                    scheduleUpdateProjection() {
                        this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, S.Gt.preRender(this.updateProjection, !1, !0))
                    }
                    scheduleCheckAfterUnmount() {
                        S.Gt.postRender(() => {
                            this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed()
                        })
                    }
                    updateSnapshot() {
                        !this.snapshot && this.instance && (this.snapshot = this.measure(), !this.snapshot || j(this.snapshot.measuredBox.x) || j(this.snapshot.measuredBox.y) || (this.snapshot = void 0))
                    }
                    updateLayout() {
                        if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)) return;
                        if (this.resumeFrom && !this.resumeFrom.instance)
                            for (let t = 0; t < this.path.length; t++) this.path[t].updateScroll();
                        let t = this.layout;
                        this.layout = this.measure(!1), this.layoutCorrected = (0, I.ge)(), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
                        let {
                            visualElement: e
                        } = this.options;
                        e && e.notify("LayoutMeasure", this.layout.layoutBox, t ? t.layoutBox : void 0)
                    }
                    updateScroll(t = "measure") {
                        let e = !!(this.options.layoutScroll && this.instance);
                        if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === t && (e = !1), e && this.instance) {
                            let e = s(this.instance);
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
                        if (!n) return;
                        let t = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout,
                            e = this.projectionDelta && !t4(this.projectionDelta),
                            i = this.getTransformTemplate(),
                            s = i ? i(this.latestValues, "") : void 0,
                            r = s !== this.prevTransformTemplateValue;
                        t && this.instance && (e || (0, ei.HD)(this.latestValues) || r) && (n(this.instance, s), this.shouldResetTransform = !1, this.scheduleRender())
                    }
                    measure(t = !0) {
                        var e;
                        let i = this.measurePageBox(),
                            s = this.removeElementScroll(i);
                        return t && (s = this.removeTransform(s)), ek((e = s).x), ek(e.y), {
                            animationId: this.root.animationId,
                            measuredBox: i,
                            layoutBox: s,
                            latestValues: {},
                            source: this.id
                        }
                    }
                    measurePageBox() {
                        let {
                            visualElement: t
                        } = this.options;
                        if (!t) return (0, I.ge)();
                        let e = t.measureViewportBox();
                        if (!(this.scroll ?.wasRoot || this.path.some(eD))) {
                            let {
                                scroll: t
                            } = this.root;
                            t && ((0, tZ.Ql)(e.x, t.offset.x), (0, tZ.Ql)(e.y, t.offset.y))
                        }
                        return e
                    }
                    removeElementScroll(t) {
                        let e = (0, I.ge)();
                        if (tQ(e, t), this.scroll ?.wasRoot) return e;
                        for (let i = 0; i < this.path.length; i++) {
                            let s = this.path[i],
                                {
                                    scroll: n,
                                    options: r
                                } = s;
                            s !== this.root && n && r.layoutScroll && (n.wasRoot && tQ(e, t), (0, tZ.Ql)(e.x, n.offset.x), (0, tZ.Ql)(e.y, n.offset.y))
                        }
                        return e
                    }
                    applyTransform(t, e = !1) {
                        let i = (0, I.ge)();
                        tQ(i, t);
                        for (let t = 0; t < this.path.length; t++) {
                            let s = this.path[t];
                            !e && s.options.layoutScroll && s.scroll && s !== s.root && (0, tZ.Ww)(i, {
                                x: -s.scroll.offset.x,
                                y: -s.scroll.offset.y
                            }), (0, ei.HD)(s.latestValues) && (0, tZ.Ww)(i, s.latestValues)
                        }
                        return (0, ei.HD)(this.latestValues) && (0, tZ.Ww)(i, this.latestValues), i
                    }
                    removeTransform(t) {
                        let e = (0, I.ge)();
                        tQ(e, t);
                        for (let t = 0; t < this.path.length; t++) {
                            let i = this.path[t];
                            if (!i.instance || !(0, ei.HD)(i.latestValues)) continue;
                            (0, ei.vk)(i.latestValues) && i.updateSnapshot();
                            let s = (0, I.ge)();
                            tQ(s, i.measurePageBox()), t2(e, i.latestValues, i.snapshot ? i.snapshot.layoutBox : void 0, s)
                        }
                        return (0, ei.HD)(this.latestValues) && t2(e, this.latestValues), e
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
                        this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== S.uv.timestamp && this.relativeParent.resolveTargetDelta(!0)
                    }
                    resolveTargetDelta(t = !1) {
                        let e = this.getLead();
                        this.isProjectionDirty || (this.isProjectionDirty = e.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = e.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = e.isSharedProjectionDirty);
                        let i = !!this.resumingFrom || this !== e;
                        if (!(t || i && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent ?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize)) return;
                        let {
                            layout: s,
                            layoutId: n
                        } = this.options;
                        if (this.layout && (s || n)) {
                            if (this.resolvedRelativeTargetAt = S.uv.timestamp, !this.targetDelta && !this.relativeTarget) {
                                let t = this.getClosestProjectingParent();
                                t && t.layout && 1 !== this.animationProgress ? (this.relativeParent = t, this.forceRelativeParentToResolveTarget(), this.relativeTarget = (0, I.ge)(), this.relativeTargetOrigin = (0, I.ge)(), U(this.relativeTargetOrigin, this.layout.layoutBox, t.layout.layoutBox), tQ(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
                            }
                            if (this.relativeTarget || this.targetDelta) {
                                if (this.target || (this.target = (0, I.ge)(), this.targetWithTransforms = (0, I.ge)()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target) {
                                    var r, a, o;
                                    this.forceRelativeParentToResolveTarget(), r = this.target, a = this.relativeTarget, o = this.relativeParent.target, F(r.x, a.x, o.x), F(r.y, a.y, o.y)
                                } else this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : tQ(this.target, this.layout.layoutBox), (0, tZ.o4)(this.target, this.targetDelta)) : tQ(this.target, this.layout.layoutBox);
                                if (this.attemptToResolveRelativeTarget) {
                                    this.attemptToResolveRelativeTarget = !1;
                                    let t = this.getClosestProjectingParent();
                                    t && !!t.resumingFrom == !!this.resumingFrom && !t.options.layoutScroll && t.target && 1 !== this.animationProgress ? (this.relativeParent = t, this.forceRelativeParentToResolveTarget(), this.relativeTarget = (0, I.ge)(), this.relativeTargetOrigin = (0, I.ge)(), U(this.relativeTargetOrigin, this.target, t.target), tQ(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
                                }
                                tA.Q.value && es.calculatedTargetDeltas++
                            }
                        }
                    }
                    getClosestProjectingParent() {
                        if (!(!this.parent || (0, ei.vk)(this.parent.latestValues) || (0, ei.vF)(this.parent.latestValues)))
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
                        if ((this.isProjectionDirty || this.parent ?.isProjectionDirty) && (i = !1), e && (this.isSharedProjectionDirty || this.isTransformDirty) && (i = !1), this.resolvedRelativeTargetAt === S.uv.timestamp && (i = !1), i) return;
                        let {
                            layout: s,
                            layoutId: n
                        } = this.options;
                        if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(s || n)) return;
                        tQ(this.layoutCorrected, this.layout.layoutBox);
                        let r = this.treeScale.x,
                            a = this.treeScale.y;
                        (0, tZ.OU)(this.layoutCorrected, this.treeScale, this.path, e), t.layout && !t.target && (1 !== this.treeScale.x || 1 !== this.treeScale.y) && (t.target = t.layout.layoutBox, t.targetWithTransforms = (0, I.ge)());
                        let {
                            target: o
                        } = t;
                        if (!o) {
                            this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
                            return
                        }
                        this.projectionDelta && this.prevProjectionDelta ? (t_(this.prevProjectionDelta.x, this.projectionDelta.x), t_(this.prevProjectionDelta.y, this.projectionDelta.y)) : this.createProjectionDeltas(), B(this.projectionDelta, this.layoutCorrected, o, this.latestValues), this.treeScale.x === r && this.treeScale.y === a && et(this.projectionDelta.x, this.prevProjectionDelta.x) && et(this.projectionDelta.y, this.prevProjectionDelta.y) || (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", o)), tA.Q.value && es.calculatedProjections++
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
                        this.prevProjectionDelta = (0, I.xU)(), this.projectionDelta = (0, I.xU)(), this.projectionDeltaWithTransform = (0, I.xU)()
                    }
                    setAnimationOrigin(t, e = !1) {
                        let i, s = this.snapshot,
                            n = s ? s.latestValues : {},
                            r = { ...this.latestValues
                            },
                            a = (0, I.xU)();
                        this.relativeParent && this.relativeParent.options.layoutRoot || (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !e;
                        let o = (0, I.ge)(),
                            l = (s ? s.source : void 0) !== (this.layout ? this.layout.source : void 0),
                            h = this.getStack(),
                            u = !h || h.members.length <= 1,
                            d = !!(l && !u && !0 === this.options.crossfade && !this.path.some(eS));
                        this.animationProgress = 0, this.mixTargetDelta = e => {
                            let s = e / 1e3;
                            if (eb(a.x, t.x, s), eb(a.y, t.y, s), this.setTargetDelta(a), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout) {
                                var h, c, p, m, f, v;
                                U(o, this.layout.layoutBox, this.relativeParent.layout.layoutBox), p = this.relativeTarget, m = this.relativeTargetOrigin, f = o, v = s, eP(p.x, m.x, f.x, v), eP(p.y, m.y, f.y, v), i && (h = this.relativeTarget, c = i, t9(h.x, c.x) && t9(h.y, c.y)) && (this.isProjectionDirty = !1), i || (i = (0, I.ge)()), tQ(i, this.relativeTarget)
                            }
                            l && (this.animationValues = r, function(t, e, i, s, n, r) {
                                n ? (t.opacity = (0, A.k)(0, i.opacity ?? 1, tK(s)), t.opacityExit = (0, A.k)(e.opacity ?? 1, 0, tH(s))) : r && (t.opacity = (0, A.k)(e.opacity ?? 1, i.opacity ?? 1, s));
                                for (let n = 0; n < tN; n++) {
                                    let r = `border${t$[n]}Radius`,
                                        a = tX(e, r),
                                        o = tX(i, r);
                                    (void 0 !== a || void 0 !== o) && (a || (a = 0), o || (o = 0), 0 === a || 0 === o || tG(a) === tG(o) ? (t[r] = Math.max((0, A.k)(tq(a), tq(o), s), 0), (P.KN.test(o) || P.KN.test(a)) && (t[r] += "%")) : t[r] = o)
                                }(e.rotate || i.rotate) && (t.rotate = (0, A.k)(e.rotate || 0, i.rotate || 0, s))
                            }(r, n, this.latestValues, s, d, u)), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = s
                        }, this.mixTargetDelta(1e3 * !!this.options.layoutRoot)
                    }
                    startAnimation(t) {
                        this.notifyListeners("animationStart"), this.currentAnimation ?.stop(), this.resumingFrom ?.currentAnimation ?.stop(), this.pendingAnimation && ((0, S.WG)(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = S.Gt.update(() => {
                            tg.hasAnimatedSinceResize = !0, tD.q.layout++, this.motionValue || (this.motionValue = (0, tC.OQ)(0)), this.currentAnimation = (0, tj.z)(this.motionValue, [0, 1e3], { ...t,
                                velocity: 0,
                                isSync: !0,
                                onUpdate: e => {
                                    this.mixTargetDelta(e), t.onUpdate && t.onUpdate(e)
                                },
                                onStop: () => {
                                    tD.q.layout--
                                },
                                onComplete: () => {
                                    tD.q.layout--, t.onComplete && t.onComplete(), this.completeAnimation()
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
                                layout: s,
                                latestValues: n
                            } = t;
                        if (e && i && s) {
                            if (this !== t && this.layout && s && eE(this.options.animationType, this.layout.layoutBox, s.layoutBox)) {
                                i = this.target || (0, I.ge)();
                                let e = j(this.layout.layoutBox.x);
                                i.x.min = t.target.x.min, i.x.max = i.x.min + e;
                                let s = j(this.layout.layoutBox.y);
                                i.y.min = t.target.y.min, i.y.max = i.y.min + s
                            }
                            tQ(e, i), (0, tZ.Ww)(e, n), B(this.projectionDeltaWithTransform, this.layoutCorrected, e, n)
                        }
                    }
                    registerSharedNode(t, e) {
                        this.sharedNodes.has(t) || this.sharedNodes.set(t, new ee), this.sharedNodes.get(t).add(e);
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
                        let s = this.getStack();
                        s && s.promote(this, i), t && (this.projectionDelta = void 0, this.needsReset = !0), e && this.setOptions({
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
                        let s = {};
                        i.z && eo("z", t, s, this.animationValues);
                        for (let e = 0; e < en.length; e++) eo(`rotate${en[e]}`, t, s, this.animationValues), eo(`skew${en[e]}`, t, s, this.animationValues);
                        for (let e in t.render(), s) t.setStaticValue(e, s[e]), this.animationValues && (this.animationValues[e] = s[e]);
                        t.scheduleRender()
                    }
                    getProjectionStyles(t) {
                        if (!this.instance || this.isSVG) return;
                        if (!this.isVisible) return er;
                        let e = {
                                visibility: ""
                            },
                            i = this.getTransformTemplate();
                        if (this.needsReset) return this.needsReset = !1, e.opacity = "", e.pointerEvents = tI(t ?.pointerEvents) || "", e.transform = i ? i(this.latestValues, "") : "none", e;
                        let s = this.getLead();
                        if (!this.projectionDelta || !this.layout || !s.target) {
                            let e = {};
                            return this.options.layoutId && (e.opacity = void 0 !== this.latestValues.opacity ? this.latestValues.opacity : 1, e.pointerEvents = tI(t ?.pointerEvents) || ""), this.hasProjected && !(0, ei.HD)(this.latestValues) && (e.transform = i ? i({}, "") : "none", this.hasProjected = !1), e
                        }
                        let n = s.animationValues || s.latestValues;
                        this.applyTransformsToTarget(), e.transform = function(t, e, i) {
                            let s = "",
                                n = t.x.translate / e.x,
                                r = t.y.translate / e.y,
                                a = i ?.z || 0;
                            if ((n || r || a) && (s = `translate3d(${n}px, ${r}px, ${a}px) `), (1 !== e.x || 1 !== e.y) && (s += `scale(${1/e.x}, ${1/e.y}) `), i) {
                                let {
                                    transformPerspective: t,
                                    rotate: e,
                                    rotateX: n,
                                    rotateY: r,
                                    skewX: a,
                                    skewY: o
                                } = i;
                                t && (s = `perspective(${t}px) ${s}`), e && (s += `rotate(${e}deg) `), n && (s += `rotateX(${n}deg) `), r && (s += `rotateY(${r}deg) `), a && (s += `skewX(${a}deg) `), o && (s += `skewY(${o}deg) `)
                            }
                            let o = t.x.scale * e.x,
                                l = t.y.scale * e.y;
                            return (1 !== o || 1 !== l) && (s += `scale(${o}, ${l})`), s || "none"
                        }(this.projectionDeltaWithTransform, this.treeScale, n), i && (e.transform = i(n, e.transform));
                        let {
                            x: r,
                            y: a
                        } = this.projectionDelta;
                        for (let t in e.transformOrigin = `${100*r.origin}% ${100*a.origin}% 0`, s.animationValues ? e.opacity = s === this ? n.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : n.opacityExit : e.opacity = s === this ? void 0 !== n.opacity ? n.opacity : "" : void 0 !== n.opacityExit ? n.opacityExit : 0, tT.H) {
                            if (void 0 === n[t]) continue;
                            let {
                                correct: i,
                                applyTo: r,
                                isCSSVariable: a
                            } = tT.H[t], o = "none" === e.transform ? n[t] : i(n[t], s);
                            if (r) {
                                let t = r.length;
                                for (let i = 0; i < t; i++) e[r[i]] = o
                            } else a ? this.options.visualElement.renderState.vars[t] = o : e[t] = o
                        }
                        return this.options.layoutId && (e.pointerEvents = s === this ? tI(t ?.pointerEvents) || "" : "none"), e
                    }
                    clearSnapshot() {
                        this.resumeFrom = this.snapshot = void 0
                    }
                    resetTree() {
                        this.root.nodes.forEach(t => t.currentAnimation ?.stop()), this.root.nodes.forEach(em), this.root.sharedNodes.clear()
                    }
                }
            }

            function eh(t) {
                t.updateLayout()
            }

            function eu(t) {
                let e = t.resumeFrom ?.snapshot || t.snapshot;
                if (t.isLead() && t.layout && e && t.hasListeners("didUpdate")) {
                    let {
                        layoutBox: i,
                        measuredBox: s
                    } = t.layout, {
                        animationType: n
                    } = t.options, r = e.source !== t.layout.source;
                    "size" === n ? W(t => {
                        let s = r ? e.measuredBox[t] : e.layoutBox[t],
                            n = j(s);
                        s.min = i[t].min, s.max = s.min + n
                    }) : eE(n, e.layoutBox, i) && W(s => {
                        let n = r ? e.measuredBox[s] : e.layoutBox[s],
                            a = j(i[s]);
                        n.max = n.min + a, t.relativeTarget && !t.currentAnimation && (t.isProjectionDirty = !0, t.relativeTarget[s].max = t.relativeTarget[s].min + a)
                    });
                    let a = (0, I.xU)();
                    B(a, i, e.layoutBox);
                    let o = (0, I.xU)();
                    r ? B(o, t.applyTransform(s, !0), e.measuredBox) : B(o, i, e.layoutBox);
                    let l = !t4(a),
                        h = !1;
                    if (!t.resumeFrom) {
                        let s = t.getClosestProjectingParent();
                        if (s && !s.resumeFrom) {
                            let {
                                snapshot: n,
                                layout: r
                            } = s;
                            if (n && r) {
                                let a = (0, I.ge)();
                                U(a, e.layoutBox, n.layoutBox);
                                let o = (0, I.ge)();
                                U(o, i, r.layoutBox), t7(a, o) || (h = !0), s.options.layoutRoot && (t.relativeTarget = o, t.relativeTargetOrigin = a, t.relativeParent = s)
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

            function ed(t) {
                tA.Q.value && es.nodes++, t.parent && (t.isProjecting() || (t.isProjectionDirty = t.parent.isProjectionDirty), t.isSharedProjectionDirty || (t.isSharedProjectionDirty = !!(t.isProjectionDirty || t.parent.isProjectionDirty || t.parent.isSharedProjectionDirty)), t.isTransformDirty || (t.isTransformDirty = t.parent.isTransformDirty))
            }

            function ec(t) {
                t.isProjectionDirty = t.isSharedProjectionDirty = t.isTransformDirty = !1
            }

            function ep(t) {
                t.clearSnapshot()
            }

            function em(t) {
                t.clearMeasurements()
            }

            function ef(t) {
                t.isLayoutDirty = !1
            }

            function ev(t) {
                let {
                    visualElement: e
                } = t.options;
                e && e.getProps().onBeforeLayoutMeasure && e.notify("BeforeLayoutMeasure"), t.resetTransform()
            }

            function eg(t) {
                t.finishAnimation(), t.targetDelta = t.relativeTarget = t.target = void 0, t.isProjectionDirty = !0
            }

            function ey(t) {
                t.resolveTargetDelta()
            }

            function ex(t) {
                t.calcProjection()
            }

            function ew(t) {
                t.resetSkewAndRotation()
            }

            function eT(t) {
                t.removeLeadSnapshot()
            }

            function eb(t, e, i) {
                t.translate = (0, A.k)(e.translate, 0, i), t.scale = (0, A.k)(e.scale, 1, i), t.origin = e.origin, t.originPoint = e.originPoint
            }

            function eP(t, e, i, s) {
                t.min = (0, A.k)(e.min, i.min, s), t.max = (0, A.k)(e.max, i.max, s)
            }

            function eS(t) {
                return t.animationValues && void 0 !== t.animationValues.opacityExit
            }
            let eA = {
                    duration: .45,
                    ease: [.4, 0, .1, 1]
                },
                eV = t => "undefined" != typeof navigator && navigator.userAgent && navigator.userAgent.toLowerCase().includes(t),
                eM = eV("applewebkit/") && !eV("chrome/") ? Math.round : T.l;

            function ek(t) {
                t.min = eM(t.min), t.max = eM(t.max)
            }

            function eE(t, e, i) {
                return "position" === t || "preserve-aspect" === t && !(.2 >= Math.abs(t8(e) - t8(i)))
            }

            function eD(t) {
                return t !== t.root && t.scroll ?.wasRoot
            }
            let eC = el({
                    attachResizeListener: (t, e) => k(t, "resize", e),
                    measureScroll: () => ({
                        x: document.documentElement.scrollLeft || document.body.scrollLeft,
                        y: document.documentElement.scrollTop || document.body.scrollTop
                    }),
                    checkIsScrollRoot: () => !0
                }),
                eR = {
                    current: void 0
                },
                ej = el({
                    measureScroll: t => ({
                        x: t.scrollLeft,
                        y: t.scrollTop
                    }),
                    defaultParent: () => {
                        if (!eR.current) {
                            let t = new eC({});
                            t.mount(window), t.setOptions({
                                layoutScroll: !0
                            }), eR.current = t
                        }
                        return eR.current
                    },
                    resetTransform: (t, e) => {
                        t.style.transform = void 0 !== e ? e : "none"
                    },
                    checkIsScrollRoot: t => "fixed" === window.getComputedStyle(t).position
                });
            var eL = i(93120);

            function eB(t, e) {
                let i = (0, eL.K)(t),
                    s = new AbortController;
                return [i, {
                    passive: !0,
                    ...e,
                    signal: s.signal
                }, () => s.abort()]
            }

            function eF(t) {
                return !("touch" === t.pointerType || b.x || b.y)
            }

            function eO(t, e, i) {
                let {
                    props: s
                } = t;
                t.animationState && s.whileHover && t.animationState.setActive("whileHover", "Start" === i);
                let n = s["onHover" + i];
                n && S.Gt.postRender(() => n(e, D(e)))
            }
            class eU extends g {
                mount() {
                    let {
                        current: t
                    } = this.node;
                    t && (this.unmount = function(t, e, i = {}) {
                        let [s, n, r] = eB(t, i), a = t => {
                            if (!eF(t)) return;
                            let {
                                target: i
                            } = t, s = e(i, t);
                            if ("function" != typeof s || !i) return;
                            let r = t => {
                                eF(t) && (s(t), i.removeEventListener("pointerleave", r))
                            };
                            i.addEventListener("pointerleave", r, n)
                        };
                        return s.forEach(t => {
                            t.addEventListener("pointerenter", a, n)
                        }), r
                    }(t, (t, e) => (eO(this.node, e, "Start"), t => eO(this.node, t, "End"))))
                }
                unmount() {}
            }
            class eI extends g {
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
                    this.unmount = (0, X.F)(k(this.node.current, "focus", () => this.onFocus()), k(this.node.current, "blur", () => this.onBlur()))
                }
                unmount() {}
            }
            var eW = i(85165);
            let e$ = (t, e) => !!e && (t === e || e$(t, e.parentElement)),
                eN = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]),
                eq = new WeakSet;

            function eG(t) {
                return e => {
                    "Enter" === e.key && t(e)
                }
            }

            function eX(t, e) {
                t.dispatchEvent(new PointerEvent("pointer" + e, {
                    isPrimary: !0,
                    bubbles: !0
                }))
            }

            function eK(t) {
                return E(t) && !(b.x || b.y)
            }

            function eH(t, e, i) {
                let {
                    props: s
                } = t;
                if (t.current instanceof HTMLButtonElement && t.current.disabled) return;
                t.animationState && s.whileTap && t.animationState.setActive("whileTap", "Start" === i);
                let n = s["onTap" + ("End" === i ? "" : i)];
                n && S.Gt.postRender(() => n(e, D(e)))
            }
            class eY extends g {
                mount() {
                    let {
                        current: t
                    } = this.node;
                    t && (this.unmount = function(t, e, i = {}) {
                        let [s, n, r] = eB(t, i), a = t => {
                            let s = t.currentTarget;
                            if (!eK(t)) return;
                            eq.add(s);
                            let r = e(s, t),
                                a = (t, e) => {
                                    window.removeEventListener("pointerup", o), window.removeEventListener("pointercancel", l), eq.has(s) && eq.delete(s), eK(t) && "function" == typeof r && r(t, {
                                        success: e
                                    })
                                },
                                o = t => {
                                    a(t, s === window || s === document || i.useGlobalTarget || e$(s, t.target))
                                },
                                l = t => {
                                    a(t, !1)
                                };
                            window.addEventListener("pointerup", o, n), window.addEventListener("pointercancel", l, n)
                        };
                        return s.forEach(t => {
                            ((i.useGlobalTarget ? window : t).addEventListener("pointerdown", a, n), (0, eW.s)(t)) && (t.addEventListener("focus", t => ((t, e) => {
                                let i = t.currentTarget;
                                if (!i) return;
                                let s = eG(() => {
                                    if (eq.has(i)) return;
                                    eX(i, "down");
                                    let t = eG(() => {
                                        eX(i, "up")
                                    });
                                    i.addEventListener("keyup", t, e), i.addEventListener("blur", () => eX(i, "cancel"), e)
                                });
                                i.addEventListener("keydown", s, e), i.addEventListener("blur", () => i.removeEventListener("keydown", s), e)
                            })(t, n)), eN.has(t.tagName) || -1 !== t.tabIndex || t.hasAttribute("tabindex") || (t.tabIndex = 0))
                        }), r
                    }(t, (t, e) => (eH(this.node, e, "Start"), (t, {
                        success: e
                    }) => eH(this.node, t, e ? "End" : "Cancel")), {
                        useGlobalTarget: this.node.props.globalTapTarget
                    }))
                }
                unmount() {}
            }
            let ez = new WeakMap,
                eQ = new WeakMap,
                e_ = t => {
                    let e = ez.get(t.target);
                    e && e(t)
                },
                eZ = t => {
                    t.forEach(e_)
                },
                eJ = {
                    some: 0,
                    all: 1
                };
            class e0 extends g {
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
                        amount: s = "some",
                        once: n
                    } = t, r = {
                        root: e ? e.current : void 0,
                        rootMargin: i,
                        threshold: "number" == typeof s ? s : eJ[s]
                    }, a = t => {
                        let {
                            isIntersecting: e
                        } = t;
                        if (this.isInView === e || (this.isInView = e, n && !e && this.hasEnteredView)) return;
                        e && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", e);
                        let {
                            onViewportEnter: i,
                            onViewportLeave: s
                        } = this.node.getProps(), r = e ? i : s;
                        r && r(t)
                    };
                    var o = this.node.current;
                    let l = function({
                        root: t,
                        ...e
                    }) {
                        let i = t || document;
                        eQ.has(i) || eQ.set(i, {});
                        let s = eQ.get(i),
                            n = JSON.stringify(e);
                        return s[n] || (s[n] = new IntersectionObserver(eZ, {
                            root: t,
                            ...e
                        })), s[n]
                    }(r);
                    return ez.set(o, a), l.observe(o), () => {
                        ez.delete(o), l.unobserve(o)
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
            let e1 = (0, tp.createContext)({
                strict: !1
            });
            var e5 = i(9145);
            let e2 = (0, tp.createContext)({});
            var e3 = i(83926);

            function e4(t) {
                return Array.isArray(t) ? t.join(" ") : t
            }
            var e9 = i(52111),
                e6 = i(4591);
            let e7 = Symbol.for("motionComponentSymbol");
            var e8 = i(88811),
                it = i(16288),
                ie = i(84211),
                ii = i(74886),
                is = i(48637);
            let ir = () => ({
                style: {},
                transform: {},
                transformOrigin: {},
                vars: {}
            });

            function ia(t, e, i) {
                for (let s in e)(0, tU.S)(e[s]) || (0, ii.z)(s, i) || (t[s] = e[s])
            }
            var io = i(35279);
            let il = () => ({ ...ir(),
                attrs: {}
            });
            var ih = i(95130),
                iu = i(70946);
            let id = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];

            function ic(t) {
                if ("string" != typeof t || t.includes("-"));
                else if (id.indexOf(t) > -1 || /[A-Z]/u.test(t)) return !0;
                return !1
            }
            var ip = i(44994),
                im = i(91610);
            let iv = t => (e, i) => {
                    let s = (0, tp.useContext)(e2),
                        n = (0, tp.useContext)(it.t),
                        a = () => (function({
                            scrapeMotionValuesFromProps: t,
                            createRenderState: e
                        }, i, s, n) {
                            return {
                                latestValues: function(t, e, i, s) {
                                    let n = {},
                                        a = s(t, {});
                                    for (let t in a) n[t] = tI(a[t]);
                                    let {
                                        initial: o,
                                        animate: l
                                    } = t, h = (0, e3.e)(t), u = (0, e3.O)(t);
                                    e && u && !h && !1 !== t.inherit && (void 0 === o && (o = e.initial), void 0 === l && (l = e.animate));
                                    let d = !!i && !1 === i.initial,
                                        c = (d = d || !1 === o) ? l : o;
                                    if (c && "boolean" != typeof c && !(0, r.N)(c)) {
                                        let e = Array.isArray(c) ? c : [c];
                                        for (let i = 0; i < e.length; i++) {
                                            let s = (0, ip.a)(t, e[i]);
                                            if (s) {
                                                let {
                                                    transitionEnd: t,
                                                    transition: e,
                                                    ...i
                                                } = s;
                                                for (let t in i) {
                                                    let e = i[t];
                                                    if (Array.isArray(e)) {
                                                        let t = d ? e.length - 1 : 0;
                                                        e = e[t]
                                                    }
                                                    null !== e && (n[t] = e)
                                                }
                                                for (let e in t) n[e] = t[e]
                                            }
                                        }
                                    }
                                    return n
                                }(i, s, n, t),
                                renderState: e()
                            }
                        })(t, e, s, n);
                    return i ? a() : (0, im.M)(a)
                },
                ig = {
                    useVisualState: iv({
                        scrapeMotionValuesFromProps: i(35893).x,
                        createRenderState: ir
                    })
                },
                iy = {
                    useVisualState: iv({
                        scrapeMotionValuesFromProps: i(7382).x,
                        createRenderState: il
                    })
                };
            var ix = i(64576),
                iw = i(21677);
            let iT = function(t) {
                if ("undefined" == typeof Proxy) return t;
                let e = new Map;
                return new Proxy((...e) => t(...e), {
                    get: (i, s) => "create" === s ? t : (e.has(s) || e.set(s, t(s)), e.get(s))
                })
            }((s = {
                animation: {
                    Feature: y
                },
                exit: {
                    Feature: w
                },
                inView: {
                    Feature: e0
                },
                tap: {
                    Feature: eY
                },
                focus: {
                    Feature: eI
                },
                hover: {
                    Feature: eU
                },
                pan: {
                    Feature: tu
                },
                drag: {
                    Feature: tl,
                    ProjectionNode: ej,
                    MeasureLayout: tP
                },
                layout: {
                    ProjectionNode: ej,
                    MeasureLayout: tP
                }
            }, n = (t, e) => ic(t) ? new iw.l(e) : new ix.M(e, {
                allowProjection: t !== tp.Fragment
            }), function(t, {
                forwardMotionProps: e
            } = {
                forwardMotionProps: !1
            }) {
                return function(t) {
                    var e, i;
                    let {
                        preloadedFeatures: s,
                        createVisualElement: n,
                        useRender: r,
                        useVisualState: a,
                        Component: o
                    } = t;

                    function l(t, e) {
                        var i;
                        let s, l = { ...(0, tp.useContext)(e5.Q),
                                ...t,
                                layoutId: function(t) {
                                    let {
                                        layoutId: e
                                    } = t, i = (0, tp.useContext)(tf.L).id;
                                    return i && void 0 !== e ? i + "-" + e : e
                                }(t)
                            },
                            {
                                isStatic: u
                            } = l,
                            d = function(t) {
                                let {
                                    initial: e,
                                    animate: i
                                } = function(t, e) {
                                    if ((0, e3.e)(t)) {
                                        let {
                                            initial: e,
                                            animate: i
                                        } = t;
                                        return {
                                            initial: !1 === e || (0, h.w)(e) ? e : void 0,
                                            animate: (0, h.w)(i) ? i : void 0
                                        }
                                    }
                                    return !1 !== t.inherit ? e : {}
                                }(t, (0, tp.useContext)(e2));
                                return (0, tp.useMemo)(() => ({
                                    initial: e,
                                    animate: i
                                }), [e4(e), e4(i)])
                            }(t),
                            c = a(t, u);
                        if (!u && e9.B) {
                            (0, tp.useContext)(e1).strict;
                            let t = function(t) {
                                let {
                                    drag: e,
                                    layout: i
                                } = e6.B;
                                if (!e && !i) return {};
                                let s = { ...e,
                                    ...i
                                };
                                return {
                                    MeasureLayout: (null == e ? void 0 : e.isEnabled(t)) || (null == i ? void 0 : i.isEnabled(t)) ? s.MeasureLayout : void 0,
                                    ProjectionNode: s.ProjectionNode
                                }
                            }(l);
                            s = t.MeasureLayout, d.visualElement = function(t, e, i, s, n) {
                                let {
                                    visualElement: r
                                } = (0, tp.useContext)(e2), a = (0, tp.useContext)(e1), o = (0, tp.useContext)(it.t), l = (0, tp.useContext)(e5.Q).reducedMotion, h = (0, tp.useRef)(null);
                                s = s || a.renderer, !h.current && s && (h.current = s(t, {
                                    visualState: e,
                                    parent: r,
                                    props: i,
                                    presenceContext: o,
                                    blockInitialAnimation: !!o && !1 === o.initial,
                                    reducedMotionConfig: l
                                }));
                                let u = h.current,
                                    d = (0, tp.useContext)(tv);
                                u && !u.projection && n && ("html" === u.type || "svg" === u.type) && function(t, e, i, s) {
                                    let {
                                        layoutId: n,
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
                                        layoutId: n,
                                        layout: r,
                                        alwaysMeasureLayout: !!a || o && q(o),
                                        visualElement: t,
                                        animationType: "string" == typeof r ? r : "both",
                                        initialPromotionConfig: s,
                                        crossfade: u,
                                        layoutScroll: l,
                                        layoutRoot: h
                                    })
                                }(h.current, i, n, d);
                                let c = (0, tp.useRef)(!1);
                                (0, tp.useInsertionEffect)(() => {
                                    u && c.current && u.update(i, o)
                                });
                                let p = i[e8.n],
                                    m = (0, tp.useRef)(!!p && !window.MotionHandoffIsComplete ?.(p) && window.MotionHasOptimisedAnimation ?.(p));
                                return (0, ie.E)(() => {
                                    u && (c.current = !0, window.MotionIsMounted = !0, u.updateFeatures(), tc.render(u.render), m.current && u.animationState && u.animationState.animateChanges())
                                }), (0, tp.useEffect)(() => {
                                    u && (!m.current && u.animationState && u.animationState.animateChanges(), m.current && (queueMicrotask(() => {
                                        window.MotionHandoffMarkAsComplete ?.(p)
                                    }), m.current = !1))
                                }), u
                            }(o, c, l, n, t.ProjectionNode)
                        }
                        return (0, td.jsxs)(e2.Provider, {
                            value: d,
                            children: [s && d.visualElement ? (0, td.jsx)(s, {
                                visualElement: d.visualElement,
                                ...l
                            }) : null, r(o, t, (i = d.visualElement, (0, tp.useCallback)(t => {
                                t && c.onMount && c.onMount(t), i && (t ? i.mount(t) : i.unmount()), e && ("function" == typeof e ? e(t) : q(e) && (e.current = t))
                            }, [i])), c, u, d.visualElement)]
                        })
                    }
                    s && function(t) {
                        for (let e in t) e6.B[e] = { ...e6.B[e],
                            ...t[e]
                        }
                    }(s), l.displayName = "motion.".concat("string" == typeof o ? o : "create(".concat(null != (i = null != (e = o.displayName) ? e : o.name) ? i : "", ")"));
                    let u = (0, tp.forwardRef)(l);
                    return u[e7] = o, u
                }({ ...ic(t) ? iy : ig,
                    preloadedFeatures: s,
                    useRender: function(t = !1) {
                        return (e, i, s, {
                            latestValues: n
                        }, r) => {
                            let a = (ic(e) ? function(t, e, i, s) {
                                    let n = (0, tp.useMemo)(() => {
                                        let i = il();
                                        return (0, io.B)(i, e, (0, ih.n)(s), t.transformTemplate, t.style), { ...i.attrs,
                                            style: { ...i.style
                                            }
                                        }
                                    }, [e]);
                                    if (t.style) {
                                        let e = {};
                                        ia(e, t.style, t), n.style = { ...e,
                                            ...n.style
                                        }
                                    }
                                    return n
                                } : function(t, e) {
                                    let i = {},
                                        s = function(t, e) {
                                            let i = t.style || {},
                                                s = {};
                                            return ia(s, i, t), Object.assign(s, function({
                                                transformTemplate: t
                                            }, e) {
                                                return (0, tp.useMemo)(() => {
                                                    let i = ir();
                                                    return (0, is.O)(i, e, t), Object.assign({}, i.vars, i.style)
                                                }, [e])
                                            }(t, e)), s
                                        }(t, e);
                                    return t.drag && !1 !== t.dragListener && (i.draggable = !1, s.userSelect = s.WebkitUserSelect = s.WebkitTouchCallout = "none", s.touchAction = !0 === t.drag ? "none" : `pan-${"x"===t.drag?"y":"x"}`), void 0 === t.tabIndex && (t.onTap || t.onTapStart || t.whileTap) && (i.tabIndex = 0), i.style = s, i
                                })(i, n, r, e),
                                o = (0, iu.J)(i, "string" == typeof e, t),
                                l = e !== tp.Fragment ? { ...o,
                                    ...a,
                                    ref: s
                                } : {},
                                {
                                    children: h
                                } = i,
                                u = (0, tp.useMemo)(() => (0, tU.S)(h) ? h.get() : h, [h]);
                            return (0, tp.createElement)(e, { ...l,
                                children: u
                            })
                        }
                    }(e),
                    createVisualElement: n,
                    Component: t
                })
            }))
        },
        28660: (t, e, i) => {
            i.d(e, {
                $: () => s
            });
            let s = t => /^0[^.\s]+$/u.test(t)
        },
        28992: (t, e, i) => {
            i.d(e, {
                C: () => s
            });
            let s = new WeakMap
        },
        29379: (t, e, i) => {
            i.d(e, {
                T: () => a,
                n: () => o
            });
            var s = i(39725),
                n = i(99168),
                r = i(34432);
            let a = [s.ai, n.px, n.KN, n.uj, n.vw, n.vh, {
                    test: t => "auto" === t,
                    parse: t => t
                }],
                o = t => a.find((0, r.w)(t))
        },
        30463: (t, e, i) => {
            i.d(e, {
                z: () => a
            });
            var s = i(30645),
                n = i(75660),
                r = i(5066);

            function a(t, e, i) {
                let a = (0, s.S)(t) ? t : (0, n.OQ)(t);
                return a.start((0, r.f)("", a, e, i)), a.animation
            }
        },
        30645: (t, e, i) => {
            i.d(e, {
                S: () => s
            });
            let s = t => !!(t && t.getVelocity)
        },
        31825: (t, e, i) => {
            i.d(e, {
                V: () => s
            });
            let s = t => e => e <= .5 ? t(2 * e) / 2 : (2 - t(2 * (1 - e))) / 2
        },
        31964: (t, e, i) => {
            i.d(e, {
                po: () => r,
                tn: () => o,
                yT: () => a
            });
            var s = i(31825),
                n = i(45224);
            let r = t => 1 - Math.sin(Math.acos(t)),
                a = (0, n.G)(r),
                o = (0, s.V)(r)
        },
        33848: (t, e, i) => {
            i.d(e, {
                U: () => s,
                f: () => n
            });
            let s = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"],
                n = new Set(s)
        },
        34087: (t, e, i) => {
            i.d(e, {
                $: () => s
            });
            let s = new Set(["width", "height", "top", "left", "right", "bottom", ...i(33848).U])
        },
        34167: (t, e, i) => {
            i.d(e, {
                J: () => a
            });
            var s = i(85034),
                n = i(80169),
                r = i(47432);

            function a(t, e) {
                let i = (0, r.D)(t);
                return i !== n.p && (i = s.f), i.getAnimatableNone ? i.getAnimatableNone(e) : void 0
            }
        },
        34432: (t, e, i) => {
            i.d(e, {
                w: () => s
            });
            let s = t => e => e.test(t)
        },
        34827: (t, e, i) => {
            i.d(e, {
                a: () => s
            });
            let s = t => Math.round(1e5 * t) / 1e5
        },
        35279: (t, e, i) => {
            i.d(e, {
                B: () => o
            });
            var s = i(48637),
                n = i(99168);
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
                if ((0, s.O)(t, d, p), c) {
                    t.style.viewBox && (t.attrs.viewBox = t.style.viewBox);
                    return
                }
                t.attrs = t.style, t.style = {};
                let {
                    attrs: f,
                    style: v
                } = t;
                f.transform && (v.transform = f.transform, delete f.transform), (v.transform || f.transformOrigin) && (v.transformOrigin = f.transformOrigin ?? "50% 50%", delete f.transformOrigin), v.transform && (v.transformBox = m ?.transformBox ?? "fill-box", delete f.transformBox), void 0 !== e && (f.x = e), void 0 !== i && (f.y = i), void 0 !== o && (f.scale = o), void 0 !== l && function(t, e, i = 1, s = 0, o = !0) {
                    t.pathLength = 1;
                    let l = o ? r : a;
                    t[l.offset] = n.px.transform(-s);
                    let h = n.px.transform(e),
                        u = n.px.transform(i);
                    t[l.array] = `${h} ${u}`
                }(f, l, h, u, !1)
            }
        },
        35893: (t, e, i) => {
            i.d(e, {
                x: () => r
            });
            var s = i(30645),
                n = i(74886);

            function r(t, e, i) {
                let {
                    style: r
                } = t, a = {};
                for (let o in r)((0, s.S)(r[o]) || e.style && (0, s.S)(e.style[o]) || (0, n.z)(o, t) || i ?.getValue(o) ?.liveStyle !== void 0) && (a[o] = r[o]);
                return a
            }
        },
        36362: (t, e, i) => {
            i.d(e, {
                E: () => o
            });
            var s = i(79328),
                n = i(26476),
                r = i(56679);
            let a = {
                decay: s.B,
                inertia: s.B,
                tween: n.i,
                keyframes: n.i,
                spring: r.o
            };

            function o(t) {
                "string" == typeof t.type && (t.type = a[t.type])
            }
        },
        37093: (t, e, i) => {
            i.d(e, {
                I: () => s
            });
            let s = t => t.replace(/([a-z])([A-Z])/gu, "$1-$2").toLowerCase()
        },
        37903: (t, e, i) => {
            i.d(e, {
                l: () => s
            });
            let s = t => t
        },
        38310: (t, e, i) => {
            i.d(e, {
                Q: () => s
            });
            let s = {
                value: null,
                addProjectionMetrics: null
            }
        },
        39725: (t, e, i) => {
            i.d(e, {
                X4: () => r,
                ai: () => n,
                hs: () => a
            });
            var s = i(40026);
            let n = {
                    test: t => "number" == typeof t,
                    parse: parseFloat,
                    transform: t => t
                },
                r = { ...n,
                    transform: t => (0, s.q)(0, 1, t)
                },
                a = { ...n,
                    default: 1
                }
        },
        40026: (t, e, i) => {
            i.d(e, {
                q: () => s
            });
            let s = (t, e, i) => i > e ? e : i < t ? t : i
        },
        40268: (t, e, i) => {
            i.d(e, {
                x: () => n
            });
            var s = i(90115);

            function n(t) {
                return (0, s.G)(t) && "ownerSVGElement" in t
            }
        },
        40890: (t, e, i) => {
            i.d(e, {
                q: () => s
            });
            let s = {
                layout: 0,
                mainThread: 0,
                waapi: 0
            }
        },
        40932: (t, e, i) => {
            i.d(e, {
                Y: () => s,
                t: () => n
            });
            let s = 2e4;

            function n(t) {
                let e = 0,
                    i = t.next(e);
                for (; !i.done && e < s;) e += 50, i = t.next(e);
                return e >= s ? 1 / 0 : e
            }
        },
        41015: (t, e, i) => {
            function s({
                top: t,
                left: e,
                right: i,
                bottom: s
            }) {
                return {
                    x: {
                        min: e,
                        max: i
                    },
                    y: {
                        min: t,
                        max: s
                    }
                }
            }

            function n({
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
                    s = e({
                        x: t.right,
                        y: t.bottom
                    });
                return {
                    top: i.y,
                    left: i.x,
                    bottom: s.y,
                    right: s.x
                }
            }
            i.d(e, {
                FY: () => s,
                bS: () => r,
                pA: () => n
            })
        },
        41264: (t, e, i) => {
            i.d(e, {
                X: () => n
            });
            let s = t => null !== t;

            function n(t, {
                repeat: e,
                repeatType: i = "loop"
            }, r, a = 1) {
                let o = t.filter(s),
                    l = a < 0 || e && "loop" !== i && e % 2 == 1 ? 0 : o.length - 1;
                return l && void 0 !== r ? r : o[l]
            }
        },
        43249: (t, e, i) => {
            i.d(e, {
                g: () => r
            });
            var s = i(9663),
                n = i(30645);

            function r(t, e) {
                let i = t.getValue("willChange");
                if ((0, n.S)(i) && i.add) return i.add(e);
                if (!i && s.W.WillChange) {
                    let i = new s.W.WillChange("auto");
                    t.addValue("willChange", i), i.add(e)
                }
            }
        },
        43477: (t, e, i) => {
            i.d(e, {
                h: () => s
            });
            let s = t => Array.isArray(t) && "number" != typeof t[0]
        },
        44994: (t, e, i) => {
            function s(t) {
                let e = [{}, {}];
                return t ?.values.forEach((t, i) => {
                    e[0][i] = t.get(), e[1][i] = t.getVelocity()
                }), e
            }

            function n(t, e, i, n) {
                if ("function" == typeof e) {
                    let [r, a] = s(n);
                    e = e(void 0 !== i ? i : t.custom, r, a)
                }
                if ("string" == typeof e && (e = t.variants && t.variants[e]), "function" == typeof e) {
                    let [r, a] = s(n);
                    e = e(void 0 !== i ? i : t.custom, r, a)
                }
                return e
            }
            i.d(e, {
                a: () => n
            })
        },
        45201: (t, e, i) => {
            function s(t) {
                return void 0 === t || 1 === t
            }

            function n({
                scale: t,
                scaleX: e,
                scaleY: i
            }) {
                return !s(t) || !s(e) || !s(i)
            }

            function r(t) {
                return n(t) || a(t) || t.z || t.rotate || t.rotateX || t.rotateY || t.skewX || t.skewY
            }

            function a(t) {
                var e, i;
                return (e = t.x) && "0%" !== e || (i = t.y) && "0%" !== i
            }
            i.d(e, {
                HD: () => r,
                vF: () => a,
                vk: () => n
            })
        },
        45224: (t, e, i) => {
            i.d(e, {
                G: () => s
            });
            let s = t => e => 1 - t(1 - e)
        },
        47104: (t, e, i) => {
            i.d(e, {
                Sz: () => a,
                ZZ: () => l,
                dg: () => o
            });
            var s = i(22527),
                n = i(31825),
                r = i(45224);
            let a = (0, s.A)(.33, 1.53, .69, .99),
                o = (0, r.G)(a),
                l = (0, n.V)(o)
        },
        47390: (t, e, i) => {
            i.d(e, {
                X: () => r
            });
            var s = i(57371),
                n = i(40932);

            function r(t, e = 100, i) {
                let a = i({ ...t,
                        keyframes: [0, e]
                    }),
                    o = Math.min((0, n.t)(a), n.Y);
                return {
                    type: "keyframes",
                    ease: t => a.next(o * t).value / e,
                    duration: (0, s.X)(o)
                }
            }
        },
        47432: (t, e, i) => {
            i.d(e, {
                D: () => a
            });
            var s = i(7606),
                n = i(80169);
            let r = { ...i(74459).W,
                    color: s.y,
                    backgroundColor: s.y,
                    outlineColor: s.y,
                    fill: s.y,
                    stroke: s.y,
                    borderColor: s.y,
                    borderTopColor: s.y,
                    borderRightColor: s.y,
                    borderBottomColor: s.y,
                    borderLeftColor: s.y,
                    filter: n.p,
                    WebkitFilter: n.p
                },
                a = t => r[t]
        },
        47505: (t, e, i) => {
            i.d(e, {
                D: () => s
            });
            let s = t => Array.isArray(t) && "number" == typeof t[0]
        },
        48637: (t, e, i) => {
            i.d(e, {
                O: () => h
            });
            var s = i(33848),
                n = i(92496);
            let r = (t, e) => e && "number" == typeof t ? e.transform(t) : t;
            var a = i(74459);
            let o = {
                    x: "translateX",
                    y: "translateY",
                    z: "translateZ",
                    transformPerspective: "perspective"
                },
                l = s.U.length;

            function h(t, e, i) {
                let {
                    style: h,
                    vars: u,
                    transformOrigin: d
                } = t, c = !1, p = !1;
                for (let t in e) {
                    let i = e[t];
                    if (s.f.has(t)) {
                        c = !0;
                        continue
                    }
                    if ((0, n.j)(t)) {
                        u[t] = i;
                        continue
                    } {
                        let e = r(i, a.W[t]);
                        t.startsWith("origin") ? (p = !0, d[t] = e) : h[t] = e
                    }
                }
                if (!e.transform && (c || i ? h.transform = function(t, e, i) {
                        let n = "",
                            h = !0;
                        for (let u = 0; u < l; u++) {
                            let l = s.U[u],
                                d = t[l];
                            if (void 0 === d) continue;
                            let c = !0;
                            if (!(c = "number" == typeof d ? d === +!!l.startsWith("scale") : 0 === parseFloat(d)) || i) {
                                let t = r(d, a.W[l]);
                                if (!c) {
                                    h = !1;
                                    let e = o[l] || l;
                                    n += `${e}(${t}) `
                                }
                                i && (e[l] = t)
                            }
                        }
                        return n = n.trim(), i ? n = i(e, h ? "" : n) : h && (n = "none"), n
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
        50668: (t, e, i) => {
            i.d(e, {
                U: () => r
            });
            var s = i(52111),
                n = i(10587);

            function r() {
                if (n.r.current = !0, s.B)
                    if (window.matchMedia) {
                        let t = window.matchMedia("(prefers-reduced-motion)"),
                            e = () => n.O.current = t.matches;
                        t.addListener(e), e()
                    } else n.O.current = !1
            }
        },
        52083: (t, e, i) => {
            i.d(e, {
                K: () => s
            });
            let s = (t, e, i = 10) => {
                let s = "",
                    n = Math.max(Math.round(e / i), 2);
                for (let e = 0; e < n; e++) s += t(e / (n - 1)) + ", ";
                return `linear(${s.substring(0,s.length-2)})`
            }
        },
        52111: (t, e, i) => {
            i.d(e, {
                B: () => s
            });
            let s = "undefined" != typeof window
        },
        54658: (t, e, i) => {
            i.d(e, {
                W: () => s
            });

            function s(t) {
                return "function" == typeof t && "applyToOptions" in t
            }
        },
        55144: (t, e, i) => {
            function s(t, e) {
                -1 === t.indexOf(e) && t.push(e)
            }

            function n(t, e) {
                let i = t.indexOf(e);
                i > -1 && t.splice(i, 1)
            }
            i.d(e, {
                Ai: () => n,
                Kq: () => s
            })
        },
        56679: (t, e, i) => {
            i.d(e, {
                o: () => f
            });
            var s = i(40026),
                n = i(57371),
                r = i(52083),
                a = i(40932),
                o = i(47390),
                l = i(89079);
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
            var u = i(80722);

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
                        damping: b,
                        mass: P,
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
                                    n = i * i,
                                    r = 2 * (0, s.q)(.05, 1, 1 - (t.bounce || 0)) * Math.sqrt(n);
                                e = { ...e,
                                    mass: h.mass,
                                    stiffness: n,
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
                                    (0, u.$)(t <= (0, n.f)(h.maxDuration), "Spring duration must be 10 seconds or less");
                                    let l = 1 - e;
                                    l = (0, s.q)(h.minDamping, h.maxDamping, l), t = (0, s.q)(h.minDuration, h.maxDuration, (0, n.X)(t)), l < 1 ? (a = e => {
                                        let s = e * l,
                                            n = s * t;
                                        return .001 - (s - i) / d(e, l) * Math.exp(-n)
                                    }, o = e => {
                                        let s = e * l * t,
                                            n = Math.pow(l, 2) * Math.pow(e, 2) * t,
                                            r = Math.exp(-s),
                                            o = d(Math.pow(e, 2), l);
                                        return (s * i + i - n) * r * (-a(e) + .001 > 0 ? -1 : 1) / o
                                    }) : (a = e => -.001 + Math.exp(-e * t) * ((e - i) * t + 1), o = e => t * t * (i - e) * Math.exp(-e * t));
                                    let c = function(t, e, i) {
                                        let s = i;
                                        for (let i = 1; i < 12; i++) s -= t(s) / e(s);
                                        return s
                                    }(a, o, 5 / t);
                                    if (t = (0, n.f)(t), isNaN(c)) return {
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
                        velocity: -(0, n.X)(o.velocity || 0)
                    }),
                    M = A || 0,
                    k = b / (2 * Math.sqrt(T * P)),
                    E = x - y,
                    D = (0, n.X)(Math.sqrt(T / P)),
                    C = 5 > Math.abs(E);
                if (v || (v = C ? h.restSpeed.granular : h.restSpeed.default), g || (g = C ? h.restDelta.granular : h.restDelta.default), k < 1) {
                    let t = d(D, k);
                    i = e => x - Math.exp(-k * D * e) * ((M + k * D * E) / t * Math.sin(t * e) + E * Math.cos(t * e))
                } else if (1 === k) i = t => x - Math.exp(-D * t) * (E + (M + D * E) * t);
                else {
                    let t = D * Math.sqrt(k * k - 1);
                    i = e => {
                        let i = Math.exp(-k * D * e),
                            s = Math.min(t * e, 300);
                        return x - i * ((M + k * D * E) * Math.sinh(s) + t * E * Math.cosh(s)) / t
                    }
                }
                let R = {
                    calculatedDuration: V && S || null,
                    next: t => {
                        let e = i(t);
                        if (V) w.done = t >= S;
                        else {
                            let s = 0 === t ? M : 0;
                            k < 1 && (s = 0 === t ? (0, n.f)(M) : (0, l.Y)(i, t, e));
                            let r = Math.abs(x - e) <= g;
                            w.done = Math.abs(s) <= v && r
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
                return t.ease = e.ease, t.duration = (0, n.f)(e.duration), t.type = "keyframes", t
            }
        },
        57371: (t, e, i) => {
            i.d(e, {
                X: () => n,
                f: () => s
            });
            let s = t => 1e3 * t,
                n = t => t / 1e3
        },
        57926: (t, e, i) => {
            i.d(e, {
                K: () => n
            });
            var s = i(44994);

            function n(t, e, i) {
                let n = t.getProps();
                return (0, s.a)(n, e, void 0 !== i ? i : n.custom, t)
            }
        },
        58351: (t, e, i) => {
            i.d(e, {
                e: () => s
            });

            function s(t, {
                style: e,
                vars: i
            }, s, n) {
                for (let r in Object.assign(t.style, e, n && n.getProjectionStyles(s)), i) t.style.setProperty(r, i[r])
            }
        },
        61778: (t, e, i) => {
            i.d(e, {
                j: () => S
            });
            var s = i(89427),
                n = i(80722),
                r = i(92496),
                a = i(7606),
                o = i(85034),
                l = i(74513),
                h = i(2518);

            function u(t, e, i) {
                return (i < 0 && (i += 1), i > 1 && (i -= 1), i < 1 / 6) ? t + (e - t) * 6 * i : i < .5 ? e : i < 2 / 3 ? t + (e - t) * (2 / 3 - i) * 6 : t
            }
            var d = i(5490);

            function c(t, e) {
                return i => i > 0 ? e : t
            }
            var p = i(64684);
            let m = (t, e, i) => {
                    let s = t * t,
                        n = i * (e * e - s) + s;
                    return n < 0 ? 0 : Math.sqrt(n)
                },
                f = [l.u, d.B, h.V];

            function v(t) {
                let e = f.find(e => e.test(t));
                if ((0, n.$)(!!e, `'${t}' is not an animatable color. Use the equivalent color code instead.`), !e) return !1;
                let i = e.parse(t);
                return e === h.V && (i = function({
                    hue: t,
                    saturation: e,
                    lightness: i,
                    alpha: s
                }) {
                    t /= 360, i /= 100;
                    let n = 0,
                        r = 0,
                        a = 0;
                    if (e /= 100) {
                        let s = i < .5 ? i * (1 + e) : i + e - i * e,
                            o = 2 * i - s;
                        n = u(o, s, t + 1 / 3), r = u(o, s, t), a = u(o, s, t - 1 / 3)
                    } else n = r = a = i;
                    return {
                        red: Math.round(255 * n),
                        green: Math.round(255 * r),
                        blue: Math.round(255 * a),
                        alpha: s
                    }
                }(i)), i
            }
            let g = (t, e) => {
                    let i = v(t),
                        s = v(e);
                    if (!i || !s) return c(t, e);
                    let n = { ...i
                    };
                    return t => (n.red = m(i.red, s.red, t), n.green = m(i.green, s.green, t), n.blue = m(i.blue, s.blue, t), n.alpha = (0, p.k)(i.alpha, s.alpha, t), d.B.transform(n))
                },
                y = new Set(["none", "hidden"]);

            function x(t, e) {
                return i => (0, p.k)(t, e, i)
            }

            function w(t) {
                return "number" == typeof t ? x : "string" == typeof t ? (0, r.p)(t) ? c : a.y.test(t) ? g : P : Array.isArray(t) ? T : "object" == typeof t ? a.y.test(t) ? g : b : c
            }

            function T(t, e) {
                let i = [...t],
                    s = i.length,
                    n = t.map((t, i) => w(t)(t, e[i]));
                return t => {
                    for (let e = 0; e < s; e++) i[e] = n[e](t);
                    return i
                }
            }

            function b(t, e) {
                let i = { ...t,
                        ...e
                    },
                    s = {};
                for (let n in i) void 0 !== t[n] && void 0 !== e[n] && (s[n] = w(t[n])(t[n], e[n]));
                return t => {
                    for (let e in s) i[e] = s[e](t);
                    return i
                }
            }
            let P = (t, e) => {
                let i = o.f.createTransformer(e),
                    r = (0, o.V)(t),
                    a = (0, o.V)(e);
                return r.indexes.var.length === a.indexes.var.length && r.indexes.color.length === a.indexes.color.length && r.indexes.number.length >= a.indexes.number.length ? y.has(t) && !a.values.length || y.has(e) && !r.values.length ? function(t, e) {
                    return y.has(t) ? i => i <= 0 ? t : e : i => i >= 1 ? e : t
                }(t, e) : (0, s.F)(T(function(t, e) {
                    let i = [],
                        s = {
                            color: 0,
                            var: 0,
                            number: 0
                        };
                    for (let n = 0; n < e.values.length; n++) {
                        let r = e.types[n],
                            a = t.indexes[r][s[r]],
                            o = t.values[a] ?? 0;
                        i[n] = o, s[r]++
                    }
                    return i
                }(r, a), a.values), i) : ((0, n.$)(!0, `Complex values '${t}' and '${e}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`), c(t, e))
            };

            function S(t, e, i) {
                return "number" == typeof t && "number" == typeof e && "number" == typeof i ? (0, p.k)(t, e, i) : w(t)(t, e)
            }
        },
        62120: (t, e, i) => {
            i.d(e, {
                w: () => s
            });

            function s(t) {
                return "string" == typeof t || Array.isArray(t)
            }
        },
        63233: (t, e, i) => {
            i.d(e, {
                U: () => a
            });
            var s = i(75660),
                n = i(97779),
                r = i(57926);

            function a(t, e) {
                let {
                    transitionEnd: i = {},
                    transition: a = {},
                    ...o
                } = (0, r.K)(t, e) || {};
                for (let e in o = { ...o,
                        ...i
                    }) {
                    var l;
                    let i = (l = o[e], (0, n.p)(l) ? l[l.length - 1] || 0 : l);
                    t.hasValue(e) ? t.getValue(e).set(i) : t.addValue(e, (0, s.OQ)(i))
                }
            }
        },
        64576: (t, e, i) => {
            i.d(e, {
                M: () => d
            });
            var s = i(33848),
                n = i(95386),
                r = i(92496),
                a = i(65594),
                o = i(78041),
                l = i(48637),
                h = i(58351),
                u = i(35893);
            class d extends o.b {
                constructor() {
                    super(...arguments), this.type = "html", this.renderInstance = h.e
                }
                readValueFromInstance(t, e) {
                    if (s.f.has(e)) return this.projection ?.isProjecting ? (0, n.zs)(e) : (0, n.Ib)(t, e); {
                        let i = window.getComputedStyle(t),
                            s = ((0, r.j)(e) ? i.getPropertyValue(e) : i[e]) || 0;
                        return "string" == typeof s ? s.trim() : s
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
        64684: (t, e, i) => {
            i.d(e, {
                k: () => s
            });
            let s = (t, e, i) => t + (e - t) * i
        },
        64894: (t, e, i) => {
            i.d(e, {
                L: () => s
            });
            let s = (0, i(94050).createContext)({})
        },
        64940: (t, e, i) => {
            i.d(e, {
                S: () => s
            });
            let s = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu
        },
        65594: (t, e, i) => {
            i.d(e, {
                L: () => a,
                m: () => r
            });
            var s = i(41015),
                n = i(72442);

            function r(t, e) {
                return (0, s.FY)((0, s.bS)(t.getBoundingClientRect(), e))
            }

            function a(t, e, i) {
                let s = r(t, i),
                    {
                        scroll: a
                    } = e;
                return a && ((0, n.Ql)(s.x, a.offset.x), (0, n.Ql)(s.y, a.offset.y)), s
            }
        },
        68757: (t, e, i) => {
            i.d(e, {
                b: () => n
            });
            var s = i(47104);
            let n = t => (t *= 2) < 1 ?.5 * (0, s.dg)(t) : .5 * (2 - Math.pow(2, -10 * (t - 1)))
        },
        70630: (t, e, i) => {
            i.d(e, {
                E4: () => o,
                Hr: () => d,
                W9: () => u
            });
            var s = i(95386),
                n = i(33848),
                r = i(39725),
                a = i(99168);
            let o = t => t === r.ai || t === a.px,
                l = new Set(["x", "y", "z"]),
                h = n.U.filter(t => !l.has(t));

            function u(t) {
                let e = [];
                return h.forEach(i => {
                    let s = t.getValue(i);
                    void 0 !== s && (e.push([i, s.get()]), s.set(+!!i.startsWith("scale")))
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
                }) => (0, s.ry)(e, "x"),
                y: (t, {
                    transform: e
                }) => (0, s.ry)(e, "y")
            };
            d.translateX = d.x, d.translateY = d.y
        },
        70946: (t, e, i) => {
            i.d(e, {
                J: () => o,
                D: () => a
            });
            let s = new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "ignoreStrict", "viewport"]);

            function n(t) {
                return t.startsWith("while") || t.startsWith("drag") && "draggable" !== t || t.startsWith("layout") || t.startsWith("onTap") || t.startsWith("onPan") || t.startsWith("onLayout") || s.has(t)
            }
            let r = t => !n(t);

            function a(t) {
                t && (r = e => e.startsWith("on") ? !n(e) : t(e))
            }
            try {
                a(require("@emotion/is-prop-valid").default)
            } catch {}

            function o(t, e, i) {
                let s = {};
                for (let a in t)("values" !== a || "object" != typeof t.values) && (r(a) || !0 === i && n(a) || !e && !n(a) || t.draggable && a.startsWith("onDrag")) && (s[a] = t[a]);
                return s
            }
        },
        71525: (t, e, i) => {
            i.d(e, {
                Gt: () => n,
                PP: () => o,
                WG: () => r,
                uv: () => a
            });
            var s = i(37903);
            let {
                schedule: n,
                cancel: r,
                state: a,
                steps: o
            } = (0, i(22506).I)("undefined" != typeof requestAnimationFrame ? requestAnimationFrame : s.l, !0)
        },
        72019: (t, e, i) => {
            let s;
            i.d(e, {
                k: () => o
            });
            var n = i(9663),
                r = i(71525);

            function a() {
                s = void 0
            }
            let o = {
                now: () => (void 0 === s && o.set(r.uv.isProcessing || n.W.useManualTiming ? r.uv.timestamp : performance.now()), s),
                set: t => {
                    s = t, queueMicrotask(a)
                }
            }
        },
        72442: (t, e, i) => {
            i.d(e, {
                OU: () => h,
                Ql: () => u,
                Ww: () => c,
                hq: () => r,
                o4: () => l
            });
            var s = i(64684),
                n = i(45201);

            function r(t, e, i) {
                return i + e * (t - i)
            }

            function a(t, e, i, s, n) {
                return void 0 !== n && (t = s + n * (t - s)), s + i * (t - s) + e
            }

            function o(t, e = 0, i = 1, s, n) {
                t.min = a(t.min, e, i, s, n), t.max = a(t.max, e, i, s, n)
            }

            function l(t, {
                x: e,
                y: i
            }) {
                o(t.x, e.translate, e.scale, e.originPoint), o(t.y, i.translate, i.scale, i.originPoint)
            }

            function h(t, e, i, s = !1) {
                let r, a, o = i.length;
                if (o) {
                    e.x = e.y = 1;
                    for (let h = 0; h < o; h++) {
                        a = (r = i[h]).projectionDelta;
                        let {
                            visualElement: o
                        } = r.options;
                        (!o || !o.props.style || "contents" !== o.props.style.display) && (s && r.options.layoutScroll && r.scroll && r !== r.root && c(t, {
                            x: -r.scroll.offset.x,
                            y: -r.scroll.offset.y
                        }), a && (e.x *= a.x.scale, e.y *= a.y.scale, l(t, a)), s && (0, n.HD)(r.latestValues) && c(t, r.latestValues))
                    }
                    e.x < 1.0000000000001 && e.x > .999999999999 && (e.x = 1), e.y < 1.0000000000001 && e.y > .999999999999 && (e.y = 1)
                }
            }

            function u(t, e) {
                t.min = t.min + e, t.max = t.max + e
            }

            function d(t, e, i, n, r = .5) {
                let a = (0, s.k)(t.min, t.max, r);
                o(t, e, i, a, n)
            }

            function c(t, e) {
                d(t.x, e.x, e.scaleX, e.scale, e.originX), d(t.y, e.y, e.scaleY, e.scale, e.originY)
            }
        },
        73159: (t, e, i) => {
            i.d(e, {
                f: () => s
            });

            function s(t, e) {
                return e ? 1e3 / e * t : 0
            }
        },
        74459: (t, e, i) => {
            i.d(e, {
                W: () => o
            });
            var s = i(39725);
            let n = { ...s.ai,
                transform: Math.round
            };
            var r = i(99168);
            let a = {
                    rotate: r.uj,
                    rotateX: r.uj,
                    rotateY: r.uj,
                    rotateZ: r.uj,
                    scale: s.hs,
                    scaleX: s.hs,
                    scaleY: s.hs,
                    scaleZ: s.hs,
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
                    opacity: s.X4,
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
                    zIndex: n,
                    fillOpacity: s.X4,
                    strokeOpacity: s.X4,
                    numOctaves: n
                }
        },
        74513: (t, e, i) => {
            i.d(e, {
                u: () => n
            });
            var s = i(5490);
            let n = {
                test: (0, i(21992).$)("#"),
                parse: function(t) {
                    let e = "",
                        i = "",
                        s = "",
                        n = "";
                    return t.length > 5 ? (e = t.substring(1, 3), i = t.substring(3, 5), s = t.substring(5, 7), n = t.substring(7, 9)) : (e = t.substring(1, 2), i = t.substring(2, 3), s = t.substring(3, 4), n = t.substring(4, 5), e += e, i += i, s += s, n += n), {
                        red: parseInt(e, 16),
                        green: parseInt(i, 16),
                        blue: parseInt(s, 16),
                        alpha: n ? parseInt(n, 16) / 255 : 1
                    }
                },
                transform: s.B.transform
            }
        },
        74886: (t, e, i) => {
            i.d(e, {
                z: () => r
            });
            var s = i(33848),
                n = i(91882);

            function r(t, {
                layout: e,
                layoutId: i
            }) {
                return s.f.has(t) || t.startsWith("origin") || (e || void 0 !== i) && (!!n.H[t] || "opacity" === t)
            }
        },
        75660: (t, e, i) => {
            i.d(e, {
                OQ: () => h,
                bt: () => o
            });
            var s = i(6502),
                n = i(73159),
                r = i(72019),
                a = i(71525);
            let o = {
                current: void 0
            };
            class l {
                constructor(t, e = {}) {
                    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (t, e = !0) => {
                        let i = r.k.now();
                        if (this.updatedAt !== i && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(t), this.current !== this.prev && (this.events.change ?.notify(this.current), this.dependents))
                            for (let t of this.dependents) t.dirty();
                        e && this.events.renderRequest ?.notify(this.current)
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
                    this.events[t] || (this.events[t] = new s.v);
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
                set(t, e = !0) {
                    e && this.passiveEffect ? this.passiveEffect(t, this.updateAndNotify) : this.updateAndNotify(t, e)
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
                    return (0, n.f)(parseFloat(this.current) - parseFloat(this.prevFrameValue), e)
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
        76135: (t, e, i) => {
            i.d(e, {
                U: () => s,
                _: () => n
            });
            let s = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"],
                n = ["initial", ...s]
        },
        78041: (t, e, i) => {
            i.d(e, {
                b: () => y
            });
            var s = i(34087),
                n = i(29379),
                r = i(80722),
                a = i(93730),
                o = i(92496);
            let l = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
            var h = i(17771),
                u = i(28660),
                d = i(85034),
                c = i(34167);
            let p = new Set(["auto", "none", "0"]);
            var m = i(70630);
            class f extends h.h {
                constructor(t, e, i, s, n) {
                    super(t, e, i, s, n, !0)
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
                        let s = t[i];
                        if ("string" == typeof s && (s = s.trim(), (0, o.p)(s))) {
                            let n = function t(e, i, s = 1) {
                                (0, r.V)(s <= 4, `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`);
                                let [n, h] = function(t) {
                                    let e = l.exec(t);
                                    if (!e) return [, ];
                                    let [, i, s, n] = e;
                                    return [`--${i??s}`, n]
                                }(e);
                                if (!n) return;
                                let u = window.getComputedStyle(i).getPropertyValue(n);
                                if (u) {
                                    let t = u.trim();
                                    return (0, a.i)(t) ? parseFloat(t) : t
                                }
                                return (0, o.p)(h) ? t(h, i, s + 1) : h
                            }(s, e.current);
                            void 0 !== n && (t[i] = n), i === t.length - 1 && (this.finalKeyframe = s)
                        }
                    }
                    if (this.resolveNoneKeyframes(), !s.$.has(i) || 2 !== t.length) return;
                    let [h, u] = t, d = (0, n.n)(h), c = (0, n.n)(u);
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
                        var s;
                        (null === t[e] || ("number" == typeof(s = t[e]) ? 0 === s : null === s || "none" === s || "0" === s || (0, u.$)(s))) && i.push(e)
                    }
                    i.length && function(t, e, i) {
                        let s, n = 0;
                        for (; n < t.length && !s;) {
                            let e = t[n];
                            "string" == typeof e && !p.has(e) && (0, d.V)(e).values.length && (s = t[n]), n++
                        }
                        if (s && i)
                            for (let n of e) t[n] = (0, c.J)(i, s)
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
                    let s = e[e.length - 1];
                    void 0 !== s && t.getValue(i, s).jump(s, !1)
                }
                measureEndState() {
                    let {
                        element: t,
                        name: e,
                        unresolvedKeyframes: i
                    } = this;
                    if (!t || !t.current) return;
                    let s = t.getValue(e);
                    s && s.jump(this.measuredOrigin, !1);
                    let n = i.length - 1,
                        r = i[n];
                    i[n] = m.Hr[e](t.measureViewportBox(), window.getComputedStyle(t.current)), null !== r && void 0 === this.finalKeyframe && (this.finalKeyframe = r), this.removedTransforms ?.length && this.removedTransforms.forEach(([e, i]) => {
                        t.getValue(e).set(i)
                    }), this.resolveNoneKeyframes()
                }
            }
            var v = i(30645),
                g = i(26926);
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
        79328: (t, e, i) => {
            i.d(e, {
                B: () => r
            });
            var s = i(56679),
                n = i(89079);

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
                    b = t => {
                        let e = w(t),
                            i = T(t);
                        v.done = Math.abs(e) <= d, v.value = v.done ? x : i
                    },
                    P = t => {
                        let e;
                        if (e = v.value, void 0 !== h && e < h || void 0 !== u && e > u) {
                            var i;
                            p = t, m = (0, s.o)({
                                keyframes: [v.value, (i = v.value, void 0 === h ? u : void 0 === u || Math.abs(h - i) < Math.abs(u - i) ? h : u)],
                                velocity: (0, n.Y)(T, t, v.value),
                                damping: a,
                                stiffness: o,
                                restDelta: d,
                                restSpeed: c
                            })
                        }
                    };
                return P(0), {
                    calculatedDuration: null,
                    next: t => {
                        let e = !1;
                        return (m || void 0 !== p || (e = !0, b(t), P(t)), void 0 !== p && t >= p) ? m.next(t - p) : (e || b(t), v)
                    }
                }
            }
        },
        79685: (t, e, i) => {
            i.d(e, {
                $: () => u
            });
            var s = i(6063),
                n = i(71525),
                r = i(34087),
                a = i(63233),
                o = i(43249),
                l = i(7357),
                h = i(5066);

            function u(t, e, {
                delay: i = 0,
                transitionOverride: d,
                type: c
            } = {}) {
                let {
                    transition: p = t.getDefaultTransition(),
                    transitionEnd: m,
                    ...f
                } = e;
                d && (p = d);
                let v = [],
                    g = c && t.animationState && t.animationState.getState()[c];
                for (let e in f) {
                    let a = t.getValue(e, t.latestValues[e] ?? null),
                        u = f[e];
                    if (void 0 === u || g && function({
                            protectedKeys: t,
                            needsAnimating: e
                        }, i) {
                            let s = t.hasOwnProperty(i) && !0 !== e[i];
                            return e[i] = !1, s
                        }(g, e)) continue;
                    let d = {
                            delay: i,
                            ...(0, s.r)(p || {}, e)
                        },
                        c = a.get();
                    if (void 0 !== c && !a.isAnimating && !Array.isArray(u) && u === c && !d.velocity) continue;
                    let m = !1;
                    if (window.MotionHandoffAnimation) {
                        let i = (0, l.P)(t);
                        if (i) {
                            let t = window.MotionHandoffAnimation(i, e, n.Gt);
                            null !== t && (d.startTime = t, m = !0)
                        }
                    }(0, o.g)(t, e), a.start((0, h.f)(e, a, u, t.shouldReduceMotion && r.$.has(e) ? {
                        type: !1
                    } : d, t, m));
                    let y = a.animation;
                    y && v.push(y)
                }
                return m && Promise.all(v).then(() => {
                    n.Gt.update(() => {
                        m && (0, a.U)(t, m)
                    })
                }), v
            }
        },
        80169: (t, e, i) => {
            i.d(e, {
                p: () => l
            });
            var s = i(85034),
                n = i(64940);
            let r = new Set(["brightness", "contrast", "saturate", "opacity"]);

            function a(t) {
                let [e, i] = t.slice(0, -1).split("(");
                if ("drop-shadow" === e) return t;
                let [s] = i.match(n.S) || [];
                if (!s) return t;
                let a = i.replace(s, ""),
                    o = +!!r.has(e);
                return s !== i && (o *= 100), e + "(" + o + a + ")"
            }
            let o = /\b([a-z-]*)\(.*?\)/gu,
                l = { ...s.f,
                    getAnimatableNone: t => {
                        let e = t.match(o);
                        return e ? e.map(a).join(" ") : t
                    }
                }
        },
        80722: (t, e, i) => {
            i.d(e, {
                $: () => s,
                V: () => n
            });
            let s = () => {},
                n = () => {}
        },
        83516: (t, e, i) => {
            i.d(e, {
                _: () => o
            });
            var s = i(57926),
                n = i(79685);

            function r(t, e, i = {}) {
                let o = (0, s.K)(t, e, "exit" === i.type ? t.presenceContext ?.custom : void 0),
                    {
                        transition: l = t.getDefaultTransition() || {}
                    } = o || {};
                i.transitionOverride && (l = i.transitionOverride);
                let h = o ? () => Promise.all((0, n.$)(t, o, i)) : () => Promise.resolve(),
                    u = t.variantChildren && t.variantChildren.size ? (s = 0) => {
                        let {
                            delayChildren: n = 0,
                            staggerChildren: o,
                            staggerDirection: h
                        } = l;
                        return function(t, e, i = 0, s = 0, n = 1, o) {
                            let l = [],
                                h = (t.variantChildren.size - 1) * s,
                                u = 1 === n ? (t = 0) => t * s : (t = 0) => h - t * s;
                            return Array.from(t.variantChildren).sort(a).forEach((t, s) => {
                                t.notify("AnimationStart", e), l.push(r(t, e, { ...o,
                                    delay: i + u(s)
                                }).then(() => t.notify("AnimationComplete", e)))
                            }), Promise.all(l)
                        }(t, e, n + s, o, h, i)
                    } : () => Promise.resolve(),
                    {
                        when: d
                    } = l;
                if (!d) return Promise.all([h(), u(i.delay)]); {
                    let [t, e] = "beforeChildren" === d ? [h, u] : [u, h];
                    return t().then(() => e())
                }
            }

            function a(t, e) {
                return t.sortNodePosition(e)
            }

            function o(t, e, i = {}) {
                let a;
                if (t.notify("AnimationStart", e), Array.isArray(e)) a = Promise.all(e.map(e => r(t, e, i)));
                else if ("string" == typeof e) a = r(t, e, i);
                else {
                    let r = "function" == typeof e ? (0, s.K)(t, e, i.custom) : e;
                    a = Promise.all((0, n.$)(t, r, i))
                }
                return a.then(() => {
                    t.notify("AnimationComplete", e)
                })
            }
        },
        83926: (t, e, i) => {
            i.d(e, {
                O: () => o,
                e: () => a
            });
            var s = i(95185),
                n = i(62120),
                r = i(76135);

            function a(t) {
                return (0, s.N)(t.animate) || r._.some(e => (0, n.w)(t[e]))
            }

            function o(t) {
                return !!(a(t) || t.variants)
            }
        },
        84211: (t, e, i) => {
            i.d(e, {
                E: () => n
            });
            var s = i(94050);
            let n = i(52111).B ? s.useLayoutEffect : s.useEffect
        },
        85034: (t, e, i) => {
            i.d(e, {
                V: () => u,
                f: () => m
            });
            var s = i(7606);
            let n = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
            var r = i(64940),
                a = i(34827);
            let o = "number",
                l = "color",
                h = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;

            function u(t) {
                let e = t.toString(),
                    i = [],
                    n = {
                        color: [],
                        number: [],
                        var: []
                    },
                    r = [],
                    a = 0,
                    u = e.replace(h, t => (s.y.test(t) ? (n.color.push(a), r.push(l), i.push(s.y.parse(t))) : t.startsWith("var(") ? (n.var.push(a), r.push("var"), i.push(t)) : (n.number.push(a), r.push(o), i.push(parseFloat(t))), ++a, "${}")).split("${}");
                return {
                    values: i,
                    split: u,
                    indexes: n,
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
                } = u(t), n = e.length;
                return t => {
                    let r = "";
                    for (let h = 0; h < n; h++)
                        if (r += e[h], void 0 !== t[h]) {
                            let e = i[h];
                            e === o ? r += (0, a.a)(t[h]) : e === l ? r += s.y.transform(t[h]) : r += t[h]
                        }
                    return r
                }
            }
            let p = t => "number" == typeof t ? 0 : t,
                m = {
                    test: function(t) {
                        return isNaN(t) && "string" == typeof t && (t.match(r.S) ?.length || 0) + (t.match(n) ?.length || 0) > 0
                    },
                    parse: d,
                    createTransformer: c,
                    getAnimatableNone: function(t) {
                        let e = d(t);
                        return c(t)(e.map(p))
                    }
                }
        },
        85165: (t, e, i) => {
            i.d(e, {
                s: () => n
            });
            var s = i(90115);

            function n(t) {
                return (0, s.G)(t) && "offsetHeight" in t
            }
        },
        88811: (t, e, i) => {
            i.d(e, {
                n: () => s
            });
            let s = "data-" + (0, i(37093).I)("framerAppearId")
        },
        89079: (t, e, i) => {
            i.d(e, {
                Y: () => n
            });
            var s = i(73159);

            function n(t, e, i) {
                let n = Math.max(e - 5, 0);
                return (0, s.f)(i - t(n), e - n)
            }
        },
        89427: (t, e, i) => {
            i.d(e, {
                F: () => n
            });
            let s = (t, e) => i => e(t(i)),
                n = (...t) => t.reduce(s)
        },
        90115: (t, e, i) => {
            i.d(e, {
                G: () => s
            });

            function s(t) {
                return "object" == typeof t && null !== t
            }
        },
        90374: (t, e, i) => {
            i.d(e, {
                J: () => s
            });
            let s = (0, i(4865).p)(() => void 0 !== window.ScrollTimeline)
        },
        91610: (t, e, i) => {
            i.d(e, {
                M: () => n
            });
            var s = i(94050);

            function n(t) {
                let e = (0, s.useRef)(null);
                return null === e.current && (e.current = t()), e.current
            }
        },
        91882: (t, e, i) => {
            i.d(e, {
                $: () => r,
                H: () => n
            });
            var s = i(92496);
            let n = {};

            function r(t) {
                for (let e in t) n[e] = t[e], (0, s.j)(e) && (n[e].isCSSVariable = !0)
            }
        },
        92496: (t, e, i) => {
            i.d(e, {
                j: () => n,
                p: () => a
            });
            let s = t => e => "string" == typeof e && e.startsWith(t),
                n = s("--"),
                r = s("var(--"),
                a = t => !!r(t) && o.test(t.split("/*")[0].trim()),
                o = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu
        },
        93120: (t, e, i) => {
            i.d(e, {
                K: () => s
            });

            function s(t, e, i) {
                if (t instanceof EventTarget) return [t];
                if ("string" == typeof t) {
                    let s = document;
                    e && (s = e.current);
                    let n = i ?.[t] ?? s.querySelectorAll(t);
                    return n ? Array.from(n) : []
                }
                return Array.from(t)
            }
        },
        93730: (t, e, i) => {
            i.d(e, {
                i: () => s
            });
            let s = t => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t)
        },
        94193: (t, e, i) => {
            i.d(e, {
                Z: () => n
            });
            var s = i(22307);

            function n(t) {
                let e = [0];
                return (0, s.f)(e, t.length - 1), e
            }
        },
        95130: (t, e, i) => {
            i.d(e, {
                n: () => s
            });
            let s = t => "string" == typeof t && "svg" === t.toLowerCase()
        },
        95185: (t, e, i) => {
            i.d(e, {
                N: () => s
            });

            function s(t) {
                return null !== t && "object" == typeof t && "function" == typeof t.start
            }
        },
        95386: (t, e, i) => {
            i.d(e, {
                Ib: () => c,
                ry: () => d,
                zs: () => u
            });
            let s = t => 180 * t / Math.PI,
                n = t => a(s(Math.atan2(t[1], t[0]))),
                r = {
                    x: 4,
                    y: 5,
                    translateX: 4,
                    translateY: 5,
                    scaleX: 0,
                    scaleY: 3,
                    scale: t => (Math.abs(t[0]) + Math.abs(t[3])) / 2,
                    rotate: n,
                    rotateZ: n,
                    skewX: t => s(Math.atan(t[1])),
                    skewY: t => s(Math.atan(t[2])),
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
                    rotateX: t => a(s(Math.atan2(t[6], t[5]))),
                    rotateY: t => a(s(Math.atan2(-t[2], t[0]))),
                    rotateZ: n,
                    rotate: n,
                    skewX: t => s(Math.atan(t[4])),
                    skewY: t => s(Math.atan(t[1])),
                    skew: t => (Math.abs(t[1]) + Math.abs(t[4])) / 2
                };

            function u(t) {
                return +!!t.includes("scale")
            }

            function d(t, e) {
                let i, s;
                if (!t || "none" === t) return u(e);
                let n = t.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
                if (n) i = h, s = n;
                else {
                    let e = t.match(/^matrix\(([-\d.e\s,]+)\)$/u);
                    i = r, s = e
                }
                if (!s) return u(e);
                let a = i[e],
                    o = s[1].split(",").map(p);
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
        97779: (t, e, i) => {
            i.d(e, {
                p: () => s
            });
            let s = t => Array.isArray(t)
        },
        99168: (t, e, i) => {
            i.d(e, {
                KN: () => r,
                gQ: () => h,
                px: () => a,
                uj: () => n,
                vh: () => o,
                vw: () => l
            });
            let s = t => ({
                    test: e => "string" == typeof e && e.endsWith(t) && 1 === e.split(" ").length,
                    parse: parseFloat,
                    transform: e => `${e}${t}`
                }),
                n = s("deg"),
                r = s("%"),
                a = s("px"),
                o = s("vh"),
                l = s("vw"),
                h = { ...r,
                    parse: t => r.parse(t) / 100,
                    transform: t => r.transform(100 * t)
                }
        }
    }
]);