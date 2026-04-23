(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/24BDA70024-10b-yahya-tyagi/app/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$24BDA70024$2d$10b$2d$yahya$2d$tyagi$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/24BDA70024-10b-yahya-tyagi/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$24BDA70024$2d$10b$2d$yahya$2d$tyagi$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/24BDA70024-10b-yahya-tyagi/node_modules/axios/lib/axios.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$24BDA70024$2d$10b$2d$yahya$2d$tyagi$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/24BDA70024-10b-yahya-tyagi/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function Home() {
    _s();
    const [title, setTitle] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$24BDA70024$2d$10b$2d$yahya$2d$tyagi$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    // ✅ Register
    const register = async ()=>{
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$24BDA70024$2d$10b$2d$yahya$2d$tyagi$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post("/api/auth/register", {
                name: "Vaishnavi",
                email: "test@gmail.com",
                password: "123456"
            }, {
                withCredentials: true
            });
            alert("Registered ✅");
        } catch (err) {
            console.log(err);
            alert("Register failed ❌");
        }
    };
    // ✅ Login
    const login = async ()=>{
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$24BDA70024$2d$10b$2d$yahya$2d$tyagi$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post("/api/auth/login", {
                email: "test@gmail.com",
                password: "123456"
            }, {
                withCredentials: true
            });
            alert("Logged in ✅");
        } catch (err) {
            console.log(err);
            alert("Login failed ❌");
        }
    };
    // ✅ Create Post
    const createPost = async ()=>{
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$24BDA70024$2d$10b$2d$yahya$2d$tyagi$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post("/api/posts", {
                title,
                description: "Demo"
            }, {
                withCredentials: true
            });
            alert("Post created 🎉");
        } catch (err) {
            console.log(err);
            alert("Error: " + err.response?.status);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$24BDA70024$2d$10b$2d$yahya$2d$tyagi$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "p-10 space-y-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$24BDA70024$2d$10b$2d$yahya$2d$tyagi$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-x-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$24BDA70024$2d$10b$2d$yahya$2d$tyagi$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: register,
                        className: "bg-green-500 text-white p-2",
                        children: "Register"
                    }, void 0, false, {
                        fileName: "[project]/24BDA70024-10b-yahya-tyagi/app/page.tsx",
                        lineNumber: 70,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$24BDA70024$2d$10b$2d$yahya$2d$tyagi$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: login,
                        className: "bg-yellow-500 text-white p-2",
                        children: "Login"
                    }, void 0, false, {
                        fileName: "[project]/24BDA70024-10b-yahya-tyagi/app/page.tsx",
                        lineNumber: 74,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/24BDA70024-10b-yahya-tyagi/app/page.tsx",
                lineNumber: 69,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$24BDA70024$2d$10b$2d$yahya$2d$tyagi$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$24BDA70024$2d$10b$2d$yahya$2d$tyagi$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        placeholder: "Enter post title...",
                        className: "border p-2 text-black",
                        value: title,
                        onChange: (e)=>setTitle(e.target.value)
                    }, void 0, false, {
                        fileName: "[project]/24BDA70024-10b-yahya-tyagi/app/page.tsx",
                        lineNumber: 81,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$24BDA70024$2d$10b$2d$yahya$2d$tyagi$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: createPost,
                        className: "ml-2 bg-blue-500 text-white p-2",
                        children: "Create Post"
                    }, void 0, false, {
                        fileName: "[project]/24BDA70024-10b-yahya-tyagi/app/page.tsx",
                        lineNumber: 88,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/24BDA70024-10b-yahya-tyagi/app/page.tsx",
                lineNumber: 80,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/24BDA70024-10b-yahya-tyagi/app/page.tsx",
        lineNumber: 67,
        columnNumber: 5
    }, this);
}
_s(Home, "1GNs5BG/zBCkOIT6WAuxDpPLhMw=");
_c = Home;
var _c;
__turbopack_context__.k.register(_c, "Home");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=24BDA70024-10b-yahya-tyagi_app_page_tsx_12rj0ef._.js.map