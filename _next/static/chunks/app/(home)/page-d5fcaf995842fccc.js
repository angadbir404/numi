(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7813], {
        1240: (e, t, a) => {
            "use strict";
            a.d(t, {
                FN: () => c,
                Wk: () => d,
                A7: () => p,
                gU: () => l
            });
            var i = a(54698),
                s = a(17743),
                n = a(94050),
                r = a(20229);
            (0, a(26159).F)("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", {
                variants: {
                    variant: {
                        default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
                        destructive: "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
                        outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
                        secondary: "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
                        ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
                        link: "text-primary underline-offset-4 hover:underline"
                    },
                    size: {
                        default: "h-9 px-4 py-2 has-[>svg]:px-3",
                        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
                        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
                        icon: "size-9"
                    }
                },
                defaultVariants: {
                    variant: "default",
                    size: "default"
                }
            });
            let o = n.createContext(null);

            function l() {
                let e = n.useContext(o);
                if (!e) throw Error("useCarousel must be used within a <Carousel />");
                return e
            }

            function c(e) {
                let {
                    orientation: t = "horizontal",
                    opts: a,
                    setApi: l,
                    plugins: c,
                    className: d,
                    children: p,
                    ...u
                } = e, [m, h] = (0, s.A)({ ...a,
                    axis: "horizontal" === t ? "x" : "y"
                }, c), [x, g] = n.useState(!1), [v, f] = n.useState(!1), y = n.useCallback(e => {
                    e && (g(e.canScrollPrev()), f(e.canScrollNext()))
                }, []), b = n.useCallback(() => {
                    null == h || h.scrollPrev()
                }, [h]), j = n.useCallback(() => {
                    null == h || h.scrollNext()
                }, [h]), w = n.useCallback(e => {
                    "ArrowLeft" === e.key ? (e.preventDefault(), b()) : "ArrowRight" === e.key && (e.preventDefault(), j())
                }, [b, j]);
                return n.useEffect(() => {
                    h && l && l(h)
                }, [h, l]), n.useEffect(() => {
                    if (h) return y(h), h.on("reInit", y), h.on("select", y), () => {
                        null == h || h.off("select", y)
                    }
                }, [h, y]), (0, i.jsx)(o.Provider, {
                    value: {
                        carouselRef: m,
                        api: h,
                        opts: a,
                        orientation: t || ((null == a ? void 0 : a.axis) === "y" ? "vertical" : "horizontal"),
                        scrollPrev: b,
                        scrollNext: j,
                        canScrollPrev: x,
                        canScrollNext: v
                    },
                    children: (0, i.jsx)("div", {
                        onKeyDownCapture: w,
                        className: (0, r.cn)("relative", d),
                        role: "region",
                        "aria-roledescription": "carousel",
                        "data-slot": "carousel",
                        ...u,
                        children: p
                    })
                })
            }

            function d(e) {
                let {
                    className: t,
                    ...a
                } = e, {
                    carouselRef: s,
                    orientation: n
                } = l();
                return (0, i.jsx)("div", {
                    ref: s,
                    className: "overflow-hidden",
                    "data-slot": "carousel-content",
                    children: (0, i.jsx)("div", {
                        className: (0, r.cn)("flex", "horizontal" === n ? "-ml-4" : "-mt-4 flex-col", t),
                        ...a
                    })
                })
            }

            function p(e) {
                let {
                    className: t,
                    ...a
                } = e, {
                    orientation: s
                } = l();
                return (0, i.jsx)("div", {
                    role: "group",
                    "aria-roledescription": "slide",
                    "data-slot": "carousel-item",
                    className: (0, r.cn)("min-w-0 shrink-0 grow-0 basis-full", "horizontal" === s ? "pl-4" : "pt-4", t),
                    ...a
                })
            }
        },
        4971: (e, t, a) => {
            "use strict";
            a.d(t, {
                A: () => i
            });
            let i = (0, a(73659).A)("circle-arrow-out-up-right", [
                ["path", {
                    d: "M22 12A10 10 0 1 1 12 2",
                    key: "1fm58d"
                }],
                ["path", {
                    d: "M22 2 12 12",
                    key: "yg2myt"
                }],
                ["path", {
                    d: "M16 2h6v6",
                    key: "zan5cs"
                }]
            ])
        },
        5602: (e, t, a) => {
            "use strict";
            a.d(t, {
                default: () => SectionHeader
            });
            var i = a(54698),
                s = a(28548),
                n = a(4971),
                r = a(53080),
                o = a.n(r);
            a(94050);
            var l = a(20229);
            let SectionHeader = e => {
                    let {
                        title: t = "",
                        desc: a = "",
                        className: n,
                        br: r = !1
                    } = e, o = {
                        hidden: {
                            opacity: 0,
                            y: 10
                        },
                        visible: {
                            opacity: 1,
                            y: 0,
                            transition: {
                                y: {
                                    duration: .5,
                                    ease: "easeOut"
                                }
                            }
                        }
                    }, c = {
                        hidden: {
                            opacity: 0,
                            y: 10
                        },
                        visible: {
                            opacity: .4,
                            y: 0,
                            transition: {
                                y: {
                                    duration: .5,
                                    ease: "easeOut"
                                }
                            }
                        }
                    }, lines = t.includes("Generate Premium UI,") ? ["Generate Premium UI,", "Not Just Components"] : (t.includes("\n") ? t.split("\n") : [t]);
                    return (0, i.jsxs)("div", {
                        className: (0, l.cn)("fcc gap-[8px] text-center", n),
                        style: { marginBottom: "0px" },
                        children: [(0, i.jsx)(s.P.div, {
                            className: "md:leading-11 flex flex-col items-center justify-center max-w-md px-5 text-[28px] font-semibold leading-[28px] tracking-tighter md:text-[38px]",
                            initial: "hidden",
                            whileInView: "visible",
                            variants: {
                                hidden: {
                                    opacity: 0
                                },
                                visible: {
                                    opacity: 1,
                                    transition: {
                                        duration: 1,
                                        staggerChildren: .05
                                    }
                                }
                            },
                            children: lines.map((line, lineIdx) => (0, i.jsx)("div", {
                                className: "w-full flex flex-nowrap justify-center items-center",
                                children: line.split(" ").map((e, t) => (0, i.jsx)(s.P.span, {
                                    variants: o,
                                    className: "mr-1.5 inline-block",
                                    children: e
                                }, t))
                            }, lineIdx))
                        }), (0, i.jsx)(s.P.p, {
                            initial: "hidden",
                            whileInView: "visible",
                            variants: {
                                hidden: {
                                    opacity: 0
                                },
                                visible: {
                                    opacity: 1,
                                    transition: {
                                        delay: .2,
                                        duration: 1,
                                        staggerChildren: .2,
                                        ease: "easeOut"
                                    }
                                }
                            },
                            className: "text-sm tracking-[-0.16px] md:text-[16px] md:leading-[21px]",
                            children: a.split("\n").map((e, t) => (0, i.jsx)(s.P.span, {
                                variants: c,
                                className: "block",
                                children: e
                            }, t))
                        })]
                    })
                }
        },
        14334: (e, t, a) => {
            Promise.resolve().then(a.t.bind(a, 53080, 23)), Promise.resolve().then(a.t.bind(a, 34609, 23)), Promise.resolve().then(a.bind(a, 37754)), Promise.resolve().then(a.bind(a, 59489)), Promise.resolve().then(a.bind(a, 5602)), Promise.resolve().then(a.bind(a, 68212)), Promise.resolve().then(a.bind(a, 52790)), Promise.resolve().then(a.bind(a, 12516)), Promise.resolve().then(a.bind(a, 19520))
        },
        19520: (e, t, a) => {
            "use strict";
            a.d(t, {
                default: () => u
            });
            var i = a(54698),
                s = a(21189),
                n = a(28548),
                r = a(33495),
                o = a(37667);
            a(94050);
            var l = a(98299),
                c = a(20229),
                d = a(37754),
                p = a(1240);
            let u = () => {
                let e = {
                    hidden: {
                        opacity: 0
                    },
                    visible: {
                        opacity: 1
                    }
                };
                return (0, i.jsxs)("section", {
                    className: "fcc w-full",
                    style: { marginTop: "200px" },
                    children: [(0, i.jsx)("div", {
                        className: "fcc gap-[16px]",
                        children: (0, i.jsx)(d.Heading, {
                            title: "New Rare Templates",
                            desc: "Get figma + Next js fully coded portfolio with just\n                 one subscription Coming Soon"
                        })
                    }), (0, i.jsxs)(n.P.div, {
                        initial: "hidden",
                        whileInView: "visible",
                        variants: {
                            hidden: {
                                opacity: 0
                            },
                            visible: {
                                opacity: 1,
                                transition: {
                                    delay: .5,
                                    duration: 1,
                                    staggerChildren: .4
                                }
                            }
                        },
                        className: "fc mt-[34px] gap-3",
                        children: [(0, i.jsx)(n.P.img, {
                            variants: e,
                            src: (0, c.r)("/logos/figma.svg"),
                            alt: ""
                        }), (0, i.jsx)(n.P.span, {
                            variants: e,
                            children: (0, i.jsx)(r.A, {
                                className: "rotate-45"
                            })
                        }), (0, i.jsx)(n.P.img, {
                            variants: e,
                            src: (0, c.r)("/logos/nextjs.svg"),
                            alt: ""
                        })]
                    }), (0, i.jsxs)("div", {
                        style: {
                            background: "radial-gradient(50% 89% at 50% 100%, #ffffff21, #ababab00)"
                        },
                        className: "fc relative mt-[34px] w-full overflow-hidden sm:h-[320px]",
                        children: [(0, i.jsxs)("div", {
                            className: "hidden h-full w-full max-w-6xl translate-y-1 items-end justify-center gap-5 lg:flex",
                            children: [(0, i.jsx)("div", {
                                className: "flex h-full w-[30%] cursor-pointer items-end",
                                children: (0, i.jsxs)(n.P.div, {
                                    onClick: () => {
                                        l.o.error("Will be availble soon")
                                    },
                                    initial: {
                                        opacity: 0,
                                        y: 40
                                    },
                                    whileInView: {
                                        opacity: 1,
                                        y: 0
                                    },
                                    transition: {
                                        duration: 1,
                                        type: "spring",
                                        bounce: .5,
                                        delay: .1
                                    },
                                    className: "fc border-muted group relative h-[75%] w-full overflow-hidden rounded-t-[35px] border bg-[#f5ff6b] text-black shadow-sm",
                                    children: [(0, i.jsx)("img", {
                                        src: (0, c.r)("/images/templates/bg1.svg"),
                                        alt: "",
                                        className: "pointer-events-none absolute size-full object-cover opacity-100 transition-all ease-out group-hover:opacity-100"
                                    }), (0, i.jsx)("img", {
                                        src: (0, c.r)("/images/templates/Aa0.svg"),
                                        alt: "",
                                        className: "pointer-events-none absolute h-[55%] w-fit object-cover transition-all duration-300 ease-out group-hover:scale-110"
                                    }), (0, i.jsx)("p", {
                                        className: "z-2 absolute bottom-4 -translate-x-2 translate-y-full scale-90 text-xs text-black opacity-0 transition-all ease-out group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-50",
                                        children: "NUMI Template_001"
                                    })]
                                })
                            }), (0, i.jsx)("div", {
                                className: "flex h-full w-[40%] cursor-pointer items-end",
                                children: (0, i.jsxs)(n.P.div, {
                                    onClick: () => {
                                        l.o.error("Will be available soon")
                                    },
                                    initial: {
                                        opacity: 0,
                                        y: 40
                                    },
                                    whileInView: {
                                        opacity: 1,
                                        y: 0
                                    },
                                    transition: {
                                        duration: 1,
                                        type: "spring",
                                        bounce: .5
                                    },
                                    className: "border-muted fc group relative h-[90%] w-full cursor-pointer overflow-hidden rounded-t-[35px] border bg-blue-500 shadow-sm",
                                    children: [(0, i.jsx)("img", {
                                        src: (0, c.r)("/images/templates/bg0.svg"),
                                        alt: "",
                                        className: "pointer-events-none absolute size-full object-cover opacity-100 invert transition-all ease-out group-hover:opacity-100"
                                    }), (0, i.jsx)("img", {
                                        src: (0, c.r)("/images/templates/Aa0.svg"),
                                        alt: "",
                                        className: "group-hover:scale-120 pointer-events-none absolute h-[55%] w-fit object-cover invert transition-all duration-300 ease-out"
                                    }), (0, i.jsx)("p", {
                                        className: "z-2 absolute bottom-4 -translate-x-2 translate-y-full scale-90 text-xs text-white opacity-0 transition-all ease-out group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-50",
                                        children: "NUMI Template_002"
                                    })]
                                })
                            }), (0, i.jsx)("div", {
                                className: "flex h-full w-[30%] cursor-pointer items-end",
                                children: (0, i.jsxs)(n.P.div, {
                                    onClick: () => {
                                        l.o.error("Will be available soon")
                                    },
                                    initial: {
                                        opacity: 0,
                                        y: 40
                                    },
                                    whileInView: {
                                        opacity: 1,
                                        y: 0
                                    },
                                    transition: {
                                        duration: 1,
                                        type: "spring",
                                        bounce: .5,
                                        delay: .1
                                    },
                                    className: "fc border-muted group relative h-[75%] w-full overflow-hidden rounded-t-[35px] border bg-black text-white shadow-sm dark:bg-white",
                                    children: [(0, i.jsx)("img", {
                                        src: (0, c.r)("/images/templates/bg2.svg"),
                                        alt: "",
                                        className: "pointer-events-none absolute size-full object-cover opacity-100 invert transition-all ease-out group-hover:opacity-100 dark:invert-0"
                                    }), (0, i.jsx)("img", {
                                        src: (0, c.r)("/images/templates/Aa0.svg"),
                                        alt: "",
                                        className: "pointer-events-none absolute h-[55%] w-fit object-cover invert transition-all duration-300 ease-out group-hover:scale-110 dark:invert-0"
                                    }), " ", (0, i.jsx)("p", {
                                        className: "z-2 text-background absolute bottom-4 -translate-x-2 translate-y-full scale-90 text-xs opacity-0 transition-all ease-out group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100",
                                        children: "NUMI Template_003"
                                    })]
                                })
                            })]
                        }), (0, i.jsx)(p.FN, {
                            opts: {
                                loop: !0
                            },
                            plugins: [(0, s.A)({
                                delay: 4e3,
                                stopOnInteraction: !1
                            })],
                            className: "block w-full lg:hidden",
                            children: (0, i.jsx)(p.Wk, {
                                children: [{
                                    bg: "/images/templates/bg1.svg",
                                    logo: "/images/templates/Aa0.svg",
                                    height: "75%",
                                    className: "bg-[#f5ff6b]"
                                }, {
                                    bg: "/images/templates/bg0.svg",
                                    logo: "/images/templates/Aa0.svg",
                                    height: "90%",
                                    className: "bg-blue-500"
                                }, {
                                    bg: "/images/templates/bg2.svg",
                                    logo: "/images/templates/Aa0.svg",
                                    height: "75%",
                                    className: "bg-black dark:bg-white",
                                    invert: !0
                                }, {
                                    bg: "/images/templates/bg0.svg",
                                    logo: "/images/templates/Aa0.svg",
                                    height: "90%",
                                    className: "bg-blue-500"
                                }].map((e, t) => (0, i.jsx)(p.A7, {
                                    className: "fc basis-[85%]",
                                    children: (0, i.jsx)("div", {
                                        className: "flex h-72 w-full items-end p-1 pb-0",
                                        children: (0, i.jsxs)(n.P.div, {
                                            onClick: () => {
                                                l.o.error("Will be available soon")
                                            },
                                            initial: {
                                                opacity: 0,
                                                y: 40
                                            },
                                            whileInView: {
                                                opacity: 1,
                                                y: 0
                                            },
                                            transition: {
                                                duration: 1,
                                                type: "spring",
                                                bounce: .5
                                            },
                                            style: {
                                                height: e.height
                                            },
                                            className: (0, c.cn)("fc border-muted group relative h-full w-full cursor-pointer overflow-hidden rounded-t-[25px] border bg-white shadow-sm", e.className),
                                            children: [(0, i.jsx)("img", {
                                                src: (0, c.r)(e.bg),
                                                alt: "",
                                                className: (0, c.cn)("pointer-events-none absolute size-full object-cover opacity-100 transition-all ease-out group-hover:opacity-100", e.invert && "invert dark:invert-0")
                                            }), (0, i.jsx)("img", {
                                                src: (0, c.r)(e.logo),
                                                alt: "",
                                                className: (0, c.cn)("object-fit pointer-events-none absolute h-[65%] w-fit transition-all ease-out", e.invert && "invert dark:invert-0")
                                            })]
                                        })
                                    })
                                }, t))
                            })
                        })]
                    }), (0, i.jsx)("div", {
                        className: "group mt-[20px] flex cursor-pointer items-center gap-1 text-sm transition-all ease-out",
                        children: (0, i.jsxs)("a", {
                            href: "https://github.com/angadbir404/numi.git",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "flex items-center gap-1 pl-1 font-semibold hover:opacity-40",
                            children: ["Coming soon", " ", (0, i.jsx)("span", {
                                className: "group-hover:scale-99 transition-all ease-out group-hover:translate-x-[3px]",
                                children: (0, i.jsx)(o.A, {
                                    className: "size-3.5"
                                })
                            })]
                        })
                    })]
                })
            }
        },
        21189: (e, t, a) => {
            "use strict";
            a.d(t, {
                A: () => s
            });
            let i = {
                active: !0,
                breakpoints: {},
                delay: 4e3,
                jump: !1,
                playOnInit: !0,
                stopOnFocusIn: !0,
                stopOnInteraction: !0,
                stopOnMouseEnter: !1,
                stopOnLastSnap: !1,
                rootNode: null
            };

            function s(e = {}) {
                let t, a, n, r, o = null,
                    l = 0,
                    c = !1,
                    d = !1,
                    p = !1,
                    u = !1;

                function m() {
                    if (!n) {
                        if (g()) {
                            p = !0;
                            return
                        }
                        c || a.emit("autoplay:play");
                        let {
                            ownerWindow: e
                        } = a.internalEngine();
                        e.clearTimeout(l), l = e.setTimeout(j, r[a.selectedScrollSnap()]), o = new Date().getTime(), a.emit("autoplay:timerset"), c = !0
                    }
                }

                function h() {
                    if (!n) {
                        c && a.emit("autoplay:stop");
                        let {
                            ownerWindow: e
                        } = a.internalEngine();
                        e.clearTimeout(l), l = 0, o = null, a.emit("autoplay:timerstopped"), c = !1
                    }
                }

                function x() {
                    if (g()) return p = c, h();
                    p && m()
                }

                function g() {
                    let {
                        ownerDocument: e
                    } = a.internalEngine();
                    return "hidden" === e.visibilityState
                }

                function v() {
                    d || h()
                }

                function f() {
                    d || m()
                }

                function y() {
                    d = !0, h()
                }

                function b() {
                    d = !1, m()
                }

                function j() {
                    let {
                        index: e
                    } = a.internalEngine(), i = e.clone().add(1).get(), s = a.scrollSnapList().length - 1, n = t.stopOnLastSnap && i === s;
                    if (a.canScrollNext() ? a.scrollNext(u) : a.scrollTo(0, u), a.emit("autoplay:select"), n) return h();
                    m()
                }
                return {
                    name: "autoplay",
                    options: e,
                    init: function(o, l) {
                        a = o;
                        let {
                            mergeOptions: c,
                            optionsAtMedia: d
                        } = l, p = c(i, s.globalOptions);
                        if (t = d(c(p, e)), a.scrollSnapList().length <= 1) return;
                        u = t.jump, n = !1, r = function(e, t) {
                            let a = e.scrollSnapList();
                            return "number" == typeof t ? a.map(() => t) : t(a, e)
                        }(a, t.delay);
                        let {
                            eventStore: g,
                            ownerDocument: j
                        } = a.internalEngine(), w = !!a.internalEngine().options.watchDrag, N = function(e, t) {
                            let a = e.rootNode();
                            return t && t(a) || a
                        }(a, t.rootNode);
                        g.add(j, "visibilitychange", x), w && a.on("pointerDown", v), w && !t.stopOnInteraction && a.on("pointerUp", f), t.stopOnMouseEnter && g.add(N, "mouseenter", y), t.stopOnMouseEnter && !t.stopOnInteraction && g.add(N, "mouseleave", b), t.stopOnFocusIn && a.on("slideFocusStart", h), t.stopOnFocusIn && !t.stopOnInteraction && g.add(a.containerNode(), "focusout", m), t.playOnInit && m()
                    },
                    destroy: function() {
                        a.off("pointerDown", v).off("pointerUp", f).off("slideFocusStart", h), h(), n = !0, c = !1
                    },
                    play: function(e) {
                        void 0 !== e && (u = e), m()
                    },
                    stop: function() {
                        c && h()
                    },
                    reset: function() {
                        c && m()
                    },
                    isPlaying: function() {
                        return c
                    },
                    timeUntilNext: function() {
                        return o ? r[a.selectedScrollSnap()] - (new Date().getTime() - o) : null
                    }
                }
            }
            s.globalOptions = void 0
        },
        30988: (e, t, a) => {
            "use strict";
            a.d(t, {
                y: () => n
            });
            var i = a(54698);
            a(76569);
            let s = Array(12).fill(0);

            function n(e) {
                let {
                    color: t = "var(--color-foreground)",
                    size: a = 20
                } = e;
                return (0, i.jsx)("div", {
                    className: "wrapper",
                    style: {
                        "--spinner-size": "".concat(a, "px"),
                        "--spinner-color": t
                    },
                    children: (0, i.jsx)("div", {
                        className: "spinner",
                        children: s.map((e, t) => (0, i.jsx)("div", {
                            className: "bar"
                        }, "spinner-bar-".concat(t)))
                    })
                })
            }
        },
        41471: (e, t, a) => {
            "use strict";
            a.d(t, {
                A: () => i
            });
            let i = (0, a(73659).A)("badge-dollar-sign", [
                ["path", {
                    d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
                    key: "3c2336"
                }],
                ["path", {
                    d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8",
                    key: "1h4pet"
                }],
                ["path", {
                    d: "M12 18V6",
                    key: "zqpxq5"
                }]
            ])
        },
        42106: (e, t, a) => {
            "use strict";
            a.d(t, {
                A: () => i
            });
            let i = (0, a(73659).A)("copy", [
                ["rect", {
                    width: "14",
                    height: "14",
                    x: "8",
                    y: "8",
                    rx: "2",
                    ry: "2",
                    key: "17jyea"
                }],
                ["path", {
                    d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
                    key: "zix9uf"
                }]
            ])
        },
        47788: (e, t, a) => {
            "use strict";
            a.d(t, {
                A: () => d
            });
            var i = a(54698),
                s = a(8681),
                n = a(52867),
                r = a(14805),
                o = a(42126),
                l = a(50575),
                c = a(84541);

            function d(e) {
                let {
                    title: t,
                    children: a,
                    side: d = "bottom",
                    className: u,
                    sideOffset: m = 15
                } = e;
                return (0, i.jsxs)(s.TooltipRoot, {
                    children: [(0, i.jsxs)(n.TooltipTrigger, {
                        className: u,
                        children: [a, (0, i.jsx)("span", {
                            className: "sr-only",
                            children: t
                        })]
                    }), (0, i.jsx)(r.TooltipPortal, {
                        children: (0, i.jsx)(o.TooltipPositioner, {
                            sideOffset: m,
                            side: d,
                            className: "z-99 pointer-events-none",
                            children: (0, i.jsxs)(l.TooltipPopup, {
                                className: "bg-muted outline-muted3 flex origin-[var(--transform-origin)] flex-col rounded-md px-2 py-1 text-sm shadow-lg outline-1 transition-[transform,scale,opacity] data-[ending-style]:scale-90 data-[starting-style]:scale-90 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 data-[instant]:duration-0 dark:shadow-none dark:-outline-offset-1",
                                children: [(0, i.jsx)(c.TooltipArrow, {
                                    className: "data-[side=bottom]:top-[-8px] data-[side=left]:right-[-13px] data-[side=right]:left-[-13px] data-[side=top]:bottom-[-8px] data-[side=left]:rotate-90 data-[side=right]:-rotate-90 data-[side=top]:rotate-180",
                                    children: (0, i.jsx)(p, {})
                                }), t]
                            })
                        })
                    })]
                })
            }

            function p(e) {
                return (0, i.jsxs)("svg", {
                    width: "20",
                    height: "10",
                    viewBox: "0 0 20 10",
                    fill: "none",
                    ...e,
                    children: [(0, i.jsx)("path", {
                        d: "M9.66437 2.60207L4.80758 6.97318C4.07308 7.63423 3.11989 8 2.13172 8H0V10H20V8H18.5349C17.5468 8 16.5936 7.63423 15.8591 6.97318L11.0023 2.60207C10.622 2.2598 10.0447 2.25979 9.66437 2.60207Z",
                        className: "fill-muted"
                    }), (0, i.jsx)("path", {
                        d: "M8.99542 1.85876C9.75604 1.17425 10.9106 1.17422 11.6713 1.85878L16.5281 6.22989C17.0789 6.72568 17.7938 7.00001 18.5349 7.00001L15.89 7L11.0023 2.60207C10.622 2.2598 10.0447 2.2598 9.66436 2.60207L4.77734 7L2.13171 7.00001C2.87284 7.00001 3.58774 6.72568 4.13861 6.22989L8.99542 1.85876Z",
                        className: "fill-muted"
                    }), (0, i.jsx)("path", {
                        d: "M10.3333 3.34539L5.47654 7.71648C4.55842 8.54279 3.36693 9 2.13172 9H0V8H2.13172C3.11989 8 4.07308 7.63423 4.80758 6.97318L9.66437 2.60207C10.0447 2.25979 10.622 2.2598 11.0023 2.60207L15.8591 6.97318C16.5936 7.63423 17.5468 8 18.5349 8H20V9H18.5349C17.2998 9 16.1083 8.54278 15.1901 7.71648L10.3333 3.34539Z",
                        className: "fill-muted3"
                    })]
                })
            }
            a(94050)
        },
        51621: (e, t, a) => {
            "use strict";
            a.d(t, {
                A: () => i
            });
            let i = (0, a(73659).A)("check", [
                ["path", {
                    d: "M20 6 9 17l-5-5",
                    key: "1gmf2c"
                }]
            ])
        },
        52790: (e, t, a) => {
            "use strict";
            a.d(t, {
                HeroSection: () => u
            });
            var i = a(54698),
                s = a(28548),
                n = a(42106),
                r = a(51621),
                o = a(53080),
                l = a.n(o),
                c = a(94050),
                d = a(96393),
                p = a(30988);
            let u = () => {
                let [e, t] = (0, c.useState)("idle"), a = (0, d.a)(), o = (0, c.useMemo)(() => {
                    switch (e) {
                        case "idle":
                            return (0, i.jsx)(n.A, {
                                className: "size-4"
                            });
                        case "Loading":
                            return (0, i.jsx)(p.y, {
                                size: 16
                            });
                        case "done":
                            return (0, i.jsx)(r.A, {
                                className: "size-4"
                            })
                    }
                }, [e]), u = async () => {
                    try {
                        t("Loading"), await navigator.clipboard.writeText("npx shadcn add @numi-ui/numi40"), setTimeout(() => {
                            t("done"), setTimeout(() => t("idle"), 1e3)
                        }, 1e3)
                    } catch (e) {
                        console.error("Failed to copy:", e), t("idle")
                    }
                };
                return (0, i.jsxs)("section", {
                    className: "s text-foreground fc relative overflow-hidden px-5 h-screen w-full flex flex-col justify-center items-center py-12",
                    children: [(0, i.jsxs)("div", {
                        className: "fcc relative z-10 mt-10 md:mt-14",
                        children: [(0, i.jsx)(m, {
                            text: "un-common",
                            speed: .05,
                            duration: 4
                        }), (0, i.jsx)(m, {
                            text: "components",
                            speed: .05,
                            duration: 4
                        }), (0, i.jsxs)(s.P.div, {
                            initial: {
                                opacity: 0,
                                y: 0
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                duration: 1,
                                ease: "easeOut"
                            },
                            className: "mt-20 md:mt-24 flex flex-col items-center justify-center gap-2 md:flex-row",
                            children: [(0, i.jsx)(l(), {
                                href: "/components",
                                className: "fc",
                                children: (0, i.jsx)(s.P.div, {
                                    initial: {
                                        padding: "0px 24px "
                                    },
                                    whileHover: {
                                        padding: "0px 32px "
                                    },
                                    whileTap: {
                                        padding: "0px 24px "
                                    },
                                    className: "fc bg-black h-12 w-fit cursor-pointer rounded-2xl text-[15px] font-medium text-white shadow-lg",
                                    children: "Browse Components"
                                })
                            })]
                        })]
                    })]
                })
            };

            function m(e) {
                let {
                    text: t = "ROLLING",
                    speed: a = .1,
                    className: n = " text-5xl uppercase  sm:text-7xl lg:text-8xl  font-bold",
                    duration: r = 4
                } = e, o = Math.floor(t.length / 2);
                return (0, i.jsx)(s.P.div, {
                    className: "font-custom flex ".concat(n),
                    children: t.split("").map((e, t) => {
                        let n = Math.abs(t - o),
                            l = Math.floor(r / (.2 + .15 * n));
                        return (0, i.jsx)("div", {
                            className: "relative inline-block overflow-hidden",
                            style: {
                                height: "1em"
                            },
                            children: (0, i.jsx)(s.P.h1, {
                                className: "flex flex-col",
                                whileInView: {
                                    y: "-".concat(1.2 * l, "em")
                                },
                                transition: {
                                    duration: r,
                                    ease: [.15, 1, .1, 1],
                                    delay: n * a
                                },
                                children: Array(l + 2).fill(null).map((t, a) => (0, i.jsx)("span", {
                                    className: "flex shrink-0 items-center justify-center",
                                    style: {
                                        height: "1.2em"
                                    },
                                    children: e
                                }, a))
                            })
                        }, t)
                    })
                })
            }
        },
        57986: (e, t, a) => {
            "use strict";
            a.r(t), a.d(t, {
                CopyButton: () => l
            });
            var i = a(54698),
                s = a(97162),
                n = a(28548),
                r = a(94050),
                o = a(20229);
            let l = e => {
                let {
                    text: t,
                    className: a
                } = e, [l, c] = (0, r.useState)(!1), d = async () => {
                    await navigator.clipboard.writeText(t), c(!0), setTimeout(() => c(!1), 1e3)
                };
                return (0, i.jsx)("span", {
                    onClick: d,
                    className: (0, o.cn)("flex size-full cursor-pointer items-center justify-center", a),
                    children: (0, i.jsx)(s.N, {
                        mode: "wait",
                        initial: !1,
                        children: l ? (0, i.jsx)(n.P.svg, {
                            xmlns: "http://www.w3.org/2000/svg",
                            width: "24",
                            height: "24",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            className: "size-4",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: (0, i.jsx)(n.P.path, {
                                initial: {
                                    pathLength: 0,
                                    pathOffset: 1
                                },
                                animate: {
                                    pathLength: 1,
                                    pathOffset: 0
                                },
                                d: "M20 6 9 17l-5-5"
                            })
                        }, "copied") : (0, i.jsxs)(n.P.svg, {
                            exit: {
                                scale: 0
                            },
                            animate: {
                                scale: 1
                            },
                            initial: {
                                scale: 0
                            },
                            transition: {
                                duration: .1,
                                ease: "easeInOut"
                            },
                            xmlns: "http://www.w3.org/2000/svg",
                            width: "24",
                            height: "24",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            className: "size-3.5 transition group-hover:opacity-100",
                            children: [(0, i.jsx)("rect", {
                                width: "14",
                                height: "14",
                                x: "8",
                                y: "8",
                                rx: "2",
                                ry: "2"
                            }), (0, i.jsx)("path", {
                                d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"
                            })]
                        }, "copy")
                    })
                })
            }
        },
        59489: (e, t, a) => {
            "use strict";
            a.d(t, {
                default: () => v
            });
            var i = a(54698),
                s = a(37667),
                n = a(53080),
                r = a.n(n),
                o = a(94050),
                l = a(98763),
                c = a(41471),
                d = a(20229),
                p = a(47788),
                u = a(92205);
            let m = e => {
                let {
                    className: t = "",
                    children: a,
                    paid: s = !1,
                    comp: n
                } = e, [m, h] = (0, o.useState)(!1);
                return (0, i.jsxs)("div", {
                    className: (0, d.cn)("bg-muted border-muted shadow-glass hover:bg-muted2 group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-[20px] border p-3", t),
                    children: [null, (0, i.jsxs)(r(), {
                        href: "/v1/".concat(null == n ? void 0 : n.id),
                        "aria-label": null == n ? void 0 : n.name,
                        className: "relative w-full flex-1 overflow-hidden",
                        children: [(0, i.jsx)("img", {
                            className: "border-muted4 h-full w-full rounded-2xl border object-cover",
                            src: (0, d.r)("/video/v1/thumb/".concat(null == n ? void 0 : n.id, ".webp")),
                            alt: "",
                            loading: "lazy"
                        }), (0, i.jsx)("video", {
                            className: "border-muted4 absolute top-0 h-full w-full rounded-2xl border object-cover",
                            autoPlay: !0,
                            playsInline: !0,
                            muted: !0,
                            preload: "none",
                            loop: !0,
                            children: (0, i.jsx)("source", {
                                src: (0, d.r)((null == n ? void 0 : n.video_url) || "")
                            })
                        })]
                    }), (0, i.jsx)("p", {
                        className: "pl-2 pt-2 font-medium",
                        children: null == n ? void 0 : n.name
                    }), (0, i.jsx)(u.N, {
                        comp: n || {},
                        isOpen: m,
                        setIsOpen: h,
                        paid: s
                    }), a]
                })
            };
            var h = a(37754),
                x = a(82746);
            let g = [{
                    id: "numi71",
                    name: "Image reveal",
                    desc: "Image component with reveal animations and smooth transitions",
                    tier: "free",
                    collection_name: "Scroll Effects",
                    theme: "dark",
                    dependencies: ["framer-motion"],
                    tags: ["image", "reveal", "animation", "transitions"],
                    video_url: "/video/v1/numi71.mp4"
                }, {
                    id: "numi6",
                    name: "Hover members",
                    desc: "Team member showcase with creative hover effects and image reveals",
                    tier: "free",
                    collection_name: "Crazy Hover",
                    theme: "dark",
                    dependencies: ["framer-motion"],
                    tags: ["hover", "team", "members", "gallery", "reveal"],
                    video_url: "/video/v1/numi6.mp4"
                }, {
                    id: "numi5",
                    name: "Things drag and scroll",
                    desc: "Drag and scroll interface with smooth physics and momentum-based interactions",
                    tier: "free",
                    collection_name: "Out of the box",
                    theme: "light",
                    dependencies: ["framer-motion"],
                    tags: ["drag", "scroll", "physics", "interaction", "featured"],
                    video_url: "/video/v1/numi5.mp4"
                }, {
                    id: "numi56",
                    name: "Devouring details sign in",
                    desc: "Innovative sign-in form with progressive detail reveal and smooth animations",
                    tier: "free",
                    collection_name: "Rauno",
                    theme: "light",
                    dependencies: ["framer-motion"],
                    tags: ["rauno", "signin", "form", "progressive", "details", "featured"],
                    video_url: "/video/v1/numi56.mp4"
                }, {
                    id: "numi2",
                    name: "Dynamic island",
                    desc: "Interactive Dynamic Island with multiple app states and smooth transitions, inspired by iOS",
                    tier: "free",
                    collection_name: "Out of the box",
                    theme: "dark",
                    dependencies: ["framer-motion", "lucide-react"],
                    tags: ["mobile", "dynamic-island", "ios", "interactive", "featured"],
                    video_url: "/video/v1/numi2.mp4"
                }, {
                    id: "numi43",
                    name: "Vercel Tooltip",
                    desc: "Collection of animated icons inspired by Vercel's design system",
                    tier: "free",
                    collection_name: "Vercel Unlocked",
                    theme: "light",
                    dependencies: ["framer-motion", "lucide-react"],
                    tags: ["vercel", "icons", "animated", "design-system", "featured"],
                    video_url: "/video/v1/numi43.mp4"
                }, {
                    id: "numi22",
                    name: "Aave token swap",
                    desc: "Token swap interface inspired by Aave with price calculations and animations",
                    tier: "free",
                    collection_name: "Web3 Unlocked",
                    theme: "dark",
                    dependencies: ["framer-motion"],
                    tags: ["web3", "aave", "swap", "token", "defi"],
                    video_url: "/video/v1/numi22.mp4"
                }],
                v = () => {
                    var e, t, a, n, o, l, c, d;
                    let p = x.T8.length;
                return (0, i.jsxs)("section", {
                        className: "fcc w-full overflow-hidden px-5",
                        style: { marginTop: "80px" },
                        children: [(0, i.jsx)("div", {
                            className: "fcc gap-[16px]",
                            children: (0, i.jsx)(h.Heading, {
                                title: "Outstanding Components",
                                desc: "Just Copy & Paste the prompt in your IDE, No need of installing dependencies",
                                h2ClassName: " max-w-2xl"
                            })
                        }), (0, i.jsxs)("div", {
                            className: "relative mt-[34px] grid w-full max-w-[1130px] grid-cols-1 justify-center gap-[10px] md:grid-cols-2 lg:grid-cols-4",
                            children: [(0, i.jsx)(m, {
                                paid: (null == (e = g[0]) ? void 0 : e.tier) === "paid",
                                className: "lg:col-span-2",
                                comp: g[0]
                            }), (0, i.jsx)(m, {
                                paid: (null == (o = g[4]) ? void 0 : o.tier) === "paid",
                                className: "lg:col-span-2",
                                comp: g[4]
                            }), (0, i.jsx)(m, {
                                paid: (null == (l = g[5]) ? void 0 : l.tier) === "paid",
                                className: "lg:col-span-2",
                                comp: g[5]
                            }), (0, i.jsx)(m, {
                                paid: (null == (c = g[6]) ? void 0 : c.tier) === "paid",
                                className: "lg:col-span-2",
                                comp: g[6]
                            })]
                        }), (0, i.jsxs)(r(), {
                            href: "/components",
                            className: "group mt-16 md:mt-24 flex cursor-pointer items-center gap-1 text-sm font-semibold transition-all ease-in-out hover:opacity-40",
                            style: { marginTop: "80px", marginBottom: "220px" },
                            children: ["Explore all components", " ", (0, i.jsx)("span", {
                                className: "group-hover:scale-99 transition-all ease-in-out group-hover:translate-x-[3px]",
                                children: (0, i.jsx)(s.A, {
                                    className: "size-3.5"
                                })
                            })]
                        })]
                    })
                }
        },
        68212: (e, t, a) => {
            "use strict";
            a.d(t, {
                default: () => h
            });
            var i = a(54698),
                s = a(593),
                n = a(28548),
                r = a(53080),
                o = a.n(r),
                l = a(94050),
                c = a(20229),
                d = a(37754),
                p = a(54813),
                u = a(24614),
                m = a(13957);
            let h = () => {
                let [e, t] = (0, l.useState)(!1), a = (0, s.s)(), r = async () => {
                    e || (t(!0), await a.start({
                        rotateY: 360,
                        transition: {
                            duration: 1,
                            ease: "easeInOut"
                        }
                    }), t(!1), a.set({
                        rotateY: 0
                    }))
                };
                return (0, i.jsxs)("section", {
                    style: { marginTop: "160px", paddingTop: "0px" },
                    className: "fcc mb-3 overflow-hidden px-5",
                    children: [(0, i.jsxs)("div", {
                        className: "fcc gap-[16px]",
                        children: [(0, i.jsx)(d.E, {
                            title: "JOIN US"
                        }), (0, i.jsx)(d.Heading, {
                            title: "Get in Touch & Contribute"
                        })]
                    }), (0, i.jsxs)("div", {
                        className: "fc relative mt-[-30px] h-[300px] w-screen gap-3 sm:mt-[34px]",
                        children: [(0, i.jsx)("a", {
                            href: "https://github.com/angadbir404/numi.git",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "fc",
                            children: (0, i.jsxs)(n.P.div, {
                                onMouseEnter: r,
                                animate: a,
                                whileInView: {
                                    rotateY: 360
                                },
                                initial: {
                                    rotateY: 0
                                },
                                transition: {
                                    duration: .5,
                                    ease: "easeInOut"
                                },
                                className: "fc sm:scale-85 relative z-10 scale-75 cursor-pointer lg:scale-100",
                                children: [(0, i.jsx)("img", {
                                    src: "/images/footer/numi-badge.png",
                                    alt: "NUMI Badge",
                                    className: "w-[135px] h-auto object-contain",
                                    width: 135,
                                    height: 135
                                })]
                            })
                        }), (0, i.jsxs)(n.P.div, {
                            initial: {
                                translateX: 10,
                                opacity: .5,
                                scale: .8,
                                rotate: 10
                            },
                            whileInView: {
                                translateX: 20,
                                opacity: 1,
                                scale: 1,
                                rotate: 0
                            },
                            transition: {
                                duration: 1,
                                ease: [0, .69, .5, 1]
                            },
                            className: "absolute top-24 h-[500px] w-full max-w-[1300px] translate-x-10 overflow-hidden sm:top-16 lg:top-8",
                            children: [(0, i.jsx)("img", {
                                width: 703,
                                height: 364,
                                className: "pointer-events-none absolute right-0 w-1/2",
                                style: {
                                    filter: "var(--invert)"
                                },
                                src: (0, c.r)("/images/footer/RightHand.png"),
                                alt: ""
                            }), (0, i.jsx)("div", {
                                className: "from-background pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l"
                            })]
                        }), (0, i.jsxs)(n.P.div, {
                            initial: {
                                translateX: -10,
                                opacity: .5,
                                scale: .8,
                                rotate: -10
                            },
                            whileInView: {
                                translateX: 0,
                                opacity: 1,
                                scale: 1,
                                rotate: 0
                            },
                            transition: {
                                duration: 1,
                                ease: [0, .69, .5, 1]
                            },
                            className: "absolute top-24 h-[500px] w-full max-w-[1300px] -translate-x-14 overflow-hidden sm:top-16 lg:top-8",
                            children: [(0, i.jsx)("img", {
                                style: {
                                    filter: "var(--invert)"
                                },
                                width: 703,
                                height: 364,
                                className: "pointer-events-none absolute left-0 w-1/2",
                                src: (0, c.r)("/images/footer/LeftHand.png"),
                                alt: ""
                            }), (0, i.jsx)("div", {
                                className: "from-background pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r"
                            })]
                        })]
                    }), (0, i.jsxs)("div", {
                        className: "fc mb-2 gap-1 text-sm opacity-50 sm:mt-24",
                        children: ["Design and Developed by", (0, i.jsxs)(p.Link001, {
                            href: m.c9.url,
                            children: [" \xa9Angadbir Singh"]
                        })]
                    })]
                })
            }
        },
        76569: () => {},
        92205: (e, t, a) => {
            "use strict";
            a.d(t, {
                N: () => m
            });
            var i = a(54698),
                s = a(97162),
                n = a(28548),
                r = a(33495),
                o = a(37667),
                l = a(53080),
                c = a.n(l),
                d = a(94050),
                p = a(97239),
                u = a(57986);

            function m(e) {
                let {
                    comp: t,
                    isOpen: a,
                    paid: l,
                    setIsOpen: m
                } = e;
                return (0, d.useEffect)(() => {
                    function e(e) {
                        "Escape" === e.key && m(!1)
                    }
                    if (a) return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e)
                }, [a, m]), (0, i.jsx)(s.N, {
                    children: a && (0, i.jsxs)("div", {
                        className: "fc fixed inset-0 z-[90] flex h-screen w-screen items-center justify-center px-6",
                        style: {
                            perspective: 1e3
                        },
                        children: [(0, i.jsx)(n.P.div, {
                            initial: {
                                opacity: 0
                            },
                            animate: {
                                opacity: 1
                            },
                            exit: {
                                opacity: 0
                            },
                            transition: {
                                duration: .3,
                                type: "easeOut"
                            },
                            onClick: e => {
                                e.stopPropagation(), m(!1)
                            },
                            className: "absolute inset-0 z-[91] size-full bg-black/70"
                        }, "modalbg"), (0, i.jsxs)(n.P.div, {
                            initial: {
                                opacity: 0,
                                y: 50,
                                rotateX: 15
                            },
                            animate: {
                                opacity: 1,
                                y: 0,
                                rotateX: 0
                            },
                            exit: {
                                opacity: 0,
                                y: 50,
                                rotateX: 15,
                                transition: {
                                    duration: .2,
                                    ease: [.5, 0, 0, 1]
                                }
                            },
                            transition: {
                                duration: .5,
                                ease: [.5, 0, 0, 1]
                            },
                            style: {
                                transformStyle: "preserve-3d",
                                backfaceVisibility: "hidden",
                                transformOrigin: "bottom center "
                            },
                            className: "border-foreground/10 bg-background rounded-4xl relative z-[92] flex w-full max-w-[500px] cursor-default flex-col gap-[50px] border p-5",
                            children: [(0, i.jsxs)("div", {
                                className: "flex items-center justify-between",
                                children: [(0, i.jsx)("div", {
                                    className: "fc gap-2",
                                    children: (0, i.jsx)("img", {
                                        src: "/logos/logo.svg",
                                        alt: "Logo",
                                        className: "h-10 w-10"
                                    })
                                }), (0, i.jsx)("button", {
                                    onClick: e => {
                                        e.stopPropagation(), m(!1)
                                    },
                                    children: (0, i.jsx)(r.A, {
                                        className: "size-6 rotate-45 transition hover:opacity-50"
                                    })
                                })]
                            }), (0, i.jsxs)("div", {
                                className: "flex flex-col gap-[20px]",
                                children: [(0, i.jsxs)("div", {
                                    className: "flex flex-col gap-[6px]",
                                    children: [(0, i.jsx)("div", {
                                        className: "flex items-center",
                                        children: (0, i.jsxs)("h3", {
                                            className: "text-lg font-medium capitalize leading-[22px] tracking-tight",
                                            children: [t.name, l && (0, i.jsx)("span", {
                                                className: "ml-2 rounded-md bg-sky-500/5 px-2 py-1 text-xs font-normal tracking-wide text-sky-500",
                                                children: "premium"
                                            })]
                                        })
                                    }), (0, i.jsx)("p", {
                                        className: "max-w-sm text-[15px] leading-[21px] opacity-50",
                                        children: t.desc
                                    })]
                                }), (0, i.jsxs)("div", {
                                    className: "flex flex-col gap-[10px]",
                                    children: [(0, i.jsx)("div", {
                                        className: "bg-muted border-muted relative rounded-3xl border p-2",
                                        children: (0, i.jsx)("video", {
                                            src: t.video_url,
                                            autoPlay: !0,
                                            playsInline: !0,
                                            muted: !0,
                                            loop: !0,
                                            className: "h-[280px] w-full rounded-3xl object-cover"
                                        })
                                    }), (0, i.jsx)("div", {
                                        className: "bg-muted relative rounded-xl p-5",
                                        children: l ? (0, i.jsx)("span", {
                                            className: "font-mono text-xs opacity-60",
                                            children: "[ Pro Component ] -- cli not availble"
                                        }) : (0, i.jsxs)(i.Fragment, {
                                            children: [(0, i.jsx)(p.A, {
                                                code: "https://numi-ui.com/registry/".concat(t.id, ".json")
                                            }), (0, i.jsx)("span", {
                                                className: "absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer opacity-40",
                                                children: (0, i.jsx)(u.CopyButton, {
                                                    text: "https://numi-ui.com/registry/".concat(t.id, ".json")
                                                })
                                            })]
                                        })
                                    })]
                                }), (0, i.jsx)(c(), {
                                    href: "/v1/".concat(t.id),
                                    className: "fc group flex w-full cursor-pointer items-center gap-1 text-sm transition-all ease-in-out",
                                    children: (0, i.jsxs)("span", {
                                        className: "flex items-center gap-1 pl-1 font-semibold hover:opacity-40",
                                        children: ["Preview component", (0, i.jsx)("span", {
                                            className: "group-hover:scale-99 transition-all ease-in-out group-hover:translate-x-[3px]",
                                            children: (0, i.jsx)(o.A, {
                                                className: "size-3.5"
                                            })
                                        })]
                                    })
                                })]
                            })]
                        }, "modal")]
                    })
                })
            }
        },
        96393: (e, t, a) => {
            "use strict";
            a.d(t, {
                a: () => s
            });
            var i = a(94050);

            function s() {
                let [e, t] = i.useState(void 0);
                return i.useEffect(() => {
                    let e = window.matchMedia("(max-width: ".concat(767, "px)")),
                        a = () => {
                            t(window.innerWidth < 768)
                        };
                    return e.addEventListener("change", a), t(window.innerWidth < 768), () => e.removeEventListener("change", a)
                }, []), !!e
            }
        },
        97239: (e, t, a) => {
            "use strict";
            a.d(t, {
                A: () => r
            });
            var i = a(54698),
                s = a(46928),
                n = a.n(s);

            function r(e) {
                let {
                    code: t
                } = e, a = n().highlight(t, n().languages.tsx, "tsx");
                return (0, i.jsx)("pre", {
                    className: "language-tsx text-sm",
                    suppressHydrationWarning: !0,
                    children: (0, i.jsx)("code", {
                        className: "language-tsx",
                        dangerouslySetInnerHTML: {
                            __html: a
                        }
                    })
                })
            }
            a(94621), a(91919), a(49791)
        },
        98763: (e, t, a) => {
            "use strict";
            a.d(t, {
                A: () => i
            });
            let i = (0, a(73659).A)("circle-dashed", [
                ["path", {
                    d: "M10.1 2.182a10 10 0 0 1 3.8 0",
                    key: "5ilxe3"
                }],
                ["path", {
                    d: "M13.9 21.818a10 10 0 0 1-3.8 0",
                    key: "11zvb9"
                }],
                ["path", {
                    d: "M17.609 3.721a10 10 0 0 1 2.69 2.7",
                    key: "1iw5b2"
                }],
                ["path", {
                    d: "M2.182 13.9a10 10 0 0 1 0-3.8",
                    key: "c0bmvh"
                }],
                ["path", {
                    d: "M20.279 17.609a10 10 0 0 1-2.7 2.69",
                    key: "1ruxm7"
                }],
                ["path", {
                    d: "M21.818 10.1a10 10 0 0 1 0 3.8",
                    key: "qkgqxc"
                }],
                ["path", {
                    d: "M3.721 6.391a10 10 0 0 1 2.7-2.69",
                    key: "1mcia2"
                }],
                ["path", {
                    d: "M6.391 20.279a10 10 0 0 1-2.69-2.7",
                    key: "1fvljs"
                }]
            ])
        }
    },
    e => {
        e.O(0, [332, 7550, 4845, 5743, 3080, 8548, 744, 7751, 8441, 7820, 221, 2746, 4614, 4813, 6435, 1490, 7358], () => e(e.s = 14334)), _N_E = e.O()
    }
]);