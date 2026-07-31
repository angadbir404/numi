(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [4790], {
        4844: (e, t, i) => {
            Promise.resolve().then(i.bind(i, 98910))
        },
        13805: (e, t, i) => {
            "use strict";
            i.d(t, {
                A: () => s
            });
            let s = (0, i(73659).A)("maximize", [
                ["path", {
                    d: "M8 3H5a2 2 0 0 0-2 2v3",
                    key: "1dcmit"
                }],
                ["path", {
                    d: "M21 8V5a2 2 0 0 0-2-2h-3",
                    key: "1e4gt3"
                }],
                ["path", {
                    d: "M3 16v3a2 2 0 0 0 2 2h3",
                    key: "wsl5sc"
                }],
                ["path", {
                    d: "M16 21h3a2 2 0 0 0 2-2v-3",
                    key: "18trek"
                }]
            ])
        },
        13957: (e, t, i) => {
            "use strict";
            i.d(t, {
                aC: () => a,
                c9: () => r
            });
            let s = "https://numi-ui.com/",
                n = {
                    name: "NUMI UI",
                    tagline: "Un-common Components for shadcn/ui",
                    url: "https://numi-ui.com",
                    ogImage: "https://numi-ui.com/og-main.png",
                    description: "Brand new uncommon components for your Next.js project. Use with ease through shadcn CLI 3.0, featuring fast-growing components and collections that are easy to edit and use.",
                    keywords: ["shadcn/ui", "react components", "nextjs", "ui library", "tailwind css", "typescript", "web components", "design system"],
                    authors: [{
                        name: "Angadbir Singh",
                        url: "https://x.com/Gur__vi"
                    }],
                    creator: "Angadbir Singh",
                    publisher: "NUMI UI",
                    formatDetection: {
                        email: !1,
                        address: !1,
                        telephone: !1
                    },
                    metadataBase: new URL(s),
                    alternates: {
                        canonical: "/"
                    },
                    openGraph: {
                        type: "website",
                        locale: "en_US",
                        url: s,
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
                r = {
                    name: "Gxuri",
                    url: "https://x.com/Gur__vi",
                    twitter: "https://x.com/Gur__vi",
                    linkedin: "https://www.linkedin.com/in/gurvindersingh02/",
                    github: "https://github.com/Gurvinder-Singh02"
                },
                a = [{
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
                        url: n.links.twitter
                    }, {
                        name: "LinkedIn",
                        url: r.linkedin
                    }, {
                        name: "GitHub",
                        url: n.links.github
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
        26159: (e, t, i) => {
            "use strict";
            i.d(t, {
                F: () => a,
                cx: () => r
            });
            var s = i(935);
            let n = e => "boolean" == typeof e ? `${e}` : 0 === e ? "0" : e,
                r = s.$,
                a = (e, t) => i => {
                    var s;
                    if ((null == t ? void 0 : t.variants) == null) return r(e, null == i ? void 0 : i.class, null == i ? void 0 : i.className);
                    let {
                        variants: a,
                        defaultVariants: l
                    } = t, o = Object.keys(a).map(e => {
                        let t = null == i ? void 0 : i[e],
                            s = null == l ? void 0 : l[e];
                        if (null === t) return null;
                        let r = n(t) || n(s);
                        return a[e][r]
                    }), c = i && Object.entries(i).reduce((e, t) => {
                        let [i, s] = t;
                        return void 0 === s || (e[i] = s), e
                    }, {});
                    return r(e, o, null == t || null == (s = t.compoundVariants) ? void 0 : s.reduce((e, t) => {
                        let {
                            class: i,
                            className: s,
                            ...n
                        } = t;
                        return Object.entries(n).every(e => {
                            let [t, i] = e;
                            return Array.isArray(i) ? i.includes({ ...l,
                                ...c
                            }[t]) : ({ ...l,
                                ...c
                            })[t] === i
                        }) ? [...e, i, s] : e
                    }, []), null == i ? void 0 : i.class, null == i ? void 0 : i.className)
                }
        },
        67839: (e, t, i) => {
            "use strict";
            i.d(t, {
                A: () => s
            });
            let s = (0, i(73659).A)("minimize", [
                ["path", {
                    d: "M8 3v3a2 2 0 0 1-2 2H3",
                    key: "hohbtr"
                }],
                ["path", {
                    d: "M21 8h-3a2 2 0 0 1-2-2V3",
                    key: "5jw1f3"
                }],
                ["path", {
                    d: "M3 16h3a2 2 0 0 1 2 2v3",
                    key: "198tvr"
                }],
                ["path", {
                    d: "M16 21v-3a2 2 0 0 1 2-2h3",
                    key: "ph8mxp"
                }]
            ])
        },
        98910: (e, t, i) => {
            "use strict";
            i.d(t, {
                SiteHeaderNew: () => y
            });
            var s = i(54698),
                n = i(28548),
                r = i(67839),
                a = i(13805),
                l = i(53080),
                o = i.n(l),
                c = i(12525),
                d = i(94050),
                u = i(17496),
                m = i(35120),
                p = i(60864),
                h = i(20229),
                x = i(82440),
                f = i(13957),
                g = i(47788);
            let v = [{
                    name: "How to use",
                    href: "/docs/quick-start",
                    description: "[Use docs]"
                }, {
                    name: "Components",
                    href: "/components",
                    description: "[All components]"
                }, {
                    name: "Get Support",
                    href: "mailto:hello@numi-ui.com",
                    description: "[hello@numi-ui.com]"
                }, {
                    name: "Founder",
                    href: f.c9.url,
                    description: "[gxuri]"
                }, {
                    name: "Account",
                    href: "/user",
                    description: "[Account]"
                }],
                y = () => {
                    var e;
                    let [t, i] = (0, d.useState)(!1), l = (0, d.useRef)(null), f = (0, m.Jd)(), {
                        logout: y
                    } = (0, m.kH)(), k = (0, c.useRouter)();
                    (0, u.Wr)(l, () => {
                        t && i(!1)
                    });
                    let b = async () => {
                        f ? (await p.N.auth.signOut(), y()) : k.push("/login"), i(!1)
                    };
                    return (0, s.jsx)(s.Fragment, {
                        children: (0, s.jsx)(n.P.div, {
                            initial: !1,
                            animate: {
                                height: t ? "100vh" : "63px"
                            },
                            transition: {
                                duration: .3
                            },
                            className: "fixed left-1/2 top-0 z-[90] flex w-screen -translate-x-1/2 justify-center overflow-hidden md:w-full md:max-w-3xl",
                            children: (0, s.jsxs)(n.P.div, {
                                ref: l,
                                initial: !1,
                                animate: {
                                    gap: t ? "8px" : "3px"
                                },
                                className: "absolute flex h-[100dvh] w-full flex-col gap-px px-3 py-2",
                                children: [(0, s.jsxs)("nav", {
                                    className: "bg-muted shadow-glass border-muted2 flex w-full items-center justify-between rounded-2xl border px-5 py-2.5 pr-2.5 backdrop-blur-md",
                                    children: [(0, s.jsxs)("div", {
                                        className: "fc gap-2 py-1 text-sm font-semibold",
                                        children: [(0, s.jsx)("img", {
                                            src: (0, h.r)("/logos/logo.svg"),
                                            alt: "Logo",
                                            className: "size-6"
                                        }), (0, s.jsx)(o(), {
                                            href: "/",
                                            children: "NUMI"
                                        })]
                                    }), (0, s.jsxs)("div", {
                                        className: "fc gap-4 text-[13px]",
                                        children: [(0, s.jsxs)("div", {
                                            className: "flex gap-2",
                                            children: [(0, s.jsx)("div", {
                                                className: "bg-muted4 flex size-8 items-center justify-center rounded-[12px]",
                                                children: (0, s.jsx)(x.CommandButton, {})
                                            }), (0, s.jsx)("div", {
                                                className: "bg-muted4 flex size-8 items-center justify-center rounded-[12px]",
                                                children: t ? (0, s.jsx)(g.A, {
                                                    title: "Hide Menu",
                                                    className: "fc size-full",
                                                    children: (0, s.jsx)("span", {
                                                        className: "fc ac size-full cursor-pointer transition-all ease-in-out active:scale-95",
                                                        onClick: () => i(!1),
                                                        children: (0, s.jsx)(r.A, {
                                                            className: "size-4"
                                                        })
                                                    })
                                                }) : (0, s.jsx)(g.A, {
                                                    title: "Show Menu ",
                                                    className: "fc size-full",
                                                    children: (0, s.jsx)("span", {
                                                        className: "fc ac size-full cursor-pointer transition-all ease-in-out active:scale-95",
                                                        onClick: () => i(!0),
                                                        children: (0, s.jsx)(a.A, {
                                                            className: "size-4"
                                                        })
                                                    })
                                                })
                                            })]
                                        })]
                                    })]
                                }), (0, s.jsxs)("ul", {
                                    className: "bg-muted/80 flex w-full flex-1 flex-col items-center justify-center gap-1.5 rounded-2xl px-7 py-3 backdrop-blur-sm",
                                    children: [v.map((e, t) => (0, s.jsx)("li", {
                                        className: "relative flex cursor-pointer flex-col items-center overflow-visible",
                                        children: (0, s.jsxs)(o(), {
                                            tabIndex: -1,
                                            href: e.href,
                                            onClick: () => i(!1),
                                            className: "group relative flex items-start",
                                            children: [(0, s.jsx)("span", {
                                                className: "font text-4xl font-extrabold uppercase leading-[0.8] tracking-[-0.03em] transition-colors hover:opacity-50 lg:text-5xl",
                                                children: e.name
                                            }), (0, s.jsx)("span", {
                                                className: "absolute -right-1 translate-x-full text-xs leading-[0.9] tracking-tighter opacity-0 group-hover:opacity-50 lg:text-sm",
                                                children: e.description
                                            })]
                                        })
                                    }, t)), (0, s.jsx)("li", {
                                        className: "relative flex cursor-pointer flex-col items-center overflow-visible",
                                        children: (0, s.jsxs)("button", {
                                            tabIndex: -1,
                                            onClick: b,
                                            className: "group relative flex items-start hover:opacity-50",
                                            children: [(0, s.jsx)("span", {
                                                className: "text-4xl font-extrabold uppercase leading-[0.8] tracking-[-0.03em] transition-colors lg:text-5xl",
                                                children: f ? "Logout" : "Login"
                                            }), (0, s.jsx)("span", {
                                                className: "absolute -right-1 translate-x-full text-xs leading-[0.9] tracking-tighter opacity-0 group-hover:opacity-50 lg:text-sm",
                                                children: f ? f.email : "Login"
                                            })]
                                        })
                                    })]
                                }), (0, s.jsxs)("div", {
                                    className: "bg-muted/80 flex w-full items-center justify-between rounded-2xl p-4 text-sm uppercase tracking-tight backdrop-blur-sm",
                                    children: [(0, s.jsx)(o(), {
                                        tabIndex: -1,
                                        className: "opacity-50 hover:opacity-100",
                                        href: "/docs/privacy-policy",
                                        children: "Privacy Policy"
                                    }), (0, s.jsx)(o(), {
                                        tabIndex: -1,
                                        className: "opacity-50 hover:opacity-100",
                                        href: "/docs/terms-of-service",
                                        children: "Terms of Service"
                                    })]
                                }), (0, s.jsxs)("div", {
                                    className: "bg-muted/80 flex w-full items-center justify-between rounded-2xl p-4 text-sm tracking-tight backdrop-blur-sm",
                                    children: [(0, s.jsx)("span", {
                                        className: "",
                                        children: (null == f || null == (e = f.membership_type) ? void 0 : e.toUpperCase()) || "FREE"
                                    }), (0, s.jsx)("span", {
                                        className: "uppercase opacity-60 hover:opacity-100",
                                        children: (null == f ? void 0 : f.email) || "Not logged in"
                                    })]
                                })]
                            })
                        })
                    })
                }
        }
    },
    e => {
        e.O(0, [332, 4845, 5743, 3080, 8548, 744, 6868, 4280, 7751, 8569, 7043, 7496, 6533, 2746, 2440, 6435, 1490, 7358], () => e(e.s = 4844)), _N_E = e.O()
    }
]);