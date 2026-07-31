(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [6108], {
        56039: (e, s, t) => {
            "use strict";
            t.d(s, {
                z: () => n
            });
            var a = t(54698),
                i = t(26159);
            t(94050);
            var l = t(34609),
                r = t.n(l);

            function n(e) {
                let {
                    stop: s,
                    blur: t,
                    side: l = "top",
                    className: n,
                    background: o,
                    style: c,
                    ref: d,
                    debug: p
                } = e;
                return (0, a.jsx)("div", {
                    ref: d,
                    "aria-hidden": !0,
                    className: (0, i.cx)(r().root, n),
                    "data-side": l,
                    style: {
                        "--stop": s,
                        "--blur": t,
                        "--background": o,
                        ...p && {
                            outline: "2px solid var(--color-orange)"
                        },
                        ...c
                    }
                })
            }
        },
        78591: (e, s, t) => {
            "use strict";
            t.r(s), t.d(s, {
                default: () => q
            });
            var a = t(54698),
                i = t(593),
                l = t(28548),
                r = t(37667),
                n = t(13157),
                o = t(91454),
                c = t(23902),
                d = t(53080),
                p = t.n(d),
                m = t(94050),
                x = t(35120),
                u = t(20229),
                h = t(56039),
                f = t(37754),
                g = t(13957);
            let j = () => (0, a.jsx)("footer", {
                className: "fc w-full max-w-3xl px-5",
                children: (0, a.jsxs)("div", {
                    className: "border-foreground/10 flex w-full flex-col justify-between gap-10 border-t py-[50px] md:flex-row",
                    children: [(0, a.jsxs)("div", {
                        className: "",
                        children: [(0, a.jsxs)("div", {
                            className: "font-alphalyrae flex gap-2 py-1 text-sm font-bold",
                            children: [(0, a.jsx)("img", {
                                src: (0, u.r)("/logos/logo.svg"),
                                alt: "Logo",
                                className: "size-6"
                            }), (0, a.jsx)(p(), {
                                href: "/",
                                children: "NUMI-UI PRO"
                            })]
                        }), (0, a.jsx)("p", {
                            className: "mt-2 text-xs opacity-40",
                            children: "\xa92025 numi-ui.com"
                        })]
                    }), (0, a.jsxs)("div", {
                        className: "flex justify-between md:gap-24",
                        children: [(0, a.jsxs)("ul", {
                            children: [(0, a.jsx)("li", {
                                className: "mb-2 text-sm font-semibold uppercase",
                                children: g.aC[0].title
                            }), g.aC[0].links.map(e => (0, a.jsx)("li", {
                                className: "cursor-pointer py-px text-xs opacity-40 hover:opacity-70 md:text-[13px]",
                                children: (0, a.jsx)(p(), {
                                    href: e.url,
                                    children: e.name
                                })
                            }, e.name))]
                        }), (0, a.jsxs)("ul", {
                            children: [(0, a.jsx)("li", {
                                className: "mb-2 text-sm font-semibold uppercase",
                                children: g.aC[1].title
                            }), g.aC[1].links.map(e => (0, a.jsx)("li", {
                                className: "cursor-pointer py-px text-xs opacity-40 hover:opacity-70 md:text-[13px]",
                                children: (0, a.jsx)(p(), {
                                    href: e.url,
                                    target: "_blank",
                                    children: e.name
                                })
                            }, e.name))]
                        }), (0, a.jsxs)("ul", {
                            children: [(0, a.jsx)("li", {
                                className: "mb-2 text-sm font-semibold uppercase",
                                children: g.aC[2].title
                            }), g.aC[2].links.map(e => (0, a.jsx)("li", {
                                className: "cursor-pointer py-px text-xs opacity-40 hover:opacity-70 md:text-[13px]",
                                children: (0, a.jsx)(p(), {
                                    href: e.url,
                                    target: "_blank",
                                    children: e.name
                                })
                            }, e.name))]
                        })]
                    })]
                })
            });
            var y = t(63560),
                v = t(64249),
                N = t(33495),
                b = t(54813);
            let w = [{
                id: "1",
                title: "What is NUMI-UI?",
                content: (0, a.jsx)("p", {
                    className: "faq",
                    children: "NUMI-UI is a recreated collection of the best components from top designers and developers. Each component is carefully crafted to recreate the finest minds and their building approaches, ensuring exceptional quality and design excellence."
                })
            }, {
                id: "2",
                title: "How do I get access?",
                content: (0, a.jsx)("p", {
                    className: "faq",
                    children: "Free components are available on the website. Paid components are available through a paid membership. Once you join, you'll get instant access to all components, updates, and upcoming collections—plus detailed documentation to get started fast."
                })
            }, {
                id: "3",
                title: "What are 'collections'?",
                content: (0, a.jsx)("p", {
                    className: "faq",
                    children: "Collections are curated sets of components built for specific use-cases."
                })
            }, {
                id: "4",
                title: "Who is behind NUMI-UI?",
                content: (0, a.jsxs)("p", {
                    className: "faq relative flex flex-wrap gap-1",
                    children: ["NUMI-UI is built by a solo developer/designer", (0, a.jsx)(b.Link001, {
                        href: g.c9.url,
                        children: "gxuri"
                    })]
                })
            }, {
                id: "5",
                title: "How many components are there?",
                content: (0, a.jsx)("p", {
                    className: "faq",
                    children: "At launch, NUMI-UI includes 70+ components across multiple categories. New components and collections are added regularly—your membership includes all future updates."
                })
            }, {
                id: "6",
                title: "Can I use it in client or commercial projects?",
                content: (0, a.jsx)("p", {
                    className: "faq",
                    children: "For personal projects, you have unlimited usage freedom. For commercial projects, you can use the components but with some limitations - learn the logic behind each component and integrate it as part of your design system rather than using them as-is. Don't resell or redistribute the components directly."
                })
            }, {
                id: "7",
                title: "What frameworks are supported?",
                content: (0, a.jsx)("p", {
                    className: "faq",
                    children: "NUMI-UI is built with React and Tailwind CSS. It works seamlessly with frameworks like Next.js, and is optimized for server components and motion libraries like Framer Motion."
                })
            }, {
                id: "8",
                title: "Will there be updates or support?",
                content: (0, a.jsx)("p", {
                    className: "faq",
                    children: "Yes. New components, fixes, and improvements roll out regularly. As a member, you'll also get early access to beta features and priority support for questions or feedback."
                })
            }];
            p();
            let k = y.bL,
                I = m.forwardRef((e, s) => {
                    let {
                        className: t,
                        ...i
                    } = e;
                    return (0, a.jsx)(y.q7, {
                        ref: s,
                        className: (0, u.cn)(t),
                        ...i
                    })
                });
            I.displayName = "AccordionItem", m.forwardRef((e, s) => {
                let {
                    className: t,
                    children: i,
                    ...l
                } = e;
                return (0, a.jsx)(y.Y9, {
                    className: "flex",
                    children: (0, a.jsxs)(y.l9, {
                        ref: s,
                        className: (0, u.cn)("flex flex-1 items-center justify-between py-4 text-left font-semibold transition-all hover:underline [&[data-state=open]>svg]:rotate-180", t),
                        ...l,
                        children: [i, (0, a.jsx)(v.A, {
                            width: 16,
                            height: 16,
                            strokeWidth: 2,
                            className: "shrink-0 opacity-60 transition-transform duration-200",
                            "aria-hidden": "true"
                        })]
                    })
                })
            }).displayName = y.l9.displayName;
            let C = m.forwardRef((e, s) => {
                let {
                    className: t,
                    children: i,
                    ...l
                } = e;
                return (0, a.jsx)(y.UC, {
                    ref: s,
                    className: "data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm transition-all",
                    ...l,
                    children: (0, a.jsx)("div", {
                        className: (0, u.cn)("pt-0", t),
                        children: i
                    })
                })
            });

            function A(e) {
                let {
                    className: s
                } = e;
                return (0, a.jsx)("div", {
                    className: (0, u.cn)("z-20 mx-auto w-full rounded-[55px]", s),
                    children: (0, a.jsx)(k, {
                        collapsible: !0,
                        type: "single",
                        className: "fcc w-full gap-2 px-5",
                        children: w.map(e => (0, a.jsxs)(I, {
                            value: e.id,
                            className: "bg-muted m-0 w-full cursor-pointer rounded-2xl",
                            children: [(0, a.jsx)(y.Y9, {
                                className: "flex cursor-pointer",
                                children: (0, a.jsxs)(y.l9, {
                                    className: "md:text-md flex flex-1 cursor-pointer justify-between px-[15px] py-[15px] text-left text-sm font-medium opacity-70 transition-all md:py-[18px] [&>svg>path:last-child]:origin-center [&>svg>path:last-child]:transition-all [&>svg>path:last-child]:duration-200 [&[data-state=open]>svg>path:last-child]:rotate-90 [&[data-state=open]>svg>path:last-child]:opacity-0 [&[data-state=open]>svg]:rotate-180",
                                    children: [e.title, (0, a.jsx)(N.A, {
                                        strokeWidth: 2,
                                        opacity: .2,
                                        stroke: "currentColor",
                                        className: "size-[18px] shrink-0 cursor-pointer transition-transform duration-200 sm:size-[22px]"
                                    })]
                                })
                            }), (0, a.jsx)(C, {
                                className: "cursor-pointer px-[15px] pb-[18px] text-sm opacity-25",
                                children: e.content
                            })]
                        }, e.id))
                    })
                })
            }
            C.displayName = y.UC.displayName;
            var z = t(24614),
                P = t(82746),
                E = t(12516);
            let q = () => {
                let [e, s] = (0, m.useState)(!1), t = (0, x.XI)(), d = (0, x.Jd)(), g = t && (null == d ? void 0 : d.membership_type) === "pro", y = P.T8.length, v = (0, i.s)(), N = (0, i.s)(), b = (0, i.s)(), w = (0, i.s)(), k = (0, i.s)(), I = async () => {
                    e || (s(!0), await v.start({
                        rotateY: 360,
                        transition: {
                            duration: 1,
                            ease: "easeInOut"
                        }
                    }), s(!1), v.set({
                        rotateY: 0
                    }))
                }, C = async () => {
                    await N.start({
                        rotate: [0, 360],
                        transition: {
                            duration: .6,
                            ease: "easeInOut"
                        }
                    })
                }, q = async () => {
                    await b.start({
                        rotateY: [0, 360],
                        transition: {
                            duration: .7,
                            ease: "easeInOut"
                        }
                    })
                }, O = async () => {
                    await w.start({
                        pathLength: [1, 0, 1],
                        transition: {
                            duration: 1,
                            ease: "easeInOut"
                        }
                    })
                }, S = async () => {
                    await k.start({
                        y: [0, -2, 0],
                        scale: [1, 1.01, 1],
                        transition: {
                            duration: .6,
                            ease: "easeInOut"
                        }
                    })
                }, U = {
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
                };
                return (0, a.jsxs)("main", {
                    className: "fcc w-screen overflow-hidden",
                    children: [(0, a.jsx)("div", {
                        className: "pointer-events-none fixed top-0 z-20 h-60 w-full",
                        children: (0, a.jsx)(h.z, {
                            background: "var(--color-background)",
                            className: "fixed top-0 z-20 h-60 w-full",
                            side: "top",
                            blur: "6px",
                            stop: "25%"
                        })
                    }), (0, a.jsxs)("div", {
                        style: {
                            background: "radial-gradient(50% 89% at 50% 100%, #ffffff21, #ababab00)"
                        },
                        className: "pb-15 mt-38 mx-auto flex w-full flex-col gap-[50px] px-5 md:mt-0 md:min-h-screen md:justify-end md:px-10 lg:mb-[50px]",
                        children: [(0, a.jsxs)(l.P.div, {
                            onMouseEnter: I,
                            animate: v,
                            whileInView: {
                                rotateY: 360
                            },
                            initial: {
                                rotateY: 0
                            },
                            transition: {
                                duration: 1,
                                ease: "easeInOut"
                            },
                            className: "fc lg:z-19 relative mx-auto w-fit scale-100 cursor-pointer",
                            children: [(0, a.jsx)(z.FI.Badge, {
                                className: "opacity-50"
                            }), (0, a.jsx)("img", {
                                src: (0, u.r)("/logos/logo.svg"),
                                alt: "the-numi-ui-logo",
                                className: "r absolute mb-1",
                                width: 52,
                                height: 52
                            })]
                        }), (0, a.jsxs)("div", {
                            className: "fcc gap-[30px] text-center",
                            children: [(0, a.jsx)(l.P.h1, {
                                className: "text-[34px] font-medium leading-[35px] tracking-tight md:text-[52px] md:leading-[52px] md:tracking-tighter",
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
                                children: g ? ["Woohoo!", "You're officially a pro!", "Explore everything "].map((e, s) => (0, a.jsx)(l.P.div, {
                                    variants: U,
                                    className: "block",
                                    children: e.split(" ").map((e, s) => (0, a.jsx)(l.P.span, {
                                        variants: U,
                                        className: "mr-2 inline-block",
                                        children: e
                                    }, s))
                                }, s)) : ["Level up your", " startup with exclusive ", " components"].map((e, s) => (0, a.jsx)(l.P.div, {
                                    variants: U,
                                    className: "block",
                                    children: e.split(" ").map((e, s) => (0, a.jsx)(l.P.span, {
                                        variants: U,
                                        className: "mr-2 inline-block",
                                        children: e
                                    }, s))
                                }, s))
                            }), (0, a.jsxs)("div", {
                                className: "flex items-center gap-2",
                                children: [!g && (0, a.jsx)("button", {
                                    onClick: () => {
                                        var e;
                                        null == (e = document.getElementById("pricing")) || e.scrollIntoView({
                                            behavior: "smooth"
                                        })
                                    },
                                    className: "fc ab bg-foreground text-background group flex w-fit items-center gap-2 self-end rounded-xl px-3 py-2 text-[13px] font-medium transition-all ease-in-out hover:opacity-60",
                                    children: "Get Instant Access"
                                }), (0, a.jsxs)(p(), {
                                    href: "/components",
                                    className: "group flex cursor-pointer items-center gap-1 pl-1 text-[13px] font-semibold opacity-70 hover:opacity-40",
                                    children: [" ", g ? "Explore Premium Components" : "View All Collections", (0, a.jsx)("span", {
                                        className: "group-hover:scale-99 transition-all ease-in-out group-hover:translate-x-[3px]",
                                        children: (0, a.jsx)(r.A, {
                                            className: "size-3.5"
                                        })
                                    })]
                                })]
                            }), (0, a.jsxs)("ul", {
                                className: "relative mt-[100px] flex flex-wrap items-center justify-center gap-5 md:gap-7",
                                children: [(0, a.jsxs)("li", {
                                    className: "fc cursor-help gap-2 text-xs font-medium",
                                    onMouseEnter: C,
                                    children: [(0, a.jsx)(l.P.div, {
                                        animate: N,
                                        children: (0, a.jsx)(n.A, {
                                            className: "size-4"
                                        })
                                    }), y, "+ Premium Components"]
                                }), (0, a.jsxs)("li", {
                                    className: "fc cursor-help gap-2 text-xs font-medium",
                                    onMouseEnter: q,
                                    children: [(0, a.jsx)(l.P.div, {
                                        animate: b,
                                        children: (0, a.jsx)(o.A, {
                                            className: "size-4"
                                        })
                                    }), "Source Code Access"]
                                }), (0, a.jsxs)("li", {
                                    className: "fc cursor-help gap-2 text-xs font-medium",
                                    onMouseEnter: O,
                                    children: [(0, a.jsx)("svg", {
                                        xmlns: "http://www.w3.org/2000/svg",
                                        width: "24",
                                        height: "24",
                                        viewBox: "0 0 24 24",
                                        className: "size-4",
                                        fill: "none",
                                        stroke: "currentColor",
                                        strokeWidth: "2",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        children: (0, a.jsx)(l.P.path, {
                                            animate: w,
                                            d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"
                                        })
                                    }), "Advanced Animations"]
                                }), (0, a.jsxs)("li", {
                                    className: "fc cursor-help gap-2 text-xs font-medium",
                                    onMouseEnter: S,
                                    children: [(0, a.jsx)(l.P.div, {
                                        animate: k,
                                        children: (0, a.jsx)(c.A, {
                                            className: "size-4"
                                        })
                                    }), "Lifetime Updates"]
                                })]
                            })]
                        })]
                    }), (0, a.jsx)("div", {
                        id: "pricing",
                        className: "w-full py-[100px]",
                        children: (0, a.jsx)(E.default, {})
                    }), (0, a.jsxs)("div", {
                        className: "mx-auto w-full max-w-2xl py-[100px] md:py-[150px]",
                        children: [(0, a.jsxs)("div", {
                            className: "fcc gap-[16px]",
                            children: [(0, a.jsx)(f.E, {
                                title: "FAQ"
                            }), (0, a.jsx)(f.Heading, {
                                title: "Frequently Asked Questions"
                            })]
                        }), (0, a.jsx)("div", {
                            className: "mt-[34px]",
                            children: (0, a.jsx)(A, {})
                        }), (0, a.jsxs)("div", {
                            className: "mt-[20px] flex cursor-pointer items-center justify-center gap-1 text-xs transition-all ease-in-out md:flex-row md:text-sm",
                            children: [(0, a.jsx)("p", {
                                className: "text-center text-xs opacity-30 md:text-sm",
                                children: "Still have questions? email at"
                            }), (0, a.jsx)("a", {
                                href: "mailto:hello@numi-ui.com",
                                className: "flex cursor-help items-center gap-1 pl-1 font-medium text-[#05D4F9] opacity-70 hover:opacity-40",
                                children: "hello@numi-ui.com"
                            })]
                        })]
                    }), (0, a.jsx)(j, {})]
                })
            }
        },
        92435: (e, s, t) => {
            Promise.resolve().then(t.bind(t, 78591))
        }
    },
    e => {
        e.O(0, [332, 4845, 3080, 8548, 6868, 7751, 221, 870, 2746, 4614, 4813, 6435, 1490, 7358], () => e(e.s = 92435)), _N_E = e.O()
    }
]);