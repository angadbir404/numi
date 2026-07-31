(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2440], {
        20229: (e, t, n) => {
            "use strict";
            n.d(t, {
                cn: () => a,
                r: () => i
            });
            var o = n(935),
                r = n(19915);

            function a() {
                for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                return (0, r.QP)((0, o.$)(t))
            }
            let i = e => {
                let t = e.startsWith("/") ? e.slice(1) : e;
                return "/".concat(t)
            }
        },
        30477: (e, t, n) => {
            "use strict";
            n.r(t), n.d(t, {
                NUMI26: () => l,
                ThemeToggleButton: () => p,
                createAnimation: () => x,
                useThemeToggle: () => u
            });
            var o = n(54698),
                r = n(28548),
                a = n(57134),
                i = n(62258),
                s = n(94050),
                c = n(20229);
            let l = () => {
                    let [e, t] = (0, s.useState)("rectangle"), [n, r] = (0, s.useState)("bottom-up"), [a, i] = (0, s.useState)(!1), [c, l] = (0, s.useState)("1"), [u, m] = (0, s.useState)("https://media.giphy.com/media/KBbr4hHl9DSahKvInO/giphy.gif?cid=790b76112m5eeeydoe7et0cr3j3ekb1erunxozyshuhxx2vl&ep=v1_stickers_search&rid=giphy.gif&ct=s");
                    return (0, o.jsxs)("div", {
                        className: "relative flex h-full w-full flex-col items-center justify-center",
                        children: [(0, o.jsxs)("div", {
                            className: "mx-auto max-w-lg space-y-5",
                            children: [(0, o.jsxs)("h2", {
                                className: "mt-36 text-4xl font-medium tracking-tight",
                                children: ["07.09.2025 ", (0, o.jsx)("br", {}), "NUMI ui is live now"]
                            }), (0, o.jsx)("p", {
                                children: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil, ex eligendi veniam praesentium temporibus natus quae laborum nemo repellendus cum!"
                            }), (0, o.jsx)("p", {
                                children: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil, ex eligendi veniam praesentium temporibus natus quae laborum nemo repellendus cum!"
                            }), (0, o.jsx)("p", {
                                children: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil, ex eligendi veniam praesentium temporibus natus quae laborum nemo repellendus cum!"
                            })]
                        }), (0, o.jsx)("div", {
                            className: "text-foreground grid content-start justify-items-center gap-6 py-20 text-center",
                            children: (0, o.jsx)("span", {
                                className: "after:from-background after:to-foreground relative max-w-[12ch] text-xs uppercase leading-tight opacity-40 after:absolute after:left-1/2 after:top-full after:h-16 after:w-px after:bg-gradient-to-b after:content-['']",
                                children: "Click to toggle the theme"
                            })
                        }), (0, o.jsx)(p, {
                            variant: e,
                            start: n,
                            blur: a,
                            gifUrl: u
                        }), (0, o.jsx)(d, {
                            variant: e,
                            start: n,
                            blur: a,
                            gifType: c,
                            gifUrl: u,
                            setVariant: t,
                            setStart: r,
                            setBlur: i,
                            setGifType: l,
                            setGifUrl: m
                        })]
                    })
                },
                d = e => {
                    let {
                        variant: t,
                        start: n,
                        blur: i,
                        gifType: s,
                        gifUrl: l,
                        setVariant: d,
                        setStart: u,
                        setBlur: p,
                        setGifType: m,
                        setGifUrl: x
                    } = e;
                    return (0, o.jsxs)(r.P.div, {
                        drag: !0,
                        className: "top-30 border-foreground/10 bg-muted2 absolute right-1/2 flex w-[245px] translate-x-1/2 flex-col gap-3 rounded-3xl border p-3 backdrop-blur-sm lg:right-4 lg:translate-x-0",
                        children: [(0, o.jsxs)("div", {
                            className: "flex items-center justify-between",
                            children: [(0, o.jsx)("span", {
                                className: "size-4 cursor-grab active:cursor-grabbing",
                                children: (0, o.jsx)(a.A, {
                                    className: "size-4 opacity-50"
                                })
                            }), (0, o.jsx)("p", {
                                className: "group flex cursor-pointer items-center justify-center gap-1 rounded-lg px-2 py-1 text-sm opacity-50",
                                children: "Options"
                            })]
                        }), (0, o.jsxs)("div", {
                            className: "flex flex-col",
                            children: [(0, o.jsxs)("div", {
                                className: "mt-1 flex justify-between py-1",
                                children: [(0, o.jsx)("p", {
                                    className: "w-20 whitespace-nowrap text-sm opacity-50",
                                    children: "variant :"
                                }), (0, o.jsxs)("div", {
                                    className: "flex flex-wrap items-center justify-end gap-1",
                                    children: [(0, o.jsx)("button", {
                                        onClick: () => d("circle"),
                                        className: (0, c.cn)("cursor-pointer px-1 text-sm transition-opacity", "circle" === t ? "opacity-100" : "hover:bg-foreground/10 opacity-50 hover:opacity-100"),
                                        children: "circle"
                                    }), (0, o.jsx)("button", {
                                        onClick: () => d("rectangle"),
                                        className: (0, c.cn)("cursor-pointer px-1 text-sm transition-opacity", "rectangle" === t ? "opacity-100" : "hover:bg-foreground/10 opacity-50 hover:opacity-100"),
                                        children: "rectangle"
                                    }), (0, o.jsx)("button", {
                                        onClick: () => d("gif"),
                                        className: (0, c.cn)("cursor-pointer px-1 text-sm transition-opacity", "gif" === t ? "opacity-100" : "hover:bg-foreground/10 opacity-50 hover:opacity-100"),
                                        children: "gif"
                                    }), (0, o.jsx)("button", {
                                        onClick: () => d("polygon"),
                                        className: (0, c.cn)("cursor-pointer px-1 text-sm transition-opacity", "polygon" === t ? "opacity-100" : "hover:bg-foreground/10 opacity-50 hover:opacity-100"),
                                        children: "polygon"
                                    }), (0, o.jsx)("button", {
                                        onClick: () => d("circle-blur"),
                                        className: (0, c.cn)("cursor-pointer px-1 text-sm transition-opacity", "circle-blur" === t ? "opacity-100" : "hover:bg-foreground/10 opacity-50 hover:opacity-100"),
                                        children: "circle-blur"
                                    })]
                                })]
                            }), (0, o.jsxs)("div", {
                                className: "mt-1 flex justify-between py-1",
                                children: [(0, o.jsx)("p", {
                                    className: "w-20 whitespace-nowrap text-sm opacity-50",
                                    children: "blur :"
                                }), (0, o.jsxs)("div", {
                                    className: "flex flex-wrap items-center justify-end gap-1",
                                    children: [(0, o.jsx)("button", {
                                        onClick: () => p(!1),
                                        className: (0, c.cn)("cursor-pointer px-1 text-sm transition-opacity", i ? "hover:bg-foreground/10 opacity-50 hover:opacity-100" : "opacity-100"),
                                        children: "off"
                                    }), (0, o.jsx)("button", {
                                        onClick: () => p(!0),
                                        className: (0, c.cn)("cursor-pointer px-1 text-sm transition-opacity", i ? "opacity-100" : "hover:bg-foreground/10 opacity-50 hover:opacity-100"),
                                        children: "on"
                                    })]
                                })]
                            }), ("circle" === t || "rectangle" === t || "polygon" === t || "circle-blur" === t) && (0, o.jsxs)("div", {
                                className: "mt-1 flex justify-between py-1",
                                children: [(0, o.jsx)("p", {
                                    className: "w-20 whitespace-nowrap text-sm opacity-50",
                                    children: "start :"
                                }), (0, o.jsxs)("div", {
                                    className: "flex flex-wrap items-center justify-end gap-1",
                                    children: [("circle" === t || "circle-blur" === t) && (0, o.jsx)("button", {
                                        onClick: () => u("center"),
                                        className: (0, c.cn)("cursor-pointer px-1 text-sm transition-opacity", "center" === n ? "opacity-100" : "hover:bg-foreground/10 opacity-50 hover:opacity-100"),
                                        children: "center"
                                    }), "rectangle" === t && (0, o.jsxs)(o.Fragment, {
                                        children: [(0, o.jsx)("button", {
                                            onClick: () => u("bottom-up"),
                                            className: (0, c.cn)("cursor-pointer px-1 text-sm transition-opacity", "bottom-up" === n ? "opacity-100" : "hover:bg-foreground/10 opacity-50 hover:opacity-100"),
                                            children: "bottom-up"
                                        }), (0, o.jsx)("button", {
                                            onClick: () => u("top-down"),
                                            className: (0, c.cn)("cursor-pointer px-1 text-sm transition-opacity", "top-down" === n ? "opacity-100" : "hover:bg-foreground/10 opacity-50 hover:opacity-100"),
                                            children: "top-down"
                                        }), (0, o.jsx)("button", {
                                            onClick: () => u("left-right"),
                                            className: (0, c.cn)("cursor-pointer px-1 text-sm transition-opacity", "left-right" === n ? "opacity-100" : "hover:bg-foreground/10 opacity-50 hover:opacity-100"),
                                            children: "left-right"
                                        }), (0, o.jsx)("button", {
                                            onClick: () => u("right-left"),
                                            className: (0, c.cn)("cursor-pointer px-1 text-sm transition-opacity", "right-left" === n ? "opacity-100" : "hover:bg-foreground/10 opacity-50 hover:opacity-100"),
                                            children: "right-left"
                                        })]
                                    }), ("circle" === t || "polygon" === t || "circle-blur" === t) && (0, o.jsxs)(o.Fragment, {
                                        children: [(0, o.jsx)("button", {
                                            onClick: () => u("top-left"),
                                            className: (0, c.cn)("cursor-pointer px-1 text-sm transition-opacity", "top-left" === n ? "opacity-100" : "hover:bg-foreground/10 opacity-50 hover:opacity-100"),
                                            children: "top-left"
                                        }), (0, o.jsx)("button", {
                                            onClick: () => u("top-right"),
                                            className: (0, c.cn)("cursor-pointer px-1 text-sm transition-opacity", "top-right" === n ? "opacity-100" : "hover:bg-foreground/10 opacity-50 hover:opacity-100"),
                                            children: "top-right"
                                        }), "polygon" !== t && (0, o.jsxs)(o.Fragment, {
                                            children: [(0, o.jsx)("button", {
                                                onClick: () => u("bottom-left"),
                                                className: (0, c.cn)("cursor-pointer px-1 text-sm transition-opacity", "bottom-left" === n ? "opacity-100" : "hover:bg-foreground/10 opacity-50 hover:opacity-100"),
                                                children: "bottom-left"
                                            }), (0, o.jsx)("button", {
                                                onClick: () => u("bottom-right"),
                                                className: (0, c.cn)("cursor-pointer px-1 text-sm transition-opacity", "bottom-right" === n ? "opacity-100" : "hover:bg-foreground/10 opacity-50 hover:opacity-100"),
                                                children: "bottom-right"
                                            })]
                                        })]
                                    }), ("circle" === t || "circle-blur" === t) && (0, o.jsxs)(o.Fragment, {
                                        children: [(0, o.jsx)("button", {
                                            onClick: () => u("top-center"),
                                            className: (0, c.cn)("cursor-pointer px-1 text-sm transition-opacity", "top-center" === n ? "opacity-100" : "hover:bg-foreground/10 opacity-50 hover:opacity-100"),
                                            children: "top-center"
                                        }), (0, o.jsx)("button", {
                                            onClick: () => u("bottom-center"),
                                            className: (0, c.cn)("cursor-pointer px-1 text-sm transition-opacity", "bottom-center" === n ? "opacity-100" : "hover:bg-foreground/10 opacity-50 hover:opacity-100"),
                                            children: "bottom-center"
                                        })]
                                    })]
                                })]
                            }), "gif" === t && (0, o.jsxs)("div", {
                                className: "mt-1 flex justify-between py-1",
                                children: [(0, o.jsx)("p", {
                                    className: "w-20 text-sm opacity-50",
                                    children: "gif type :"
                                }), (0, o.jsxs)("div", {
                                    className: "flex flex-wrap items-center justify-end gap-1",
                                    children: [(0, o.jsx)("button", {
                                        onClick: () => {
                                            m("1"), x("https://media.giphy.com/media/KBbr4hHl9DSahKvInO/giphy.gif?cid=790b76112m5eeeydoe7et0cr3j3ekb1erunxozyshuhxx2vl&ep=v1_stickers_search&rid=giphy.gif&ct=s")
                                        },
                                        className: (0, c.cn)("cursor-pointer px-1 text-sm transition-opacity", "1" === s ? "opacity-100" : "hover:bg-foreground/10 opacity-50 hover:opacity-100"),
                                        children: "1"
                                    }), (0, o.jsx)("button", {
                                        onClick: () => {
                                            m("2"), x("https://media.giphy.com/media/5PncuvcXbBuIZcSiQo/giphy.gif?cid=ecf05e47j7vdjtytp3fu84rslaivdun4zvfhej6wlvl6qqsz&ep=v1_stickers_search&rid=giphy.gif&ct=s")
                                        },
                                        className: (0, c.cn)("cursor-pointer px-1 text-sm transition-opacity", "2" === s ? "opacity-100" : "hover:bg-foreground/10 opacity-50 hover:opacity-100"),
                                        children: "2"
                                    }), (0, o.jsx)("button", {
                                        onClick: () => {
                                            m("3"), x("https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ3JwcXdzcHd5MW92NWprZXVpcTBtNXM5cG9obWh0N3I4NzFpaDE3byZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/WgsVx6C4N8tjy/giphy.gif")
                                        },
                                        className: (0, c.cn)("cursor-pointer px-1 text-sm transition-opacity", "3" === s ? "opacity-100" : "hover:bg-foreground/10 opacity-50 hover:opacity-100"),
                                        children: "3"
                                    }), (0, o.jsx)("button", {
                                        onClick: () => m("custom"),
                                        className: (0, c.cn)("cursor-pointer px-1 text-sm transition-opacity", "custom" === s ? "opacity-100" : "hover:bg-foreground/10 opacity-50 hover:opacity-100"),
                                        children: "custom"
                                    })]
                                })]
                            }), "gif" === t && "custom" === s && (0, o.jsxs)("div", {
                                className: "mt-1 flex flex-col gap-1 py-1",
                                children: [(0, o.jsx)("p", {
                                    className: "text-sm opacity-50",
                                    children: "gif url :"
                                }), (0, o.jsx)("input", {
                                    type: "text",
                                    value: l,
                                    onChange: e => x(e.target.value),
                                    placeholder: "Enter GIF URL",
                                    className: "text-foreground placeholder:text-foreground/50 w-full rounded-lg bg-transparent px-2 py-1 text-xs focus:outline-none"
                                })]
                            })]
                        })]
                    })
                },
                u = function() {
                    let {
                        variant: e = "circle",
                        start: t = "center",
                        blur: n = !1,
                        gifUrl: o = ""
                    } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, {
                        theme: r,
                        setTheme: a,
                        resolvedTheme: c
                    } = (0, i.D)(), [l, d] = (0, s.useState)(!1);
                    (0, s.useEffect)(() => {
                        d("dark" === c)
                    }, [c]);
                    let u = "theme-transition-styles",
                        p = (0, s.useCallback)((e, t) => {
                            let n = document.getElementById(u);
                            n || ((n = document.createElement("style")).id = u, document.head.appendChild(n)), n.textContent = e
                        }, []),
                        m = (0, s.useCallback)(() => {
                            d(!l);
                            let i = x(e, t, n, o);
                            p(i.css, i.name);
                            let s = () => {
                                a("light" === r ? "dark" : "light")
                            };
                            if (!document.startViewTransition) return void s();
                            document.startViewTransition(s)
                        }, [r, a, e, t, n, o, p, l, d]),
                        h = (0, s.useCallback)(() => {
                            d(!1);
                            let r = x(e, t, n, o);
                            p(r.css, r.name);
                            let i = () => {
                                a("light")
                            };
                            if (!document.startViewTransition) return void i();
                            document.startViewTransition(i)
                        }, [a, e, t, n, o, p, d]),
                        g = (0, s.useCallback)(() => {
                            d(!0);
                            let r = x(e, t, n, o);
                            p(r.css, r.name);
                            let i = () => {
                                a("dark")
                            };
                            if (!document.startViewTransition) return void i();
                            document.startViewTransition(i)
                        }, [a, e, t, n, o, p, d]),
                        f = (0, s.useCallback)(() => {
                            d(window.matchMedia("(prefers-color-scheme: dark)").matches);
                            let r = x(e, t, n, o);
                            p(r.css, r.name);
                            let i = () => {
                                a("system")
                            };
                            if (!document.startViewTransition) return void i();
                            document.startViewTransition(i)
                        }, [a, e, t, n, o, p, d]);
                    return {
                        isDark: l,
                        setIsDark: d,
                        toggleTheme: m,
                        setCrazyLightTheme: h,
                        setCrazyDarkTheme: g,
                        setCrazySystemTheme: f
                    }
                },
                p = e => {
                    let {
                        className: t = "",
                        variant: n = "circle",
                        start: a = "center",
                        blur: i = !1,
                        gifUrl: s = ""
                    } = e, {
                        isDark: l,
                        toggleTheme: d
                    } = u({
                        variant: n,
                        start: a,
                        blur: i,
                        gifUrl: s
                    });
                    return (0, o.jsxs)("button", {
                        type: "button",
                        className: (0, c.cn)("size-10 cursor-pointer rounded-full bg-black p-0 transition-all duration-300 active:scale-95", t),
                        onClick: d,
                        "aria-label": "Toggle theme",
                        children: [(0, o.jsx)("span", {
                            className: "sr-only",
                            children: "Toggle theme"
                        }), (0, o.jsxs)("svg", {
                            viewBox: "0 0 240 240",
                            fill: "none",
                            xmlns: "http://www.w3.org/2000/svg",
                            children: [(0, o.jsxs)(r.P.g, {
                                animate: {
                                    rotate: l ? -180 : 0
                                },
                                transition: {
                                    ease: "easeInOut",
                                    duration: .5
                                },
                                children: [(0, o.jsx)("path", {
                                    d: "M120 67.5C149.25 67.5 172.5 90.75 172.5 120C172.5 149.25 149.25 172.5 120 172.5",
                                    fill: "white"
                                }), (0, o.jsx)("path", {
                                    d: "M120 67.5C90.75 67.5 67.5 90.75 67.5 120C67.5 149.25 90.75 172.5 120 172.5",
                                    fill: "black"
                                })]
                            }), (0, o.jsx)(r.P.path, {
                                animate: {
                                    rotate: 180 * !!l
                                },
                                transition: {
                                    ease: "easeInOut",
                                    duration: .5
                                },
                                d: "M120 3.75C55.5 3.75 3.75 55.5 3.75 120C3.75 184.5 55.5 236.25 120 236.25C184.5 236.25 236.25 184.5 236.25 120C236.25 55.5 184.5 3.75 120 3.75ZM120 214.5V172.5C90.75 172.5 67.5 149.25 67.5 120C67.5 90.75 90.75 67.5 120 67.5V25.5C172.5 25.5 214.5 67.5 214.5 120C214.5 172.5 172.5 214.5 120 214.5Z",
                                fill: "white"
                            })]
                        })]
                    })
                },
                m = e => {
                    switch (e) {
                        case "top-left":
                            return {
                                cx: "0",
                                cy: "0"
                            };
                        case "top-right":
                            return {
                                cx: "40",
                                cy: "0"
                            };
                        case "bottom-left":
                            return {
                                cx: "0",
                                cy: "40"
                            };
                        case "bottom-right":
                            return {
                                cx: "40",
                                cy: "40"
                            };
                        case "top-center":
                            return {
                                cx: "20",
                                cy: "0"
                            };
                        case "bottom-center":
                            return {
                                cx: "20",
                                cy: "40"
                            };
                        case "bottom-up":
                        case "top-down":
                        case "left-right":
                        case "right-left":
                            return {
                                cx: "20",
                                cy: "20"
                            }
                    }
                },
                x = function(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "center",
                        n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                        o = arguments.length > 3 ? arguments[3] : void 0,
                        r = ((e, t) => {
                            if ("circle-blur" === e) {
                                if ("center" === t) return 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><defs><filter id="blur"><feGaussianBlur stdDeviation="2"/></filter></defs><circle cx="20" cy="20" r="18" fill="white" filter="url(%23blur)"/></svg>';
                                let e = m(t);
                                if (!e) throw Error("Invalid start position: ".concat(t));
                                let {
                                    cx: n,
                                    cy: o
                                } = e;
                                return 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><defs><filter id="blur"><feGaussianBlur stdDeviation="2"/></filter></defs><circle cx="'.concat(n, '" cy="').concat(o, '" r="18" fill="white" filter="url(%23blur)"/></svg>')
                            }
                            if ("center" === t) return;
                            if ("rectangle" === e) return "";
                            let n = m(t);
                            if (!n) throw Error("Invalid start position: ".concat(t));
                            let {
                                cx: o,
                                cy: r
                            } = n;
                            return "circle" === e ? 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="'.concat(o, '" cy="').concat(r, '" r="20" fill="white"/></svg>') : ""
                        })(e, t),
                        a = (e => {
                            switch (e) {
                                case "top-left":
                                    return "top left";
                                case "top-right":
                                    return "top right";
                                case "bottom-left":
                                    return "bottom left";
                                case "bottom-right":
                                    return "bottom right";
                                case "top-center":
                                    return "top center";
                                case "bottom-center":
                                    return "bottom center";
                                case "bottom-up":
                                case "top-down":
                                case "left-right":
                                case "right-left":
                                    return "center"
                            }
                        })(t);
                    if ("rectangle" === e) {
                        let o = (e => {
                            switch (e) {
                                case "bottom-up":
                                default:
                                    return {
                                        from: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
                                        to: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"
                                    };
                                case "top-down":
                                    return {
                                        from: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
                                        to: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"
                                    };
                                case "left-right":
                                    return {
                                        from: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
                                        to: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"
                                    };
                                case "right-left":
                                    return {
                                        from: "polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)",
                                        to: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"
                                    };
                                case "top-left":
                                    return {
                                        from: "polygon(0% 0%, 0% 0%, 0% 0%, 0% 0%)",
                                        to: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"
                                    };
                                case "top-right":
                                    return {
                                        from: "polygon(100% 0%, 100% 0%, 100% 0%, 100% 0%)",
                                        to: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"
                                    };
                                case "bottom-left":
                                    return {
                                        from: "polygon(0% 100%, 0% 100%, 0% 100%, 0% 100%)",
                                        to: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"
                                    };
                                case "bottom-right":
                                    return {
                                        from: "polygon(100% 100%, 100% 100%, 100% 100%, 100% 100%)",
                                        to: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"
                                    }
                            }
                        })(t);
                        return {
                            name: "".concat(e, "-").concat(t).concat(n ? "-blur" : ""),
                            css: "\n       ::view-transition-group(root) {\n        animation-duration: 0.7s;\n        animation-timing-function: var(--expo-out);\n      }\n            \n      ::view-transition-new(root) {\n        animation-name: reveal-light-".concat(t).concat(n ? "-blur" : "", ";\n        ").concat(n ? "filter: blur(2px);" : "", "\n      }\n\n      ::view-transition-old(root),\n      .dark::view-transition-old(root) {\n        animation: none;\n        z-index: -1;\n      }\n      .dark::view-transition-new(root) {\n        animation-name: reveal-dark-").concat(t).concat(n ? "-blur" : "", ";\n        ").concat(n ? "filter: blur(2px);" : "", "\n      }\n\n      @keyframes reveal-dark-").concat(t).concat(n ? "-blur" : "", " {\n        from {\n          clip-path: ").concat(o.from, ";\n          ").concat(n ? "filter: blur(8px);" : "", "\n        }\n        ").concat(n ? "50% { filter: blur(4px); }" : "", "\n        to {\n          clip-path: ").concat(o.to, ";\n          ").concat(n ? "filter: blur(0px);" : "", "\n        }\n      }\n\n      @keyframes reveal-light-").concat(t).concat(n ? "-blur" : "", " {\n        from {\n          clip-path: ").concat(o.from, ";\n          ").concat(n ? "filter: blur(8px);" : "", "\n        }\n        ").concat(n ? "50% { filter: blur(4px); }" : "", "\n        to {\n          clip-path: ").concat(o.to, ";\n          ").concat(n ? "filter: blur(0px);" : "", "\n        }\n      }\n      ")
                        }
                    }
                    if ("circle" === e && "center" == t) return {
                        name: "".concat(e, "-").concat(t).concat(n ? "-blur" : ""),
                        css: "\n       ::view-transition-group(root) {\n        animation-duration: 0.7s;\n        animation-timing-function: var(--expo-out);\n      }\n            \n      ::view-transition-new(root) {\n        animation-name: reveal-light".concat(n ? "-blur" : "", ";\n        ").concat(n ? "filter: blur(2px);" : "", "\n      }\n\n      ::view-transition-old(root),\n      .dark::view-transition-old(root) {\n        animation: none;\n        z-index: -1;\n      }\n      .dark::view-transition-new(root) {\n        animation-name: reveal-dark").concat(n ? "-blur" : "", ";\n        ").concat(n ? "filter: blur(2px);" : "", "\n      }\n\n      @keyframes reveal-dark").concat(n ? "-blur" : "", " {\n        from {\n          clip-path: circle(0% at 50% 50%);\n          ").concat(n ? "filter: blur(8px);" : "", "\n        }\n        ").concat(n ? "50% { filter: blur(4px); }" : "", "\n        to {\n          clip-path: circle(100.0% at 50% 50%);\n          ").concat(n ? "filter: blur(0px);" : "", "\n        }\n      }\n\n      @keyframes reveal-light").concat(n ? "-blur" : "", " {\n        from {\n           clip-path: circle(0% at 50% 50%);\n           ").concat(n ? "filter: blur(8px);" : "", "\n        }\n        ").concat(n ? "50% { filter: blur(4px); }" : "", "\n        to {\n          clip-path: circle(100.0% at 50% 50%);\n          ").concat(n ? "filter: blur(0px);" : "", "\n        }\n      }\n      ")
                    };
                    if ("gif" === e) return {
                        name: "".concat(e, "-").concat(t),
                        css: "\n      ::view-transition-group(root) {\n  animation-timing-function: var(--expo-in);\n}\n\n::view-transition-new(root) {\n  mask: url('".concat(o, "') center / 0 no-repeat;\n  animation: scale 3s;\n}\n\n::view-transition-old(root),\n.dark::view-transition-old(root) {\n  animation: scale 3s;\n}\n\n@keyframes scale {\n  0% {\n    mask-size: 0;\n  }\n  10% {\n    mask-size: 50vmax;\n  }\n  90% {\n    mask-size: 50vmax;\n  }\n  100% {\n    mask-size: 2000vmax;\n  }\n}")
                    };
                    if ("circle-blur" === e) return "center" === t ? {
                        name: "".concat(e, "-").concat(t),
                        css: "\n        ::view-transition-group(root) {\n          animation-timing-function: var(--expo-out);\n        }\n\n        ::view-transition-new(root) {\n          mask: url('".concat(r, "') center / 0 no-repeat;\n          mask-origin: content-box;\n          animation: scale 1s;\n          transform-origin: center;\n        }\n\n        ::view-transition-old(root),\n        .dark::view-transition-old(root) {\n          animation: scale 1s;\n          transform-origin: center;\n          z-index: -1;\n        }\n\n        @keyframes scale {\n          to {\n            mask-size: 350vmax;\n          }\n        }\n        ")
                    } : {
                        name: "".concat(e, "-").concat(t),
                        css: "\n      ::view-transition-group(root) {\n        animation-timing-function: var(--expo-out);\n      }\n\n      ::view-transition-new(root) {\n        mask: url('".concat(r, "') ").concat(t.replace("-", " "), " / 0 no-repeat;\n        mask-origin: content-box;\n        animation: scale 1s;\n        transform-origin: ").concat(a, ";\n      }\n\n      ::view-transition-old(root),\n      .dark::view-transition-old(root) {\n        animation: scale 1s;\n        transform-origin: ").concat(a, ";\n        z-index: -1;\n      }\n\n      @keyframes scale {\n        to {\n          mask-size: 350vmax;\n        }\n      }\n      ")
                    };
                    if ("polygon" === e) {
                        let o = (e => {
                            switch (e) {
                                case "top-left":
                                default:
                                    return {
                                        darkFrom: "polygon(50% -71%, -50% 71%, -50% 71%, 50% -71%)",
                                        darkTo: "polygon(50% -71%, -50% 71%, 50% 171%, 171% 50%)",
                                        lightFrom: "polygon(171% 50%, 50% 171%, 50% 171%, 171% 50%)",
                                        lightTo: "polygon(171% 50%, 50% 171%, -50% 71%, 50% -71%)"
                                    };
                                case "top-right":
                                    return {
                                        darkFrom: "polygon(150% -71%, 250% 71%, 250% 71%, 150% -71%)",
                                        darkTo: "polygon(150% -71%, 250% 71%, 50% 171%, -71% 50%)",
                                        lightFrom: "polygon(-71% 50%, 50% 171%, 50% 171%, -71% 50%)",
                                        lightTo: "polygon(-71% 50%, 50% 171%, 250% 71%, 150% -71%)"
                                    }
                            }
                        })(t);
                        return {
                            name: "".concat(e, "-").concat(t).concat(n ? "-blur" : ""),
                            css: "\n      ::view-transition-group(root) {\n        animation-duration: 0.7s;\n        animation-timing-function: var(--expo-out);\n      }\n            \n      ::view-transition-new(root) {\n        animation-name: reveal-light-".concat(t).concat(n ? "-blur" : "", ";\n        ").concat(n ? "filter: blur(2px);" : "", "\n      }\n\n      ::view-transition-old(root),\n      .dark::view-transition-old(root) {\n        animation: none;\n        z-index: -1;\n      }\n      .dark::view-transition-new(root) {\n        animation-name: reveal-dark-").concat(t).concat(n ? "-blur" : "", ";\n        ").concat(n ? "filter: blur(2px);" : "", "\n      }\n\n      @keyframes reveal-dark-").concat(t).concat(n ? "-blur" : "", " {\n        from {\n          clip-path: ").concat(o.darkFrom, ";\n          ").concat(n ? "filter: blur(8px);" : "", "\n        }\n        ").concat(n ? "50% { filter: blur(4px); }" : "", "\n        to {\n          clip-path: ").concat(o.darkTo, ";\n          ").concat(n ? "filter: blur(0px);" : "", "\n        }\n      }\n\n      @keyframes reveal-light-").concat(t).concat(n ? "-blur" : "", " {\n        from {\n          clip-path: ").concat(o.lightFrom, ";\n          ").concat(n ? "filter: blur(8px);" : "", "\n        }\n        ").concat(n ? "50% { filter: blur(4px); }" : "", "\n        to {\n          clip-path: ").concat(o.lightTo, ";\n          ").concat(n ? "filter: blur(0px);" : "", "\n        }\n      }\n      ")
                        }
                    }
                    if ("circle" === e && "center" !== t) {
                        let o = (e => {
                            switch (e) {
                                case "top-left":
                                    return "0% 0%";
                                case "top-right":
                                    return "100% 0%";
                                case "bottom-left":
                                    return "0% 100%";
                                case "bottom-right":
                                    return "100% 100%";
                                case "top-center":
                                    return "50% 0%";
                                case "bottom-center":
                                    return "50% 100%";
                                default:
                                    return "50% 50%"
                            }
                        })(t);
                        return {
                            name: "".concat(e, "-").concat(t).concat(n ? "-blur" : ""),
                            css: "\n       ::view-transition-group(root) {\n        animation-duration: 1s;\n        animation-timing-function: var(--expo-out);\n      }\n            \n      ::view-transition-new(root) {\n        animation-name: reveal-light-".concat(t).concat(n ? "-blur" : "", ";\n        ").concat(n ? "filter: blur(2px);" : "", "\n      }\n\n      ::view-transition-old(root),\n      .dark::view-transition-old(root) {\n        animation: none;\n        z-index: -1;\n      }\n      .dark::view-transition-new(root) {\n        animation-name: reveal-dark-").concat(t).concat(n ? "-blur" : "", ";\n        ").concat(n ? "filter: blur(2px);" : "", "\n      }\n\n      @keyframes reveal-dark-").concat(t).concat(n ? "-blur" : "", " {\n        from {\n          clip-path: circle(0% at ").concat(o, ");\n          ").concat(n ? "filter: blur(8px);" : "", "\n        }\n        ").concat(n ? "50% { filter: blur(4px); }" : "", "\n        to {\n          clip-path: circle(150.0% at ").concat(o, ");\n          ").concat(n ? "filter: blur(0px);" : "", "\n        }\n      }\n\n      @keyframes reveal-light-").concat(t).concat(n ? "-blur" : "", " {\n        from {\n           clip-path: circle(0% at ").concat(o, ");\n           ").concat(n ? "filter: blur(8px);" : "", "\n        }\n        ").concat(n ? "50% { filter: blur(4px); }" : "", "\n        to {\n          clip-path: circle(150.0% at ").concat(o, ");\n          ").concat(n ? "filter: blur(0px);" : "", "\n        }\n      }\n      ")
                        }
                    }
                    return {
                        name: "".concat(e, "-").concat(t).concat(n ? "-blur" : ""),
                        css: "\n      ::view-transition-group(root) {\n        animation-timing-function: var(--expo-in);\n      }\n      ::view-transition-new(root) {\n        mask: url('".concat(r, "') ").concat(t.replace("-", " "), " / 0 no-repeat;\n        mask-origin: content-box;\n        animation: scale-").concat(t).concat(n ? "-blur" : "", " 1s;\n        transform-origin: ").concat(a, ";\n        ").concat(n ? "filter: blur(2px);" : "", "\n      }\n      ::view-transition-old(root),\n      .dark::view-transition-old(root) {\n        animation: scale-").concat(t).concat(n ? "-blur" : "", " 1s;\n        transform-origin: ").concat(a, ";\n        z-index: -1;\n      }\n      @keyframes scale-").concat(t).concat(n ? "-blur" : "", " {\n        from {\n          ").concat(n ? "filter: blur(8px);" : "", "\n        }\n        ").concat(n ? "50% { filter: blur(4px); }" : "", "\n        to {\n          mask-size: 2000vmax;\n          ").concat(n ? "filter: blur(0px);" : "", "\n        }\n      }\n    ")
                    }
                }
        },
        34609: e => {
            e.exports = {
                root: "fade_root__Q9um4"
            }
        },
        35120: (e, t, n) => {
            "use strict";
            n.d(t, {
                Jd: () => i,
                XI: () => s,
                XM: () => l,
                kH: () => a,
                oh: () => c
            });
            var o = n(61239),
                r = n(93638);
            let a = (0, o.v)()((0, r.eh)((e, t) => ({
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
                i = () => a(e => e.user),
                s = () => a(e => !!e.user),
                c = () => a(e => e.isLoading),
                l = () => a(e => e.error)
        },
        47788: (e, t, n) => {
            "use strict";
            n.d(t, {
                A: () => d
            });
            var o = n(54698),
                r = n(8681),
                a = n(52867),
                i = n(14805),
                s = n(42126),
                c = n(50575),
                l = n(84541);

            function d(e) {
                let {
                    title: t,
                    children: n,
                    side: d = "bottom",
                    className: p,
                    sideOffset: m = 15
                } = e;
                return (0, o.jsxs)(r.TooltipRoot, {
                    children: [(0, o.jsxs)(a.TooltipTrigger, {
                        className: p,
                        children: [n, (0, o.jsx)("span", {
                            className: "sr-only",
                            children: t
                        })]
                    }), (0, o.jsx)(i.TooltipPortal, {
                        children: (0, o.jsx)(s.TooltipPositioner, {
                            sideOffset: m,
                            side: d,
                            className: "z-99 pointer-events-none",
                            children: (0, o.jsxs)(c.TooltipPopup, {
                                className: "bg-muted outline-muted3 flex origin-[var(--transform-origin)] flex-col rounded-md px-2 py-1 text-sm shadow-lg outline-1 transition-[transform,scale,opacity] data-[ending-style]:scale-90 data-[starting-style]:scale-90 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 data-[instant]:duration-0 dark:shadow-none dark:-outline-offset-1",
                                children: [(0, o.jsx)(l.TooltipArrow, {
                                    className: "data-[side=bottom]:top-[-8px] data-[side=left]:right-[-13px] data-[side=right]:left-[-13px] data-[side=top]:bottom-[-8px] data-[side=left]:rotate-90 data-[side=right]:-rotate-90 data-[side=top]:rotate-180",
                                    children: (0, o.jsx)(u, {})
                                }), t]
                            })
                        })
                    })]
                })
            }

            function u(e) {
                return (0, o.jsxs)("svg", {
                    width: "20",
                    height: "10",
                    viewBox: "0 0 20 10",
                    fill: "none",
                    ...e,
                    children: [(0, o.jsx)("path", {
                        d: "M9.66437 2.60207L4.80758 6.97318C4.07308 7.63423 3.11989 8 2.13172 8H0V10H20V8H18.5349C17.5468 8 16.5936 7.63423 15.8591 6.97318L11.0023 2.60207C10.622 2.2598 10.0447 2.25979 9.66437 2.60207Z",
                        className: "fill-muted"
                    }), (0, o.jsx)("path", {
                        d: "M8.99542 1.85876C9.75604 1.17425 10.9106 1.17422 11.6713 1.85878L16.5281 6.22989C17.0789 6.72568 17.7938 7.00001 18.5349 7.00001L15.89 7L11.0023 2.60207C10.622 2.2598 10.0447 2.2598 9.66436 2.60207L4.77734 7L2.13171 7.00001C2.87284 7.00001 3.58774 6.72568 4.13861 6.22989L8.99542 1.85876Z",
                        className: "fill-muted"
                    }), (0, o.jsx)("path", {
                        d: "M10.3333 3.34539L5.47654 7.71648C4.55842 8.54279 3.36693 9 2.13172 9H0V8H2.13172C3.11989 8 4.07308 7.63423 4.80758 6.97318L9.66437 2.60207C10.0447 2.25979 10.622 2.2598 11.0023 2.60207L15.8591 6.97318C16.5936 7.63423 17.5468 8 18.5349 8H20V9H18.5349C17.2998 9 16.1083 8.54278 15.1901 7.71648L10.3333 3.34539Z",
                        className: "fill-muted3"
                    })]
                })
            }
            n(94050)
        },
        56039: (e, t, n) => {
            "use strict";
            n.d(t, {
                z: () => s
            });
            var o = n(54698),
                r = n(26159);
            n(94050);
            var a = n(34609),
                i = n.n(a);

            function s(e) {
                let {
                    stop: t,
                    blur: n,
                    side: a = "top",
                    className: s,
                    background: c,
                    style: l,
                    ref: d,
                    debug: u
                } = e;
                return (0, o.jsx)("div", {
                    ref: d,
                    "aria-hidden": !0,
                    className: (0, r.cx)(i().root, s),
                    "data-side": a,
                    style: {
                        "--stop": t,
                        "--blur": n,
                        "--background": c,
                        ...u && {
                            outline: "2px solid var(--color-orange)"
                        },
                        ...l
                    }
                })
            }
        },
        60864: (e, t, n) => {
            "use strict";
            n.d(t, {
                N: () => o
            });
            let o = (0, n(88569).createBrowserClient)("https://dkpnohwfczlywhjlplxx.supabase.co", "sb_publishable_JMOE-CR1G338LnhN4C1GEg_P6-wYPFb")
        },
        74019: (e, t, n) => {
            "use strict";
            n.d(t, {
                SidebarProvider: () => s,
                c: () => i
            });
            var o = n(54698),
                r = n(94050);
            let a = (0, r.createContext)(void 0),
                i = () => {
                    let e = (0, r.useContext)(a);
                    if (void 0 === e) throw Error("useSidebar must be used within a SidebarProvider");
                    return e
                },
                s = e => {
                    let {
                        children: t
                    } = e, [n, i] = (0, r.useState)(!1), [s, c] = (0, r.useState)(!0);
                    (0, r.useEffect)(() => {
                        let e = e => {
                            "b" === e.key && (e.metaKey || e.ctrlKey) && (e.preventDefault(), i(e => !e))
                        };
                        return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e)
                    }, []), (0, r.useEffect)(() => {
                        let e = e => {
                            "j" === e.key && (e.metaKey || e.ctrlKey) && (e.preventDefault(), c(e => !e))
                        };
                        return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e)
                    }, []);
                    let l = (0, r.useCallback)(() => {
                        i(e => !e)
                    }, []);
                    return (0, o.jsx)(a.Provider, {
                        value: {
                            showSidebar: n,
                            setShowSidebar: i,
                            toggleSidebar: l,
                            showPreview: s,
                            setShowPreview: c
                        },
                        children: t
                    })
                }
        },
        82440: (e, t, n) => {
            "use strict";
            n.d(t, {
                CommandButton: () => I
            });
            var o = n(54698),
                r = n(89718),
                a = n(28548),
                i = n(25109),
                s = n(4971),
                c = n(62836),
                l = n(53229),
                d = n(37667),
                u = n(53705),
                p = n(85870),
                m = n(98763),
                x = n(12525),
                h = n(94050),
                g = n(98299),
                f = n(35120),
                y = n(60864),
                b = n(20229),
                v = n(47788),
                w = n(12259),
                j = n(85729);

            function k(e) {
                let {
                    className: t,
                    ...n
                } = e;
                return (0, o.jsx)(r.uB, {
                    "data-slot": "command",
                    className: (0, b.cn)("bg-popover text-popover-foreground flex h-full w-full flex-col overflow-hidden rounded-md", t),
                    ...n
                })
            }

            function N(e) {
                let {
                    title: t = "Command Palette",
                    description: n = "Search for a command to run...",
                    children: r,
                    className: a,
                    showCloseButton: i = !0,
                    ...s
                } = e;
                return (0, o.jsxs)(j.lG, { ...s,
                    children: [(0, o.jsxs)(j.c7, {
                        className: "sr-only",
                        children: [(0, o.jsx)(j.L3, {
                            children: t
                        }), (0, o.jsx)(j.rr, {
                            children: n
                        })]
                    }), (0, o.jsx)(j.Cf, {
                        className: (0, b.cn)("overflow-hidden", a),
                        showCloseButton: i,
                        children: (0, o.jsx)(k, {
                            className: "[&_[cmdk-group-heading]]:text-muted-foreground **:data-[slot=command-input-wrapper]:h-12 rounded-3xl [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-group]]:px-2 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5",
                            children: r
                        })
                    })]
                })
            }

            function C(e) {
                let {
                    className: t,
                    ...n
                } = e;
                return (0, o.jsxs)("div", {
                    "data-slot": "command-input-wrapper",
                    className: "bg-muted2 z-2 border-muted3 relative flex !h-11 items-center gap-2 rounded-2xl border border-b pl-4 pr-3",
                    children: [(0, o.jsx)(w.A, {
                        className: "size-4 shrink-0 opacity-50"
                    }), (0, o.jsx)(r.uB.Input, {
                        "data-slot": "command-input",
                        className: (0, b.cn)("placeholder:text-muted-foreground outline-hidden flex w-full rounded-md bg-transparent py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50", t),
                        ...n
                    })]
                })
            }

            function z(e) {
                let {
                    className: t,
                    ...n
                } = e;
                return (0, o.jsx)(r.uB.List, {
                    "data-slot": "command-list",
                    className: (0, b.cn)("relative h-[400px] scroll-py-5 overflow-y-auto overflow-x-hidden", t),
                    ...n
                })
            }

            function _(e) {
                let { ...t
                } = e;
                return (0, o.jsx)(r.uB.Empty, {
                    "data-slot": "command-empty",
                    className: "py-6 text-center text-sm",
                    ...t
                })
            }

            function L(e) {
                let {
                    className: t,
                    ...n
                } = e;
                return (0, o.jsx)(r.uB.Group, {
                    "data-slot": "command-group",
                    className: (0, b.cn)("text-foreground [&_[cmdk-group-heading]]:text-muted-foreground/80 overflow-hidden !px-0 py-4 [&_[cmdk-group-heading]]:px-4 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium", t),
                    ...n
                })
            }

            function T(e) {
                let {
                    className: t,
                    ...n
                } = e;
                return (0, o.jsx)(r.uB.Item, {
                    "data-slot": "command-item",
                    className: (0, b.cn)("data-[selected=true]:bg-muted2 data-[selected=true]:text-foreground [&_svg:not([class*='text-'])]:text-muted-foreground outline-hidden relative flex cursor-default select-none items-center gap-2 rounded-xl !px-4 py-1.5 text-sm data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0", t),
                    ...n
                })
            }
            var S = n(82746),
                A = n(56039),
                B = n(30477),
                E = n(74019);
            let P = [{
                    name: "Home",
                    href: "/",
                    description: "Main landing page",
                    keywords: ["landing", "main", "welcome"]
                }, {
                    name: "Account",
                    href: "/user",
                    description: "User account",
                    keywords: ["account", "user", "profile"]
                }, {
                    name: "All Components",
                    href: "/components",
                    description: "Browse component collections",
                    keywords: ["components", "library", "gallery", "browse", "templates", "videos"]
                }, {
                    name: "Login",
                    href: "/login",
                    description: "User authentication",
                    keywords: ["signin", "signup", "register", "account", "access", "user"]
                }, {
                    name: "Get started",
                    href: "/v1/skiper1",
                    description: "Get started",
                    keywords: ["preview", "view"]
                }],
                G = [{
                    name: "Quick Start",
                    href: "/docs/quick-start",
                    description: "Get started guide",
                    keywords: ["tutorial", "setup", "installation"]
                }, {
                    name: "Terms of Service",
                    href: "/docs/terms-of-service",
                    description: "Legal terms and conditions"
                }, {
                    name: "Privacy Policy",
                    href: "/docs/privacy-policy",
                    description: "Privacy and data protection"
                }, {
                    name: "Support",
                    href: "/docs/support",
                    description: "Get help with NUMI UI",
                    keywords: ["support", "help", "contact", "dm", "email", "touch"]
                }],
                V = () => {
                    let e = (0, r.wo)(e => e.value);
                    return (0, o.jsxs)("div", {
                        className: "bg-muted2/50 border-foreground/5 px-5.5 absolute bottom-0 left-0 flex h-12 w-full items-center justify-between border-t",
                        children: [(0, o.jsxs)("div", {
                            className: "fc text-foreground/50 gap-2 text-xs",
                            children: [(0, o.jsx)("span", {
                                className: "border-foreground/10 fc size-5 rounded-[4px] border",
                                children: (0, o.jsx)(i.A, {
                                    className: "size-3"
                                })
                            }), (0, o.jsx)("span", {
                                children: "Go To Page"
                            })]
                        }), e && "~" == e.split(" ")[0] && (0, o.jsxs)("div", {
                            className: "fc text-foreground/50 gap-2 text-xs",
                            children: [(0, o.jsx)("span", {
                                children: e.split(" ")[1]
                            }), (0, o.jsx)(s.A, {
                                className: "size-3"
                            })]
                        })]
                    })
                };

            function I() {
                let [e, t] = h.useState(!1), n = (0, x.useRouter)(), {
                    showSidebar: r,
                    setShowSidebar: i,
                    showPreview: w,
                    setShowPreview: j
                } = (0, E.c)(), {
                    setCrazyDarkTheme: k,
                    setCrazyLightTheme: I,
                    setCrazySystemTheme: M
                } = (0, B.useThemeToggle)({
                    variant: "rectangle",
                    start: "bottom-up"
                }), F = (0, f.Jd)(), {
                    logout: H
                } = (0, f.kH)(), U = async () => {
                    F ? (await y.N.auth.signOut(), g.o.success("Logged out successfully"), H()) : g.o.error("You are not logged in")
                };
                h.useEffect(() => {
                    let e = e => {
                        "k" === e.key && (e.metaKey || e.ctrlKey) && (e.preventDefault(), t(e => !e))
                    };
                    return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e)
                }, []);
                let O = e => {
                    t(!1), n.push(e)
                };
                return (0, o.jsxs)(o.Fragment, {
                    children: [(0, o.jsx)(v.A, {
                        title: "Command + K",
                        className: "fc size-full rounded-2xl",
                        children: (0, o.jsx)("span", {
                            className: "fc ac size-full cursor-pointer transition-all ease-in-out active:scale-95",
                            onClick: () => t(!0),
                            children: (0, o.jsx)(c.A, {
                                className: "size-4"
                            })
                        })
                    }), (0, o.jsx)(N, {
                        open: e,
                        onOpenChange: t,
                        showCloseButton: !1,
                        className: "!max-w-3xl border-none bg-transparent p-3 tracking-tight shadow-none",
                        children: (0, o.jsxs)("div", {
                            className: "border-foreground/5 bg-muted relative max-w-3xl overflow-hidden rounded-3xl border p-2 tracking-tight backdrop-blur-sm",
                            children: [(0, o.jsx)(C, {
                                placeholder: "Search Anything"
                            }), (0, o.jsx)("div", {
                                className: "absolute left-0 top-8 h-10 w-full",
                                children: (0, o.jsx)(A.z, {
                                    background: "var(--color-muted)",
                                    className: "z-1 h-[48px] w-full",
                                    side: "top",
                                    blur: "4px",
                                    stop: "60%"
                                })
                            }), (0, o.jsxs)(z, {
                                className: "mb-10 font-medium",
                                children: [(0, o.jsx)(_, {
                                    children: "No results found."
                                }), F && (0, o.jsx)(L, {
                                    heading: "User Info",
                                    children: (0, o.jsxs)(T, {
                                        keywords: ["user", "email", "user"],
                                        onSelect: () => O("/user"),
                                        children: [(0, o.jsx)(l.A, {
                                            className: "text-muted-foreground"
                                        }), (0, o.jsxs)("span", {
                                            className: "flex w-full items-center justify-between",
                                            children: [(0, o.jsx)("span", {
                                                children: null == F ? void 0 : F.email
                                            }), (0, o.jsxs)("span", {
                                                className: (0, b.cn)("capitalize", (null == F ? void 0 : F.membership_type) === "free" ? "text-muted-foreground" : "text-sky-500"),
                                                children: [null == F ? void 0 : F.membership_type, " Tier"]
                                            })]
                                        })]
                                    })
                                }), (0, o.jsx)(L, {
                                    heading: "Pages",
                                    children: P.map(e => (0, o.jsxs)(T, {
                                        keywords: e.keywords,
                                        onSelect: () => O(e.href),
                                        children: [(0, o.jsx)(d.A, {
                                            className: "text-muted-foreground"
                                        }), (0, o.jsxs)("span", {
                                            className: "hidden",
                                            children: [" ~ ", e.href, " "]
                                        }), (0, o.jsxs)("span", {
                                            children: [" ", e.name]
                                        })]
                                    }, e.name))
                                }), (0, o.jsx)(L, {
                                    heading: "Get started",
                                    children: G.map(e => (0, o.jsxs)(T, {
                                        keywords: e.keywords,
                                        onSelect: () => O(e.href),
                                        children: [(0, o.jsx)(u.A, {
                                            className: "text-muted-foreground"
                                        }), (0, o.jsxs)("span", {
                                            className: "hidden",
                                            children: [" ~ ", e.href]
                                        }), (0, o.jsxs)("span", {
                                            children: [" ", e.name]
                                        })]
                                    }, e.name))
                                }), (0, o.jsxs)(L, {
                                    heading: "Actions",
                                    children: [(0, o.jsxs)(T, {
                                        onSelect: () => {
                                            g.o.success("Sidebar toggled"), i(!r)
                                        },
                                        keywords: ["actions", "sidebar", "toggle", "show", "hide"],
                                        children: [(0, o.jsx)(p.A, {
                                            className: "size-3"
                                        }), (0, o.jsx)("span", {
                                            children: "Toggle Sidebar"
                                        }), (0, o.jsxs)("span", {
                                            className: "text-foreground/40 absolute right-2 flex items-end gap-2",
                                            children: [(0, o.jsx)("span", {
                                                className: "border-foreground/10 fc size-5 rounded-[4px] border",
                                                children: (0, o.jsx)(c.A, {
                                                    className: "!size-3"
                                                })
                                            }), "+", (0, o.jsx)("span", {
                                                children: " B"
                                            })]
                                        })]
                                    }), (0, o.jsxs)(T, {
                                        onSelect: () => {
                                            j(!w)
                                        },
                                        keywords: ["actions", "preview", "toggle", "show", "hide"],
                                        children: [(0, o.jsx)(p.A, {
                                            className: "size-3"
                                        }), (0, o.jsx)("span", {
                                            children: "Toggle Preview"
                                        }), (0, o.jsxs)("span", {
                                            className: "text-foreground/40 absolute right-2 flex items-end gap-2",
                                            children: [(0, o.jsx)("span", {
                                                className: "border-foreground/10 fc size-5 rounded-[4px] border",
                                                children: (0, o.jsx)(c.A, {
                                                    className: "!size-3"
                                                })
                                            }), "+", (0, o.jsx)("span", {
                                                children: "J"
                                            })]
                                        })]
                                    }), (0, o.jsxs)(T, {
                                        onSelect: () => {
                                            k()
                                        },
                                        keywords: ["actions", "theme", "toggle", "dark"],
                                        children: [(0, o.jsx)(p.A, {
                                            className: "size-3"
                                        }), (0, o.jsx)("span", {
                                            children: "Use Dark Theme"
                                        })]
                                    }), (0, o.jsxs)(T, {
                                        onSelect: () => {
                                            I()
                                        },
                                        keywords: ["actions", "theme", "toggle", "light"],
                                        children: [(0, o.jsx)(p.A, {
                                            className: "size-3"
                                        }), (0, o.jsx)("span", {
                                            children: "Use Light Theme"
                                        })]
                                    }), (0, o.jsxs)(T, {
                                        onSelect: () => {
                                            M()
                                        },
                                        keywords: ["actions", "theme", "toggle", "system"],
                                        children: [(0, o.jsx)(p.A, {
                                            className: "size-3"
                                        }), (0, o.jsx)("span", {
                                            children: "Use System Theme"
                                        })]
                                    }), (0, o.jsxs)(T, {
                                        keywords: ["actions", "logout", "sign out", "sign out of account", "user"],
                                        onSelect: U,
                                        children: [(0, o.jsx)(p.A, {
                                            className: "size-3"
                                        }), (0, o.jsx)("span", {
                                            children: "LogOut"
                                        })]
                                    }), (0, o.jsxs)(T, {
                                        keywords: ["actions", "reload", "refresh", "reset", "reset page"],
                                        onSelect: () => {
                                            window.location.reload()
                                        },
                                        children: [(0, o.jsx)(p.A, {
                                            className: "size-3"
                                        }), (0, o.jsx)("span", {
                                            children: "Reload"
                                        }), (0, o.jsxs)("span", {
                                            className: "text-foreground/40 absolute right-2 flex items-end gap-2",
                                            children: [(0, o.jsx)("span", {
                                                className: "border-foreground/10 fc size-5 rounded-[4px] border",
                                                children: (0, o.jsx)(c.A, {
                                                    className: "!size-3"
                                                })
                                            }), "+", (0, o.jsx)("span", {
                                                children: " R"
                                            })]
                                        })]
                                    }), (0, o.jsxs)(T, {
                                        keywords: ["actions", "founder", "X.com", "founder twitter", "who built this", "follow"],
                                        onSelect: () => {
                                            window.open("https://x.com/Gur__vi", "_blank")
                                        },
                                        children: [(0, o.jsx)(s.A, {}), (0, o.jsx)("span", {
                                            className: "hidden",
                                            children: " ~ https://x.com/Gur__vi "
                                        }), (0, o.jsx)("span", {
                                            children: "Visit Founder"
                                        })]
                                    }), (0, o.jsxs)(T, {
                                        keywords: ["support", "help", "contact", "dm", "email", "touch"],
                                        onSelect: () => {
                                            window.open("mailto:hello@numi-ui.com", "_blank")
                                        },
                                        children: [(0, o.jsx)(s.A, {}), (0, o.jsx)("span", {
                                            className: "hidden",
                                            children: " ~ hello@numi-ui.com "
                                        }), (0, o.jsx)("span", {
                                            children: "Get Support"
                                        })]
                                    })]
                                }), (0, o.jsx)(L, {
                                    heading: "Components",
                                    children: S.T8.map((e, r) => {
                                        var i;
                                        return (0, o.jsxs)(T, {
                                            keywords: null != (i = e.tags) ? i : [],
                                            onSelect: () => {
                                                var o;
                                                return o = e.id, void(t(!1), n.push("/v1/".concat(o)))
                                            },
                                            className: (0, b.cn)("group"),
                                            children: [(0, o.jsx)(m.A, {}), (0, o.jsxs)("span", {
                                                className: "hidden",
                                                children: [" ~ ", "v1/".concat(e.id), " "]
                                            }), (0, o.jsxs)("span", {
                                                className: "flex",
                                                children: [" ", e.name, " ", (null == e ? void 0 : e.label) && (0, o.jsxs)("span", {
                                                    className: "flex items-center gap-1 pl-2",
                                                    children: [(0, o.jsx)("span", {
                                                        className: "text-xs font-normal capitalize text-sky-500",
                                                        children: e.label
                                                    }), (0, o.jsxs)("svg", {
                                                        width: "20",
                                                        height: "20",
                                                        viewBox: "0 0 16 16",
                                                        fill: "none",
                                                        xmlns: "http://www.w3.org/2000/svg",
                                                        children: [(0, o.jsx)(a.P.path, {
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
                                                        }), (0, o.jsx)(a.P.path, {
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
                                                }), " "]
                                            }), (0, o.jsxs)("span", {
                                                className: "text-foreground/50 absolute right-2 text-xs font-normal opacity-0 group-data-[selected=true]:opacity-100",
                                                children: [e.collection_name, " \xa0 [ ", e.tier, " ]"]
                                            })]
                                        }, r)
                                    })
                                })]
                            }), (0, o.jsx)(V, {})]
                        })
                    })]
                })
            }
        },
        85729: (e, t, n) => {
            "use strict";
            n.d(t, {
                Cf: () => d,
                L3: () => p,
                c7: () => u,
                lG: () => s,
                rr: () => m
            });
            var o = n(54698),
                r = n(86797),
                a = n(63973);
            n(94050);
            var i = n(20229);

            function s(e) {
                let { ...t
                } = e;
                return (0, o.jsx)(r.bL, {
                    "data-slot": "dialog",
                    ...t
                })
            }

            function c(e) {
                let { ...t
                } = e;
                return (0, o.jsx)(r.ZL, {
                    "data-slot": "dialog-portal",
                    ...t
                })
            }

            function l(e) {
                let {
                    className: t,
                    ...n
                } = e;
                return (0, o.jsx)(r.hJ, {
                    "data-slot": "dialog-overlay",
                    className: (0, i.cn)("data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50", t),
                    ...n
                })
            }

            function d(e) {
                let {
                    className: t,
                    children: n,
                    showCloseButton: s = !0,
                    ...d
                } = e;
                return (0, o.jsxs)(c, {
                    "data-slot": "dialog-portal",
                    children: [(0, o.jsx)(l, {
                        className: "bg-black/20"
                    }), (0, o.jsxs)(r.UC, {
                        "data-slot": "dialog-content",
                        className: (0, i.cn)("bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed left-[50%] top-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg", t),
                        ...d,
                        children: [n, s && (0, o.jsxs)(r.bm, {
                            "data-slot": "dialog-close",
                            className: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground rounded-xs focus:outline-hidden absolute right-4 top-4 opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 disabled:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
                            children: [(0, o.jsx)(a.A, {}), (0, o.jsx)("span", {
                                className: "sr-only",
                                children: "Close"
                            })]
                        })]
                    })]
                })
            }

            function u(e) {
                let {
                    className: t,
                    ...n
                } = e;
                return (0, o.jsx)("div", {
                    "data-slot": "dialog-header",
                    className: (0, i.cn)("flex flex-col gap-2 text-center sm:text-left", t),
                    ...n
                })
            }

            function p(e) {
                let {
                    className: t,
                    ...n
                } = e;
                return (0, o.jsx)(r.hE, {
                    "data-slot": "dialog-title",
                    className: (0, i.cn)("text-lg font-semibold leading-none", t),
                    ...n
                })
            }

            function m(e) {
                let {
                    className: t,
                    ...n
                } = e;
                return (0, o.jsx)(r.VY, {
                    "data-slot": "dialog-description",
                    className: (0, i.cn)("text-muted-foreground text-sm", t),
                    ...n
                })
            }
        }
    }
]);