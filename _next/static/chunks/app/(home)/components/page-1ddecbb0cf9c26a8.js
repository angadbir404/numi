(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9810], {
        20229: (e, t, s) => {
            "use strict";
            s.d(t, {
                cn: () => l,
                r: () => i
            });
            var a = s(935),
                n = s(19915);

            function l() {
                for (var e = arguments.length, t = Array(e), s = 0; s < e; s++) t[s] = arguments[s];
                return (0, n.QP)((0, a.$)(t))
            }
            let i = e => {
                let t = e.startsWith("/") ? e.slice(1) : e;
                return "/".concat(t)
            }
        },
        34609: e => {
            e.exports = {
                root: "fade_root__Q9um4"
            }
        },
        47788: (e, t, s) => {
            "use strict";
            s.d(t, {
                A: () => d
            });
            var a = s(54698),
                n = s(8681),
                l = s(52867),
                i = s(14805),
                r = s(42126),
                o = s(50575),
                c = s(84541);

            function d(e) {
                let {
                    title: t,
                    children: s,
                    side: d = "bottom",
                    className: p,
                    sideOffset: x = 15
                } = e;
                return (0, a.jsxs)(n.TooltipRoot, {
                    children: [(0, a.jsxs)(l.TooltipTrigger, {
                        className: p,
                        children: [s, (0, a.jsx)("span", {
                            className: "sr-only",
                            children: t
                        })]
                    }), (0, a.jsx)(i.TooltipPortal, {
                        children: (0, a.jsx)(r.TooltipPositioner, {
                            sideOffset: x,
                            side: d,
                            className: "z-99 pointer-events-none",
                            children: (0, a.jsxs)(o.TooltipPopup, {
                                className: "bg-muted outline-muted3 flex origin-[var(--transform-origin)] flex-col rounded-md px-2 py-1 text-sm shadow-lg outline-1 transition-[transform,scale,opacity] data-[ending-style]:scale-90 data-[starting-style]:scale-90 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 data-[instant]:duration-0 dark:shadow-none dark:-outline-offset-1",
                                children: [(0, a.jsx)(c.TooltipArrow, {
                                    className: "data-[side=bottom]:top-[-8px] data-[side=left]:right-[-13px] data-[side=right]:left-[-13px] data-[side=top]:bottom-[-8px] data-[side=left]:rotate-90 data-[side=right]:-rotate-90 data-[side=top]:rotate-180",
                                    children: (0, a.jsx)(u, {})
                                }), t]
                            })
                        })
                    })]
                })
            }

            function u(e) {
                return (0, a.jsxs)("svg", {
                    width: "20",
                    height: "10",
                    viewBox: "0 0 20 10",
                    fill: "none",
                    ...e,
                    children: [(0, a.jsx)("path", {
                        d: "M9.66437 2.60207L4.80758 6.97318C4.07308 7.63423 3.11989 8 2.13172 8H0V10H20V8H18.5349C17.5468 8 16.5936 7.63423 15.8591 6.97318L11.0023 2.60207C10.622 2.2598 10.0447 2.25979 9.66437 2.60207Z",
                        className: "fill-muted"
                    }), (0, a.jsx)("path", {
                        d: "M8.99542 1.85876C9.75604 1.17425 10.9106 1.17422 11.6713 1.85878L16.5281 6.22989C17.0789 6.72568 17.7938 7.00001 18.5349 7.00001L15.89 7L11.0023 2.60207C10.622 2.2598 10.0447 2.2598 9.66436 2.60207L4.77734 7L2.13171 7.00001C2.87284 7.00001 3.58774 6.72568 4.13861 6.22989L8.99542 1.85876Z",
                        className: "fill-muted"
                    }), (0, a.jsx)("path", {
                        d: "M10.3333 3.34539L5.47654 7.71648C4.55842 8.54279 3.36693 9 2.13172 9H0V8H2.13172C3.11989 8 4.07308 7.63423 4.80758 6.97318L9.66437 2.60207C10.0447 2.25979 10.622 2.2598 11.0023 2.60207L15.8591 6.97318C16.5936 7.63423 17.5468 8 18.5349 8H20V9H18.5349C17.2998 9 16.1083 8.54278 15.1901 7.71648L10.3333 3.34539Z",
                        className: "fill-muted3"
                    })]
                })
            }
            s(94050)
        },
        56039: (e, t, s) => {
            "use strict";
            s.d(t, {
                z: () => r
            });
            var a = s(54698),
                n = s(26159);
            s(94050);
            var l = s(34609),
                i = s.n(l);

            function r(e) {
                let {
                    stop: t,
                    blur: s,
                    side: l = "top",
                    className: r,
                    background: o,
                    style: c,
                    ref: d,
                    debug: u
                } = e;
                return (0, a.jsx)("div", {
                    ref: d,
                    "aria-hidden": !0,
                    className: (0, n.cx)(i().root, r),
                    "data-side": l,
                    style: {
                        "--stop": t,
                        "--blur": s,
                        "--background": o,
                        ...u && {
                            outline: "2px solid var(--color-orange)"
                        },
                        ...c
                    }
                })
            }
        },
        57986: (e, t, s) => {
            "use strict";
            s.r(t), s.d(t, {
                CopyButton: () => o
            });
            var a = s(54698),
                n = s(97162),
                l = s(28548),
                i = s(94050),
                r = s(20229);
            let o = e => {
                let {
                    text: t,
                    className: s
                } = e, [o, c] = (0, i.useState)(!1), d = async () => {
                    await navigator.clipboard.writeText(t), c(!0), setTimeout(() => c(!1), 1e3)
                };
                return (0, a.jsx)("span", {
                    onClick: d,
                    className: (0, r.cn)("flex size-full cursor-pointer items-center justify-center", s),
                    children: (0, a.jsx)(n.N, {
                        mode: "wait",
                        initial: !1,
                        children: o ? (0, a.jsx)(l.P.svg, {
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
                            children: (0, a.jsx)(l.P.path, {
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
                        }, "copied") : (0, a.jsxs)(l.P.svg, {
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
                            children: [(0, a.jsx)("rect", {
                                width: "14",
                                height: "14",
                                x: "8",
                                y: "8",
                                rx: "2",
                                ry: "2"
                            }), (0, a.jsx)("path", {
                                d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"
                            })]
                        }, "copy")
                    })
                })
            }
        },
        92205: (e, t, s) => {
            "use strict";
            s.d(t, {
                N: () => x
            });
            var a = s(54698),
                n = s(97162),
                l = s(28548),
                i = s(33495),
                r = s(37667),
                o = s(53080),
                c = s.n(o),
                d = s(94050),
                u = s(97239),
                p = s(57986);

            function x(e) {
                let {
                    comp: t,
                    isOpen: s,
                    paid: o,
                    setIsOpen: x
                } = e;
                return (0, d.useEffect)(() => {
                    function e(e) {
                        "Escape" === e.key && x(!1)
                    }
                    if (s) return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e)
                }, [s, x]), (0, a.jsx)(n.N, {
                    children: s && (0, a.jsxs)("div", {
                        className: "fc fixed inset-0 z-[90] flex h-screen w-screen items-center justify-center px-6",
                        style: {
                            perspective: 1e3
                        },
                        children: [(0, a.jsx)(l.P.div, {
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
                                e.stopPropagation(), x(!1)
                            },
                            className: "absolute inset-0 z-[91] size-full bg-black/70"
                        }, "modalbg"), (0, a.jsxs)(l.P.div, {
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
                            children: [(0, a.jsxs)("div", {
                                className: "flex items-center justify-between",
                                children: [(0, a.jsx)("div", {
                                    className: "fc gap-2",
                                    children: (0, a.jsx)("img", {
                                        src: "/logos/logo.svg",
                                        alt: "Logo",
                                        className: "h-10 w-10"
                                    })
                                }), (0, a.jsx)("button", {
                                    onClick: e => {
                                        e.stopPropagation(), x(!1)
                                    },
                                    children: (0, a.jsx)(i.A, {
                                        className: "size-6 rotate-45 transition hover:opacity-50"
                                    })
                                })]
                            }), (0, a.jsxs)("div", {
                                className: "flex flex-col gap-[20px]",
                                children: [(0, a.jsxs)("div", {
                                    className: "flex flex-col gap-[6px]",
                                    children: [(0, a.jsx)("div", {
                                        className: "flex items-center",
                                        children: (0, a.jsxs)("h3", {
                                            className: "text-lg font-medium capitalize leading-[22px] tracking-tight",
                                            children: [t.name, o && (0, a.jsx)("span", {
                                                className: "ml-2 rounded-md bg-sky-500/5 px-2 py-1 text-xs font-normal tracking-wide text-sky-500",
                                                children: "premium"
                                            })]
                                        })
                                    }), (0, a.jsx)("p", {
                                        className: "max-w-sm text-[15px] leading-[21px] opacity-50",
                                        children: t.desc
                                    })]
                                }), (0, a.jsxs)("div", {
                                    className: "flex flex-col gap-[10px]",
                                    children: [(0, a.jsx)("div", {
                                        className: "bg-muted border-muted relative rounded-3xl border p-2",
                                        children: (0, a.jsx)("video", {
                                            src: t.video_url,
                                            autoPlay: !0,
                                            playsInline: !0,
                                            muted: !0,
                                            loop: !0,
                                            className: "h-[280px] w-full rounded-3xl object-cover"
                                        })
                                    }), (0, a.jsx)("div", {
                                        className: "bg-muted relative rounded-xl p-5",
                                        children: o ? (0, a.jsx)("span", {
                                            className: "font-mono text-xs opacity-60",
                                            children: "[ Pro Component ] -- cli not availble"
                                        }) : (0, a.jsxs)(a.Fragment, {
                                            children: [(0, a.jsx)(u.A, {
                                                code: "https://numi-ui.com/registry/".concat(t.id, ".json")
                                            }), (0, a.jsx)("span", {
                                                className: "absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer opacity-40",
                                                children: (0, a.jsx)(p.CopyButton, {
                                                    text: "https://numi-ui.com/registry/".concat(t.id, ".json")
                                                })
                                            })]
                                        })
                                    })]
                                }), (0, a.jsx)(c(), {
                                    href: "/v1/".concat(t.id),
                                    className: "fc group flex w-full cursor-pointer items-center gap-1 text-sm transition-all ease-in-out",
                                    children: (0, a.jsxs)("span", {
                                        className: "flex items-center gap-1 pl-1 font-semibold hover:opacity-40",
                                        children: ["Preview component", (0, a.jsx)("span", {
                                            className: "group-hover:scale-99 transition-all ease-in-out group-hover:translate-x-[3px]",
                                            children: (0, a.jsx)(r.A, {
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
        94624: (e, t, s) => {
            "use strict";
            s.r(t), s.d(t, {
                default: () => L
            });
            var a = s(54698),
                n = s(12525),
                l = s(94050),
                i = s(20229),
                r = s(56039),
                o = s(28548),
                c = s(12259),
                d = s(78522),
                u = s(91454),
                p = s(33495),
                x = s(24614);
            let m = e => {
                    let {
                        className: t
                    } = e, s = (0, n.useRouter)(), r = (0, n.useSearchParams)(), [m, h] = (0, l.useState)(""), [f, g] = (0, l.useState)(null), [j, v] = (0, l.useState)(null);
                    (0, l.useEffect)(() => {
                        let e = r.get("search") || "",
                            t = r.get("sort"),
                            s = r.get("source");
                        h(e), g(t), v(s)
                    }, [r]);
                    let w = (0, l.useCallback)(e => {
                            let t = new URLSearchParams(r.toString());
                            Object.entries(e).forEach(e => {
                                let [s, a] = e;
                                null === a || "" === a ? t.delete(s) : t.set(s, a)
                            });
                            let a = t.toString(),
                                n = a ? "?".concat(a) : window.location.pathname;
                            s.push(n, {
                                scroll: !1
                            })
                        }, [s, r]),
                        y = e => {
                            let t = f === e ? null : e;
                            g(t), w({
                                sort: t
                            })
                        },
                        b = e => {
                            let t = j === e ? null : e;
                            v(t), w({
                                source: t
                            })
                        },
                        [N, k] = (0, l.useState)(!1);
                    return (0, a.jsxs)("div", {
                        className: (0, i.cn)("fc w-full flex-wrap gap-2", t),
                        children: [(0, a.jsxs)("div", {
                            className: "bg-muted shadow-glass flex h-[45px] w-full items-center justify-start gap-2 rounded-[13px] px-4 py-2 md:w-fit",
                            children: [(0, a.jsx)(c.A, {
                                className: "size-4 shrink-0"
                            }), (0, a.jsx)(o.P.input, {
                                initial: !1,
                                animate: {
                                    width: N ? 230 : "100%"
                                },
                                type: "text",
                                autoFocus: !0,
                                placeholder: "Search",
                                className: "text-foreground placeholder:text-foreground/50 w-full border-none bg-transparent text-sm outline-none",
                                value: m,
                                onChange: e => {
                                    let t = e.target.value;
                                    h(t), w({
                                        search: t || null
                                    })
                                },
                                onFocus: () => k(!0),
                                onBlur: () => k(!1)
                            })]
                        }), (0, a.jsxs)("div", {
                            className: "flex h-[45px] w-full justify-between gap-2 md:w-fit",
                            children: [(0, a.jsxs)("div", {
                                className: "fc bg-muted shadow-glass h-full w-full rounded-[13px] py-2 pl-4 pr-2 md:w-fit",
                                children: [(0, a.jsxs)("div", {
                                    className: "fc gap-2 pr-2",
                                    children: [(0, a.jsx)(d.A, {
                                        className: "size-4"
                                    }), (0, a.jsx)("p", {
                                        children: "Sort"
                                    })]
                                }), (0, a.jsx)("button", {
                                    onPointerDown: () => y("ascending"),
                                    className: (0, i.cn)("fc hover:bg-foreground/4 h-full rounded-lg px-2 transition-opacity", "ascending" === f ? "text-foreground" : "text-foreground/20"),
                                    children: (0, a.jsx)(x.FI.ArrowIcon, {})
                                }), (0, a.jsx)("button", {
                                    onPointerDown: () => y("descending"),
                                    className: (0, i.cn)("fc hover:bg-foreground/4 relative h-full rounded-lg px-2 transition-opacity", "descending" === f ? "text-foreground" : "text-foreground/20"),
                                    children: (0, a.jsx)(x.FI.ArrowIcon, {
                                        className: "rotate-180"
                                    })
                                })]
                            }), (0, a.jsxs)("div", {
                                className: "fc bg-muted shadow-glass h-full w-full rounded-[13px] px-2 py-2 md:w-fit",
                                children: [(0, a.jsxs)("div", {
                                    className: "fc gap-2 pl-2 pr-4",
                                    children: [(0, a.jsx)(u.A, {
                                        className: "size-4"
                                    }), (0, a.jsx)("p", {
                                        className: "hidden md:block",
                                        children: "Source"
                                    })]
                                }), (0, a.jsx)("button", {
                                    onPointerDown: () => b("free"),
                                    className: (0, i.cn)("free" === j ? "text-foreground" : "text-foreground/20", "hover:bg-foreground/4 h-full rounded-lg px-2 transition-opacity"),
                                    children: (0, a.jsx)("p", {
                                        children: "Free"
                                    })
                                }), (0, a.jsx)("button", {
                                    onPointerDown: () => b("pro"),
                                    className: (0, i.cn)("pro" === j ? "text-foreground" : "text-foreground/20", "hover:bg-foreground/4 h-full rounded-lg px-2 transition-opacity"),
                                    children: (0, a.jsx)("p", {
                                        children: "Pro"
                                    })
                                })]
                            })]
                        }), (0, a.jsxs)("button", {
                            onClick: () => {
                                h(""), g(null), v(null), s.push(window.location.pathname, {
                                    scroll: !1
                                })
                            },
                            className: "fc gap-2 opacity-20 transition-opacity hover:opacity-80 lg:ml-2",
                            children: [(0, a.jsx)(p.A, {
                                className: "size-4 rotate-45"
                            }), (0, a.jsx)("p", {
                                children: "Clear Filters"
                            })]
                        })]
                    })
                },
                h = e => {
                    let {
                        className: t
                    } = e;
                    return (0, a.jsx)(l.Suspense, {
                        fallback: (0, a.jsx)("div", {
                            children: "Loading filters..."
                        }),
                        children: (0, a.jsx)(m, {
                            className: t
                        })
                    })
                },
                f = e => {
                    let {
                        title: t = "",
                        desc: s = "",
                        className: n,
                        count: l = 1e3
                    } = e, r = {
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
                    }, d = t.split(" ");
                    return (0, a.jsxs)("div", {
                        className: (0, i.cn)("fcc gap-[10px] pb-[20px] pt-[40px] text-center", n),
                        children: [(0, a.jsxs)(o.P.h2, {
                            className: "relative text-2xl font-semibold tracking-tight",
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
                            children: [d.map((e, t) => (0, a.jsx)(o.P.span, {
                                variants: r,
                                className: "mr-1 inline-block",
                                children: e
                            }, t)), (0, a.jsxs)(o.P.span, {
                                variants: r,
                                className: "absolute top-0 pl-1 text-sm font-normal text-gray-500",
                                children: ["[", l, "]"]
                            })]
                        }), (0, a.jsx)(o.P.p, {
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
                            className: "text-sm tracking-[-0.16px] md:text-[15px] md:leading-[21px]",
                            children: s.split("\n").map((e, t) => (0, a.jsxs)(o.P.span, {
                                variants: c,
                                className: "block",
                                children: [e, " [Hover to play video]"]
                            }, t))
                        })]
                    })
                };
            var g = s(98763),
                j = s(41471),
                v = s(53080),
                w = s.n(v),
                y = s(47788),
                b = s(92205);
            let N = e => {
                let {
                    className: t = "",
                    children: s,
                    paid: n = !1,
                    comp: r
                } = e, [c, d] = (0, l.useState)(!1), [u, p] = (0, l.useState)(!1), x = (0, l.useRef)(null), m = (0, l.useRef)(!1);
                return (0, a.jsxs)("div", {
                    onMouseEnter: () => {
                        p(!0), x.current && (m.current || (x.current.load(), m.current = !0), x.current.play().catch(() => {}))
                    },
                    onMouseLeave: () => {
                        p(!1), x.current && x.current.pause()
                    },
                    className: (0, i.cn)("bg-muted border-muted shadow-glass hover:bg-muted2 group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-[20px] border p-3", t),
                    children: [(0, a.jsx)("div", {
                        onClick: e => {
                            e.stopPropagation(), d(!0)
                        },
                        className: (0, i.cn)("r z-2 fc absolute right-5 top-5 size-8 justify-end"),
                        children: (0, a.jsxs)("span", {
                            className: (0, i.cn)("r fc group/icon size-6", (null == r ? void 0 : r.theme) === "dark" && "bg-[#121212] text-white hover:bg-black", (null == r ? void 0 : r.theme) === "light" && "bg-[#f5f4f3] text-black hover:bg-white"),
                            children: [!n && (0, a.jsx)(y.A, {
                                title: "Free Component",
                                children: (0, a.jsx)(g.A, {
                                    className: "group-hover/icon:scale-115 size-4 transition-all duration-300 ease-in-out group-hover/icon:rotate-45"
                                })
                            }), n && (0, a.jsx)(y.A, {
                                title: "Premium Component",
                                children: (0, a.jsx)(j.A, {
                                    className: "size-4.5 stroke-[1.5px] transition-all duration-300 ease-in-out group-hover/icon:scale-105"
                                })
                            })]
                        })
                    }), (0, a.jsxs)(w(), {
                        href: "/v1/".concat(null == r ? void 0 : r.id),
                        "aria-label": null == r ? void 0 : r.name,
                        className: "relative w-full flex-1 overflow-hidden",
                        children: [(0, a.jsx)("img", {
                            className: "border-muted4 h-full w-full rounded-2xl border object-cover",
                            src: (0, i.r)("/video/v1/thumb/".concat(null == r ? void 0 : r.id, ".webp")),
                            alt: "",
                            loading: "lazy"
                        }), (0, a.jsx)("video", {
                            ref: x,
                            className: "border-muted4 absolute top-0 h-full w-full rounded-2xl border object-cover opacity-0 group-hover:opacity-100",
                            playsInline: !0,
                            muted: !0,
                            preload: "none",
                            loop: !0,
                            children: (0, a.jsx)("source", {
                                src: (0, i.r)((null == r ? void 0 : r.video_url) || "")
                            })
                        })]
                    }), (0, a.jsxs)("div", {
                        className: "flex items-center justify-between gap-2 px-2 pt-2",
                        children: [(0, a.jsx)("p", {
                            className: "font-medium",
                            children: null == r ? void 0 : r.name
                        }), (0, a.jsxs)("div", {
                            className: "flex items-center justify-center gap-2",
                            children: [(0, a.jsx)("span", {
                                className: "text-foreground/50 text-sm font-medium",
                                children: null == r ? void 0 : r.id
                            }), (null == r ? void 0 : r.label) && (0, a.jsxs)("span", {
                                className: "flex items-center rounded-lg text-sm font-medium capitalize text-sky-500",
                                children: [r.label, (0, a.jsxs)("svg", {
                                    width: "20",
                                    height: "20",
                                    viewBox: "0 0 16 16",
                                    fill: "none",
                                    xmlns: "http://www.w3.org/2000/svg",
                                    children: [(0, a.jsx)(o.P.path, {
                                        animate: {
                                            opacity: [0, 1, 0]
                                        },
                                        transition: {
                                            duration: 1,
                                            ease: "easeInOut",
                                            repeat: 1 / 0
                                        },
                                        d: "M5.2168 11.2812L8.3418 8.15625L11.4668 11.2812",
                                        stroke: "currentColor",
                                        strokeWidth: "1.25",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    }), (0, a.jsx)(o.P.path, {
                                        animate: {
                                            opacity: [0, 1, 0]
                                        },
                                        transition: {
                                            duration: 1,
                                            ease: "easeInOut",
                                            repeat: 1 / 0,
                                            delay: .1
                                        },
                                        d: "M5.2168 6.90625L8.3418 3.78125L11.4668 6.90625",
                                        stroke: "currentColor",
                                        strokeWidth: "1.25",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    })]
                                })]
                            })]
                        })]
                    }), (0, a.jsx)(b.N, {
                        comp: r || {},
                        isOpen: c,
                        setIsOpen: d,
                        paid: n
                    }), s]
                })
            };
            var k = s(82746);
            let C = () => {
                    let [e, t] = (0, l.useState)(null), s = (0, n.useSearchParams)(), o = s.get("search") || "", c = s.get("sort") || null, d = s.get("source"), u = (0, l.useMemo)(() => {
                        let e = (0, k.iu)();
                        if (!c) return e.map(e => {
                            let t = [...e.components];
                            if (o) {
                                let s = o.toLowerCase();
                                t = t.filter(t => {
                                    var a, n, l;
                                    return t.name.toLowerCase().includes(s) || t.desc.toLowerCase().includes(s) || (null == (a = t.id) ? void 0 : a.toLowerCase().includes(s)) || (null == (n = t.label) ? void 0 : n.toLowerCase().includes(s)) || (null == (l = t.tags) ? void 0 : l.some(e => e.toLowerCase().includes(s))) || e.name.toLowerCase().includes(s) || e.description.toLowerCase().includes(s)
                                })
                            }
                            if (d) {
                                let e = {
                                    free: "free",
                                    pro: "paid"
                                }[d];
                                t = t.filter(t => t.tier === e)
                            }
                            return { ...e,
                                components: t
                            }
                        }).filter(e => e.components.length > 0);
                        let t = e.flatMap(e => e.components.map(t => ({ ...t,
                            collectionName: e.name,
                            collectionDescription: e.description
                        })));
                        if (o) {
                            let e = o.toLowerCase();
                            t = t.filter(t => {
                                var s, a;
                                return t.name.toLowerCase().includes(e) || t.id.toLowerCase().includes(e) || (null == (s = t.label) ? void 0 : s.toLowerCase().includes(e)) || (null == (a = t.tags) ? void 0 : a.some(t => t.toLowerCase().includes(e))) || t.collectionName.toLowerCase().includes(e) || t.collectionDescription.toLowerCase().includes(e)
                            })
                        }
                        if (d) {
                            let e = {
                                free: "free",
                                pro: "paid"
                            }[d];
                            t = t.filter(t => t.tier === e)
                        }
                        return t.sort((e, t) => {
                            let s = parseInt(e.id.replace(/\D/g, ""), 10) || 0,
                                a = parseInt(t.id.replace(/\D/g, ""), 10) || 0;
                            return "ascending" === c ? s - a : a - s
                        }), [{
                            id: "all-components",
                            name: "All Components",
                            description: "".concat(t.length, " components sorted numerically"),
                            components: t
                        }]
                    }, [o, c, d]);
                    return (0, a.jsxs)("main", {
                        className: (0, i.cn)("fcc px-5 md:px-10"),
                        children: [(0, a.jsx)("div", {
                            className: "pointer-events-none fixed top-0 z-20 h-24 w-full",
                            children: (0, a.jsx)(r.z, {
                                background: "var(--color-background)",
                                className: "fixed top-0 z-20 h-24 w-full",
                                side: "top",
                                blur: "6px",
                                stop: "25%"
                            })
                        }), (0, a.jsxs)("div", {
                            className: "fc mt-35 bottom-0 z-10 h-40 w-full lg:fixed lg:mt-0",
                            children: [(0, a.jsx)(r.z, {
                                background: "var(--color-background)",
                                className: "fixed bottom-0 hidden h-60 w-full lg:block",
                                side: "bottom",
                                blur: "6px",
                                stop: "25%"
                            }), (0, a.jsx)(h, {
                                className: "absolute z-10 px-5"
                            })]
                        }), (0, a.jsx)("div", {
                            className: (0, i.cn)("fcc my-10 w-full max-w-7xl lg:my-40"),
                            children: 0 === u.length ? (0, a.jsxs)("div", {
                                className: "fcc py-20 text-center",
                                children: [(0, a.jsx)("p", {
                                    className: "text-lg",
                                    children: "No components found matching your criteria."
                                }), (0, a.jsx)("p", {
                                    className: "text-sm opacity-50",
                                    children: "Try adjusting your search or filter options."
                                })]
                            }) : u.map((s, n) => (0, a.jsxs)("div", {
                                className: "w-full",
                                children: [(0, a.jsx)(f, {
                                    className: (0, i.cn)("w-full !items-start text-left"),
                                    title: s.name,
                                    desc: s.description,
                                    count: s.components.length
                                }), (0, a.jsx)("div", {
                                    className: (0, i.cn)("grid w-full grid-cols-1 gap-[10px] pb-[50px] md:grid-cols-2 lg:grid-cols-3"),
                                    children: s.components.map((l, r) => {
                                        let o = "".concat(n, "-").concat(r),
                                            c = "".concat(s.id, "-").concat(l.id, "-").concat(r);
                                        return (0, a.jsx)(N, {
                                            isModalOpen: e === o,
                                            onOpenModal: () => t(o),
                                            onCloseModal: () => t(null),
                                            comp: l,
                                            paid: false,
                                            className: (0, i.cn)("h-[280px]")
                                        }, c)
                                    })
                                })]
                            }, s.id))
                        })]
                    })
                },
                L = () => (0, a.jsx)(l.Suspense, {
                    fallback: (0, a.jsx)("div", {
                        className: "fcc h-screen w-full",
                        children: "Loading..."
                    }),
                    children: (0, a.jsx)(C, {})
                })
        },
        95591: (e, t, s) => {
            Promise.resolve().then(s.bind(s, 94624))
        },
        97239: (e, t, s) => {
            "use strict";
            s.d(t, {
                A: () => i
            });
            var a = s(54698),
                n = s(46928),
                l = s.n(n);

            function i(e) {
                let {
                    code: t
                } = e, s = l().highlight(t, l().languages.tsx, "tsx");
                return (0, a.jsx)("pre", {
                    className: "language-tsx text-sm",
                    suppressHydrationWarning: !0,
                    children: (0, a.jsx)("code", {
                        className: "language-tsx",
                        dangerouslySetInnerHTML: {
                            __html: s
                        }
                    })
                })
            }
            s(94621), s(91919), s(49791)
        }
    },
    e => {
        e.O(0, [332, 4845, 5743, 3080, 8548, 744, 7820, 2424, 2746, 4614, 6435, 1490, 7358], () => e(e.s = 95591)), _N_E = e.O()
    }
]);