(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [4345], {
        10020: (e, s, l) => {
            Promise.resolve().then(l.bind(l, 47030))
        },
        26159: (e, s, l) => {
            "use strict";
            l.d(s, {
                F: () => t,
                cx: () => a
            });
            var r = l(935);
            let c = e => "boolean" == typeof e ? `${e}` : 0 === e ? "0" : e,
                a = r.$,
                t = (e, s) => l => {
                    var r;
                    if ((null == s ? void 0 : s.variants) == null) return a(e, null == l ? void 0 : l.class, null == l ? void 0 : l.className);
                    let {
                        variants: t,
                        defaultVariants: i
                    } = s, n = Object.keys(t).map(e => {
                        let s = null == l ? void 0 : l[e],
                            r = null == i ? void 0 : i[e];
                        if (null === s) return null;
                        let a = c(s) || c(r);
                        return t[e][a]
                    }), o = l && Object.entries(l).reduce((e, s) => {
                        let [l, r] = s;
                        return void 0 === r || (e[l] = r), e
                    }, {});
                    return a(e, n, null == s || null == (r = s.compoundVariants) ? void 0 : r.reduce((e, s) => {
                        let {
                            class: l,
                            className: r,
                            ...c
                        } = s;
                        return Object.entries(c).every(e => {
                            let [s, l] = e;
                            return Array.isArray(l) ? l.includes({ ...i,
                                ...o
                            }[s]) : ({ ...i,
                                ...o
                            })[s] === l
                        }) ? [...e, l, r] : e
                    }, []), null == l ? void 0 : l.class, null == l ? void 0 : l.className)
                }
        },
        47030: (e, s, l) => {
            "use strict";
            l.r(s), l.d(s, {
                default: () => u
            });
            var r = l(54698),
                c = l(73114),
                a = l(53080),
                t = l.n(a),
                i = l(12525),
                n = l(47788),
                o = l(82440);
            let u = () => {
                let e = (0, i.useRouter)();
                return (0, r.jsx)("div", {
                    className: "bg-muted flex min-h-screen items-center justify-center",
                    children: (0, r.jsxs)("div", {
                        className: "space-y-6 text-center",
                        children: [(0, r.jsx)("h3", {
                            className: "docs-h3-s",
                            children: "404 page not found"
                        }), (0, r.jsxs)("div", {
                            className: "docs-p mt-4 flex flex-col items-center gap-2",
                            children: [(0, r.jsx)("p", {
                                children: "Bruh you're looking for something that doesn't exist"
                            }), (0, r.jsxs)("div", {
                                className: "fc gap-4",
                                children: [(0, r.jsxs)("div", {
                                    onClick: () => {
                                        e.back()
                                    },
                                    className: "fc relative cursor-pointer gap-2 active:scale-95",
                                    children: [(0, r.jsx)(n.A, {
                                        title: "Go back",
                                        className: "fc bg-muted4 r size-8",
                                        children: (0, r.jsx)("span", {
                                            className: "fc size-full cursor-pointer",
                                            children: (0, r.jsx)(c.A, {
                                                className: "size-4"
                                            })
                                        })
                                    }), "Go back"]
                                }), (0, r.jsxs)(t(), {
                                    href: "/",
                                    className: "fc relative cursor-pointer gap-2 active:scale-95",
                                    children: [(0, r.jsx)(n.A, {
                                        title: "Go back",
                                        className: "fc bg-muted4 r size-8",
                                        children: (0, r.jsx)("span", {
                                            className: "fc size-full cursor-pointer",
                                            children: (0, r.jsx)("img", {
                                                src: "/logos/logo.svg",
                                                alt: "Logo",
                                                className: "size-6"
                                            })
                                        })
                                    }), "Home"]
                                }), (0, r.jsxs)("div", {
                                    className: "fc relative cursor-pointer gap-2 active:scale-95",
                                    children: [(0, r.jsx)("span", {
                                        className: "fc bg-muted4 r size-8 cursor-pointer",
                                        children: (0, r.jsx)(o.CommandButton, {})
                                    }), "Search"]
                                })]
                            })]
                        })]
                    })
                })
            }
        },
        73114: (e, s, l) => {
            "use strict";
            l.d(s, {
                A: () => r
            });
            let r = (0, l(73659).A)("circle-arrow-out-up-left", [
                ["path", {
                    d: "M2 8V2h6",
                    key: "hiwtdz"
                }],
                ["path", {
                    d: "m2 2 10 10",
                    key: "1oh8rs"
                }],
                ["path", {
                    d: "M12 2A10 10 0 1 1 2 12",
                    key: "rrk4fa"
                }]
            ])
        }
    },
    e => {
        e.O(0, [332, 4845, 5743, 3080, 8548, 744, 6868, 4280, 7751, 8569, 7043, 6533, 2746, 2440, 6435, 1490, 7358], () => e(e.s = 10020)), _N_E = e.O()
    }
]);