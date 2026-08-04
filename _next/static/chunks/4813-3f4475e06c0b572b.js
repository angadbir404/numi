(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [4813, 7194], {
        12516: (e, t, i) => {
            "use strict";
            i.d(t, {
                default: () => j
            });
            var r = i(54698),
                o = i(28548),
                n = i(13157),
                s = i(432),
                a = i(60459),
                l = i(90911),
                c = i(4315),
                d = i(45953),
                m = i(41646),
                u = i(12525),
                p = i(94050),
                f = i(98299),
                h = i(35120),
                x = i(20229),
                b = i(97162),
                g = i(33495),
                v = i(36141),
                y = i(24614);

            function w(e) {
                let {
                    isOpen: t,
                    onClose: i
                } = e, n = (0, h.Jd)(), s = (0, h.XI)();
                return (0, p.useEffect)(() => {
                    function e(e) {
                        "Escape" === e.key && i()
                    }
                    if (t) return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e)
                }, [t, i]), (0, r.jsx)(b.N, {
                    children: t && (0, r.jsxs)("div", {
                        className: "fc fixed inset-0 z-[90] h-screen w-screen px-2",
                        style: {
                            perspective: 1e3
                        },
                        children: [(0, r.jsx)(o.P.div, {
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
                            onClick: i,
                            className: "absolute inset-0 z-[91] size-full bg-black/10 backdrop-blur-sm"
                        }, "modalbg"), (0, r.jsxs)(o.P.div, {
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
                            className: "bg-background border-muted3 rounded-4xl relative z-[92] flex w-full max-w-[500px] flex-col gap-[50px] border p-6",
                            children: [(0, r.jsxs)("div", {
                                className: "flex items-center justify-between",
                                children: [(0, r.jsxs)("div", {
                                    className: "fc gap-2",
                                    children: [(0, r.jsx)("img", {
                                        src: "/images/footer/numi-badge.png",
                                        alt: "NUMI Badge",
                                        className: "w-[135px] h-auto object-contain",
                                        width: 135,
                                        height: 135
                                    })]
                                }), (0, r.jsx)("button", {
                                    onClick: i,
                                    children: (0, r.jsx)(g.A, {
                                        className: "absolute right-5 top-5 size-6 rotate-45 opacity-25 transition hover:opacity-100"
                                    })
                                })]
                            }), (0, r.jsxs)("div", {
                                className: "flex flex-col gap-[20px]",
                                children: [(0, r.jsxs)("div", {
                                    className: "flex flex-col gap-[6px]",
                                    children: [(0, r.jsx)("h3", {
                                        className: "text-lg font-medium leading-[22px] tracking-tight",
                                        children: "One time Payment"
                                    }), (0, r.jsx)("p", {
                                        className: "max-w-xs text-[15px] leading-[21px] opacity-50",
                                        children: "Pay once and get lifetime access to all premium components, plus new components added every month."
                                    })]
                                }), (0, r.jsx)("div", {
                                    className: "flex gap-[10px]",
                                    children: (0, r.jsxs)("button", {
                                        onClick: () => {
                                            let e = new URL("/checkout", window.location.origin);
                                            e.searchParams.set("products", "83588f5c-d695-4482-8007-1c1b2d8f87a0"), s && n && (n.email && e.searchParams.set("customerEmail", n.email), n.id && e.searchParams.set("customerExternalId", n.id)), window.open(e.toString(), "_blank")
                                        },
                                        className: "bg-muted hover:bg-muted4 border-foreground/7 fc hover:rounded-4xl group relative w-full items-center gap-2 rounded-3xl border py-5 transition-all ease-in-out",
                                        children: ["Pay via Card", " ", (0, r.jsx)(v.A, {
                                            className: "size-6 stroke-[1.2] transition-all ease-in-out group-hover:rotate-45"
                                        })]
                                    })
                                })]
                            })]
                        }, "modal")]
                    })
                })
            }
            let k = e => {
                    let {
                        title: t = "",
                        desc: i = "",
                        className: n,
                        br: s = !1
                    } = e, a = {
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
                    }, l = {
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
                    }, c = t.split(" ");
                    return (0, r.jsxs)("div", {
                        className: (0, x.cn)("fcc gap-[8px] px-12 text-center", n),
                        children: [(0, r.jsx)(o.P.h2, {
                            className: "md:leading-11 max-w-lg text-[28px] font-semibold leading-[28px] tracking-tighter md:text-[38px] lg:px-12",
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
                            children: c.map((e, t) => (0, r.jsx)(o.P.span, {
                                variants: a,
                                className: "mr-1 inline-block",
                                children: e
                            }, t))
                        }), (0, r.jsx)(o.P.p, {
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
                            children: i.split("\n").map((e, t) => (0, r.jsx)(o.P.span, {
                                variants: l,
                                className: "block",
                                children: e
                            }, t))
                        })]
                    })
                },
                j = () => null
        },
        13957: (e, t, i) => {
            "use strict";
            i.d(t, {
                aC: () => s,
                c9: () => n
            });
            let r = "https://numi-ui.com/",
                o = {
                    name: "NUMI UI",
                    tagline: "Un-common Components for shadcn/ui",
                    url: "https://numi-ui.com",
                    ogImage: "https://numi-ui.com/og-main.png",
                    description: "Brand new uncommon components for your Next.js project. Use with ease through shadcn CLI 3.0, featuring fast-growing components and collections that are easy to edit and use.",
                    keywords: ["shadcn/ui", "react components", "nextjs", "ui library", "tailwind css", "typescript", "web components", "design system"],
                    authors: [{
                        name: "Gxuri",
                        url: "https://x.com/Gur__vi"
                    }],
                    creator: "Gxuri",
                    publisher: "NUMI UI",
                    formatDetection: {
                        email: !1,
                        address: !1,
                        telephone: !1
                    },
                    metadataBase: new URL(r),
                    alternates: {
                        canonical: "/"
                    },
                    openGraph: {
                        type: "website",
                        locale: "en_US",
                        url: r,
                        title: "NUMI UI - Un-common Components for shadcn/ui",
                        description: "Brand new uncommon components for your Next.js project. Use with ease through shadcn CLI 3.0, featuring fast-growing components and collections that are easy to edit and use.",
                        siteName: "NUMI UI",
                        images: [{
                            url: "/og-main.png",
                            width: 1200,
                            height: 630,
                            alt: "NUMI UI - Un-common Components for shadcn/ui"
                        }]
                    },
                    twitter: {
                        card: "summary_large_image",
                        title: "NUMI UI - Un-common Components for shadcn/ui",
                        description: "NUMI-UI A new in market library of un-common components for your NextJS project built on top of shadcn/ui. get access to 24+ free and 54+ premium paid components. just one shadcn cli and the component is all your available with free as well as one time payment plan ",
                        creator: "@gxuri__",
                        images: ["/og-main.png"]
                    },
                    robots: {
                        index: !0,
                        follow: !0,
                        googleBot: {
                            index: !0,
                            follow: !0,
                            "max-video-preview": -1,
                            "max-image-preview": "large",
                            "max-snippet": -1
                        }
                    },
                    links: {
                        email: "mailto:hello@numi-ui.com",
                        twitter: "https://x.com/Gur__vi",
                        github: "https://github.com/Gurvinder-Singh02"
                    }
                },
                n = {
                    name: "Gxuri",
                    url: "https://x.com/Gur__vi",
                    twitter: "https://x.com/Gur__vi",
                    linkedin: "https://www.linkedin.com/in/gurvindersingh02/",
                    github: "https://github.com/Gurvinder-Singh02"
                },
                s = [{
                    title: "Site",
                    links: [{
                        name: "Components",
                        url: "/components"
                    }, {
                        name: "Quick-start",
                        url: "/docs/quick-start"
                    }]
                }, {
                    title: "Socials",
                    links: [{
                        name: "Twitter",
                        url: o.links.twitter
                    }, {
                        name: "LinkedIn",
                        url: n.linkedin
                    }, {
                        name: "GitHub",
                        url: o.links.github
                    }]
                }, {
                    title: "Privacy",
                    links: [{
                        name: "Privacy Policy",
                        url: "/docs/privacy-policy"
                    }, {
                        name: "Terms of Service",
                        url: "/docs/terms-of-service"
                    }, {
                        name: "Support",
                        url: "/docs/support"
                    }]
                }]
        },
        20229: (e, t, i) => {
            "use strict";
            i.d(t, {
                cn: () => n,
                r: () => s
            });
            var r = i(935),
                o = i(19915);

            function n() {
                for (var e = arguments.length, t = Array(e), i = 0; i < e; i++) t[i] = arguments[i];
                return (0, o.QP)((0, r.$)(t))
            }
            let s = e => {
                let t = e.startsWith("/") ? e.slice(1) : e;
                return "/".concat(t)
            }
        },
        34609: e => {
            e.exports = {
                root: "fade_root__Q9um4"
            }
        },
        35120: (e, t, i) => {
            "use strict";
            i.d(t, {
                Jd: () => s,
                XI: () => a,
                XM: () => c,
                kH: () => n,
                oh: () => l
            });
            var r = i(61239),
                o = i(93638);
            let n = (0, r.v)()((0, o.eh)((e, t) => ({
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
                s = () => n(e => e.user),
                a = () => n(e => !!e.user),
                l = () => n(e => e.isLoading),
                c = () => n(e => e.error)
        },
        37754: (e, t, i) => {
            "use strict";
            i.d(t, {
                E: () => a,
                Heading: () => s
            });
            var r = i(54698),
                o = i(28548);
            i(94050);
            var n = i(20229);
            let s = e => {
                    let {
                        title: t = "",
                        desc: i = "",
                        className: s,
                        br: a = !1,
                        h2ClassName: l
                    } = e, c = {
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
                    }, d = {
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
                    }, m = t.split(" ");
                    return (0, r.jsxs)("div", {
                        className: (0, n.cn)("fcc gap-[8px] text-center", s),
                        children: [(0, r.jsx)(o.P.h2, {
                            className: (0, n.cn)("max-w-lg px-5 text-[28px] font-semibold leading-[28px] tracking-tighter md:text-[38px] md:leading-[38px]", l),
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
                            children: m.map((e, t) => (0, r.jsx)(o.P.span, {
                                variants: c,
                                className: "mr-1 inline-block",
                                children: e
                            }, t))
                        }), (0, r.jsx)(o.P.p, {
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
                            children: i.split("\n").map((e, t) => (0, r.jsx)(o.P.span, {
                                variants: d,
                                className: "block",
                                children: e
                            }, t))
                        })]
                    })
                },
                a = e => {
                    let {
                        title: t = "EXAMPLES",
                        onClick: i,
                        className: s
                    } = e;
                    return (0, r.jsx)(o.P.div, {
                        initial: {
                            opacity: 0,
                            y: 10
                        },
                        whileInView: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            duration: .5,
                            ease: [0, -.07, .11, 1],
                            delay: .1
                        },
                        className: (0, n.cn)("r bg-muted px-3 py-1 text-[10px]", s),
                        onClick: i,
                        children: (0, r.jsx)("p", {
                            className: "opacity-60",
                            children: t
                        })
                    })
                }
        },
        54813: (e, t, i) => {
            "use strict";
            i.r(t), i.d(t, {
                Link000: () => l,
                Link001: () => c,
                Link002: () => d,
                Link003: () => m,
                Link004: () => u,
                Link005: () => p,
                NUMI40: () => a
            });
            var r = i(54698),
                o = i(53080),
                n = i.n(o);
            i(94050);
            var s = i(20229);
            let a = () => (0, r.jsx)("section", {
                    className: "h-full snap-y snap-mandatory overflow-y-scroll",
                    children: (0, r.jsxs)("div", {
                        className: "relative flex h-full w-full flex-col items-center justify-center gap-5",
                        children: [(0, r.jsx)(c, {
                            href: "mailto:hi@numi-ui.com",
                            children: "hi@numi-ui.com"
                        }), (0, r.jsx)(d, {
                            href: "mailto:hi@numi-ui.com",
                            children: "hi@numi-ui.com"
                        }), (0, r.jsx)(m, {
                            href: "mailto:hi@numi-ui.com",
                            children: "hi@numi-ui.com"
                        }), (0, r.jsx)(u, {
                            href: "mailto:hi@numi-ui.com",
                            children: "hi@numi-ui.com"
                        }), (0, r.jsx)(p, {
                            href: "mailto:hi@numi-ui.com",
                            children: "hi@numi-ui.com"
                        })]
                    })
                }),
                l = e => {
                    let {
                        children: t,
                        href: i,
                        className: o
                    } = e;
                    return (0, r.jsx)(n(), {
                        href: i,
                        className: (0, s.cn)("group relative flex items-center", o, "before:pointer-events-none before:absolute before:bottom-0 before:left-0 before:h-[0.05em] before:w-full before:bg-current before:content-['']", "before:origin-right before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)]", "hover:before:origin-left hover:before:scale-x-100"),
                        children: t
                    })
                },
                c = e => {
                    let {
                        children: t,
                        href: i,
                        className: o
                    } = e;
                    return (0, r.jsxs)("a", {
                        href: i,
                        target: "_blank",
                        className: (0, s.cn)("group relative flex items-center", "before:pointer-events-none before:absolute before:left-0 before:top-[1.5em] before:h-[0.05em] before:w-full before:bg-current before:content-['']", "before:origin-right before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)]", "hover:before:origin-left hover:before:scale-x-100", o),
                        children: [t, (0, r.jsx)("svg", {
                            className: "ml-[0.3em] mt-[0em] size-[0.55em] translate-y-1 opacity-0 transition-all duration-300 [motion-reduce:transition-none] group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none",
                            fill: "none",
                            viewBox: "0 0 10 10",
                            xmlns: "http://www.w3.org/2000/svg",
                            "aria-hidden": "true",
                            children: (0, r.jsx)("path", {
                                d: "M1.004 9.166 9.337.833m0 0v8.333m0-8.333H1.004",
                                stroke: "currentColor",
                                strokeWidth: "1.25",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            })
                        })]
                    })
                },
                d = e => {
                    let {
                        children: t,
                        href: i,
                        className: o
                    } = e;
                    return (0, r.jsxs)("a", {
                        href: i,
                        className: (0, s.cn)("group relative flex items-center", o, "before:pointer-events-none before:absolute before:left-0 before:top-[1.5em] before:h-[0.05em] before:w-full before:bg-current before:content-['']", "before:origin-right before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)]", "before:origin-left", "hover:before:origin-right hover:before:scale-x-100"),
                        children: [t, (0, r.jsx)("svg", {
                            className: "ml-[0.3em] mt-[0em] size-[0.55em] translate-y-1 opacity-0 transition-all duration-300 [motion-reduce:transition-none] group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none",
                            fill: "none",
                            viewBox: "0 0 10 10",
                            xmlns: "http://www.w3.org/2000/svg",
                            "aria-hidden": "true",
                            children: (0, r.jsx)("path", {
                                d: "M1.004 9.166 9.337.833m0 0v8.333m0-8.333H1.004",
                                stroke: "currentColor",
                                strokeWidth: "1.25",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            })
                        })]
                    })
                },
                m = e => {
                    let {
                        children: t,
                        href: i,
                        className: o
                    } = e;
                    return (0, r.jsxs)("a", {
                        href: i,
                        className: (0, s.cn)("group relative flex items-center", o, "before:pointer-events-none before:absolute before:left-0 before:top-[1.5em] before:h-[0.05em] before:w-full before:bg-current before:content-['']", "before:origin-right before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)]", "before:origin-center", "hover:before:scale-x-100"),
                        children: [t, (0, r.jsx)("svg", {
                            className: "ml-[0.3em] mt-[0em] size-[0.55em] translate-y-1 opacity-0 transition-all duration-300 [motion-reduce:transition-none] group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none",
                            fill: "none",
                            viewBox: "0 0 10 10",
                            xmlns: "http://www.w3.org/2000/svg",
                            "aria-hidden": "true",
                            children: (0, r.jsx)("path", {
                                d: "M1.004 9.166 9.337.833m0 0v8.333m0-8.333H1.004",
                                stroke: "currentColor",
                                strokeWidth: "1.25",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            })
                        })]
                    })
                },
                u = e => {
                    let {
                        children: t,
                        href: i,
                        className: o
                    } = e;
                    return (0, r.jsxs)("a", {
                        href: i,
                        className: (0, s.cn)("group relative flex items-center", o, "before:pointer-events-none before:absolute before:left-0 before:w-full before:bg-white before:content-['']", "before:origin-right before:scale-x-0 before:transition-all before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)]", "before:origin-center md:before:bottom-0", "before:z-1 px-2 before:h-0 before:scale-x-100 before:mix-blend-difference hover:before:h-[1.4em]"),
                        children: [t, (0, r.jsx)("svg", {
                            className: "z-0 ml-[0.6em] mt-[0em] size-[0.55em] translate-y-1 opacity-0 transition-all duration-300 [motion-reduce:transition-none] group-hover:translate-y-0 group-hover:rotate-45 group-hover:opacity-100 motion-reduce:transition-none",
                            fill: "none",
                            viewBox: "0 0 10 10",
                            xmlns: "http://www.w3.org/2000/svg",
                            "aria-hidden": "true",
                            children: (0, r.jsx)("path", {
                                d: "M1.004 9.166 9.337.833m0 0v8.333m0-8.333H1.004",
                                stroke: "currentColor",
                                strokeWidth: "1.25",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            })
                        })]
                    })
                },
                p = e => {
                    let {
                        children: t,
                        href: i,
                        className: o
                    } = e;
                    return (0, r.jsxs)("a", {
                        href: i,
                        className: (0, s.cn)(o, "group relative flex items-center", "before:pointer-events-none before:absolute before:left-0 before:w-full before:bg-white before:content-['']", "before:scale-x-1 before:transition-all before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)]", "before:origin-left md:before:top-0", "before:z-1 px-2 before:h-full before:scale-x-0 before:mix-blend-difference hover:before:scale-x-100"),
                        children: [t, (0, r.jsx)("svg", {
                            className: "z-0 ml-[0.6em] mt-[0em] size-[0.55em] -translate-x-1 rotate-45 opacity-0 transition-all duration-300 [motion-reduce:transition-none] group-hover:translate-x-0 group-hover:opacity-100 motion-reduce:transition-none",
                            fill: "none",
                            viewBox: "0 0 10 10",
                            xmlns: "http://www.w3.org/2000/svg",
                            "aria-hidden": "true",
                            children: (0, r.jsx)("path", {
                                d: "M1.004 9.166 9.337.833m0 0v8.333m0-8.333H1.004",
                                stroke: "currentColor",
                                strokeWidth: "1.25",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            })
                        })]
                    })
                }
        }
    }
]);