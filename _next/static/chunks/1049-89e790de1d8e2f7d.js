"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [1049], {
        3321: (e, t, n) => {
            n.d(t, {
                N: () => x
            });
            var i = n(54698),
                l = n(94050),
                r = n(88652),
                s = n(14404),
                a = n(9093),
                o = n(44058),
                u = n(7118),
                c = n(82195);

            function d(e, t) {
                if ("function" == typeof e) return e(t);
                null != e && (e.current = t)
            }
            class p extends l.Component {
                getSnapshotBeforeUpdate(e) {
                    let t = this.props.childRef.current;
                    if (t && e.isPresent && !this.props.isPresent) {
                        let e = t.offsetParent,
                            n = (0, u.s)(e) && e.offsetWidth || 0,
                            i = this.props.sizeRef.current;
                        i.height = t.offsetHeight || 0, i.width = t.offsetWidth || 0, i.top = t.offsetTop, i.left = t.offsetLeft, i.right = n - i.width - i.left
                    }
                    return null
                }
                componentDidUpdate() {}
                render() {
                    return this.props.children
                }
            }

            function h(e) {
                let {
                    children: t,
                    isPresent: n,
                    anchorX: r,
                    root: s
                } = e, a = (0, l.useId)(), o = (0, l.useRef)(null), u = (0, l.useRef)({
                    width: 0,
                    height: 0,
                    top: 0,
                    left: 0,
                    right: 0
                }), {
                    nonce: h
                } = (0, l.useContext)(c.Q), f = function(...e) {
                    return l.useCallback(function(...e) {
                        return t => {
                            let n = !1,
                                i = e.map(e => {
                                    let i = d(e, t);
                                    return n || "function" != typeof i || (n = !0), i
                                });
                            if (n) return () => {
                                for (let t = 0; t < i.length; t++) {
                                    let n = i[t];
                                    "function" == typeof n ? n() : d(e[t], null)
                                }
                            }
                        }
                    }(...e), e)
                }(o, null == t ? void 0 : t.ref);
                return (0, l.useInsertionEffect)(() => {
                    let {
                        width: e,
                        height: t,
                        top: i,
                        left: l,
                        right: c
                    } = u.current;
                    if (n || !o.current || !e || !t) return;
                    o.current.dataset.motionPopId = a;
                    let d = document.createElement("style");
                    h && (d.nonce = h);
                    let p = null != s ? s : document.head;
                    return p.appendChild(d), d.sheet && d.sheet.insertRule('\n          [data-motion-pop-id="'.concat(a, '"] {\n            position: absolute !important;\n            width: ').concat(e, "px !important;\n            height: ").concat(t, "px !important;\n            ").concat("left" === r ? "left: ".concat(l) : "right: ".concat(c), "px !important;\n            top: ").concat(i, "px !important;\n          }\n        ")), () => {
                        p.contains(d) && p.removeChild(d)
                    }
                }, [n]), (0, i.jsx)(p, {
                    isPresent: n,
                    childRef: o,
                    sizeRef: u,
                    children: l.cloneElement(t, {
                        ref: f
                    })
                })
            }
            let f = e => {
                let {
                    children: t,
                    initial: n,
                    isPresent: r,
                    onExitComplete: a,
                    custom: u,
                    presenceAffectsLayout: c,
                    mode: d,
                    anchorX: p,
                    root: f
                } = e, v = (0, s.M)(g), m = (0, l.useId)(), y = !0, x = (0, l.useMemo)(() => (y = !1, {
                    id: m,
                    initial: n,
                    isPresent: r,
                    custom: u,
                    onExitComplete: e => {
                        for (let t of (v.set(e, !0), v.values()))
                            if (!t) return;
                        a && a()
                    },
                    register: e => (v.set(e, !1), () => v.delete(e))
                }), [r, v, a]);
                return c && y && (x = { ...x
                }), (0, l.useMemo)(() => {
                    v.forEach((e, t) => v.set(t, !1))
                }, [r]), l.useEffect(() => {
                    r || v.size || !a || a()
                }, [r]), "popLayout" === d && (t = (0, i.jsx)(h, {
                    isPresent: r,
                    anchorX: p,
                    root: f,
                    children: t
                })), (0, i.jsx)(o.t.Provider, {
                    value: x,
                    children: t
                })
            };

            function g() {
                return new Map
            }
            var v = n(93245);
            let m = e => e.key || "";

            function y(e) {
                let t = [];
                return l.Children.forEach(e, e => {
                    (0, l.isValidElement)(e) && t.push(e)
                }), t
            }
            let x = e => {
                let {
                    children: t,
                    custom: n,
                    initial: o = !0,
                    onExitComplete: u,
                    presenceAffectsLayout: c = !0,
                    mode: d = "sync",
                    propagate: p = !1,
                    anchorX: h = "left",
                    root: g
                } = e, [x, b] = (0, v.xQ)(p), k = (0, l.useMemo)(() => y(t), [t]), C = p && !x ? [] : k.map(m), j = (0, l.useRef)(!0), w = (0, l.useRef)(k), M = (0, s.M)(() => new Map), [P, S] = (0, l.useState)(k), [N, E] = (0, l.useState)(k);
                (0, a.E)(() => {
                    j.current = !1, w.current = k;
                    for (let e = 0; e < N.length; e++) {
                        let t = m(N[e]);
                        C.includes(t) ? M.delete(t) : !0 !== M.get(t) && M.set(t, !1)
                    }
                }, [N, C.length, C.join("-")]);
                let L = [];
                if (k !== P) {
                    let e = [...k];
                    for (let t = 0; t < N.length; t++) {
                        let n = N[t],
                            i = m(n);
                        C.includes(i) || (e.splice(t, 0, n), L.push(n))
                    }
                    return "wait" === d && L.length && (e = L), E(y(e)), S(k), null
                }
                let {
                    forceRender: A
                } = (0, l.useContext)(r.L);
                return (0, i.jsx)(i.Fragment, {
                    children: N.map(e => {
                        let t = m(e),
                            l = (!p || !!x) && (k === N || C.includes(t));
                        return (0, i.jsx)(f, {
                            isPresent: l,
                            initial: (!j.current || !!o) && void 0,
                            custom: n,
                            presenceAffectsLayout: c,
                            mode: d,
                            root: g,
                            onExitComplete: l ? void 0 : () => {
                                if (!M.has(t)) return;
                                M.set(t, !0);
                                let e = !0;
                                M.forEach(t => {
                                    t || (e = !1)
                                }), e && (null == A || A(), E(w.current), p && (null == b || b()), u && u())
                            },
                            anchorX: h,
                            children: e
                        }, t)
                    })
                })
            }
        },
        51049: (e, t, n) => {
            n.d(t, {
                DialRoot: () => G,
                yr: () => f
            });
            var i = n(94050),
                l = n(76671),
                r = n(47272),
                s = n(3321),
                a = n(54698),
                o = n(89898),
                u = n(94507),
                c = n(91047),
                d = n(1467),
                p = Object.freeze({}),
                h = new class {
                    registerPanel(e, t, n, i) {
                        let l = this.parseConfig(n, "", i),
                            r = this.flattenValues(n, "");
                        this.initTransitionModes(n, "", r), this.panels.set(e, {
                            id: e,
                            name: t,
                            controls: l,
                            values: r,
                            shortcuts: null != i ? i : {}
                        }), this.snapshots.set(e, { ...r
                        }), this.baseValues.set(e, { ...r
                        }), this.notifyGlobal()
                    }
                    updatePanel(e, t, n, i) {
                        var l;
                        let r = this.panels.get(e);
                        if (!r) return void this.registerPanel(e, t, n, i);
                        let s = this.parseConfig(n, "", i),
                            a = this.mapControlsByPath(s),
                            o = this.flattenValues(n, ""),
                            u = {};
                        for (let [e, t] of Object.entries(o)) u[e] = this.normalizePreservedValue(r.values[e], t, a.get(e));
                        for (let [e, t] of (this.initTransitionModes(n, "", u), Object.entries(r.values))) {
                            if (!e.endsWith(".__mode")) continue;
                            let n = e.slice(0, -7),
                                i = a.get(n);
                            (null == i ? void 0 : i.type) === "transition" && (u[e] = t)
                        }
                        let c = {
                            id: e,
                            name: t,
                            controls: s,
                            values: u,
                            shortcuts: null != i ? i : r.shortcuts
                        };
                        this.panels.set(e, c), this.snapshots.set(e, { ...u
                        });
                        let d = null != (l = this.baseValues.get(e)) ? l : {},
                            p = {};
                        for (let [e, t] of Object.entries(o)) p[e] = this.normalizePreservedValue(d[e], t, a.get(e));
                        for (let [e, t] of Object.entries(u)) e.endsWith(".__mode") && (p[e] = t);
                        this.baseValues.set(e, p), this.notify(e), this.notifyGlobal()
                    }
                    unregisterPanel(e) {
                        this.panels.delete(e), this.listeners.delete(e), this.snapshots.delete(e), this.actionListeners.delete(e), this.baseValues.delete(e), this.notifyGlobal()
                    }
                    updateValue(e, t, n) {
                        let i = this.panels.get(e);
                        if (!i) return;
                        i.values[t] = n;
                        let l = this.activePreset.get(e);
                        if (l) {
                            var r;
                            let i = (null != (r = this.presets.get(e)) ? r : []).find(e => e.id === l);
                            i && (i.values[t] = n)
                        } else {
                            let i = this.baseValues.get(e);
                            i && (i[t] = n)
                        }
                        this.snapshots.set(e, { ...i.values
                        }), this.notify(e)
                    }
                    updateSpringMode(e, t, n) {
                        this.updateTransitionMode(e, t, n)
                    }
                    getSpringMode(e, t) {
                        let n = this.getTransitionMode(e, t);
                        return "easing" === n ? "simple" : n
                    }
                    updateTransitionMode(e, t, n) {
                        let i = this.panels.get(e);
                        i && (i.values["".concat(t, ".__mode")] = n, this.snapshots.set(e, { ...i.values
                        }), this.notify(e))
                    }
                    getTransitionMode(e, t) {
                        let n = this.panels.get(e);
                        return n && n.values["".concat(t, ".__mode")] || "simple"
                    }
                    getValue(e, t) {
                        let n = this.panels.get(e);
                        return null == n ? void 0 : n.values[t]
                    }
                    getValues(e) {
                        var t;
                        return null != (t = this.snapshots.get(e)) ? t : p
                    }
                    getPanels() {
                        return Array.from(this.panels.values())
                    }
                    getPanel(e) {
                        return this.panels.get(e)
                    }
                    subscribe(e, t) {
                        return this.listeners.has(e) || this.listeners.set(e, new Set), this.listeners.get(e).add(t), () => {
                            var n;
                            null == (n = this.listeners.get(e)) || n.delete(t)
                        }
                    }
                    subscribeGlobal(e) {
                        return this.globalListeners.add(e), () => this.globalListeners.delete(e)
                    }
                    subscribeActions(e, t) {
                        return this.actionListeners.has(e) || this.actionListeners.set(e, new Set), this.actionListeners.get(e).add(t), () => {
                            var n;
                            null == (n = this.actionListeners.get(e)) || n.delete(t)
                        }
                    }
                    triggerAction(e, t) {
                        var n;
                        null == (n = this.actionListeners.get(e)) || n.forEach(e => e(t))
                    }
                    savePreset(e, t) {
                        var n;
                        let i = this.panels.get(e);
                        if (!i) throw Error("Panel ".concat(e, " not found"));
                        let l = "preset-".concat(Date.now(), "-").concat(Math.random().toString(36).slice(2, 9)),
                            r = {
                                id: l,
                                name: t,
                                values: { ...i.values
                                }
                            },
                            s = null != (n = this.presets.get(e)) ? n : [];
                        return this.presets.set(e, [...s, r]), this.activePreset.set(e, l), this.snapshots.set(e, { ...i.values
                        }), this.notify(e), l
                    }
                    loadPreset(e, t) {
                        var n;
                        let i = this.panels.get(e);
                        if (!i) return;
                        let l = (null != (n = this.presets.get(e)) ? n : []).find(e => e.id === t);
                        l && (i.values = { ...l.values
                        }, this.snapshots.set(e, { ...i.values
                        }), this.activePreset.set(e, t), this.notify(e))
                    }
                    deletePreset(e, t) {
                        var n;
                        let i = null != (n = this.presets.get(e)) ? n : [];
                        this.presets.set(e, i.filter(e => e.id !== t)), this.activePreset.get(e) === t && this.activePreset.set(e, null);
                        let l = this.panels.get(e);
                        l && this.snapshots.set(e, { ...l.values
                        }), this.notify(e)
                    }
                    getPresets(e) {
                        var t;
                        return null != (t = this.presets.get(e)) ? t : []
                    }
                    getActivePresetId(e) {
                        var t;
                        return null != (t = this.activePreset.get(e)) ? t : null
                    }
                    clearActivePreset(e) {
                        let t = this.panels.get(e),
                            n = this.baseValues.get(e);
                        t && n && (t.values = { ...n
                        }, this.snapshots.set(e, { ...t.values
                        })), this.activePreset.set(e, null), this.notify(e)
                    }
                    resolveShortcutTarget(e, t) {
                        for (let i of this.panels.values())
                            for (let [l, r] of Object.entries(i.shortcuts)) {
                                var n;
                                if (!r.key || r.key.toLowerCase() !== e.toLowerCase() || (null != (n = r.modifier) ? n : void 0) !== t) continue;
                                let s = this.findControlByPath(i.controls, l);
                                if (s) return {
                                    panelId: i.id,
                                    path: l,
                                    control: s
                                }
                            }
                        return null
                    }
                    resolveScrollOnlyTargets() {
                        let e = [];
                        for (let n of this.panels.values())
                            for (let [i, l] of Object.entries(n.shortcuts)) {
                                var t;
                                if ((null != (t = l.interaction) ? t : "scroll") !== "scroll-only") continue;
                                let r = this.findControlByPath(n.controls, i);
                                r && e.push({
                                    panelId: n.id,
                                    path: i,
                                    control: r,
                                    shortcut: l
                                })
                            }
                        return e
                    }
                    findControlByPath(e, t) {
                        for (let n of e) {
                            if (n.path === t) return n;
                            if ("folder" === n.type && n.children) {
                                let e = this.findControlByPath(n.children, t);
                                if (e) return e
                            }
                        }
                        return null
                    }
                    notify(e) {
                        var t;
                        null == (t = this.listeners.get(e)) || t.forEach(e => e())
                    }
                    notifyGlobal() {
                        this.globalListeners.forEach(e => e())
                    }
                    initTransitionModes(e, t, n) {
                        for (let [i, l] of Object.entries(e)) {
                            if ("_collapsed" === i) continue;
                            let e = t ? "".concat(t, ".").concat(i) : i;
                            if (this.isEasingConfig(l)) n["".concat(e, ".__mode")] = "easing";
                            else if (this.isSpringConfig(l)) {
                                let t = void 0 !== l.stiffness || void 0 !== l.damping || void 0 !== l.mass,
                                    i = void 0 !== l.visualDuration || void 0 !== l.bounce;
                                n["".concat(e, ".__mode")] = t && !i ? "advanced" : "simple"
                            } else "object" != typeof l || null === l || Array.isArray(l) || this.isActionConfig(l) || this.isSelectConfig(l) || this.isColorConfig(l) || this.isTextConfig(l) || this.initTransitionModes(l, e, n)
                        }
                    }
                    parseConfig(e, t, n) {
                        let i = [];
                        for (let [r, s] of Object.entries(e)) {
                            if ("_collapsed" === r) continue;
                            let e = t ? "".concat(t, ".").concat(r) : r,
                                a = this.formatLabel(r),
                                o = null == n ? void 0 : n[e];
                            if (Array.isArray(s) && s.length <= 4 && "number" == typeof s[0]) {
                                var l;
                                i.push({
                                    type: "slider",
                                    path: e,
                                    label: a,
                                    min: s[1],
                                    max: s[2],
                                    step: null != (l = s[3]) ? l : this.inferStep(s[1], s[2]),
                                    shortcut: o
                                })
                            } else if ("number" == typeof s) {
                                let {
                                    min: t,
                                    max: n,
                                    step: l
                                } = this.inferRange(s);
                                i.push({
                                    type: "slider",
                                    path: e,
                                    label: a,
                                    min: t,
                                    max: n,
                                    step: l,
                                    shortcut: o
                                })
                            } else if ("boolean" == typeof s) i.push({
                                type: "toggle",
                                path: e,
                                label: a,
                                shortcut: o
                            });
                            else if (this.isSpringConfig(s) || this.isEasingConfig(s)) i.push({
                                type: "transition",
                                path: e,
                                label: a
                            });
                            else if (this.isActionConfig(s)) i.push({
                                type: "action",
                                path: e,
                                label: s.label || a
                            });
                            else if (this.isSelectConfig(s)) i.push({
                                type: "select",
                                path: e,
                                label: a,
                                options: s.options
                            });
                            else if (this.isColorConfig(s)) i.push({
                                type: "color",
                                path: e,
                                label: a
                            });
                            else if (this.isTextConfig(s)) i.push({
                                type: "text",
                                path: e,
                                label: a,
                                placeholder: s.placeholder
                            });
                            else if ("string" == typeof s) this.isHexColor(s) ? i.push({
                                type: "color",
                                path: e,
                                label: a
                            }) : i.push({
                                type: "text",
                                path: e,
                                label: a
                            });
                            else if ("object" == typeof s && null !== s) {
                                let t = !("_collapsed" in s) || !s._collapsed;
                                i.push({
                                    type: "folder",
                                    path: e,
                                    label: a,
                                    defaultOpen: t,
                                    children: this.parseConfig(s, e, n)
                                })
                            }
                        }
                        return i
                    }
                    flattenValues(e, t) {
                        let n = {};
                        for (let [s, a] of Object.entries(e)) {
                            var i, l, r;
                            if ("_collapsed" === s) continue;
                            let e = t ? "".concat(t, ".").concat(s) : s;
                            if (Array.isArray(a) && a.length <= 4 && "number" == typeof a[0]) n[e] = a[0];
                            else if ("number" == typeof a || "boolean" == typeof a || "string" == typeof a) n[e] = a;
                            else if (this.isSpringConfig(a) || this.isEasingConfig(a)) n[e] = a;
                            else if (this.isActionConfig(a)) n[e] = a;
                            else if (this.isSelectConfig(a)) {
                                let t = a.options[0],
                                    l = "string" == typeof t ? t : t.value;
                                n[e] = null != (i = a.default) ? i : l
                            } else this.isColorConfig(a) ? n[e] = null != (l = a.default) ? l : "#000000" : this.isTextConfig(a) ? n[e] = null != (r = a.default) ? r : "" : "object" == typeof a && null !== a && Object.assign(n, this.flattenValues(a, e))
                        }
                        return n
                    }
                    isSpringConfig(e) {
                        return "object" == typeof e && null !== e && "type" in e && "spring" === e.type
                    }
                    isEasingConfig(e) {
                        return "object" == typeof e && null !== e && "type" in e && "easing" === e.type
                    }
                    isActionConfig(e) {
                        return "object" == typeof e && null !== e && "type" in e && "action" === e.type
                    }
                    isSelectConfig(e) {
                        return "object" == typeof e && null !== e && "type" in e && "select" === e.type && "options" in e && Array.isArray(e.options)
                    }
                    isColorConfig(e) {
                        return "object" == typeof e && null !== e && "type" in e && "color" === e.type
                    }
                    isTextConfig(e) {
                        return "object" == typeof e && null !== e && "type" in e && "text" === e.type
                    }
                    isHexColor(e) {
                        return /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/.test(e)
                    }
                    formatLabel(e) {
                        return e.replace(/([A-Z])/g, " $1").replace(/^./, e => e.toUpperCase()).trim()
                    }
                    inferRange(e) {
                        return e >= 0 && e <= 1 ? {
                            min: 0,
                            max: 1,
                            step: .01
                        } : e >= 0 && e <= 10 ? {
                            min: 0,
                            max: 3 * e || 10,
                            step: .1
                        } : e >= 0 && e <= 100 ? {
                            min: 0,
                            max: 3 * e || 100,
                            step: 1
                        } : e >= 0 ? {
                            min: 0,
                            max: 3 * e || 1e3,
                            step: 10
                        } : {
                            min: 3 * e,
                            max: -(3 * e),
                            step: 1
                        }
                    }
                    inferStep(e, t) {
                        let n = t - e;
                        return n <= 1 ?.01 : n <= 10 ?.1 : n <= 100 ? 1 : 10
                    }
                    normalizePreservedValue(e, t, n) {
                        var i, l, r;
                        if (void 0 === e || !n) return t;
                        switch (n.type) {
                            case "slider":
                                {
                                    if ("number" != typeof e || "number" != typeof t) return t;
                                    let r = null != (i = n.min) ? i : -1 / 0,
                                        s = null != (l = n.max) ? l : 1 / 0,
                                        a = Math.min(s, Math.max(r, e));
                                    if ("number" != typeof n.step || n.step <= 0) return a;
                                    return this.roundToStep(a, r, s, n.step)
                                }
                            case "toggle":
                                return "boolean" == typeof e ? e : t;
                            case "select":
                                if ("string" != typeof e) return t;
                                return new Set((null != (r = n.options) ? r : []).map(e => "string" == typeof e ? e : e.value)).has(e) ? e : t;
                            case "color":
                            case "text":
                                return "string" == typeof e ? e : t;
                            case "transition":
                                if (this.isSpringConfig(t)) return this.isSpringConfig(e) ? e : t;
                                if (this.isEasingConfig(t)) return this.isEasingConfig(e) ? e : t;
                                return t;
                            default:
                                return t
                        }
                    }
                    roundToStep(e, t, n, i) {
                        let l = t + Math.round((e - t) / i) * i,
                            r = Math.min(n, Math.max(t, l)),
                            s = this.stepPrecision(i);
                        return Number(r.toFixed(s))
                    }
                    stepPrecision(e) {
                        let t = String(e),
                            n = t.indexOf(".");
                        return -1 === n ? 0 : t.length - n - 1
                    }
                    mapControlsByPath(e) {
                        let t = new Map,
                            n = e => {
                                for (let i of e) {
                                    if ("folder" === i.type && i.children) {
                                        n(i.children);
                                        continue
                                    }
                                    t.set(i.path, i)
                                }
                            };
                        return n(e), t
                    }
                    constructor() {
                        this.panels = new Map, this.listeners = new Map, this.globalListeners = new Set, this.snapshots = new Map, this.actionListeners = new Map, this.presets = new Map, this.activePreset = new Map, this.baseValues = new Map
                    }
                };

            function f(e, t, n) {
                let l = (0, i.useId)(),
                    r = "".concat(e, "-").concat(l),
                    s = (0, i.useRef)(t),
                    a = JSON.stringify(t);
                s.current = t;
                let o = (0, i.useRef)(null == n ? void 0 : n.onAction);
                o.current = null == n ? void 0 : n.onAction;
                let u = (0, i.useRef)(null == n ? void 0 : n.shortcuts);
                u.current = null == n ? void 0 : n.shortcuts;
                let c = JSON.stringify(null == n ? void 0 : n.shortcuts);
                (0, i.useEffect)(() => (h.registerPanel(r, e, s.current, u.current), () => h.unregisterPanel(r)), [r, e]);
                let d = (0, i.useRef)(!1);
                return (0, i.useEffect)(() => {
                        if (!d.current) {
                            d.current = !0;
                            return
                        }
                        h.updatePanel(r, e, s.current, u.current)
                    }, [r, e, a, c]), (0, i.useEffect)(() => h.subscribeActions(r, e => {
                        var t;
                        null == (t = o.current) || t.call(o, e)
                    }), [r]),
                    function e(t, n, i) {
                        let l = {};
                        for (let [m, y] of Object.entries(t)) {
                            var r, s, a, o, u, c, d, p, h, f, v;
                            if ("_collapsed" === m) continue;
                            let t = i ? "".concat(i, ".").concat(m) : m;
                            if (Array.isArray(y) && y.length <= 4 && "number" == typeof y[0]) l[m] = null != (r = n[t]) ? r : y[0];
                            else if ("number" == typeof y || "boolean" == typeof y || "string" == typeof y) l[m] = null != (s = n[t]) ? s : y;
                            else if (g(y, "spring") || g(y, "easing")) l[m] = null != (a = n[t]) ? a : y;
                            else if (g(y, "action")) l[m] = null != (o = n[t]) ? o : y;
                            else {
                                if (g(v = y, "select") && "options" in v && Array.isArray(v.options)) {
                                    let e = null != (u = y.default) ? u : function(e) {
                                        let t = e[0];
                                        return "string" == typeof t ? t : t.value
                                    }(y.options);
                                    l[m] = null != (c = n[t]) ? c : e
                                } else g(y, "color") ? l[m] = null != (p = null != (d = n[t]) ? d : y.default) ? p : "#000000" : g(y, "text") ? l[m] = null != (f = null != (h = n[t]) ? h : y.default) ? f : "" : "object" == typeof y && null !== y && (l[m] = e(y, n, t))
                            }
                        }
                        return l
                    }(t, (0, i.useSyncExternalStore)(e => h.subscribe(r, e), () => h.getValues(r), () => h.getValues(r)), "")
            }

            function g(e, t) {
                return "object" == typeof e && null !== e && "type" in e && e.type === t
            }

            function v(e) {
                let t = e.toString(),
                    n = t.indexOf(".");
                return -1 === n ? 0 : t.length - n - 1
            }

            function m(e, t) {
                return parseFloat((Math.round(e / t) * t).toFixed(v(t)))
            }

            function y(e, t) {
                var n, i, l, r;
                let s = null != (n = e.min) ? n : 0,
                    a = (null != (i = e.max) ? i : 1) - s,
                    o = null != (l = t.mode) ? l : "normal";
                return "fine" === o ?.01 * a : "coarse" === o ?.1 * a : null != (r = e.step) ? r : 1
            }

            function x(e, t, n, i, l) {
                var r, s;
                let a = h.getValue(e, t),
                    o = Math.max(null != (r = n.min) ? r : 0, Math.min(null != (s = n.max) ? s : 1, a + l * i));
                h.updateValue(e, t, m(o, i))
            }

            function b() {
                let e = document.activeElement;
                if (!e) return !1;
                let t = e.tagName;
                return "INPUT" === t || "TEXTAREA" === t || "true" === e.contentEditable
            }

            function k(e) {
                return e.altKey ? "alt" : e.shiftKey ? "shift" : e.metaKey ? "meta" : void 0
            }

            function C(e) {
                return "alt" === e ? "⌥" : "shift" === e ? "⇧" : "meta" === e ? "⌘" : ""
            }
            var j = (0, i.createContext)({
                activePanelId: null,
                activePath: null
            });

            function w(e) {
                let {
                    children: t
                } = e, [n, l] = (0, i.useState)({
                    activePanelId: null,
                    activePath: null
                }), r = (0, i.useRef)(new Set), s = (0, i.useRef)(!1), o = (0, i.useRef)(null), u = (0, i.useRef)(0), c = (0, i.useCallback)(e => {
                    for (let n of r.current)
                        for (let i of h.getPanels())
                            for (let [l, r] of Object.entries(i.shortcuts)) {
                                var t;
                                if (!r.key || r.key.toLowerCase() !== n || (null != (t = r.interaction) ? t : "scroll") !== e) continue;
                                let s = function e(t, n) {
                                    for (let i of t) {
                                        if (i.path === n) return i;
                                        if ("folder" === i.type && i.children) {
                                            let t = e(i.children, n);
                                            if (t) return t
                                        }
                                    }
                                    return null
                                }(i.controls, l);
                                if (s && "slider" === s.type) return {
                                    panelId: i.id,
                                    path: l,
                                    control: s,
                                    shortcut: r
                                }
                            }
                    return null
                }, []);
                return (0, i.useEffect)(() => {
                    let e = e => {
                            if (b()) return;
                            let t = e.key.toLowerCase();
                            if (("arrowleft" === t || "arrowright" === t || "arrowup" === t || "arrowdown" === t) && r.current.size > 0) {
                                let n = c("scroll") || c("drag") || c("move");
                                if (n && "slider" === n.control.type) {
                                    e.preventDefault();
                                    let i = "arrowright" === t || "arrowup" === t ? 1 : -1,
                                        l = y(n.control, n.shortcut);
                                    x(n.panelId, n.path, n.control, l, i);
                                    return
                                }
                            }
                            let n = r.current.has(t);
                            r.current.add(t);
                            let i = k(e),
                                s = h.resolveShortcutTarget(t, i);
                            if (s && (l({
                                    activePanelId: s.panelId,
                                    activePath: s.path
                                }), !n && "toggle" === s.control.type)) {
                                let e = h.getValue(s.panelId, s.path);
                                h.updateValue(s.panelId, s.path, !e)
                            }
                            n || (o.current = null, u.current = 0)
                        },
                        t = e => {
                            let t = e.key.toLowerCase();
                            if (r.current.delete(t), s.current = !1, o.current = null, u.current = 0, 0 === r.current.size) l({
                                activePanelId: null,
                                activePath: null
                            });
                            else {
                                let t = !1;
                                for (let n of r.current) {
                                    let i = k(e),
                                        r = h.resolveShortcutTarget(n, i);
                                    if (r) {
                                        l({
                                            activePanelId: r.panelId,
                                            activePath: r.path
                                        }), t = !0;
                                        break
                                    }
                                }
                                t || l({
                                    activePanelId: null,
                                    activePath: null
                                })
                            }
                        },
                        n = e => {
                            if (b()) return;
                            let t = k(e);
                            if (r.current.size > 0)
                                for (let l of r.current) {
                                    var n, i;
                                    let r = h.resolveShortcutTarget(l, t);
                                    if (!r) continue;
                                    let {
                                        panelId: s,
                                        path: a,
                                        control: o
                                    } = r;
                                    if ("scroll" !== (null != (i = null == (n = o.shortcut) ? void 0 : n.interaction) ? i : "scroll") || "slider" !== o.type) continue;
                                    e.preventDefault();
                                    let u = y(o, o.shortcut);
                                    x(s, a, o, u, e.deltaY > 0 ? -1 : 1);
                                    return
                                }
                            for (let {
                                    panelId: t,
                                    path: n,
                                    control: i,
                                    shortcut: l
                                } of h.resolveScrollOnlyTargets()) {
                                if ("slider" !== i.type) continue;
                                e.preventDefault();
                                let r = y(i, l);
                                x(t, n, i, r, e.deltaY > 0 ? -1 : 1);
                                return
                            }
                        },
                        i = e => {
                            !b() && 0 !== r.current.size && c("drag") && (s.current = !0, o.current = e.clientX, u.current = 0, e.preventDefault())
                        },
                        a = () => {
                            s.current = !1, o.current = null, u.current = 0
                        },
                        d = e => {
                            if (b() || 0 === r.current.size) return;
                            if (s.current) {
                                let t = c("drag");
                                if (t && null !== o.current) {
                                    let n = e.clientX - o.current;
                                    o.current = e.clientX, u.current += n;
                                    let i = y(t.control, t.shortcut),
                                        l = Math.trunc(u.current / 4);
                                    0 !== l && (u.current -= 4 * l, x(t.panelId, t.path, t.control, i, l))
                                }
                                return
                            }
                            let t = c("move");
                            if (t) {
                                if (null === o.current) {
                                    o.current = e.clientX;
                                    return
                                }
                                let n = e.clientX - o.current;
                                o.current = e.clientX, u.current += n;
                                let i = y(t.control, t.shortcut),
                                    l = Math.trunc(u.current / 4);
                                0 !== l && (u.current -= 4 * l, x(t.panelId, t.path, t.control, i, l))
                            }
                        },
                        p = () => {
                            r.current.clear(), s.current = !1, o.current = null, u.current = 0, l({
                                activePanelId: null,
                                activePath: null
                            })
                        };
                    return window.addEventListener("keydown", e), window.addEventListener("keyup", t), window.addEventListener("wheel", n, {
                        passive: !1
                    }), window.addEventListener("mousedown", i), window.addEventListener("mouseup", a), window.addEventListener("mousemove", d), window.addEventListener("blur", p), () => {
                        window.removeEventListener("keydown", e), window.removeEventListener("keyup", t), window.removeEventListener("wheel", n), window.removeEventListener("mousedown", i), window.removeEventListener("mouseup", a), window.removeEventListener("mousemove", d), window.removeEventListener("blur", p)
                    }
                }, [c]), (0, a.jsx)(j.Provider, {
                    value: n,
                    children: t
                })
            }
            var M = "M6 9.5L12 15.5L18 9.5",
                P = {
                    board: "M8 6C8 4.34315 9.34315 3 11 3H13C14.6569 3 16 4.34315 16 6V7H8V6Z",
                    sparkle: "M19.2405 16.1852L18.5436 14.3733C18.4571 14.1484 18.241 14 18 14C17.759 14 17.5429 14.1484 17.4564 14.3733L16.7595 16.1852C16.658 16.4493 16.4493 16.658 16.1852 16.7595L14.3733 17.4564C14.1484 17.5429 14 17.759 14 18C14 18.241 14.1484 18.4571 14.3733 18.5436L16.1852 19.2405C16.4493 19.342 16.658 19.5507 16.7595 19.8148L17.4564 21.6267C17.5429 21.8516 17.759 22 18 22C18.241 22 18.4571 21.8516 18.5436 21.6267L19.2405 19.8148C19.342 19.5507 19.5507 19.342 19.8148 19.2405L21.6267 18.5436C21.8516 18.4571 22 18.241 22 18C22 17.759 21.8516 17.5429 21.6267 17.4564L19.8148 16.7595C19.5507 16.658 19.342 16.4493 19.2405 16.1852Z",
                    body: "M16 5H17C18.6569 5 20 6.34315 20 8V11M8 5H7C5.34315 5 4 6.34315 4 8V18C4 19.6569 5.34315 21 7 21H12"
                },
                S = ["M4 6H20", "M4 12H10", "M15 15L21 15", "M18 12V18", "M4 18H10"],
                N = ["M5 6.5L5.80734 18.2064C5.91582 19.7794 7.22348 21 8.80023 21H15.1998C16.7765 21 18.0842 19.7794 18.1927 18.2064L19 6.5", "M10 11V16", "M14 11V16", "M3.5 6H20.5", "M8.07092 5.74621C8.42348 3.89745 10.0485 2.5 12 2.5C13.9515 2.5 15.5765 3.89745 15.9291 5.74621"],
                E = {
                    path: "M6.84766 11.75C6.78583 11.9899 6.75 12.2408 6.75 12.5C6.75 12.7592 6.78583 13.0101 6.84766 13.25H2C1.58579 13.25 1.25 12.9142 1.25 12.5C1.25 12.0858 1.58579 11.75 2 11.75H6.84766ZM14 11.75C14.4142 11.75 14.75 12.0858 14.75 12.5C14.75 12.9142 14.4142 13.25 14 13.25H12.6523C12.7142 13.0101 12.75 12.7592 12.75 12.5C12.75 12.2408 12.7142 11.9899 12.6523 11.75H14ZM3.09766 7.25C3.03583 7.48994 3 7.74075 3 8C3 8.25925 3.03583 8.51006 3.09766 8.75H2C1.58579 8.75 1.25 8.41421 1.25 8C1.25 7.58579 1.58579 7.25 2 7.25H3.09766ZM14 7.25C14.4142 7.25 14.75 7.58579 14.75 8C14.75 8.41421 14.4142 8.75 14 8.75H8.90234C8.96417 8.51006 9 8.25925 9 8C9 7.74075 8.96417 7.48994 8.90234 7.25H14ZM7.59766 2.75C7.53583 2.98994 7.5 3.24075 7.5 3.5C7.5 3.75925 7.53583 4.01006 7.59766 4.25H2C1.58579 4.25 1.25 3.91421 1.25 3.5C1.25 3.08579 1.58579 2.75 2 2.75H7.59766ZM14 2.75C14.4142 2.75 14.75 3.08579 14.75 3.5C14.75 3.91421 14.4142 4.25 14 4.25H13.4023C13.4642 4.01006 13.5 3.75925 13.5 3.5C13.5 3.24075 13.4642 2.98994 13.4023 2.75H14Z",
                    circles: [{
                        cx: "6",
                        cy: "8",
                        r: "0.998596"
                    }, {
                        cx: "10.4999",
                        cy: "3.5",
                        r: "0.998657"
                    }, {
                        cx: "9.75015",
                        cy: "12.5",
                        r: "0.997986"
                    }]
                };

            function L(e) {
                let {
                    title: t,
                    children: n,
                    defaultOpen: l = !0,
                    isRoot: o = !1,
                    inline: u = !1,
                    onOpenChange: c,
                    toolbar: d
                } = e, [p, h] = (0, i.useState)(l), [f, g] = (0, i.useState)(!l), v = (0, i.useRef)(null), [m, y] = (0, i.useState)(void 0), [x, b] = (0, i.useState)("undefined" != typeof window ? window.innerHeight : 800);
                (0, i.useEffect)(() => {
                    if (!o) return;
                    let e = () => b(window.innerHeight);
                    return window.addEventListener("resize", e), () => window.removeEventListener("resize", e)
                }, [o]), (0, i.useEffect)(() => {
                    let e = v.current;
                    if (!e) return;
                    let t = new ResizeObserver(() => {
                        if (p) {
                            let t = e.offsetHeight;
                            y(e => e === t ? e : t)
                        }
                    });
                    return t.observe(e), () => t.disconnect()
                }, [p]);
                let k = () => {
                        if (u && o) return;
                        let e = !p;
                        h(e), e ? g(!1) : g(!0), null == c || c(e)
                    },
                    C = (0, a.jsxs)("div", {
                        ref: o ? v : void 0,
                        className: "dialkit-folder ".concat(o ? "dialkit-folder-root" : ""),
                        children: [(0, a.jsxs)("div", {
                            className: "dialkit-folder-header ".concat(o ? "dialkit-panel-header" : ""),
                            onClick: k,
                            children: [(0, a.jsxs)("div", {
                                className: "dialkit-folder-header-top",
                                children: [o ? p && (0, a.jsx)("div", {
                                    className: "dialkit-folder-title-row",
                                    children: (0, a.jsx)("span", {
                                        className: "dialkit-folder-title dialkit-folder-title-root",
                                        children: t
                                    })
                                }) : (0, a.jsx)("div", {
                                    className: "dialkit-folder-title-row",
                                    children: (0, a.jsx)("span", {
                                        className: "dialkit-folder-title",
                                        children: t
                                    })
                                }), o && !u && (0, a.jsxs)("svg", {
                                    className: "dialkit-panel-icon",
                                    viewBox: "0 0 16 16",
                                    fill: "none",
                                    children: [(0, a.jsx)("path", {
                                        opacity: "0.5",
                                        d: E.path,
                                        fill: "currentColor"
                                    }), E.circles.map((e, t) => (0, a.jsx)("circle", {
                                        cx: e.cx,
                                        cy: e.cy,
                                        r: e.r,
                                        fill: "currentColor",
                                        stroke: "currentColor",
                                        strokeWidth: "1.25"
                                    }, t))]
                                }), !o && (0, a.jsx)(r.P.svg, {
                                    className: "dialkit-folder-icon",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    initial: !1,
                                    animate: {
                                        rotate: 180 * !p
                                    },
                                    transition: {
                                        type: "spring",
                                        visualDuration: .35,
                                        bounce: .15
                                    },
                                    children: (0, a.jsx)("path", {
                                        d: M
                                    })
                                })]
                            }), o && d && p && (0, a.jsx)("div", {
                                className: "dialkit-panel-toolbar",
                                onClick: e => e.stopPropagation(),
                                children: d
                            })]
                        }), (0, a.jsx)(s.N, {
                            initial: !1,
                            children: p && (0, a.jsx)(r.P.div, {
                                className: "dialkit-folder-content",
                                initial: o ? void 0 : {
                                    height: 0,
                                    opacity: 0
                                },
                                animate: o ? void 0 : {
                                    height: "auto",
                                    opacity: 1
                                },
                                exit: o ? void 0 : {
                                    height: 0,
                                    opacity: 0
                                },
                                transition: o ? void 0 : {
                                    type: "spring",
                                    visualDuration: .35,
                                    bounce: .1
                                },
                                style: o ? void 0 : {
                                    clipPath: "inset(0 -20px)"
                                },
                                children: (0, a.jsx)("div", {
                                    className: "dialkit-folder-inner",
                                    children: n
                                })
                            })
                        })]
                    });
                if (o) {
                    if (u) return (0, a.jsx)("div", {
                        className: "dialkit-panel-inner dialkit-panel-inline",
                        children: C
                    });
                    let e = p ? {
                        width: 280,
                        height: void 0 !== m ? Math.min(m + 10, x - 32) : "auto",
                        borderRadius: 14,
                        boxShadow: "var(--dial-shadow)",
                        cursor: void 0,
                        overflowY: "auto"
                    } : {
                        width: 42,
                        height: 42,
                        borderRadius: "50%",
                        boxSizing: "border-box",
                        boxShadow: "var(--dial-shadow-collapsed)",
                        overflow: "hidden",
                        cursor: "pointer"
                    };
                    return (0, a.jsx)(r.P.div, {
                        className: "dialkit-panel-inner",
                        style: e,
                        onClick: p ? void 0 : k,
                        "data-collapsed": f,
                        whileTap: p ? void 0 : {
                            scale: .9
                        },
                        transition: {
                            type: "spring",
                            visualDuration: .15,
                            bounce: .3
                        },
                        children: C
                    })
                }
                return C
            }

            function A(e) {
                var t;
                let {
                    label: n,
                    value: l,
                    onChange: s,
                    min: d = 0,
                    max: p = 1,
                    step: h = .01,
                    unit: f,
                    shortcut: g,
                    shortcutActive: y
                } = e, x = (0, i.useRef)(null), b = (0, i.useRef)(null), k = (0, i.useRef)(null), j = (0, i.useRef)(null), w = (0, i.useRef)(null), [M, P] = (0, i.useState)(!1), [S, N] = (0, i.useState)(!1), [E, L] = (0, i.useState)(!1), [A, R] = (0, i.useState)(!1), [D, V] = (0, i.useState)(!1), [T, O] = (0, i.useState)(!1), [I, W] = (0, i.useState)(""), B = (0, i.useRef)(null), F = (0, i.useRef)(null), H = (0, i.useRef)(!0), X = (0, i.useRef)(null), z = (0, i.useRef)(null), _ = (0, i.useRef)(1), Y = (l - d) / (p - d) * 100, U = M || E, G = (0, o.d)(Y), Z = (0, u.G)(G, e => "".concat(e, "%")), K = (0, u.G)(G, e => "max(5px, calc(".concat(e, "% - 9px))")), q = (0, o.d)(0), $ = (0, u.G)(q, e => "calc(100% + ".concat(Math.abs(e), "px)")), J = (0, u.G)(q, e => e < 0 ? e : 0);
                (0, i.useEffect)(() => {
                    M || X.current || G.jump(Y)
                }, [Y, M, G]);
                let Q = (0, i.useCallback)(e => {
                        let t = z.current;
                        if (!t) return l;
                        let n = d + Math.max(0, Math.min(1, (e - t.left) / _.current / (x.current ? x.current.offsetWidth : t.width))) * (p - d);
                        return Math.max(d, Math.min(p, n))
                    }, [d, p, l]),
                    ee = (0, i.useCallback)(e => (e - d) / (p - d) * 100, [d, p]),
                    et = (0, i.useCallback)((e, t) => {
                        let n = z.current;
                        if (!n) return 0;
                        let i = Math.max(0, (t < 0 ? n.left - e : e - n.right) - 32);
                        return 8 * t * Math.sqrt(Math.min(i / 200, 1))
                    }, []),
                    en = (0, i.useCallback)(e => {
                        if (!T && (e.preventDefault(), e.target.setPointerCapture(e.pointerId), F.current = {
                                x: e.clientX,
                                y: e.clientY
                            }, H.current = !0, P(!0), x.current)) {
                            z.current = x.current.getBoundingClientRect();
                            let e = x.current.offsetWidth;
                            _.current = z.current.width / e
                        }
                    }, [T]),
                    ei = (0, i.useCallback)(e => {
                        if (!M || !F.current) return;
                        let t = e.clientX - F.current.x,
                            n = e.clientY - F.current.y,
                            i = Math.sqrt(t * t + n * n);
                        if (H.current && i > 3 && (H.current = !1, N(!0)), !H.current) {
                            let t = z.current;
                            t && (e.clientX < t.left ? q.jump(et(e.clientX, -1)) : e.clientX > t.right ? q.jump(et(e.clientX, 1)) : q.jump(0));
                            let n = Q(e.clientX),
                                i = ee(n);
                            X.current && (X.current.stop(), X.current = null), G.jump(i), s(m(n, h))
                        }
                    }, [M, Q, ee, s, G, q, et]),
                    el = (0, i.useCallback)(e => {
                        if (M) {
                            if (H.current) {
                                let t = Q(e.clientX),
                                    n = (p - d) / h <= 10 ? Math.max(d, Math.min(p, d + Math.round((t - d) / h) * h)) : function(e, t, n) {
                                        let i = (e - t) / (n - t),
                                            l = Math.round(10 * i) / 10;
                                        return .03125 >= Math.abs(i - l) ? t + l * (n - t) : e
                                    }(t, d, p),
                                    i = ee(n);
                                X.current && X.current.stop(), X.current = (0, c.i)(G, i, {
                                    type: "spring",
                                    stiffness: 300,
                                    damping: 25,
                                    mass: .8,
                                    onComplete: () => {
                                        X.current = null
                                    }
                                }), s(m(n, h))
                            }
                            0 !== q.get() && (0, c.i)(q, 0, {
                                type: "spring",
                                visualDuration: .35,
                                bounce: .15
                            }), P(!1), N(!1), F.current = null
                        }
                    }, [M, Q, ee, s, d, p, G, q]);
                (0, i.useEffect)(() => (!A || T || D ? A || T || (B.current && (clearTimeout(B.current), B.current = null), V(!1)) : B.current = setTimeout(() => {
                    V(!0)
                }, 800), () => {
                    B.current && clearTimeout(B.current)
                }), [A, T, D]), (0, i.useEffect)(() => {
                    T && k.current && (k.current.focus(), k.current.select())
                }, [T]);
                let er = () => {
                        let e = parseFloat(I);
                        isNaN(e) || s(m(Math.max(d, Math.min(p, e)), h)), O(!1), R(!1), V(!1)
                    },
                    es = l.toFixed(v(h)),
                    ea = 30,
                    eo = 78,
                    eu = null == (t = x.current) ? void 0 : t.offsetWidth;
                eu && eu > 0 && (j.current && (ea = (10 + j.current.offsetWidth + 8) / eu * 100), w.current && (eo = (eu - 10 - w.current.offsetWidth - 8) / eu * 100));
                let ec = Y < ea || Y > eo,
                    ed = (p - d) / h,
                    ep = ed <= 10 ? Array.from({
                        length: ed - 1
                    }, (e, t) => {
                        let n = (t + 1) * h / (p - d) * 100;
                        return (0, a.jsx)("div", {
                            className: "dialkit-slider-hashmark",
                            style: {
                                left: "".concat(n, "%")
                            }
                        }, t)
                    }) : Array.from({
                        length: 9
                    }, (e, t) => {
                        let n = (t + 1) * 10;
                        return (0, a.jsx)("div", {
                            className: "dialkit-slider-hashmark",
                            style: {
                                left: "".concat(n, "%")
                            }
                        }, t)
                    });
                return (0, a.jsx)("div", {
                    ref: x,
                    className: "dialkit-slider-wrapper",
                    children: (0, a.jsxs)(r.P.div, {
                        ref: b,
                        className: "dialkit-slider ".concat(U ? "dialkit-slider-active" : ""),
                        onPointerDown: en,
                        onPointerMove: ei,
                        onPointerUp: el,
                        onMouseEnter: () => L(!0),
                        onMouseLeave: () => L(!1),
                        style: {
                            width: $,
                            x: J
                        },
                        children: [(0, a.jsx)("div", {
                            className: "dialkit-slider-hashmarks",
                            children: ep
                        }), (0, a.jsx)(r.P.div, {
                            className: "dialkit-slider-fill",
                            style: {
                                width: Z
                            }
                        }), (0, a.jsx)(r.P.div, {
                            className: "dialkit-slider-handle",
                            style: {
                                left: K,
                                y: "-50%"
                            },
                            animate: {
                                opacity: U ? ec ?.1 : S ?.9 : .5 : 0,
                                scaleX: U ? 1 : .25,
                                scaleY: U && ec ?.75 : 1
                            },
                            transition: {
                                scaleX: {
                                    type: "spring",
                                    visualDuration: .25,
                                    bounce: .15
                                },
                                scaleY: {
                                    type: "spring",
                                    visualDuration: .2,
                                    bounce: .1
                                },
                                opacity: {
                                    duration: .15
                                }
                            }
                        }), (0, a.jsxs)("span", {
                            ref: j,
                            className: "dialkit-slider-label",
                            children: [n, g && (0, a.jsx)("span", {
                                className: "dialkit-shortcut-pill".concat(y ? " dialkit-shortcut-pill-active" : ""),
                                children: function(e) {
                                    var t;
                                    let n = function(e) {
                                        switch (e) {
                                            case "drag":
                                                return "Drag";
                                            case "move":
                                                return "Move";
                                            default:
                                                return "Scroll"
                                        }
                                    }(null != (t = e.interaction) ? t : "scroll");
                                    if (!e.key) return n;
                                    let i = C(e.modifier);
                                    return "".concat(i).concat(e.key.toUpperCase(), "+").concat(n)
                                }(g)
                            })]
                        }), T ? (0, a.jsx)("input", {
                            ref: k,
                            type: "text",
                            className: "dialkit-slider-input",
                            value: I,
                            onChange: e => {
                                W(e.target.value)
                            },
                            onKeyDown: e => {
                                "Enter" === e.key ? er() : "Escape" === e.key && (O(!1), R(!1))
                            },
                            onBlur: () => {
                                er()
                            },
                            onClick: e => e.stopPropagation(),
                            onMouseDown: e => e.stopPropagation()
                        }) : (0, a.jsx)("span", {
                            ref: w,
                            className: "dialkit-slider-value ".concat(D ? "dialkit-slider-value-editable" : ""),
                            onMouseEnter: () => R(!0),
                            onMouseLeave: () => R(!1),
                            onClick: e => {
                                D && (e.stopPropagation(), e.preventDefault(), O(!0), W(l.toFixed(v(h))))
                            },
                            onMouseDown: e => D && e.stopPropagation(),
                            style: {
                                cursor: D ? "text" : "default"
                            },
                            children: es
                        })]
                    })
                })
            }

            function R(e) {
                let {
                    options: t,
                    value: n,
                    onChange: l
                } = e, r = (0, i.useRef)(null), s = (0, i.useRef)(!1), [o, u] = (0, i.useState)(null), c = (0, i.useCallback)(() => {
                    let e = r.current;
                    if (!e) return;
                    let t = e.querySelector('[data-active="true"]');
                    t && u({
                        left: t.offsetLeft,
                        width: t.offsetWidth
                    })
                }, []);
                (0, i.useLayoutEffect)(() => {
                    c()
                }, [n, t.length, c]);
                let d = s.current;
                return s.current = !0, (0, a.jsxs)("div", {
                    className: "dialkit-segmented",
                    ref: r,
                    children: [o && (0, a.jsx)("div", {
                        className: "dialkit-segmented-pill",
                        style: {
                            left: o.left,
                            width: o.width,
                            transition: d ? "left 0.2s cubic-bezier(0.25, 1, 0.5, 1), width 0.2s cubic-bezier(0.25, 1, 0.5, 1)" : "none"
                        }
                    }), t.map(e => {
                        let t = n === e.value;
                        return (0, a.jsx)("button", {
                            onClick: () => l(e.value),
                            className: "dialkit-segmented-button",
                            "data-active": String(t),
                            children: e.label
                        }, e.value)
                    })]
                })
            }

            function D(e) {
                let {
                    label: t,
                    checked: n,
                    onChange: i,
                    shortcut: l,
                    shortcutActive: r
                } = e;
                return (0, a.jsxs)("div", {
                    className: "dialkit-labeled-control",
                    children: [(0, a.jsxs)("span", {
                        className: "dialkit-labeled-control-label",
                        children: [t, l && (0, a.jsx)("span", {
                            className: "dialkit-shortcut-pill".concat(r ? " dialkit-shortcut-pill-active" : ""),
                            children: function(e) {
                                if (!e.key) return "Press";
                                let t = C(e.modifier);
                                return "".concat(t).concat(e.key.toUpperCase())
                            }(l)
                        })]
                    }), (0, a.jsx)(R, {
                        options: [{
                            value: "off",
                            label: "Off"
                        }, {
                            value: "on",
                            label: "On"
                        }],
                        value: n ? "on" : "off",
                        onChange: e => i("on" === e)
                    })]
                })
            }

            function V(e) {
                var t, n, i, l, r;
                let s, o, u, {
                    spring: c,
                    isSimpleMode: d
                } = e;
                if (d) {
                    let e = null != (t = c.visualDuration) ? t : .3,
                        i = null != (n = c.bounce) ? n : .2;
                    u = 1, o = 2 * (1 - i) * Math.sqrt((s = Math.pow(s = 2 * Math.PI / e, 2)) * u)
                } else s = null != (i = c.stiffness) ? i : 400, o = null != (l = c.damping) ? l : 17, u = null != (r = c.mass) ? r : 1;
                let p = function(e, t, n, i) {
                        let l = [],
                            r = 0,
                            s = 0;
                        for (let i = 0; i <= 100; i++) {
                            let a = .02 * i;
                            l.push([a, r]);
                            let o = (-e * (r - 1) + -t * s) / n;
                            s += .02 * o, r += .02 * s
                        }
                        return l
                    }(s, o, u, 0),
                    h = p.map(e => {
                        let [, t] = e;
                        return t
                    }),
                    f = Math.min(...h),
                    g = Math.max(...h) - f,
                    v = p.map((e, t) => {
                        let [n, i] = e;
                        return "".concat(0 === t ? "M" : "L", " ").concat(n / 2 * 256, " ").concat(140 - ((i - f) / (g || 1) * 84 + 28))
                    }).join(" "),
                    m = [];
                for (let e = 1; e < 4; e++) {
                    let t = 64 * e,
                        n = 35 * e;
                    m.push((0, a.jsx)("line", {
                        x1: t,
                        y1: 0,
                        x2: t,
                        y2: 140,
                        stroke: "rgba(255, 255, 255, 0.08)",
                        strokeWidth: "1"
                    }, "v-".concat(e)), (0, a.jsx)("line", {
                        x1: 0,
                        y1: n,
                        x2: 256,
                        y2: n,
                        stroke: "rgba(255, 255, 255, 0.08)",
                        strokeWidth: "1"
                    }, "h-".concat(e)))
                }
                return (0, a.jsxs)("svg", {
                    viewBox: "0 0 ".concat(256, " ").concat(140),
                    className: "dialkit-spring-viz",
                    children: [m, (0, a.jsx)("line", {
                        x1: 0,
                        y1: 70,
                        x2: 256,
                        y2: 70,
                        stroke: "rgba(255, 255, 255, 0.15)",
                        strokeWidth: "1",
                        strokeDasharray: "4,4"
                    }), (0, a.jsx)("path", {
                        d: v,
                        fill: "none",
                        stroke: "rgba(255, 255, 255, 0.6)",
                        strokeWidth: "2",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    })]
                })
            }

            function T(e) {
                var t, n, l, r, s;
                let {
                    panelId: o,
                    path: u,
                    label: c,
                    spring: d,
                    onChange: p
                } = e, f = (0, i.useSyncExternalStore)(e => h.subscribe(o, e), () => h.getSpringMode(o, u), () => h.getSpringMode(o, u)), g = "simple" === f, v = (0, i.useRef)({
                    simple: void 0 !== d.visualDuration ? d : {
                        type: "spring",
                        visualDuration: .3,
                        bounce: .2
                    },
                    advanced: void 0 !== d.stiffness ? d : {
                        type: "spring",
                        stiffness: 200,
                        damping: 25,
                        mass: 1
                    }
                });
                g ? v.current.simple = d : v.current.advanced = d;
                let m = (e, t) => {
                    if (g) {
                        let {
                            stiffness: n,
                            damping: i,
                            mass: l,
                            ...r
                        } = d;
                        p({ ...r,
                            [e]: t
                        })
                    } else {
                        let {
                            visualDuration: n,
                            bounce: i,
                            ...l
                        } = d;
                        p({ ...l,
                            [e]: t
                        })
                    }
                };
                return (0, a.jsx)(L, {
                    title: c,
                    defaultOpen: !0,
                    children: (0, a.jsxs)("div", {
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            gap: 6
                        },
                        children: [(0, a.jsx)(V, {
                            spring: d,
                            isSimpleMode: g
                        }), (0, a.jsxs)("div", {
                            className: "dialkit-labeled-control",
                            children: [(0, a.jsx)("span", {
                                className: "dialkit-labeled-control-label",
                                children: "Type"
                            }), (0, a.jsx)(R, {
                                options: [{
                                    value: "simple",
                                    label: "Time"
                                }, {
                                    value: "advanced",
                                    label: "Physics"
                                }],
                                value: f,
                                onChange: e => {
                                    h.updateSpringMode(o, u, e), "simple" === e ? p(v.current.simple) : p(v.current.advanced)
                                }
                            })]
                        }), g ? (0, a.jsxs)(a.Fragment, {
                            children: [(0, a.jsx)(A, {
                                label: "Duration",
                                value: null != (t = d.visualDuration) ? t : .3,
                                onChange: e => m("visualDuration", e),
                                min: .1,
                                max: 1,
                                step: .05,
                                unit: "s"
                            }), (0, a.jsx)(A, {
                                label: "Bounce",
                                value: null != (n = d.bounce) ? n : .2,
                                onChange: e => m("bounce", e),
                                min: 0,
                                max: 1,
                                step: .05
                            })]
                        }) : (0, a.jsxs)(a.Fragment, {
                            children: [(0, a.jsx)(A, {
                                label: "Stiffness",
                                value: null != (l = d.stiffness) ? l : 400,
                                onChange: e => m("stiffness", e),
                                min: 1,
                                max: 1e3,
                                step: 10
                            }), (0, a.jsx)(A, {
                                label: "Damping",
                                value: null != (r = d.damping) ? r : 17,
                                onChange: e => m("damping", e),
                                min: 1,
                                max: 100,
                                step: 1
                            }), (0, a.jsx)(A, {
                                label: "Mass",
                                value: null != (s = d.mass) ? s : 1,
                                onChange: e => m("mass", e),
                                min: .1,
                                max: 10,
                                step: .1
                            })]
                        })]
                    })
                })
            }

            function O(e) {
                let {
                    easing: t
                } = e, n = t.ease, i = (e, t) => ({
                    x: 10 + (e + .5) * 90,
                    y: 10 + (1.5 - t) * 90
                }), l = i(0, 0), r = i(1, 1), s = i(n[0], n[1]), o = i(n[2], n[3]), u = "M ".concat(l.x, " ").concat(l.y, " C ").concat(s.x, " ").concat(s.y, ", ").concat(o.x, " ").concat(o.y, ", ").concat(r.x, " ").concat(r.y);
                return (0, a.jsxs)("svg", {
                    viewBox: "0 0 ".concat(200, " ").concat(200),
                    preserveAspectRatio: "xMidYMid slice",
                    className: "dialkit-spring-viz dialkit-easing-viz",
                    children: [(0, a.jsx)("line", {
                        x1: l.x,
                        y1: l.y,
                        x2: r.x,
                        y2: r.y,
                        stroke: "rgba(255, 255, 255, 0.15)",
                        strokeWidth: "1",
                        strokeDasharray: "4,4"
                    }), (0, a.jsx)("path", {
                        d: u,
                        fill: "none",
                        stroke: "rgba(255, 255, 255, 0.6)",
                        strokeWidth: "2",
                        strokeLinecap: "round"
                    })]
                })
            }

            function I(e) {
                var t, n, l, r, s;
                let {
                    panelId: o,
                    path: u,
                    label: c,
                    value: d,
                    onChange: p
                } = e, f = (0, i.useSyncExternalStore)(e => h.subscribe(o, e), () => h.getTransitionMode(o, u), () => h.getTransitionMode(o, u)), g = "easing" === f, v = "simple" === f, m = (0, i.useRef)({
                    easing: "easing" === d.type ? d : {
                        type: "easing",
                        duration: .3,
                        ease: [1, -.4, .5, 1]
                    },
                    simple: "spring" === d.type && void 0 !== d.visualDuration ? d : {
                        type: "spring",
                        visualDuration: .3,
                        bounce: .2
                    },
                    advanced: "spring" === d.type && void 0 !== d.stiffness ? d : {
                        type: "spring",
                        stiffness: 200,
                        damping: 25,
                        mass: 1
                    }
                });
                g && "easing" === d.type ? m.current.easing = d : v && "spring" === d.type ? m.current.simple = d : "advanced" === f && "spring" === d.type && (m.current.advanced = d);
                let y = "spring" === d.type ? d : m.current.simple,
                    x = "easing" === d.type ? d : m.current.easing,
                    b = (e, t) => {
                        if (v) {
                            let {
                                stiffness: n,
                                damping: i,
                                mass: l,
                                ...r
                            } = y;
                            p({ ...r,
                                [e]: t
                            })
                        } else {
                            let {
                                visualDuration: n,
                                bounce: i,
                                ...l
                            } = y;
                            p({ ...l,
                                [e]: t
                            })
                        }
                    },
                    k = (e, t) => {
                        let n = [...x.ease];
                        n[e] = t, p({ ...x,
                            ease: n
                        })
                    };
                return (0, a.jsx)(L, {
                    title: c,
                    defaultOpen: !0,
                    children: (0, a.jsxs)("div", {
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            gap: 6
                        },
                        children: [g ? (0, a.jsx)(O, {
                            easing: x
                        }) : (0, a.jsx)(V, {
                            spring: y,
                            isSimpleMode: v
                        }), (0, a.jsxs)("div", {
                            className: "dialkit-labeled-control",
                            children: [(0, a.jsx)("span", {
                                className: "dialkit-labeled-control-label",
                                children: "Type"
                            }), (0, a.jsx)(R, {
                                options: [{
                                    value: "easing",
                                    label: "Easing"
                                }, {
                                    value: "simple",
                                    label: "Time"
                                }, {
                                    value: "advanced",
                                    label: "Physics"
                                }],
                                value: f,
                                onChange: e => {
                                    h.updateTransitionMode(o, u, e), "easing" === e ? p(m.current.easing) : "simple" === e ? p(m.current.simple) : p(m.current.advanced)
                                }
                            })]
                        }), g ? (0, a.jsxs)(a.Fragment, {
                            children: [(0, a.jsx)(A, {
                                label: "x1",
                                value: x.ease[0],
                                onChange: e => k(0, e),
                                min: 0,
                                max: 1,
                                step: .01
                            }), (0, a.jsx)(A, {
                                label: "y1",
                                value: x.ease[1],
                                onChange: e => k(1, e),
                                min: -1,
                                max: 2,
                                step: .01
                            }), (0, a.jsx)(A, {
                                label: "x2",
                                value: x.ease[2],
                                onChange: e => k(2, e),
                                min: 0,
                                max: 1,
                                step: .01
                            }), (0, a.jsx)(A, {
                                label: "y2",
                                value: x.ease[3],
                                onChange: e => k(3, e),
                                min: -1,
                                max: 2,
                                step: .01
                            }), (0, a.jsx)(A, {
                                label: "Duration",
                                value: x.duration,
                                onChange: e => p({ ...x,
                                    duration: e
                                }),
                                min: .1,
                                max: 2,
                                step: .05,
                                unit: "s"
                            }), (0, a.jsx)(B, {
                                ease: x.ease,
                                onChange: e => p({ ...x,
                                    ease: e
                                })
                            })]
                        }) : v ? (0, a.jsxs)(a.Fragment, {
                            children: [(0, a.jsx)(A, {
                                label: "Duration",
                                value: null != (t = y.visualDuration) ? t : .3,
                                onChange: e => b("visualDuration", e),
                                min: .1,
                                max: 1,
                                step: .05,
                                unit: "s"
                            }), (0, a.jsx)(A, {
                                label: "Bounce",
                                value: null != (n = y.bounce) ? n : .2,
                                onChange: e => b("bounce", e),
                                min: 0,
                                max: 1,
                                step: .05
                            })]
                        }) : (0, a.jsxs)(a.Fragment, {
                            children: [(0, a.jsx)(A, {
                                label: "Stiffness",
                                value: null != (l = y.stiffness) ? l : 400,
                                onChange: e => b("stiffness", e),
                                min: 1,
                                max: 1e3,
                                step: 10
                            }), (0, a.jsx)(A, {
                                label: "Damping",
                                value: null != (r = y.damping) ? r : 17,
                                onChange: e => b("damping", e),
                                min: 1,
                                max: 100,
                                step: 1
                            }), (0, a.jsx)(A, {
                                label: "Mass",
                                value: null != (s = y.mass) ? s : 1,
                                onChange: e => b("mass", e),
                                min: .1,
                                max: 10,
                                step: .1
                            })]
                        })]
                    })
                })
            }

            function W(e) {
                return e.map(e => parseFloat(e.toFixed(2))).join(", ")
            }

            function B(e) {
                let {
                    ease: t,
                    onChange: n
                } = e, [l, r] = (0, i.useState)(!1), [s, o] = (0, i.useState)("");
                return (0, a.jsxs)("div", {
                    className: "dialkit-labeled-control",
                    children: [(0, a.jsx)("span", {
                        className: "dialkit-labeled-control-label",
                        children: "Ease"
                    }), (0, a.jsx)("input", {
                        type: "text",
                        className: "dialkit-text-input",
                        value: l ? s : W(t),
                        onChange: e => o(e.target.value),
                        onFocus: () => {
                            o(W(t)), r(!0)
                        },
                        onBlur: () => {
                            let e = function(e) {
                                let t = e.split(",").map(e => parseFloat(e.trim()));
                                return 4 === t.length && t.every(e => !isNaN(e)) ? t : null
                            }(s);
                            e && n(e), r(!1)
                        },
                        onKeyDown: e => {
                            "Enter" === e.key && e.target.blur()
                        },
                        spellCheck: !1
                    })]
                })
            }

            function F(e) {
                let {
                    label: t,
                    value: n,
                    onChange: i,
                    placeholder: l
                } = e;
                return (0, a.jsxs)("div", {
                    className: "dialkit-text-control",
                    children: [(0, a.jsx)("label", {
                        className: "dialkit-text-label",
                        children: t
                    }), (0, a.jsx)("input", {
                        type: "text",
                        className: "dialkit-text-input",
                        value: n,
                        onChange: e => i(e.target.value),
                        placeholder: l
                    })]
                })
            }

            function H(e) {
                var t;
                let {
                    label: n,
                    value: o,
                    options: u,
                    onChange: c
                } = e, [d, p] = (0, i.useState)(!1), h = (0, i.useRef)(null), f = (0, i.useRef)(null), [g, v] = (0, i.useState)(null), [m, y] = (0, i.useState)(null), x = u.map(e => "string" == typeof e ? {
                    value: e,
                    label: e.replace(/\b\w/g, e => e.toUpperCase())
                } : e), b = x.find(e => e.value === o), k = (0, i.useCallback)(() => {
                    let e = h.current;
                    if (!e) return;
                    let t = e.getBoundingClientRect(),
                        n = 8 + 36 * x.length,
                        i = window.innerHeight - t.bottom - 4,
                        l = i < n && t.top > i;
                    y({
                        top: l ? t.top - 4 : t.bottom + 4,
                        left: t.left,
                        width: t.width,
                        above: l
                    })
                }, [x.length]);
                return (0, i.useEffect)(() => {
                    var e;
                    let t = null == (e = h.current) ? void 0 : e.closest(".dialkit-root");
                    v(null != t ? t : document.body)
                }, []), (0, i.useEffect)(() => {
                    d && k()
                }, [d, k]), (0, i.useEffect)(() => {
                    if (!d) return;
                    let e = e => {
                        let t = e.target;
                        h.current && !h.current.contains(t) && f.current && !f.current.contains(t) && p(!1)
                    };
                    return document.addEventListener("mousedown", e), () => document.removeEventListener("mousedown", e)
                }, [d]), (0, a.jsxs)("div", {
                    className: "dialkit-select-row",
                    children: [(0, a.jsxs)("button", {
                        ref: h,
                        className: "dialkit-select-trigger",
                        onClick: () => p(!d),
                        "data-open": String(d),
                        children: [(0, a.jsx)("span", {
                            className: "dialkit-select-label",
                            children: n
                        }), (0, a.jsxs)("div", {
                            className: "dialkit-select-right",
                            children: [(0, a.jsx)("span", {
                                className: "dialkit-select-value",
                                children: null != (t = null == b ? void 0 : b.label) ? t : o
                            }), (0, a.jsx)(r.P.svg, {
                                className: "dialkit-select-chevron",
                                viewBox: "0 0 24 24",
                                fill: "none",
                                stroke: "currentColor",
                                strokeWidth: "2.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                animate: {
                                    rotate: 180 * !!d
                                },
                                transition: {
                                    type: "spring",
                                    visualDuration: .2,
                                    bounce: .15
                                },
                                children: (0, a.jsx)("path", {
                                    d: M
                                })
                            })]
                        })]
                    }), g && (0, l.createPortal)((0, a.jsx)(s.N, {
                        children: d && m && (0, a.jsx)(r.P.div, {
                            ref: f,
                            className: "dialkit-select-dropdown",
                            initial: {
                                opacity: 0,
                                y: m.above ? 8 : -8,
                                scale: .95
                            },
                            animate: {
                                opacity: 1,
                                y: 0,
                                scale: 1
                            },
                            exit: {
                                opacity: 0,
                                y: m.above ? 8 : -8,
                                scale: .95
                            },
                            transition: {
                                type: "spring",
                                visualDuration: .15,
                                bounce: 0
                            },
                            style: {
                                position: "fixed",
                                left: m.left,
                                width: m.width,
                                ...m.above ? {
                                    bottom: window.innerHeight - m.top,
                                    transformOrigin: "bottom"
                                } : {
                                    top: m.top,
                                    transformOrigin: "top"
                                }
                            },
                            children: x.map(e => (0, a.jsx)("button", {
                                className: "dialkit-select-option",
                                "data-selected": String(e.value === o),
                                onClick: () => {
                                    c(e.value), p(!1)
                                },
                                children: e.label
                            }, e.value))
                        })
                    }), g)]
                })
            }
            var X = /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/;

            function z(e) {
                var t;
                let {
                    label: n,
                    value: l,
                    onChange: r
                } = e, [s, o] = (0, i.useState)(!1), [u, c] = (0, i.useState)(l), d = (0, i.useRef)(null);

                function p() {
                    o(!1), X.test(u) ? r(u) : c(l)
                }
                return (0, i.useEffect)(() => {
                    s || c(l)
                }, [l, s]), (0, a.jsxs)("div", {
                    className: "dialkit-color-control",
                    children: [(0, a.jsx)("span", {
                        className: "dialkit-color-label",
                        children: n
                    }), (0, a.jsxs)("div", {
                        className: "dialkit-color-inputs",
                        children: [s ? (0, a.jsx)("input", {
                            type: "text",
                            className: "dialkit-color-hex-input",
                            value: u,
                            onChange: e => c(e.target.value),
                            onBlur: p,
                            onKeyDown: function(e) {
                                "Enter" === e.key ? p() : "Escape" === e.key && (o(!1), c(l))
                            },
                            autoFocus: !0
                        }) : (0, a.jsx)("span", {
                            className: "dialkit-color-hex",
                            onClick: () => o(!0),
                            children: (null != l ? l : "").toUpperCase()
                        }), (0, a.jsx)("button", {
                            className: "dialkit-color-swatch",
                            style: {
                                backgroundColor: l
                            },
                            onClick: () => {
                                var e;
                                return null == (e = d.current) ? void 0 : e.click()
                            },
                            title: "Pick color"
                        }), (0, a.jsx)("input", {
                            ref: d,
                            type: "color",
                            className: "dialkit-color-picker-native",
                            value: 4 === l.length ? 4 !== (t = l).length ? t : "#".concat(t[1]).concat(t[1]).concat(t[2]).concat(t[2]).concat(t[3]).concat(t[3]) : l.slice(0, 7),
                            onChange: e => r(e.target.value)
                        })]
                    })]
                })
            }

            function _(e) {
                let {
                    panelId: t,
                    presets: n,
                    activePresetId: o,
                    onAdd: u
                } = e, [c, d] = (0, i.useState)(!1), p = (0, i.useRef)(null), f = (0, i.useRef)(null), [g, v] = (0, i.useState)({
                    top: 0,
                    left: 0,
                    width: 0
                }), m = n.length > 0, y = n.find(e => e.id === o), x = (0, i.useCallback)(() => {
                    var e;
                    if (!m) return;
                    let t = null == (e = p.current) ? void 0 : e.getBoundingClientRect();
                    t && v({
                        top: t.bottom + 4,
                        left: t.left,
                        width: t.width
                    }), d(!0)
                }, [m]), b = (0, i.useCallback)(() => d(!1), []), k = (0, i.useCallback)(() => {
                    c ? b() : x()
                }, [c, x, b]);
                (0, i.useEffect)(() => {
                    if (!c) return;
                    let e = e => {
                        var t, n;
                        let i = e.target;
                        (null == (t = p.current) ? void 0 : t.contains(i)) || (null == (n = f.current) ? void 0 : n.contains(i)) || b()
                    };
                    return document.addEventListener("mousedown", e), () => document.removeEventListener("mousedown", e)
                }, [c, b]);
                let C = e => {
                    e ? h.loadPreset(t, e) : h.clearActivePreset(t), b()
                };
                return (0, a.jsxs)("div", {
                    className: "dialkit-preset-manager",
                    children: [(0, a.jsxs)("button", {
                        ref: p,
                        className: "dialkit-preset-trigger",
                        onClick: k,
                        "data-open": String(c),
                        "data-has-preset": String(!!y),
                        "data-disabled": String(!m),
                        children: [(0, a.jsx)("span", {
                            className: "dialkit-preset-label",
                            children: y ? y.name : "Version 1"
                        }), (0, a.jsx)(r.P.svg, {
                            className: "dialkit-select-chevron",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            animate: {
                                rotate: 180 * !!c,
                                opacity: m ?.6 : .25
                            },
                            transition: {
                                type: "spring",
                                visualDuration: .2,
                                bounce: .15
                            },
                            children: (0, a.jsx)("path", {
                                d: M
                            })
                        })]
                    }), (0, l.createPortal)((0, a.jsx)(s.N, {
                        children: c && (0, a.jsxs)(r.P.div, {
                            ref: f,
                            className: "dialkit-root dialkit-preset-dropdown",
                            style: {
                                position: "fixed",
                                top: g.top,
                                left: g.left,
                                minWidth: g.width
                            },
                            initial: {
                                opacity: 0,
                                y: 4,
                                scale: .97
                            },
                            animate: {
                                opacity: 1,
                                y: 0,
                                scale: 1
                            },
                            exit: {
                                opacity: 0,
                                y: 4,
                                scale: .97,
                                pointerEvents: "none"
                            },
                            transition: {
                                type: "spring",
                                visualDuration: .15,
                                bounce: 0
                            },
                            children: [(0, a.jsx)("div", {
                                className: "dialkit-preset-item",
                                "data-active": String(!o),
                                onClick: () => C(null),
                                children: (0, a.jsx)("span", {
                                    className: "dialkit-preset-name",
                                    children: "Version 1"
                                })
                            }), n.map(e => (0, a.jsxs)("div", {
                                className: "dialkit-preset-item",
                                "data-active": String(e.id === o),
                                onClick: () => C(e.id),
                                children: [(0, a.jsx)("span", {
                                    className: "dialkit-preset-name",
                                    children: e.name
                                }), (0, a.jsx)("button", {
                                    className: "dialkit-preset-delete",
                                    onClick: n => {
                                        var i;
                                        return i = e.id, void(n.stopPropagation(), h.deletePreset(t, i))
                                    },
                                    title: "Delete preset",
                                    children: (0, a.jsx)("svg", {
                                        viewBox: "0 0 24 24",
                                        fill: "none",
                                        stroke: "currentColor",
                                        strokeWidth: "2",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        children: N.map((e, t) => (0, a.jsx)("path", {
                                            d: e
                                        }, t))
                                    })
                                })]
                            }, e.id))]
                        })
                    }), document.body)]
                })
            }

            function Y(e) {
                let {
                    panel: t,
                    defaultOpen: n = !0,
                    inline: l = !1
                } = e, [o, u] = (0, i.useState)(!1), [c, d] = (0, i.useState)(n), p = (0, i.useContext)(j);
                Object.keys(t.shortcuts).length;
                let f = (0, i.useSyncExternalStore)(e => h.subscribe(t.id, e), () => h.getValues(t.id), () => h.getValues(t.id)),
                    g = h.getPresets(t.id),
                    v = h.getActivePresetId(t.id),
                    m = () => {
                        let e = g.length + 2;
                        h.savePreset(t.id, "Version ".concat(e))
                    },
                    y = e => {
                        var n, i, l;
                        let r = f[e.path];
                        switch (e.type) {
                            case "slider":
                                return (0, a.jsx)(A, {
                                    label: e.label,
                                    value: r,
                                    onChange: n => h.updateValue(t.id, e.path, n),
                                    min: e.min,
                                    max: e.max,
                                    step: e.step,
                                    shortcut: e.shortcut,
                                    shortcutActive: p.activePanelId === t.id && p.activePath === e.path
                                }, e.path);
                            case "toggle":
                                return (0, a.jsx)(D, {
                                    label: e.label,
                                    checked: r,
                                    onChange: n => h.updateValue(t.id, e.path, n),
                                    shortcut: e.shortcut,
                                    shortcutActive: p.activePanelId === t.id && p.activePath === e.path
                                }, e.path);
                            case "spring":
                                return (0, a.jsx)(T, {
                                    panelId: t.id,
                                    path: e.path,
                                    label: e.label,
                                    spring: r,
                                    onChange: n => h.updateValue(t.id, e.path, n)
                                }, e.path);
                            case "transition":
                                return (0, a.jsx)(I, {
                                    panelId: t.id,
                                    path: e.path,
                                    label: e.label,
                                    value: r,
                                    onChange: n => h.updateValue(t.id, e.path, n)
                                }, e.path);
                            case "folder":
                                return (0, a.jsx)(L, {
                                    title: e.label,
                                    defaultOpen: null == (i = e.defaultOpen) || i,
                                    children: null == (n = e.children) ? void 0 : n.map(y)
                                }, e.path);
                            case "text":
                                return (0, a.jsx)(F, {
                                    label: e.label,
                                    value: r,
                                    onChange: n => h.updateValue(t.id, e.path, n),
                                    placeholder: e.placeholder
                                }, e.path);
                            case "select":
                                return (0, a.jsx)(H, {
                                    label: e.label,
                                    value: r,
                                    options: null != (l = e.options) ? l : [],
                                    onChange: n => h.updateValue(t.id, e.path, n)
                                }, e.path);
                            case "color":
                                return (0, a.jsx)(z, {
                                    label: e.label,
                                    value: r,
                                    onChange: n => h.updateValue(t.id, e.path, n)
                                }, e.path);
                            case "action":
                                return (0, a.jsx)("button", {
                                    className: "dialkit-button",
                                    onClick: () => h.triggerAction(t.id, e.path),
                                    children: e.label
                                }, e.path);
                            default:
                                return null
                        }
                    },
                    x = (0, a.jsxs)(a.Fragment, {
                        children: [(0, a.jsx)(r.P.button, {
                            className: "dialkit-toolbar-add",
                            onClick: m,
                            title: "Add preset",
                            whileTap: {
                                scale: .9
                            },
                            transition: {
                                type: "spring",
                                visualDuration: .15,
                                bounce: .3
                            },
                            children: (0, a.jsx)("svg", {
                                viewBox: "0 0 24 24",
                                fill: "none",
                                stroke: "currentColor",
                                strokeWidth: "2.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                children: S.map((e, t) => (0, a.jsx)("path", {
                                    d: e
                                }, t))
                            })
                        }), (0, a.jsx)(_, {
                            panelId: t.id,
                            presets: g,
                            activePresetId: v,
                            onAdd: m
                        }), (0, a.jsx)(r.P.button, {
                            className: "dialkit-toolbar-add",
                            onClick: () => {
                                let e = JSON.stringify(f, null, 2),
                                    n = 'Update the useDialKit configuration for "'.concat(t.name, '" with these values:\n\n```json\n').concat(e, "\n```\n\nApply these values as the new defaults in the useDialKit call.");
                                navigator.clipboard.writeText(n), u(!0), setTimeout(() => u(!1), 1500)
                            },
                            title: "Copy parameters",
                            whileTap: {
                                scale: .9
                            },
                            transition: {
                                type: "spring",
                                visualDuration: .15,
                                bounce: .3
                            },
                            children: (0, a.jsx)("span", {
                                style: {
                                    position: "relative",
                                    width: 16,
                                    height: 16
                                },
                                children: (0, a.jsx)(s.N, {
                                    initial: !1,
                                    mode: "wait",
                                    children: o ? (0, a.jsx)(r.P.svg, {
                                        viewBox: "0 0 24 24",
                                        fill: "none",
                                        stroke: "currentColor",
                                        strokeWidth: "2",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        style: {
                                            position: "absolute",
                                            inset: 0,
                                            width: 16,
                                            height: 16,
                                            color: "var(--dial-text-label)"
                                        },
                                        initial: {
                                            scale: .8,
                                            opacity: 0
                                        },
                                        animate: {
                                            scale: 1,
                                            opacity: 1
                                        },
                                        exit: {
                                            scale: .8,
                                            opacity: 0
                                        },
                                        transition: {
                                            duration: .08
                                        },
                                        children: (0, a.jsx)("path", {
                                            d: "M5 12.75L10 19L19 5"
                                        })
                                    }, "check") : (0, a.jsxs)(r.P.svg, {
                                        viewBox: "0 0 24 24",
                                        fill: "none",
                                        style: {
                                            position: "absolute",
                                            inset: 0,
                                            width: 16,
                                            height: 16,
                                            color: "var(--dial-text-label)"
                                        },
                                        initial: {
                                            scale: .8,
                                            opacity: 0
                                        },
                                        animate: {
                                            scale: 1,
                                            opacity: 1
                                        },
                                        exit: {
                                            scale: .8,
                                            opacity: 0
                                        },
                                        transition: {
                                            duration: .08
                                        },
                                        children: [(0, a.jsx)("path", {
                                            d: P.board,
                                            stroke: "currentColor",
                                            strokeWidth: "2",
                                            strokeLinejoin: "round"
                                        }), (0, a.jsx)("path", {
                                            d: P.sparkle,
                                            fill: "currentColor"
                                        }), (0, a.jsx)("path", {
                                            d: P.body,
                                            stroke: "currentColor",
                                            strokeWidth: "2",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round"
                                        })]
                                    }, "clipboard")
                                })
                            })
                        })]
                    });
                return (0, a.jsx)("div", {
                    className: "dialkit-panel-wrapper",
                    children: (0, a.jsx)(L, {
                        title: t.name,
                        defaultOpen: n,
                        isRoot: !0,
                        inline: l,
                        onOpenChange: d,
                        toolbar: x,
                        children: t.controls.map(y)
                    })
                })
            }
            var U = void 0 === d || null == d || null == d.env;

            function G(e) {
                let {
                    position: t = "top-right",
                    defaultOpen: n = !0,
                    mode: r = "popover",
                    theme: s = "system",
                    productionEnabled: o = U
                } = e;
                if (!o) return null;
                let [u, c] = (0, i.useState)([]), [d, p] = (0, i.useState)(!1), f = "inline" === r, g = (0, i.useRef)(null), [v, m] = (0, i.useState)(null), [y, x] = (0, i.useState)(t), b = (0, i.useRef)(null), k = (0, i.useRef)(!1), C = (0, i.useRef)(null), j = (0, i.useRef)(!1);
                (0, i.useEffect)(() => (p(!0), c(h.getPanels()), h.subscribeGlobal(() => {
                    c(h.getPanels())
                })), []), (0, i.useEffect)(() => {
                    if (!g.current || f) return;
                    let e = new MutationObserver(() => {
                        var e;
                        let n = null == (e = g.current) ? void 0 : e.querySelector(".dialkit-panel-inner");
                        n && ("true" === n.getAttribute("data-collapsed") ? b.current && m(b.current) : (v ? (b.current = v, x(v.x + 21 < window.innerWidth / 2 ? "top-left" : "top-right")) : x(t), m(null)))
                    });
                    return e.observe(g.current, {
                        subtree: !0,
                        attributes: !0,
                        attributeFilter: ["data-collapsed"]
                    }), () => e.disconnect()
                }, [f, v, t]);
                let M = (0, i.useCallback)(e => {
                        var t;
                        let n = null == (t = g.current) ? void 0 : t.querySelector(".dialkit-panel-inner");
                        if (!n || "true" !== n.getAttribute("data-collapsed")) return;
                        let i = g.current.getBoundingClientRect();
                        C.current = {
                            pointerX: e.clientX,
                            pointerY: e.clientY,
                            elX: i.left,
                            elY: i.top
                        }, j.current = !1, k.current = !0, e.target.setPointerCapture(e.pointerId)
                    }, []),
                    P = (0, i.useCallback)(e => {
                        if (!k.current || !C.current) return;
                        let t = e.clientX - C.current.pointerX,
                            n = e.clientY - C.current.pointerY;
                        !j.current && Math.abs(t) + Math.abs(n) < 4 || (j.current = !0, m({
                            x: C.current.elX + t,
                            y: C.current.elY + n
                        }))
                    }, []),
                    S = (0, i.useCallback)(e => {
                        if (k.current && (k.current = !1, C.current = null, j.current)) {
                            var t;
                            e.stopPropagation();
                            let n = null == (t = g.current) ? void 0 : t.querySelector(".dialkit-panel-inner");
                            n && n.addEventListener("click", e => {
                                e.stopPropagation()
                            }, {
                                capture: !0,
                                once: !0
                            })
                        }
                    }, []);
                if (!d || "undefined" == typeof window || 0 === u.length) return null;
                let N = v ? {
                        top: v.y,
                        left: v.x,
                        right: "auto",
                        bottom: "auto"
                    } : void 0,
                    E = (0, a.jsx)(w, {
                        children: (0, a.jsx)("div", {
                            className: "dialkit-root",
                            "data-mode": r,
                            "data-theme": s,
                            children: (0, a.jsx)("div", {
                                ref: g,
                                className: "dialkit-panel",
                                "data-position": f || v ? void 0 : y,
                                "data-mode": r,
                                style: N,
                                onPointerDown: f ? void 0 : M,
                                onPointerMove: f ? void 0 : P,
                                onPointerUp: f ? void 0 : S,
                                children: u.map(e => (0, a.jsx)(Y, {
                                    panel: e,
                                    defaultOpen: f || n,
                                    inline: f
                                }, e.id))
                            })
                        })
                    });
                return f ? E : (0, l.createPortal)(E, document.body)
            }
        },
        91047: (e, t, n) => {
            n.d(t, {
                i: () => H
            });
            class i {
                constructor(e) {
                    this.stop = () => this.runAll("stop"), this.animations = e.filter(Boolean)
                }
                get finished() {
                    return Promise.all(this.animations.map(e => e.finished))
                }
                getAll(e) {
                    return this.animations[0][e]
                }
                setAll(e, t) {
                    for (let n = 0; n < this.animations.length; n++) this.animations[n][e] = t
                }
                attachTimeline(e) {
                    let t = this.animations.map(t => t.attachTimeline(e));
                    return () => {
                        t.forEach((e, t) => {
                            e && e(), this.animations[t].stop()
                        })
                    }
                }
                get time() {
                    return this.getAll("time")
                }
                set time(e) {
                    this.setAll("time", e)
                }
                get speed() {
                    return this.getAll("speed")
                }
                set speed(e) {
                    this.setAll("speed", e)
                }
                get state() {
                    return this.getAll("state")
                }
                get startTime() {
                    return this.getAll("startTime")
                }
                get duration() {
                    return l(this.animations, "duration")
                }
                get iterationDuration() {
                    return l(this.animations, "iterationDuration")
                }
                runAll(e) {
                    this.animations.forEach(t => t[e]())
                }
                play() {
                    this.runAll("play")
                }
                pause() {
                    this.runAll("pause")
                }
                cancel() {
                    this.runAll("cancel")
                }
                complete() {
                    this.runAll("complete")
                }
            }

            function l(e, t) {
                let n = 0;
                for (let i = 0; i < e.length; i++) {
                    let l = e[i][t];
                    null !== l && l > n && (n = l)
                }
                return n
            }
            class r extends i {
                then(e, t) {
                    return this.finished.finally(e).then(() => {})
                }
            }
            var s = n(25379),
                a = n(99442),
                o = n(24870),
                u = n(70017),
                c = n(32183),
                d = n(43174),
                p = n(63410),
                h = n(95548),
                f = n(42019),
                g = n(17508);

            function v(e, t) {
                return (0, g.h)(e) ? e[((e, t, n) => {
                    let i = t - e;
                    return ((n - e) % i + i) % i + e
                })(0, e.length, t)] : e
            }
            var m = n(90991),
                y = n(17493);

            function x(e) {
                return "object" == typeof e && !Array.isArray(e)
            }

            function b(e, t, n, i) {
                return "string" == typeof e && x(t) ? (0, y.K)(e, n, i) : e instanceof NodeList ? Array.from(e) : Array.isArray(e) ? e : [e]
            }

            function k(e, t, n, i) {
                return "number" == typeof t ? t : t.startsWith("-") || t.startsWith("+") ? Math.max(0, e + parseFloat(t)) : "<" === t ? n : t.startsWith("<") ? Math.max(0, n + parseFloat(t.slice(1))) : i.get(t) ?? e
            }
            var C = n(47581);

            function j(e, t) {
                return e.at !== t.at ? e.at - t.at : null === e.value ? 1 : null === t.value ? -1 : 0
            }

            function w(e, t) {
                return t.has(e) || t.set(e, {}), t.get(e)
            }

            function M(e, t) {
                return t[e] || (t[e] = []), t[e]
            }
            let P = e => "number" == typeof e,
                S = e => e.every(P);
            var N = n(69678),
                E = n(89804),
                L = n(91138),
                A = n(2656),
                R = n(91966),
                D = n(47207),
                V = n(11923);
            class T extends V.B {
                constructor() {
                    super(...arguments), this.type = "object"
                }
                readValueFromInstance(e, t) {
                    if (t in e) {
                        let n = e[t];
                        if ("string" == typeof n || "number" == typeof n) return n
                    }
                }
                getBaseTargetFromProps() {}
                removeValueFromRenderState(e, t) {
                    delete t.output[e]
                }
                measureInstanceViewportBox() {
                    return (0, D.ge)()
                }
                build(e, t) {
                    Object.assign(e.output, t)
                }
                renderInstance(e, {
                    output: t
                }) {
                    Object.assign(e, t)
                }
                sortInstanceNodePosition() {
                    return 0
                }
            }
            var O = n(26083);

            function I(e) {
                let t = {
                        presenceContext: null,
                        props: {},
                        visualState: {
                            renderState: {
                                transform: {},
                                transformOrigin: {},
                                style: {},
                                vars: {},
                                attrs: {}
                            },
                            latestValues: {}
                        }
                    },
                    n = (0, L.x)(e) && !(0, A.h)(e) ? new O.l(t) : new R.M(t);
                n.mount(e), N.C.set(e, n)
            }

            function W(e) {
                let t = new T({
                    presenceContext: null,
                    props: {},
                    visualState: {
                        renderState: {
                            output: {}
                        },
                        latestValues: {}
                    }
                });
                t.mount(e), N.C.set(e, t)
            }
            var B = n(1193);

            function F(e, t, n, i) {
                let l = [];
                if ((0, p.S)(e) || "number" == typeof e || "string" == typeof e && !x(t)) l.push((0, B.z)(e, x(t) && t.default || t, n && n.default || n));
                else {
                    let r = b(e, t, i),
                        s = r.length;
                    (0, f.V)(!!s, "No valid elements provided.", "no-valid-elements");
                    for (let e = 0; e < s; e++) {
                        let i = r[e];
                        (0, f.V)(null !== i, "You're trying to perform an animation on null. Ensure that selectors are correctly finding elements and refs are correctly hydrated.", "animate-null");
                        let a = i instanceof Element ? I : W;
                        N.C.has(i) || a(i);
                        let o = N.C.get(i),
                            u = { ...n
                            };
                        "delay" in u && "function" == typeof u.delay && (u.delay = u.delay(e, s)), l.push(...(0, E.$)(o, { ...t,
                            transition: u
                        }, {}))
                    }
                }
                return l
            }
            let H = function(e) {
                return function(t, n, i) {
                    let l, g = [];
                    if (Array.isArray(t) && t.some(Array.isArray)) g = function(e, t, n) {
                        let i = [];
                        return (function(e, {
                            defaultTransition: t = {},
                            ...n
                        } = {}, i, l) {
                            let r = t.duration || .3,
                                a = new Map,
                                g = new Map,
                                y = {},
                                x = new Map,
                                P = 0,
                                N = 0,
                                E = 0;
                            for (let n = 0; n < e.length; n++) {
                                let a = e[n];
                                if ("string" == typeof a) {
                                    x.set(a, N);
                                    continue
                                }
                                if (!Array.isArray(a)) {
                                    x.set(a.name, k(N, a.at, P, x));
                                    continue
                                }
                                let [m, j, R = {}] = a;
                                void 0 !== R.at && (N = k(N, R.at, P, x));
                                let D = 0,
                                    V = (e, n, i, a = 0, p = 0) => {
                                        var g;
                                        let m = Array.isArray(g = e) ? g : [g],
                                            {
                                                delay: y = 0,
                                                times: x = (0, o.Z)(m),
                                                type: b = "keyframes",
                                                repeat: k,
                                                repeatType: j,
                                                repeatDelay: w = 0,
                                                ...M
                                            } = n,
                                            {
                                                ease: P = t.ease || "easeOut",
                                                duration: L
                                            } = n,
                                            A = "function" == typeof y ? y(a, p) : y,
                                            R = m.length,
                                            V = (0, u.W)(b) ? b : l ?.[b || "keyframes"];
                                        if (R <= 2 && V) {
                                            let e = 100;
                                            2 === R && S(m) && (e = Math.abs(m[1] - m[0]));
                                            let t = { ...M
                                            };
                                            void 0 !== L && (t.duration = (0, h.f)(L));
                                            let n = (0, c.X)(t, e, V);
                                            P = n.ease, L = n.duration
                                        }
                                        L ?? (L = r);
                                        let T = N + A;
                                        1 === x.length && 0 === x[0] && (x[1] = 1);
                                        let O = x.length - m.length;
                                        if (O > 0 && (0, d.f)(x, O), 1 === m.length && m.unshift(null), k) {
                                            (0, f.V)(k < 20, "Repeat count too high, must be less than 20", "repeat-count-high");
                                            L *= k + 1;
                                            let e = [...m],
                                                t = [...x],
                                                n = [...P = Array.isArray(P) ? [...P] : [P]];
                                            for (let i = 0; i < k; i++) {
                                                m.push(...e);
                                                for (let l = 0; l < e.length; l++) x.push(t[l] + (i + 1)), P.push(0 === l ? "linear" : v(n, l - 1))
                                            }
                                            for (let e = 0; e < x.length; e++) x[e] = x[e] / (k + 1)
                                        }
                                        let I = T + L;
                                        ! function(e, t, n, i, l, r) {
                                            for (let t = 0; t < e.length; t++) {
                                                let n = e[t];
                                                n.at > l && n.at < r && ((0, s.Ai)(e, n), t--)
                                            }
                                            for (let s = 0; s < t.length; s++) e.push({
                                                value: t[s],
                                                at: (0, C.k)(l, r, i[s]),
                                                easing: v(n, s)
                                            })
                                        }(i, m, P, x, T, I), D = Math.max(A + L, D), E = Math.max(I, E)
                                    };
                                if ((0, p.S)(m)) V(j, R, M("default", w(m, g)));
                                else {
                                    let e = b(m, j, i, y),
                                        t = e.length;
                                    for (let n = 0; n < t; n++) {
                                        let i = w(e[n], g);
                                        for (let e in j) {
                                            var L, A;
                                            V(j[e], (L = R, A = e, L && L[A] ? { ...L,
                                                ...L[A]
                                            } : { ...L
                                            }), M(e, i), n, t)
                                        }
                                    }
                                }
                                P = N, N += D
                            }
                            return g.forEach((e, i) => {
                                for (let l in e) {
                                    let r = e[l];
                                    r.sort(j);
                                    let s = [],
                                        o = [],
                                        u = [];
                                    for (let e = 0; e < r.length; e++) {
                                        let {
                                            at: t,
                                            value: n,
                                            easing: i
                                        } = r[e];
                                        s.push(n), o.push((0, m.q)(0, E, t)), u.push(i || "easeOut")
                                    }
                                    0 !== o[0] && (o.unshift(0), s.unshift(s[0]), u.unshift("easeInOut")), 1 !== o[o.length - 1] && (o.push(1), s.push(null)), a.has(i) || a.set(i, {
                                        keyframes: {},
                                        transition: {}
                                    });
                                    let c = a.get(i);
                                    c.keyframes[l] = s, c.transition[l] = { ...t,
                                        duration: E,
                                        ease: u,
                                        times: o,
                                        ...n
                                    }
                                }
                            }), a
                        })(e, t, n, {
                            spring: a.o
                        }).forEach(({
                            keyframes: e,
                            transition: t
                        }, n) => {
                            i.push(...F(n, e, t))
                        }), i
                    }(t, n, void 0);
                    else {
                        let {
                            onComplete: e,
                            ...r
                        } = i || {};
                        "function" == typeof e && (l = e), g = F(t, n, r, void 0)
                    }
                    let y = new r(g);
                    return l && y.finished.then(l), e && (e.animations.push(y), y.finished.then(() => {
                        (0, s.Ai)(e.animations, y)
                    })), y
                }
            }()
        }
    }
]);