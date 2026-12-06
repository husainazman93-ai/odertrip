module.exports = [
"[project]/root/odertrip-website/odertrip_website/nextjs_space/components/floating-whatsapp.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FloatingWhatsApp
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/root/odertrip-website/odertrip_website/nextjs_space/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/root/odertrip-website/odertrip_website/nextjs_space/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/root/odertrip-website/odertrip_website/nextjs_space/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/root/odertrip-website/odertrip_website/nextjs_space/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
'use client';
;
;
;
const WA_LINK = 'https://wa.me/601112127616';
function FloatingWhatsApp() {
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const timer = setTimeout(()=>setVisible(true), 2000);
        return ()=>clearTimeout(timer);
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
        children: visible && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].a, {
            href: WA_LINK,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold text-sm px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300",
            initial: {
                opacity: 0,
                scale: 0.5,
                y: 20
            },
            animate: {
                opacity: 1,
                scale: 1,
                y: 0
            },
            exit: {
                opacity: 0,
                scale: 0.5
            },
            whileHover: {
                scale: 1.05
            },
            "aria-label": "Hubungi kami di WhatsApp",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    width: "22",
                    height: "22",
                    viewBox: "0 0 24 24",
                    fill: "currentColor",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
                    }, void 0, false, {
                        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/floating-whatsapp.tsx",
                        lineNumber: 31,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/floating-whatsapp.tsx",
                    lineNumber: 30,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "hidden sm:inline",
                    children: "WhatsApp Kami"
                }, void 0, false, {
                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/floating-whatsapp.tsx",
                    lineNumber: 33,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/floating-whatsapp.tsx",
            lineNumber: 19,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/floating-whatsapp.tsx",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
}),
"[project]/root/odertrip-website/odertrip_website/nextjs_space/components/header.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/root/odertrip-website/odertrip_website/nextjs_space/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/root/odertrip-website/odertrip_website/nextjs_space/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/root/odertrip-website/odertrip_website/nextjs_space/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
'use client';
;
;
;
const WA_LINK = 'https://wa.me/601112127616';
const NAV_LINKS = [
    {
        label: 'Barang Hot',
        href: '#hot-products'
    },
    {
        label: 'Kalkulator',
        href: '#calculator'
    },
    {
        label: 'Cara Order',
        href: '#how-to-order'
    },
    {
        label: 'Kenapa Kami',
        href: '#why-odertrip'
    },
    {
        label: 'Negara',
        href: '#countries'
    }
];
function Header() {
    const [scrolled, setScrolled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [menuOpen, setMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const onScroll = ()=>setScrolled(window.scrollY > 20);
        onScroll();
        window.addEventListener('scroll', onScroll, {
            passive: true
        });
        return ()=>window.removeEventListener('scroll', onScroll);
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].header, {
        initial: {
            y: -80,
            opacity: 0
        },
        animate: {
            y: 0,
            opacity: 1
        },
        transition: {
            duration: 0.5
        },
        className: `fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#1A2B4A]/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-6xl mx-auto px-5 sm:px-6 flex items-center justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "#hero",
                        className: "flex items-center gap-2 group",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "flex items-center justify-center w-9 h-9 rounded-lg bg-[#FF7A00] text-white font-extrabold text-lg shadow-md group-hover:scale-105 transition-transform",
                                children: "O"
                            }, void 0, false, {
                                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/header.tsx",
                                lineNumber: 41,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-white font-extrabold text-lg tracking-tight",
                                children: [
                                    "ODERTRIP",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[#FF7A00]",
                                        children: ".MY"
                                    }, void 0, false, {
                                        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/header.tsx",
                                        lineNumber: 45,
                                        columnNumber: 21
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/header.tsx",
                                lineNumber: 44,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/header.tsx",
                        lineNumber: 40,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "hidden md:flex items-center gap-8",
                        children: [
                            NAV_LINKS.map((link)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: link.href,
                                    className: "text-white/80 hover:text-white text-sm font-medium transition-colors",
                                    children: link.label
                                }, link.href, false, {
                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/header.tsx",
                                    lineNumber: 52,
                                    columnNumber: 13
                                }, this)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: WA_LINK,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "bg-[#FF7A00] hover:bg-[#E56E00] text-white font-semibold text-sm px-5 py-2.5 rounded-lg shadow-md hover:shadow-lg transition-all hover:scale-105",
                                children: "WhatsApp Kami"
                            }, void 0, false, {
                                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/header.tsx",
                                lineNumber: 60,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/header.tsx",
                        lineNumber: 50,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "md:hidden flex flex-col gap-1.5 p-2",
                        onClick: ()=>setMenuOpen((v)=>!v),
                        "aria-label": menuOpen ? 'Tutup menu' : 'Buka menu',
                        "aria-expanded": menuOpen,
                        "aria-controls": "mobile-menu",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `block w-6 h-0.5 bg-white transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`
                            }, void 0, false, {
                                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/header.tsx",
                                lineNumber: 79,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `block w-6 h-0.5 bg-white transition-all ${menuOpen ? 'opacity-0' : ''}`
                            }, void 0, false, {
                                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/header.tsx",
                                lineNumber: 80,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `block w-6 h-0.5 bg-white transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`
                            }, void 0, false, {
                                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/header.tsx",
                                lineNumber: 81,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/header.tsx",
                        lineNumber: 71,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/header.tsx",
                lineNumber: 38,
                columnNumber: 7
            }, this),
            menuOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].nav, {
                id: "mobile-menu",
                initial: {
                    opacity: 0,
                    height: 0
                },
                animate: {
                    opacity: 1,
                    height: 'auto'
                },
                className: "md:hidden bg-[#1A2B4A]/98 backdrop-blur-md border-t border-white/10 mt-3",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "px-6 py-4 flex flex-col gap-1",
                    children: [
                        NAV_LINKS.map((link)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: link.href,
                                onClick: ()=>setMenuOpen(false),
                                className: "text-white/80 hover:text-white py-3 text-base font-medium border-b border-white/5",
                                children: link.label
                            }, link.href, false, {
                                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/header.tsx",
                                lineNumber: 95,
                                columnNumber: 15
                            }, this)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: WA_LINK,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            onClick: ()=>setMenuOpen(false),
                            className: "mt-3 bg-[#FF7A00] text-white font-semibold text-center py-3 rounded-lg",
                            children: "WhatsApp Kami"
                        }, void 0, false, {
                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/header.tsx",
                            lineNumber: 104,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/header.tsx",
                    lineNumber: 93,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/header.tsx",
                lineNumber: 87,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/header.tsx",
        lineNumber: 28,
        columnNumber: 5
    }, this);
}
}),
"[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/countries.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Countries
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/root/odertrip-website/odertrip_website/nextjs_space/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/root/odertrip-website/odertrip_website/nextjs_space/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
'use client';
;
;
const COUNTRY_DATA = [
    {
        flag: '🇨🇳',
        name: 'China',
        platforms: 'Pinduoduo, Taobao, 1688',
        popular: 'Elektronik, barangan dapur, fesyen, kosmetik',
        color: '#E53935'
    },
    {
        flag: '🇮🇩',
        name: 'Indonesia',
        platforms: 'Shopee ID, Tokopedia',
        popular: 'Fesyen batik, makanan, aksesori',
        color: '#D32F2F'
    },
    {
        flag: '🇯🇵',
        name: 'Jepun',
        platforms: 'Mercari, Rakuten',
        popular: 'Skincare, barangan vintage, elektronik, figurin',
        color: '#C62828'
    },
    {
        flag: '🇰🇷',
        name: 'Korea',
        platforms: 'Olive Young',
        popular: 'Skincare K-beauty, makeup, patch kecantikan',
        color: '#1565C0'
    },
    {
        flag: '🇺🇸',
        name: 'United States',
        platforms: 'Amazon, eBay',
        popular: 'Elektronik, pakaian, produk hiasan',
        color: '#1E88E5'
    },
    {
        flag: '🇬🇧',
        name: 'United Kingdom',
        platforms: 'Amazon UK, eBay',
        popular: 'Fesyen, skincare, barangan hiasan',
        color: '#1E88E5'
    }
];
function Countries() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "countries",
        className: "py-16 sm:py-24",
        style: {
            background: '#F7F8FA'
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-5xl mx-auto px-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].h2, {
                    className: "text-2xl sm:text-3xl font-bold text-center tracking-tight mb-4",
                    style: {
                        color: '#1A2B4A'
                    },
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: true
                    },
                    transition: {
                        duration: 0.5
                    },
                    children: "🌍 Negara Yang Kami Cover"
                }, void 0, false, {
                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/countries.tsx",
                    lineNumber: 54,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].p, {
                    className: "text-center text-gray-400 text-sm mb-12",
                    initial: {
                        opacity: 0
                    },
                    whileInView: {
                        opacity: 1
                    },
                    viewport: {
                        once: true
                    },
                    transition: {
                        duration: 0.5,
                        delay: 0.1
                    },
                    children: "China, Indonesia, Jepun, Korea — dan US/UK untuk pilihan barang."
                }, void 0, false, {
                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/countries.tsx",
                    lineNumber: 64,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-6",
                    children: COUNTRY_DATA.map((c, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            className: "bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1",
                            initial: {
                                opacity: 0,
                                y: 25
                            },
                            whileInView: {
                                opacity: 1,
                                y: 0
                            },
                            viewport: {
                                once: true
                            },
                            transition: {
                                duration: 0.5,
                                delay: i * 0.1
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-1.5",
                                    style: {
                                        background: c.color
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/countries.tsx",
                                    lineNumber: 85,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "p-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-3 mb-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-4xl",
                                                    children: c.flag
                                                }, void 0, false, {
                                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/countries.tsx",
                                                    lineNumber: 88,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-xl font-bold",
                                                    style: {
                                                        color: '#1A2B4A'
                                                    },
                                                    children: c.name
                                                }, void 0, false, {
                                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/countries.tsx",
                                                    lineNumber: 89,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/countries.tsx",
                                            lineNumber: 87,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mb-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-xs font-semibold uppercase tracking-wider text-[#FF7A00]",
                                                    children: "Platform"
                                                }, void 0, false, {
                                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/countries.tsx",
                                                    lineNumber: 94,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm text-gray-600 mt-0.5",
                                                    children: c.platforms
                                                }, void 0, false, {
                                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/countries.tsx",
                                                    lineNumber: 95,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/countries.tsx",
                                            lineNumber: 93,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-xs font-semibold uppercase tracking-wider text-[#FF7A00]",
                                                    children: "Popular"
                                                }, void 0, false, {
                                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/countries.tsx",
                                                    lineNumber: 98,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm text-gray-600 mt-0.5",
                                                    children: c.popular
                                                }, void 0, false, {
                                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/countries.tsx",
                                                    lineNumber: 99,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/countries.tsx",
                                            lineNumber: 97,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/countries.tsx",
                                    lineNumber: 86,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, c.name, true, {
                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/countries.tsx",
                            lineNumber: 76,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/countries.tsx",
                    lineNumber: 74,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/countries.tsx",
            lineNumber: 53,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/countries.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
}),
"[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Hero
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/root/odertrip-website/odertrip_website/nextjs_space/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/root/odertrip-website/odertrip_website/nextjs_space/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/root/odertrip-website/odertrip_website/nextjs_space/node_modules/next/dist/client/image-component.js [app-ssr] (ecmascript) <export Image as default>");
'use client';
;
;
;
const WA_LINK = 'https://wa.me/601112127616';
function Hero() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "hero",
        className: "relative min-h-screen flex items-center overflow-hidden pt-28 pb-16",
        style: {
            background: 'linear-gradient(135deg, #1A2B4A 0%, #0F1B30 55%, #1A2B4A 100%)'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 opacity-[0.04]",
                style: {
                    backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                    backgroundSize: '40px 40px'
                }
            }, void 0, false, {
                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-[#FF7A00] opacity-10 blur-[120px]"
            }, void 0, false, {
                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                lineNumber: 24,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute bottom-0 -right-20 w-[28rem] h-[28rem] rounded-full bg-[#FF7A00] opacity-[0.08] blur-[120px]"
            }, void 0, false, {
                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                lineNumber: 25,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10 max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center w-full",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-center lg:text-left",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                initial: {
                                    opacity: 0,
                                    y: 30
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    duration: 0.7
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[#FF7A00] text-lg",
                                            children: "🌏"
                                        }, void 0, false, {
                                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                                            lineNumber: 36,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-white/80 text-sm font-medium tracking-wide",
                                            children: "China · Indonesia · Jepun · Korea"
                                        }, void 0, false, {
                                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                                            lineNumber: 37,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                                    lineNumber: 35,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                                lineNumber: 30,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].h1, {
                                className: "text-3xl sm:text-4xl md:text-5xl lg:text-[3.3rem] font-extrabold text-white leading-[1.1] tracking-tight mb-6",
                                initial: {
                                    opacity: 0,
                                    y: 40
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    duration: 0.7,
                                    delay: 0.15
                                },
                                children: [
                                    "Barang Luar Negara,",
                                    ' ',
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[#FF7A00]",
                                        children: "Kami Tolong Orderkan."
                                    }, void 0, false, {
                                        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                                        lineNumber: 50,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                                        lineNumber: 51,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-white/90",
                                        children: "Kau Tunggu Di Rumah Saja."
                                    }, void 0, false, {
                                        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                                        lineNumber: 52,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                                lineNumber: 43,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].p, {
                                className: "text-white/60 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 mb-8",
                                initial: {
                                    opacity: 0,
                                    y: 30
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    duration: 0.6,
                                    delay: 0.3
                                },
                                children: "Servis personal shopper dipercayai — order dari luar negara tanpa perlu akaun asing atau kad kredit antarabangsa."
                            }, void 0, false, {
                                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                                lineNumber: 55,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3",
                                initial: {
                                    opacity: 0,
                                    y: 20
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    duration: 0.5,
                                    delay: 0.45
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "#calculator",
                                        className: "inline-flex items-center justify-center gap-2 border border-white/25 bg-white/10 hover:bg-white/20 text-white font-semibold text-base sm:text-lg px-8 py-4 rounded-xl transition-all duration-300 hover:scale-[1.02]",
                                        children: "Kira Harga Dahulu"
                                    }, void 0, false, {
                                        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                                        lineNumber: 70,
                                        columnNumber: 23
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: WA_LINK,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "inline-flex items-center justify-center gap-3 bg-[#FF7A00] hover:bg-[#E56E00] text-white font-bold text-base sm:text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                width: "24",
                                                height: "24",
                                                viewBox: "0 0 24 24",
                                                fill: "currentColor",
                                                className: "flex-shrink-0",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.297-.01-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
                                                }, void 0, false, {
                                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                                                    lineNumber: 83,
                                                    columnNumber: 27
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                                                lineNumber: 82,
                                                columnNumber: 25
                                            }, this),
                                            "Order via WhatsApp"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                                        lineNumber: 76,
                                        columnNumber: 23
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                                lineNumber: 64,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                className: "flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 mt-8 text-white/50 text-sm",
                                initial: {
                                    opacity: 0
                                },
                                animate: {
                                    opacity: 1
                                },
                                transition: {
                                    duration: 0.6,
                                    delay: 0.6
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "flex items-center gap-1.5",
                                        children: "✅ Seller disemak"
                                    }, void 0, false, {
                                        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                                        lineNumber: 96,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "flex items-center gap-1.5",
                                        children: "📲 Update setiap hari"
                                    }, void 0, false, {
                                        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                                        lineNumber: 97,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "flex items-center gap-1.5",
                                        children: "📦 Pos seluruh Malaysia"
                                    }, void 0, false, {
                                        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                                        lineNumber: 98,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                                lineNumber: 90,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                        lineNumber: 29,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        className: "relative",
                        initial: {
                            opacity: 0,
                            scale: 0.92,
                            y: 30
                        },
                        animate: {
                            opacity: 1,
                            scale: 1,
                            y: 0
                        },
                        transition: {
                            duration: 0.8,
                            delay: 0.3
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                    src: "/images/shopping-phone.png",
                                    alt: "Pelanggan membeli-belah dalam talian dari telefon dengan barang dan parcel di atas meja",
                                    fill: true,
                                    priority: true,
                                    sizes: "(max-width: 1024px) 100vw, 50vw",
                                    className: "object-cover"
                                }, void 0, false, {
                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                                    lineNumber: 110,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                                lineNumber: 109,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                className: "absolute -bottom-5 -left-3 sm:left-6 bg-white rounded-2xl shadow-xl px-5 py-3 flex items-center gap-3",
                                initial: {
                                    opacity: 0,
                                    y: 20
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    duration: 0.5,
                                    delay: 0.9
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-2xl",
                                        children: "🚚"
                                    }, void 0, false, {
                                        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                                        lineNumber: 126,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[#1A2B4A] font-bold text-sm leading-tight",
                                                children: "Sampai ke rumah"
                                            }, void 0, false, {
                                                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                                                lineNumber: 128,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-gray-400 text-xs",
                                                children: "Lahad Datu → Seluruh Malaysia"
                                            }, void 0, false, {
                                                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                                                lineNumber: 129,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                                        lineNumber: 127,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                                lineNumber: 120,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                        lineNumber: 103,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
                lineNumber: 27,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hero.tsx",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
}),
"[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hot-products.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HotProducts
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/root/odertrip-website/odertrip_website/nextjs_space/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/root/odertrip-website/odertrip_website/nextjs_space/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/root/odertrip-website/odertrip_website/nextjs_space/node_modules/next/dist/client/image-component.js [app-ssr] (ecmascript) <export Image as default>");
'use client';
;
;
;
const WA_LINK = 'https://wa.me/601112127616';
const PRODUCTS = [
    {
        name: 'Moka Pot Aluminium',
        country: 'China 🇨🇳',
        price: 85,
        image: '/images/prod-moka.png'
    },
    {
        name: 'Tumbler Insulated 40oz',
        country: 'China 🇨🇳',
        price: 65,
        image: '/images/prod-tumbler.png'
    },
    {
        name: 'Skincare Set',
        country: 'Korea 🇰🇷',
        price: 120,
        image: '/images/prod-skincare.png'
    },
    {
        name: 'Baju Kemeja Oversize',
        country: 'Indonesia 🇮🇩',
        price: 55,
        image: '/images/prod-kemeja.png'
    }
];
function HotProducts() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "hot-products",
        className: "py-20 sm:py-28 bg-white",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-6xl mx-auto px-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].h2, {
                    className: "text-3xl sm:text-4xl font-extrabold text-center tracking-tight mb-3",
                    style: {
                        color: '#1A2B4A'
                    },
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: true
                    },
                    transition: {
                        duration: 0.5
                    },
                    children: "🔥 Barang Hot"
                }, void 0, false, {
                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hot-products.tsx",
                    lineNumber: 39,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].p, {
                    className: "text-center text-gray-500 text-base mb-14",
                    initial: {
                        opacity: 0
                    },
                    whileInView: {
                        opacity: 1
                    },
                    viewport: {
                        once: true
                    },
                    transition: {
                        duration: 0.5,
                        delay: 0.1
                    },
                    children: "Barang paling laris yang pelanggan kami order."
                }, void 0, false, {
                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hot-products.tsx",
                    lineNumber: 49,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6",
                    children: PRODUCTS.map((p, i)=>{
                        const waHref = `${WA_LINK}?text=${encodeURIComponent(`Hi Odertrip! Saya berminat nak order: ${p.name} (${p.country}) — RM${p.price}. Boleh tolong orderkan?`)}`;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            className: "group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 flex flex-col",
                            initial: {
                                opacity: 0,
                                y: 25
                            },
                            whileInView: {
                                opacity: 1,
                                y: 0
                            },
                            viewport: {
                                once: true
                            },
                            transition: {
                                duration: 0.5,
                                delay: i * 0.1
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative aspect-square bg-gray-50 overflow-hidden",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                        src: p.image,
                                        alt: `${p.name} dari ${p.country}`,
                                        fill: true,
                                        sizes: "(max-width: 1024px) 50vw, 25vw",
                                        className: "object-cover group-hover:scale-105 transition-transform duration-500"
                                    }, void 0, false, {
                                        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hot-products.tsx",
                                        lineNumber: 75,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hot-products.tsx",
                                    lineNumber: 74,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "p-4 sm:p-5 flex flex-col flex-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1",
                                            children: p.country
                                        }, void 0, false, {
                                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hot-products.tsx",
                                            lineNumber: 86,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-sm sm:text-base font-bold mb-3 leading-snug",
                                            style: {
                                                color: '#1A2B4A'
                                            },
                                            children: p.name
                                        }, void 0, false, {
                                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hot-products.tsx",
                                            lineNumber: 89,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-auto",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-2xl sm:text-3xl font-extrabold mb-3",
                                                    style: {
                                                        color: '#FF7A00'
                                                    },
                                                    children: [
                                                        "RM",
                                                        p.price
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hot-products.tsx",
                                                    lineNumber: 93,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: waHref,
                                                    target: "_blank",
                                                    rel: "noopener noreferrer",
                                                    className: "w-full flex items-center justify-center gap-1.5 bg-[#FF7A00] hover:bg-[#E56E00] text-white font-bold text-sm py-3 rounded-xl transition-all duration-300 hover:shadow-lg",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                            width: "16",
                                                            height: "16",
                                                            viewBox: "0 0 24 24",
                                                            fill: "currentColor",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
                                                            }, void 0, false, {
                                                                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hot-products.tsx",
                                                                lineNumber: 103,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hot-products.tsx",
                                                            lineNumber: 102,
                                                            columnNumber: 23
                                                        }, this),
                                                        "Order Barang Ni"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hot-products.tsx",
                                                    lineNumber: 96,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hot-products.tsx",
                                            lineNumber: 92,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hot-products.tsx",
                                    lineNumber: 85,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, p.name, true, {
                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hot-products.tsx",
                            lineNumber: 65,
                            columnNumber: 15
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hot-products.tsx",
                    lineNumber: 59,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hot-products.tsx",
            lineNumber: 38,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/hot-products.tsx",
        lineNumber: 37,
        columnNumber: 5
    }, this);
}
}),
"[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/how-to-order.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HowToOrder
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/root/odertrip-website/odertrip_website/nextjs_space/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/root/odertrip-website/odertrip_website/nextjs_space/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
'use client';
;
;
const STEPS = [
    {
        num: 1,
        icon: '📸',
        title: 'Screenshot Barang',
        desc: 'Screenshot barang yang anda nak dari Pinduoduo, Taobao, Shopee ID, Mercari, Olive Young atau mana-mana platform.'
    },
    {
        num: 2,
        icon: '📲',
        title: 'Hantar ke WhatsApp Odertrip',
        desc: 'Hantar screenshot tersebut ke WhatsApp kami. Kami akan bagi quotation lengkap.'
    },
    {
        num: 3,
        icon: '✅',
        title: 'Bayar Deposit 50%',
        desc: 'Bayar deposit 50%, kami terus orderkan. Kami update status setiap hari sampai barang sampai ke tangan anda.'
    }
];
function HowToOrder() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "how-to-order",
        className: "py-16 sm:py-24",
        style: {
            background: '#1A2B4A'
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-5xl mx-auto px-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].h2, {
                    className: "text-2xl sm:text-3xl font-bold text-center text-white tracking-tight mb-4",
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: true
                    },
                    transition: {
                        duration: 0.5
                    },
                    children: "📋 Cara Order"
                }, void 0, false, {
                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/how-to-order.tsx",
                    lineNumber: 30,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].p, {
                    className: "text-center text-white/50 text-sm mb-12",
                    initial: {
                        opacity: 0
                    },
                    whileInView: {
                        opacity: 1
                    },
                    viewport: {
                        once: true
                    },
                    transition: {
                        duration: 0.5,
                        delay: 0.1
                    },
                    children: "3 langkah mudah — siap!"
                }, void 0, false, {
                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/how-to-order.tsx",
                    lineNumber: 39,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid md:grid-cols-3 gap-6",
                    children: STEPS.map((step, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            className: "relative bg-white/[0.06] backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition-all duration-300",
                            initial: {
                                opacity: 0,
                                y: 30
                            },
                            whileInView: {
                                opacity: 1,
                                y: 0
                            },
                            viewport: {
                                once: true
                            },
                            transition: {
                                duration: 0.5,
                                delay: i * 0.15
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-12 h-12 rounded-full bg-[#FF7A00] flex items-center justify-center text-white font-bold text-lg mx-auto mb-4",
                                    children: step.num
                                }, void 0, false, {
                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/how-to-order.tsx",
                                    lineNumber: 59,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-3xl mb-3",
                                    children: step.icon
                                }, void 0, false, {
                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/how-to-order.tsx",
                                    lineNumber: 62,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-lg font-bold text-white mb-2",
                                    children: step.title
                                }, void 0, false, {
                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/how-to-order.tsx",
                                    lineNumber: 63,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-white/60 text-sm leading-relaxed",
                                    children: step.desc
                                }, void 0, false, {
                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/how-to-order.tsx",
                                    lineNumber: 64,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, step.num, true, {
                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/how-to-order.tsx",
                            lineNumber: 51,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/how-to-order.tsx",
                    lineNumber: 49,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/how-to-order.tsx",
            lineNumber: 29,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/how-to-order.tsx",
        lineNumber: 28,
        columnNumber: 5
    }, this);
}
}),
"[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PriceCalculator
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/root/odertrip-website/odertrip_website/nextjs_space/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/root/odertrip-website/odertrip_website/nextjs_space/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/root/odertrip-website/odertrip_website/nextjs_space/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/root/odertrip-website/odertrip_website/nextjs_space/node_modules/next/dist/client/image-component.js [app-ssr] (ecmascript) <export Image as default>");
'use client';
;
;
;
;
const WA_LINK = 'https://wa.me/601112127616';
const COUNTRIES = [
    {
        label: 'China 🇨🇳',
        value: 'china',
        fee: 15
    },
    {
        label: 'Indonesia 🇮🇩',
        value: 'indonesia',
        fee: 15
    },
    {
        label: 'Jepun 🇯🇵',
        value: 'japan',
        fee: 25
    },
    {
        label: 'Korea 🇰🇷',
        value: 'korea',
        fee: 25
    },
    {
        label: 'US / UK 🇺🇸🇬🇧',
        value: 'usuk',
        fee: 30
    }
];
function PriceCalculator() {
    const [price, setPrice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [country, setCountry] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('china');
    const [postage, setPostage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('12');
    const selectedCountry = COUNTRIES.find((c)=>c.value === country) ?? COUNTRIES[0];
    const serviceFee = selectedCountry?.fee ?? 15;
    const productPrice = Math.max(0, parseFloat(price) || 0);
    const postageValue = Math.max(0, parseFloat(postage) || 0);
    const hasPrice = productPrice > 0;
    const total = (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        return productPrice + serviceFee + postageValue;
    }, [
        productPrice,
        postageValue,
        serviceFee
    ]);
    const waMessage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const text = `Hi Odertrip! Saya nak order barang. Ini anggaran harga saya:\n\n` + `Negara: ${selectedCountry?.label ?? '-'}\n` + `Harga Produk: RM ${productPrice.toFixed(2)}\n` + `Fi Servis: RM ${serviceFee.toFixed(2)}\n` + `Pos Dalam Negeri: RM ${postageValue.toFixed(2)}\n` + `JUMLAH: RM ${(productPrice + serviceFee + postageValue).toFixed(2)}\n\n` + `Boleh tolong orderkan?`;
        return `${WA_LINK}?text=${encodeURIComponent(text)}`;
    }, [
        selectedCountry,
        productPrice,
        serviceFee,
        postageValue
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "calculator",
        className: "py-20 sm:py-28",
        style: {
            background: '#F7F8FA'
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-6xl mx-auto px-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                    initial: {
                        opacity: 0,
                        y: 30
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: true
                    },
                    transition: {
                        duration: 0.6
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-3xl sm:text-4xl font-extrabold text-center tracking-tight mb-3",
                            style: {
                                color: '#1A2B4A'
                            },
                            children: "💰 Kalkulator Harga"
                        }, void 0, false, {
                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                            lineNumber: 54,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-center text-base text-gray-500 mb-12 max-w-xl mx-auto",
                            children: "Kira anggaran kos sebelum order — senang, pantas dan telus. Tiada caj tersembunyi."
                        }, void 0, false, {
                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                            lineNumber: 57,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                    lineNumber: 48,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid lg:grid-cols-2 gap-8 items-stretch",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            className: "relative rounded-3xl overflow-hidden shadow-xl min-h-[280px] hidden lg:block",
                            initial: {
                                opacity: 0,
                                x: -30
                            },
                            whileInView: {
                                opacity: 1,
                                x: 0
                            },
                            viewport: {
                                once: true
                            },
                            transition: {
                                duration: 0.6
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                    src: "/images/parcels.png",
                                    alt: "Timbunan kotak penghantaran siap untuk dihantar ke seluruh Malaysia",
                                    fill: true,
                                    sizes: "(max-width: 1024px) 0px, 50vw",
                                    className: "object-cover"
                                }, void 0, false, {
                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                    lineNumber: 71,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute inset-0 bg-gradient-to-t from-[#1A2B4A]/85 via-[#1A2B4A]/30 to-transparent"
                                }, void 0, false, {
                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                    lineNumber: 78,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute bottom-0 left-0 p-8",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-white text-2xl font-extrabold leading-tight mb-2",
                                            children: [
                                                "Harga jelas,",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                                    lineNumber: 81,
                                                    columnNumber: 29
                                                }, this),
                                                "dari awal lagi."
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                            lineNumber: 80,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-white/70 text-sm max-w-xs",
                                            children: "Harga Produk + Fi Servis + Pos = Jumlah. Itu sahaja."
                                        }, void 0, false, {
                                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                            lineNumber: 83,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                    lineNumber: 79,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                            lineNumber: 64,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            className: "bg-white rounded-3xl p-7 sm:p-10 shadow-xl border border-gray-100",
                            initial: {
                                opacity: 0,
                                y: 20
                            },
                            whileInView: {
                                opacity: 1,
                                y: 0
                            },
                            viewport: {
                                once: true
                            },
                            transition: {
                                duration: 0.5,
                                delay: 0.15
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            htmlFor: "product-price",
                                            className: "block text-base font-semibold mb-2",
                                            style: {
                                                color: '#1A2B4A'
                                            },
                                            children: "Harga Produk (RM)"
                                        }, void 0, false, {
                                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                            lineNumber: 99,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            id: "product-price",
                                            name: "productPrice",
                                            type: "number",
                                            min: "0",
                                            step: "0.01",
                                            inputMode: "decimal",
                                            value: price,
                                            onChange: (e)=>setPrice(e.target.value),
                                            placeholder: "Contoh: 50",
                                            className: "w-full border-2 border-gray-200 rounded-xl px-5 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-[#FF7A00] focus:border-transparent transition"
                                        }, void 0, false, {
                                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                            lineNumber: 102,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                    lineNumber: 98,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            htmlFor: "country",
                                            className: "block text-base font-semibold mb-2",
                                            style: {
                                                color: '#1A2B4A'
                                            },
                                            children: "Negara Asal"
                                        }, void 0, false, {
                                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                            lineNumber: 118,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                            id: "country",
                                            name: "country",
                                            value: country,
                                            onChange: (e)=>setCountry(e.target.value),
                                            className: "w-full border-2 border-gray-200 rounded-xl px-5 py-4 text-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#FF7A00] focus:border-transparent transition appearance-none",
                                            children: COUNTRIES.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: c.value,
                                                    children: [
                                                        c.label,
                                                        " — Fi RM",
                                                        c.fee
                                                    ]
                                                }, c.value, true, {
                                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                                    lineNumber: 129,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                            lineNumber: 121,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                    lineNumber: 117,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-7",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            htmlFor: "postage",
                                            className: "block text-base font-semibold mb-2",
                                            style: {
                                                color: '#1A2B4A'
                                            },
                                            children: "Pos Dalam Negeri (RM)"
                                        }, void 0, false, {
                                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                            lineNumber: 138,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            id: "postage",
                                            name: "postage",
                                            type: "number",
                                            min: "0",
                                            step: "0.01",
                                            inputMode: "decimal",
                                            value: postage,
                                            onChange: (e)=>setPostage(e.target.value),
                                            placeholder: "12",
                                            className: "w-full border-2 border-gray-200 rounded-xl px-5 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-[#FF7A00] focus:border-transparent transition"
                                        }, void 0, false, {
                                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                            lineNumber: 141,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-2 text-xs text-gray-400",
                                            children: "Standby RM12; boleh tukar ikut kawalan."
                                        }, void 0, false, {
                                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                            lineNumber: 153,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                    lineNumber: 137,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-gray-50 rounded-2xl p-5 mb-7 space-y-3 text-base",
                                    "aria-live": "polite",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex justify-between",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-gray-500",
                                                    children: "Harga Produk"
                                                }, void 0, false, {
                                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                                    lineNumber: 161,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-medium",
                                                    style: {
                                                        color: '#1A2B4A'
                                                    },
                                                    children: [
                                                        "RM ",
                                                        productPrice.toFixed(2)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                                    lineNumber: 162,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                            lineNumber: 160,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex justify-between",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-gray-500",
                                                    children: "Fi Servis"
                                                }, void 0, false, {
                                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                                    lineNumber: 165,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-medium",
                                                    style: {
                                                        color: '#1A2B4A'
                                                    },
                                                    children: [
                                                        "RM ",
                                                        serviceFee.toFixed(2)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                                    lineNumber: 166,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                            lineNumber: 164,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex justify-between",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-gray-500",
                                                    children: "Pos Dalam Negeri"
                                                }, void 0, false, {
                                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                                    lineNumber: 169,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-medium",
                                                    style: {
                                                        color: '#1A2B4A'
                                                    },
                                                    children: [
                                                        "RM ",
                                                        postageValue.toFixed(2)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                                    lineNumber: 170,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                            lineNumber: 168,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "border-t border-gray-200 pt-4 mt-1",
                                            children: hasPrice ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex justify-between items-center",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-bold text-lg",
                                                        style: {
                                                            color: '#1A2B4A'
                                                        },
                                                        children: "JUMLAH"
                                                    }, void 0, false, {
                                                        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                                        lineNumber: 175,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-4xl sm:text-5xl font-extrabold leading-none",
                                                        style: {
                                                            color: '#FF7A00'
                                                        },
                                                        children: [
                                                            "RM ",
                                                            total.toFixed(2)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                                        lineNumber: 176,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                                lineNumber: 174,
                                                columnNumber: 19
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-center text-sm font-medium text-gray-400 py-2",
                                                children: "Sila masukkan harga produk untuk kira total"
                                            }, void 0, false, {
                                                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                                lineNumber: 181,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                            lineNumber: 172,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                    lineNumber: 159,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: hasPrice ? waMessage : WA_LINK,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "w-full flex items-center justify-center gap-2 bg-[#FF7A00] hover:bg-[#E56E00] text-white font-bold text-lg py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            width: "22",
                                            height: "22",
                                            viewBox: "0 0 24 24",
                                            fill: "currentColor",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.297-.01-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
                                            }, void 0, false, {
                                                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                                lineNumber: 196,
                                                columnNumber: 29
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                            lineNumber: 195,
                                            columnNumber: 27
                                        }, this),
                                        hasPrice ? 'Hantar Kehartuan ke WhatsApp' : 'Order Sekarang — WhatsApp'
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                                    lineNumber: 189,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                            lineNumber: 90,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
                    lineNumber: 62,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
            lineNumber: 47,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/price-calculator.tsx",
        lineNumber: 46,
        columnNumber: 5
    }, this);
}
}),
"[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/testimonial.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Testimonial
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/root/odertrip-website/odertrip_website/nextjs_space/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/root/odertrip-website/odertrip_website/nextjs_space/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
'use client';
;
;
function Testimonial() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "testimonial",
        className: "py-20 sm:py-28",
        style: {
            background: '#1A2B4A'
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-4xl mx-auto px-6",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                className: "rounded-3xl overflow-hidden shadow-2xl bg-white/[0.06] backdrop-blur-sm border border-white/10 p-8 sm:p-14 text-center",
                initial: {
                    opacity: 0,
                    scale: 0.96
                },
                whileInView: {
                    opacity: 1,
                    scale: 1
                },
                viewport: {
                    once: true
                },
                transition: {
                    duration: 0.6
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-white/50 text-xs sm:text-sm uppercase tracking-[0.2em] mb-4",
                        children: "Nota Founder"
                    }, void 0, false, {
                        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/testimonial.tsx",
                        lineNumber: 16,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-[#FF7A00] text-6xl leading-none mb-4",
                        children: "“"
                    }, void 0, false, {
                        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/testimonial.tsx",
                        lineNumber: 19,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-white text-xl sm:text-3xl font-medium leading-snug mb-8",
                        children: "Kami order dan testikan barang sebelum ditawarkan, supaya anda dapat barang yang sesuai — bukan sekadar forwarder."
                    }, void 0, false, {
                        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/testimonial.tsx",
                        lineNumber: 20,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-center gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-11 h-11 rounded-full bg-[#FF7A00] flex items-center justify-center text-white font-bold",
                                children: "A"
                            }, void 0, false, {
                                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/testimonial.tsx",
                                lineNumber: 25,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-left",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-white font-semibold",
                                        children: "Am"
                                    }, void 0, false, {
                                        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/testimonial.tsx",
                                        lineNumber: 29,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-white/50 text-sm",
                                        children: "Founder, ODERTRIP.MY"
                                    }, void 0, false, {
                                        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/testimonial.tsx",
                                        lineNumber: 30,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/testimonial.tsx",
                                lineNumber: 28,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/testimonial.tsx",
                        lineNumber: 24,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/testimonial.tsx",
                lineNumber: 9,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/testimonial.tsx",
            lineNumber: 8,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/testimonial.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
}),
"[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/why-odertrip.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>WhyOdertrip
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/root/odertrip-website/odertrip_website/nextjs_space/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/root/odertrip-website/odertrip_website/nextjs_space/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/root/odertrip-website/odertrip_website/nextjs_space/node_modules/next/dist/client/image-component.js [app-ssr] (ecmascript) <export Image as default>");
'use client';
;
;
;
const FEATURES = [
    {
        icon: '💳',
        title: 'Tak Payah Alipay / Kad Kredit Luar Negara',
        desc: 'Kami handle semua pembayaran antarabangsa. Anda bayar dalam Ringgit je.'
    },
    {
        icon: '🛡️',
        title: 'Kami Check Seller Dulu — Elak Scammer',
        desc: 'Setiap seller kami verify dulu sebelum order. Kurangkan risiko barang fake atau penipuan.'
    },
    {
        icon: '📦',
        title: 'Update Setiap Hari',
        desc: 'Dari masa order sampai barang tiba — kami update status melalui WhatsApp setiap hari.'
    },
    {
        icon: '👍',
        title: 'Kami Sendiri Pakai Barang Yang Kami Orderkan',
        desc: 'Kami bukan sekadar forwarder. Kami pengguna sendiri — sebab tu kami tahu mana yang berkualiti.'
    }
];
function WhyOdertrip() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "why-odertrip",
        className: "py-20 sm:py-28",
        style: {
            background: '#F7F8FA'
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-6xl mx-auto px-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].h2, {
                    className: "text-3xl sm:text-4xl font-extrabold text-center tracking-tight mb-3",
                    style: {
                        color: '#1A2B4A'
                    },
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: true
                    },
                    transition: {
                        duration: 0.5
                    },
                    children: "🤔 Kenapa Odertrip?"
                }, void 0, false, {
                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/why-odertrip.tsx",
                    lineNumber: 33,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].p, {
                    className: "text-center text-gray-500 text-base mb-14",
                    initial: {
                        opacity: 0
                    },
                    whileInView: {
                        opacity: 1
                    },
                    viewport: {
                        once: true
                    },
                    transition: {
                        duration: 0.5,
                        delay: 0.1
                    },
                    children: "Sebab kami faham apa yang anda risaukan."
                }, void 0, false, {
                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/why-odertrip.tsx",
                    lineNumber: 43,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid lg:grid-cols-2 gap-10 items-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            className: "relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl order-last lg:order-first",
                            initial: {
                                opacity: 0,
                                x: -30
                            },
                            whileInView: {
                                opacity: 1,
                                x: 0
                            },
                            viewport: {
                                once: true
                            },
                            transition: {
                                duration: 0.6
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                    src: "/images/unboxing.png",
                                    alt: "Ilustrasi pembukaan parcel dalam kereta",
                                    fill: true,
                                    sizes: "(max-width: 1024px) 100vw, 50vw",
                                    className: "object-cover"
                                }, void 0, false, {
                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/why-odertrip.tsx",
                                    lineNumber: 62,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute top-4 right-4 bg-black/60 text-white text-[11px] font-semibold px-3 py-1.5 rounded-full",
                                    children: "Ilustrasi"
                                }, void 0, false, {
                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/why-odertrip.tsx",
                                    lineNumber: 69,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute -bottom-px inset-x-0 h-24 bg-gradient-to-t from-black/20 to-transparent"
                                }, void 0, false, {
                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/why-odertrip.tsx",
                                    lineNumber: 72,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/why-odertrip.tsx",
                            lineNumber: 55,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid sm:grid-cols-2 gap-5",
                            children: FEATURES.map((f, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                    className: "bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1",
                                    initial: {
                                        opacity: 0,
                                        y: 25
                                    },
                                    whileInView: {
                                        opacity: 1,
                                        y: 0
                                    },
                                    viewport: {
                                        once: true
                                    },
                                    transition: {
                                        duration: 0.5,
                                        delay: i * 0.1
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-3xl mb-3",
                                            children: f.icon
                                        }, void 0, false, {
                                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/why-odertrip.tsx",
                                            lineNumber: 86,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-base font-bold mb-2",
                                            style: {
                                                color: '#1A2B4A'
                                            },
                                            children: f.title
                                        }, void 0, false, {
                                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/why-odertrip.tsx",
                                            lineNumber: 87,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$root$2f$odertrip$2d$website$2f$odertrip_website$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-gray-500 text-sm leading-relaxed",
                                            children: f.desc
                                        }, void 0, false, {
                                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/why-odertrip.tsx",
                                            lineNumber: 90,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, i, true, {
                                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/why-odertrip.tsx",
                                    lineNumber: 78,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/why-odertrip.tsx",
                            lineNumber: 76,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/why-odertrip.tsx",
                    lineNumber: 53,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/why-odertrip.tsx",
            lineNumber: 32,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/root/odertrip-website/odertrip_website/nextjs_space/components/sections/why-odertrip.tsx",
        lineNumber: 31,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=root_odertrip-website_odertrip_website_nextjs_space_components_0b3yxxzxkufb_._.js.map