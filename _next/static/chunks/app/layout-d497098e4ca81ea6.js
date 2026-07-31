(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7177], {
        2585: (e, t, r) => {
            "use strict";
            r.d(t, {
                Analytics: () => m
            });
            var n = r(94050),
                a = r(12525),
                o = r(1467);

            function l() {
                return "undefined" != typeof window
            }

            function s() {
                return "production"
            }

            function i() {
                return "development" === ((l() ? window.vam : s()) || "production")
            }

            function c(e) {
                return new RegExp("/".concat(e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "(?=[/?#]|$)"))
            }

            function u(e) {
                return (0, n.useEffect)(() => {
                    var t;
                    e.beforeSend && (null == (t = window.va) || t.call(window, "beforeSend", e.beforeSend))
                }, [e.beforeSend]), (0, n.useEffect)(() => {
                    var t;
                    ! function() {
                        var e;
                        let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
                            debug: !0
                        };
                        if (!l()) return;
                        ! function() {
                            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "auto";
                            if ("auto" === e) {
                                window.vam = s();
                                return
                            }
                            window.vam = e
                        }(t.mode), window.va || (window.va = function() {
                            for (var e = arguments.length, t = Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                            (window.vaq = window.vaq || []).push(t)
                        }), t.beforeSend && (null == (e = window.va) || e.call(window, "beforeSend", t.beforeSend));
                        let r = t.scriptSrc ? t.scriptSrc : i() ? "https://va.vercel-scripts.com/v1/script.debug.js" : t.basePath ? "".concat(t.basePath, "/insights/script.js") : "/_vercel/insights/script.js";
                        if (document.head.querySelector('script[src*="'.concat(r, '"]'))) return;
                        let n = document.createElement("script");
                        n.src = r, n.defer = !0, n.dataset.sdkn = "@vercel/analytics" + (t.framework ? "/".concat(t.framework) : ""), n.dataset.sdkv = "1.5.0", t.disableAutoTrack && (n.dataset.disableAutoTrack = "1"), t.endpoint ? n.dataset.endpoint = t.endpoint : t.basePath && (n.dataset.endpoint = "".concat(t.basePath, "/insights")), t.dsn && (n.dataset.dsn = t.dsn), n.onerror = () => {
                            let e = i() ? "Please check if any ad blockers are enabled and try again." : "Be sure to enable Web Analytics for your project and deploy again. See https://vercel.com/docs/analytics/quickstart for more information.";
                            console.log("[Vercel Web Analytics] Failed to load script from ".concat(r, ". ").concat(e))
                        }, i() && !1 === t.debug && (n.dataset.debug = "false"), document.head.appendChild(n)
                    }({
                        framework: e.framework || "react",
                        basePath: null != (t = e.basePath) ? t : function() {
                            if (void 0 !== o && void 0 !== o.env) return o.env.REACT_APP_VERCEL_OBSERVABILITY_BASEPATH
                        }(),
                        ...void 0 !== e.route && {
                            disableAutoTrack: !0
                        },
                        ...e
                    })
                }, []), (0, n.useEffect)(() => {
                    e.route && e.path && function(e) {
                        var t;
                        let {
                            route: r,
                            path: n
                        } = e;
                        null == (t = window.va) || t.call(window, "pageview", {
                            route: r,
                            path: n
                        })
                    }({
                        route: e.route,
                        path: e.path
                    })
                }, [e.route, e.path]), null
            }

            function d(e) {
                let {
                    route: t,
                    path: r
                } = (() => {
                    let e = (0, a.useParams)(),
                        t = (0, a.useSearchParams)(),
                        r = (0, a.usePathname)();
                    return e ? {
                        route: function(e, t) {
                            if (!e || !t) return e;
                            let r = e;
                            try {
                                let e = Object.entries(t);
                                for (let [t, n] of e)
                                    if (!Array.isArray(n)) {
                                        let e = c(n);
                                        e.test(r) && (r = r.replace(e, "/[".concat(t, "]")))
                                    }
                                for (let [t, n] of e)
                                    if (Array.isArray(n)) {
                                        let e = c(n.join("/"));
                                        e.test(r) && (r = r.replace(e, "/[...".concat(t, "]")))
                                    }
                                return r
                            } catch (t) {
                                return e
                            }
                        }(r, Object.keys(e).length ? e : Object.fromEntries(t.entries())),
                        path: r
                    } : {
                        route: null,
                        path: r
                    }
                })();
                return n.createElement(u, {
                    path: r,
                    route: t,
                    ...e,
                    basePath: function() {
                        if (void 0 !== o && void 0 !== o.env) return o.env.NEXT_PUBLIC_VERCEL_OBSERVABILITY_BASEPATH
                    }(),
                    framework: "next"
                })
            }

            function m(e) {
                return n.createElement(n.Suspense, {
                    fallback: null
                }, n.createElement(d, { ...e
                }))
            }
        },
        3638: (e, t, r) => {
            "use strict";
            r.d(t, {
                j: () => l
            });
            var n = r(19346),
                a = r(9093),
                o = r(89898);

            function l(e, t) {
                let r = (0, o.d)(t()),
                    l = () => r.set(t());
                return l(), (0, a.E)(() => {
                    let t = () => n.Gt.preRender(l, !1, !0),
                        r = e.map(e => e.on("change", t));
                    return () => {
                        r.forEach(e => e()), (0, n.WG)(l)
                    }
                }), r
            }
        },
        5204: e => {
            e.exports = {
                style: {
                    fontFamily: "'alphalyrae', 'alphalyrae Fallback'"
                },
                className: "__className_facc13",
                variable: "__variable_facc13"
            }
        },
        7816: e => {
            e.exports = {
                style: {
                    fontFamily: "'Geist Mono', 'Geist Mono Fallback'",
                    fontStyle: "normal"
                },
                className: "__className_c29908",
                variable: "__variable_c29908"
            }
        },
        8400: e => {
            e.exports = {
                style: {
                    fontFamily: "'Plus Jakarta Sans', 'Plus Jakarta Sans Fallback'",
                    fontStyle: "normal"
                },
                className: "__className_6ea4a9",
                variable: "__variable_6ea4a9"
            }
        },
        15124: e => {
            e.exports = {
                style: {
                    fontFamily: "'customFont', 'customFont Fallback'",
                    fontWeight: 400,
                    fontStyle: "normal"
                },
                className: "__className_78c014",
                variable: "__variable_78c014"
            }
        },
        19988: (e, t, r) => {
            Promise.resolve().then(r.bind(r, 84541)), Promise.resolve().then(r.bind(r, 50575)), Promise.resolve().then(r.bind(r, 14805)), Promise.resolve().then(r.bind(r, 42126)), Promise.resolve().then(r.bind(r, 58323)), Promise.resolve().then(r.bind(r, 8681)), Promise.resolve().then(r.bind(r, 52867)), Promise.resolve().then(r.bind(r, 2585)), Promise.resolve().then(r.bind(r, 51049)), Promise.resolve().then(r.t.bind(r, 70584, 23)), Promise.resolve().then(r.t.bind(r, 29922, 23)), Promise.resolve().then(r.t.bind(r, 7816, 23)), Promise.resolve().then(r.t.bind(r, 8400, 23)), Promise.resolve().then(r.t.bind(r, 5204, 23)), Promise.resolve().then(r.t.bind(r, 78153, 23)), Promise.resolve().then(r.t.bind(r, 15124, 23)), Promise.resolve().then(r.t.bind(r, 24130, 23)), Promise.resolve().then(r.bind(r, 98299)), Promise.resolve().then(r.bind(r, 74019)), Promise.resolve().then(r.bind(r, 86662)), Promise.resolve().then(r.bind(r, 23899)), Promise.resolve().then(r.t.bind(r, 49570, 23)), Promise.resolve().then(r.t.bind(r, 59152, 23))
        },
        23899: (e, t, r) => {
            "use strict";
            r.d(t, {
                default: () => o
            });
            var n = r(54698),
                a = r(62258);

            function o(e) {
                let {
                    children: t,
                    ...r
                } = e;
                return (0, n.jsx)(a.N, { ...r,
                    children: t
                })
            }
            r(94050)
        },
        24130: () => {},
        29922: e => {
            e.exports = {
                style: {
                    fontFamily: "'oldSchoolGrotesk', 'oldSchoolGrotesk Fallback'",
                    fontWeight: 800,
                    fontStyle: "normal"
                },
                className: "__className_a36b5b",
                variable: "__variable_a36b5b"
            }
        },
        35120: (e, t, r) => {
            "use strict";
            r.d(t, {
                Jd: () => l,
                XI: () => s,
                XM: () => c,
                kH: () => o,
                oh: () => i
            });
            var n = r(61239),
                a = r(93638);
            let o = (0, n.v)()((0, a.eh)((e, t) => ({
                    user: null,
                    isLoading: !0,
                    error: null,
                    setUser: t => e({
                        user: t,
                        error: null
                    }),
                    setLoading: t => e({
                        isLoading: t
                    }),
                    setError: t => e({
                        error: t
                    }),
                    logout: () => e({
                        user: null,
                        error: null
                    }),
                    clearError: () => e({
                        error: null
                    })
                }))),
                l = () => o(e => e.user),
                s = () => o(e => !!e.user),
                i = () => o(e => e.isLoading),
                c = () => o(e => e.error)
        },
        49570: () => {},
        58323: (e, t, r) => {
            "use strict";
            r.d(t, {
                TooltipProvider: () => s
            });
            var n = r(94050),
                a = r(48766),
                o = r(34702),
                l = r(54698);
            let s = function(e) {
                let {
                    delay: t,
                    closeDelay: r,
                    timeout: s = 400
                } = e, i = n.useMemo(() => ({
                    delay: t,
                    closeDelay: r
                }), [t, r]);
                return (0, l.jsx)(o.K.Provider, {
                    value: i,
                    children: (0, l.jsx)(a.T, {
                        delay: {
                            open: t,
                            close: r
                        },
                        timeoutMs: s,
                        children: e.children
                    })
                })
            }
        },
        59152: () => {},
        60864: (e, t, r) => {
            "use strict";
            r.d(t, {
                N: () => n
            });
            let n = (0, r(88569).createBrowserClient)("https://dkpnohwfczlywhjlplxx.supabase.co", "sb_publishable_JMOE-CR1G338LnhN4C1GEg_P6-wYPFb")
        },
        61239: (e, t, r) => {
            "use strict";
            r.d(t, {
                v: () => l
            });
            var n = r(94050);
            let a = e => {
                    let t, r = new Set,
                        n = (e, n) => {
                            let a = "function" == typeof e ? e(t) : e;
                            if (!Object.is(a, t)) {
                                let e = t;
                                t = (null != n ? n : "object" != typeof a || null === a) ? a : Object.assign({}, t, a), r.forEach(r => r(t, e))
                            }
                        },
                        a = () => t,
                        o = {
                            setState: n,
                            getState: a,
                            getInitialState: () => l,
                            subscribe: e => (r.add(e), () => r.delete(e))
                        },
                        l = t = e(n, a, o);
                    return o
                },
                o = e => {
                    let t = (e => e ? a(e) : a)(e),
                        r = e => (function(e, t = e => e) {
                            let r = n.useSyncExternalStore(e.subscribe, () => t(e.getState()), () => t(e.getInitialState()));
                            return n.useDebugValue(r), r
                        })(t, e);
                    return Object.assign(r, t), r
                },
                l = e => e ? o(e) : o
        },
        62258: (e, t, r) => {
            "use strict";
            r.d(t, {
                D: () => u,
                N: () => d
            });
            var n = r(94050),
                a = (e, t, r, n, a, o, l, s) => {
                    let i = document.documentElement,
                        c = ["light", "dark"];

                    function u(t) {
                        var r;
                        (Array.isArray(e) ? e : [e]).forEach(e => {
                            let r = "class" === e,
                                n = r && o ? a.map(e => o[e] || e) : a;
                            r ? (i.classList.remove(...n), i.classList.add(o && o[t] ? o[t] : t)) : i.setAttribute(e, t)
                        }), r = t, s && c.includes(r) && (i.style.colorScheme = r)
                    }
                    if (n) u(n);
                    else try {
                        let e = localStorage.getItem(t) || r,
                            n = l && "system" === e ? window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" : e;
                        u(n)
                    } catch (e) {}
                },
                o = ["light", "dark"],
                l = "(prefers-color-scheme: dark)",
                s = "undefined" == typeof window,
                i = n.createContext(void 0),
                c = {
                    setTheme: e => {},
                    themes: []
                },
                u = () => {
                    var e;
                    return null != (e = n.useContext(i)) ? e : c
                },
                d = e => n.useContext(i) ? n.createElement(n.Fragment, null, e.children) : n.createElement(f, { ...e
                }),
                m = ["light", "dark"],
                f = e => {
                    let {
                        forcedTheme: t,
                        disableTransitionOnChange: r = !1,
                        enableSystem: a = !0,
                        enableColorScheme: s = !0,
                        storageKey: c = "theme",
                        themes: u = m,
                        defaultTheme: d = a ? "system" : "light",
                        attribute: f = "data-theme",
                        value: p,
                        children: w,
                        nonce: S,
                        scriptProps: g
                    } = e, [_, E] = n.useState(() => b(c, d)), [P, k] = n.useState(() => "system" === _ ? y() : _), A = p ? Object.values(p) : u, C = n.useCallback(e => {
                        let t = e;
                        if (!t) return;
                        "system" === e && a && (t = y());
                        let n = p ? p[t] : t,
                            l = r ? v(S) : null,
                            i = document.documentElement,
                            c = e => {
                                "class" === e ? (i.classList.remove(...A), n && i.classList.add(n)) : e.startsWith("data-") && (n ? i.setAttribute(e, n) : i.removeAttribute(e))
                            };
                        if (Array.isArray(f) ? f.forEach(c) : c(f), s) {
                            let e = o.includes(d) ? d : null,
                                r = o.includes(t) ? t : e;
                            i.style.colorScheme = r
                        }
                        null == l || l()
                    }, [S]), N = n.useCallback(e => {
                        let t = "function" == typeof e ? e(_) : e;
                        E(t);
                        try {
                            localStorage.setItem(c, t)
                        } catch (e) {}
                    }, [_]), T = n.useCallback(e => {
                        k(y(e)), "system" === _ && a && !t && C("system")
                    }, [_, t]);
                    n.useEffect(() => {
                        let e = window.matchMedia(l);
                        return e.addListener(T), T(e), () => e.removeListener(T)
                    }, [T]), n.useEffect(() => {
                        let e = e => {
                            e.key === c && (e.newValue ? E(e.newValue) : N(d))
                        };
                        return window.addEventListener("storage", e), () => window.removeEventListener("storage", e)
                    }, [N]), n.useEffect(() => {
                        C(null != t ? t : _)
                    }, [t, _]);
                    let j = n.useMemo(() => ({
                        theme: _,
                        setTheme: N,
                        forcedTheme: t,
                        resolvedTheme: "system" === _ ? P : _,
                        themes: a ? [...u, "system"] : u,
                        systemTheme: a ? P : void 0
                    }), [_, N, t, P, a, u]);
                    return n.createElement(i.Provider, {
                        value: j
                    }, n.createElement(h, {
                        forcedTheme: t,
                        storageKey: c,
                        attribute: f,
                        enableSystem: a,
                        enableColorScheme: s,
                        defaultTheme: d,
                        value: p,
                        themes: u,
                        nonce: S,
                        scriptProps: g
                    }), w)
                },
                h = n.memo(e => {
                    let {
                        forcedTheme: t,
                        storageKey: r,
                        attribute: o,
                        enableSystem: l,
                        enableColorScheme: s,
                        defaultTheme: i,
                        value: c,
                        themes: u,
                        nonce: d,
                        scriptProps: m
                    } = e, f = JSON.stringify([o, r, i, t, u, c, l, s]).slice(1, -1);
                    return n.createElement("script", { ...m,
                        suppressHydrationWarning: !0,
                        nonce: "undefined" == typeof window ? d : "",
                        dangerouslySetInnerHTML: {
                            __html: "(".concat(a.toString(), ")(").concat(f, ")")
                        }
                    })
                }),
                b = (e, t) => {
                    let r;
                    if (!s) {
                        try {
                            r = localStorage.getItem(e) || void 0
                        } catch (e) {}
                        return r || t
                    }
                },
                v = e => {
                    let t = document.createElement("style");
                    return e && t.setAttribute("nonce", e), t.appendChild(document.createTextNode("*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}")), document.head.appendChild(t), () => {
                        window.getComputedStyle(document.body), setTimeout(() => {
                            document.head.removeChild(t)
                        }, 1)
                    }
                },
                y = e => (e || (e = window.matchMedia(l)), e.matches ? "dark" : "light")
        },
        70584: e => {
            e.exports = {
                style: {
                    fontFamily: "'Geist', 'Geist Fallback'",
                    fontStyle: "normal"
                },
                className: "__className_246ccd",
                variable: "__variable_246ccd"
            }
        },
        74019: (e, t, r) => {
            "use strict";
            r.d(t, {
                SidebarProvider: () => s,
                c: () => l
            });
            var n = r(54698),
                a = r(94050);
            let o = (0, a.createContext)(void 0),
                l = () => {
                    let e = (0, a.useContext)(o);
                    if (void 0 === e) throw Error("useSidebar must be used within a SidebarProvider");
                    return e
                },
                s = e => {
                    let {
                        children: t
                    } = e, [r, l] = (0, a.useState)(!1), [s, i] = (0, a.useState)(!0);
                    (0, a.useEffect)(() => {
                        let e = e => {
                            "b" === e.key && (e.metaKey || e.ctrlKey) && (e.preventDefault(), l(e => !e))
                        };
                        return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e)
                    }, []), (0, a.useEffect)(() => {
                        let e = e => {
                            "j" === e.key && (e.metaKey || e.ctrlKey) && (e.preventDefault(), i(e => !e))
                        };
                        return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e)
                    }, []);
                    let c = (0, a.useCallback)(() => {
                        l(e => !e)
                    }, []);
                    return (0, n.jsx)(o.Provider, {
                        value: {
                            showSidebar: r,
                            setShowSidebar: l,
                            toggleSidebar: c,
                            showPreview: s,
                            setShowPreview: i
                        },
                        children: t
                    })
                }
        },
        78153: e => {
            e.exports = {
                style: {
                    fontFamily: "'thunder', 'thunder Fallback'",
                    fontStyle: "normal"
                },
                className: "__className_0b6cb8",
                variable: "__variable_0b6cb8"
            }
        },
        86662: (e, t, r) => {
            "use strict";
            r.d(t, {
                Providers: () => m
            });
            var n = r(54698),
                a = r(83887),
                o = r(35108),
                l = r(94050),
                s = r(91359);
            let i = (0, s.createServerReference)("00611e820ed60cdcb2b017270cc560442f3da55b9c", s.callServer, void 0, s.findSourceMapURL, "fetchProfile");
            var c = r(35120),
                u = r(60864);
            let d = e => {
                    let {
                        children: t
                    } = e, {
                        setUser: r,
                        setLoading: a,
                        setError: o
                    } = (0, c.kH)();
                    return (0, l.useEffect)(() => {
                        (async () => {
                            try {
                                a(!0);
                                let {
                                    data: {
                                        session: e
                                    },
                                    error: t
                                } = await u.N.auth.getSession();
                                if (t) {
                                    console.error("Session error:", t), o(t.message);
                                    return
                                }
                                if (!(null == e ? void 0 : e.user)) return void r(null);
                                let n = await i();
                                n ? r(n) : r(null)
                            } catch (e) {
                                console.error("Error initializing user:", e), o(e instanceof Error ? e.message : "Failed to initialize user")
                            } finally {
                                a(!1)
                            }
                        })();
                        let {
                            data: {
                                subscription: e
                            }
                        } = u.N.auth.onAuthStateChange(async (e, t) => {
                            if ("SIGNED_IN" === e && (null == t ? void 0 : t.user)) try {
                                a(!0);
                                let e = await i();
                                e && r(e)
                            } catch (e) {
                                console.error("Error fetching profile after sign in:", e), o(e instanceof Error ? e.message : "Failed to fetch profile")
                            } finally {
                                a(!1)
                            } else "SIGNED_OUT" === e && r(null)
                        });
                        return () => {
                            e.unsubscribe()
                        }
                    }, [r, a, o]), (0, n.jsx)(n.Fragment, {
                        children: t
                    })
                },
                m = e => {
                    let {
                        children: t
                    } = e, [r] = (0, l.useState)(() => new a.E({
                        defaultOptions: {
                            queries: {
                                staleTime: 3e5,
                                gcTime: 6e5,
                                retry: 3,
                                refetchOnWindowFocus: !1
                            }
                        }
                    }));
                    return (0, n.jsx)(o.Ht, {
                        client: r,
                        children: (0, n.jsx)(d, {
                            children: t
                        })
                    })
                }
        },
        89898: (e, t, r) => {
            "use strict";
            r.d(t, {
                d: () => s
            });
            var n = r(49979),
                a = r(94050),
                o = r(82195),
                l = r(14404);

            function s(e) {
                let t = (0, l.M)(() => (0, n.OQ)(e)),
                    {
                        isStatic: r
                    } = (0, a.useContext)(o.Q);
                if (r) {
                    let [, r] = (0, a.useState)(e);
                    (0, a.useEffect)(() => t.on("change", r), [])
                }
                return t
            }
        },
        91359: (e, t, r) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), ! function(e, t) {
                for (var r in t) Object.defineProperty(e, r, {
                    enumerable: !0,
                    get: t[r]
                })
            }(t, {
                callServer: function() {
                    return n.callServer
                },
                createServerReference: function() {
                    return o.createServerReference
                },
                findSourceMapURL: function() {
                    return a.findSourceMapURL
                }
            });
            let n = r(9812),
                a = r(9096),
                o = r(46976)
        },
        93638: (e, t, r) => {
            "use strict";
            r.d(t, {
                eh: () => n
            });
            let n = e => (t, r, n) => {
                let a = n.subscribe;
                return n.subscribe = (e, t, r) => {
                    let o = e;
                    if (t) {
                        let a = (null == r ? void 0 : r.equalityFn) || Object.is,
                            l = e(n.getState());
                        o = r => {
                            let n = e(r);
                            if (!a(l, n)) {
                                let e = l;
                                t(l = n, e)
                            }
                        }, (null == r ? void 0 : r.fireImmediately) && t(l, l)
                    }
                    return a(o)
                }, e(t, r, n)
            }
        },
        94507: (e, t, r) => {
            "use strict";
            r.d(t, {
                G: () => s
            });
            var n = r(430),
                a = r(14404),
                o = r(3638),
                l = r(49979);

            function s(e, t, r, a) {
                if ("function" == typeof e) {
                    l.bt.current = [], e();
                    let t = (0, o.j)(l.bt.current, e);
                    return l.bt.current = void 0, t
                }
                let s = "function" == typeof t ? t : function(...e) {
                    let t = !Array.isArray(e[0]),
                        r = t ? 0 : -1,
                        a = e[0 + r],
                        o = e[1 + r],
                        l = e[2 + r],
                        s = e[3 + r],
                        i = (0, n.G)(o, l, s);
                    return t ? i(a) : i
                }(t, r, a);
                return Array.isArray(e) ? i(e, s) : i([e], e => {
                    let [t] = e;
                    return s(t)
                })
            }

            function i(e, t) {
                let r = (0, a.M)(() => []);
                return (0, o.j)(e, () => {
                    r.length = 0;
                    let n = e.length;
                    for (let t = 0; t < n; t++) r[t] = e[t].get();
                    return t(r)
                })
            }
        }
    },
    e => {
        e.O(0, [9196, 2185, 9419, 7272, 5743, 744, 7751, 8569, 1049, 2506, 6435, 1490, 7358], () => e(e.s = 19988)), _N_E = e.O()
    }
]);