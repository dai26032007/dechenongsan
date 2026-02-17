/*Dragon vietlong.org 250919 013334*/
try {
    window.FB || function(window, fb_fif_window) {
        var apply = Function.prototype.apply;

        function bindContext(t, e) {
            return function() {
                return apply.call(t, e, arguments)
            }
        }
        for (var global = {
                __type: "JS_SDK_SANDBOX",
                window: window,
                document: window.document
            }, sandboxWhitelist = ["setTimeout", "setInterval", "clearTimeout", "clearInterval"], i = 0; i < sandboxWhitelist.length; i++) global[sandboxWhitelist[i]] = bindContext(window[sandboxWhitelist[i]], window);
        (function() {
            var self = window,
                __DEV__ = 0;

            function emptyFunction() {}
            var __transform_includes = {},
                __annotator, __bodyWrapper, __w, __t, undefined, __p, a, c, d, f;
            with(this) {
                var require, __d;
                a = {}, c = function(t, e) {
                        return function(t, e) {
                            if (!t && !e) return null;
                            var n = {};
                            return void 0 !== t && (n.type = t), void 0 !== e && (n.signature = e), n
                        }(t && /^[A-Z]/.test(t) ? t : undefined, e && (e.params && e.params.length || e.returns) ? "function(" + (e.params ? e.params.map(function(t) {
                            return /\?/.test(t) ? "?" + t.replace("?", "") : t
                        }).join(",") : "") + ")" + (e.returns ? ":" + e.returns : "") : undefined)
                    }, d = function(t, e, n) {
                        return t
                    }, f = function(t, e, n) {
                        return n.apply(t, e)
                    }, void 0 === __transform_includes ? (__annotator = d, __bodyWrapper = f) : (__annotator = function(t, e, n) {
                        return "sourcemeta" in __transform_includes && (t.__SMmeta = e), "typechecks" in __transform_includes && (e = c(e ? e.name : undefined, n)) && __w(t, e), t
                    }, "codeusage" in __transform_includes ? (__annotator = d, __bodyWrapper = function(t, e, n, r, o) {
                        return o && (o.callId || (o.callId = o.module + ":" + (o.line || 0) + ":" + (o.column || 0)), r = o.callId, a[r] = (a[r] || 0) + 1), n.apply(t, e)
                    }, __bodyWrapper.getCodeUsage = function() {
                        return a
                    }, __bodyWrapper.clearCodeUsage = function() {
                        a = {}
                    }) : __bodyWrapper = "typechecks" in __transform_includes ? function(t, e, n, r) {
                        return r && r.params && __t.apply(t, r.params), n = n.apply(t, e), r && r.returns && __t([n, r.returns]), n
                    } : f), __t = function(t) {
                        return t[0]
                    }, __w = function(t) {
                        return t
                    },
                    function(t) {
                        var e = {},
                            n = {},
                            r = ["global", "require", "requireDynamic", "requireLazy", "module", "exports"];
                        require = function(r, o) {
                            if (Object.prototype.hasOwnProperty.call(n, r)) return n[r];
                            if (!Object.prototype.hasOwnProperty.call(e, r)) {
                                if (o) return null;
                                throw new Error("Module " + r + " has not been defined")
                            }
                            for (var i, a = (o = e[r]).deps, s = o.factory.length, c = [], u = 0; u < s; u++) {
                                switch (a[u]) {
                                    case "module":
                                        i = o;
                                        break;
                                    case "exports":
                                        i = o.exports;
                                        break;
                                    case "global":
                                        i = t;
                                        break;
                                    case "require":
                                        i = require;
                                        break;
                                    case "requireDynamic":
                                    case "requireLazy":
                                        i = null;
                                        break;
                                    default:
                                        i = require.call(null, a[u])
                                }
                                c.push(i)
                            }
                            return o.factory.apply(t, c), n[r] = o.exports, o.exports
                        }, __d = function(t, o, i, a) {
                            "function" == typeof i ? (e[t] = {
                                factory: i,
                                deps: r.concat(o),
                                exports: {}
                            }, 3 === a && require.call(null, t)) : n[t] = i
                        }
                    }(this), __d("ES5Array", [], function(t, e, n, r, o, i) {
                        (t = {}).isArray = function(t) {
                            return "[object Array]" == Object.prototype.toString.call(t)
                        }, o.exports = t
                    }, null), __d("ES5ArrayPrototype", [], function(t, e, n, r, o, i) {
                        __p && __p();
                        var a = {
                            map: function(t, e) {
                                if ("function" != typeof t) throw new TypeError;
                                var n, r = this.length,
                                    o = new Array(r);
                                for (n = 0; n < r; ++n) n in this && (o[n] = t.call(e, this[n], n, this));
                                return o
                            },
                            forEach: function(t, e) {
                                a.map.call(this, t, e)
                            },
                            filter: function(t, e) {
                                if ("function" != typeof t) throw new TypeError;
                                var n, r, o = this.length,
                                    i = [];
                                for (n = 0; n < o; ++n) n in this && (r = this[n], t.call(e, r, n, this) && i.push(r));
                                return i
                            },
                            every: function(t, e) {
                                if ("function" != typeof t) throw new TypeError;
                                for (var n = new Object(this), r = n.length, o = 0; o < r; o++)
                                    if (o in n && !t.call(e, n[o], o, n)) return !1;
                                return !0
                            },
                            some: function(t, e) {
                                if ("function" != typeof t) throw new TypeError;
                                for (var n = new Object(this), r = n.length, o = 0; o < r; o++)
                                    if (o in n && t.call(e, n[o], o, n)) return !0;
                                return !1
                            },
                            indexOf: function(t, e) {
                                var n = this.length;
                                for ((e |= 0) < 0 && (e += n); e < n; e++)
                                    if (e in this && this[e] === t) return e;
                                return -1
                            }
                        };
                        o.exports = a
                    }, null), __d("ES5Date", [], function(t, e, n, r, o, i) {
                        (t = {}).now = function() {
                            return (new Date).getTime()
                        }, o.exports = t
                    }, null), __d("ES5FunctionPrototype", [], function(t, e, n, r, o, i) {
                        __p && __p(), (t = {}).bind = function(t) {
                            if ("function" != typeof this) throw new TypeError("Bind must be called on a function");
                            var e = this,
                                n = Array.prototype.slice.call(arguments, 1);

                            function r() {
                                return e.apply(t, n.concat(Array.prototype.slice.call(arguments)))
                            }
                            return r.displayName = "bound:" + (e.displayName || e.name || "(?)"), r.toString = function() {
                                return "bound: " + e
                            }, r
                        }, o.exports = t
                    }, null), __d("ie8DontEnum", [], function(t, e, n, r, o, i) {
                        var a = ["toString", "toLocaleString", "valueOf", "hasOwnProperty", "isPrototypeOf", "prototypeIsEnumerable", "constructor"],
                            s = {}.hasOwnProperty;
                        t = function() {}, {
                            toString: !0
                        }.propertyIsEnumerable("toString") && (t = function(t, e) {
                            for (var n = 0; n < a.length; n++) {
                                var r = a[n];
                                s.call(t, r) && e(r)
                            }
                        }), o.exports = t
                    }, null), __d("ES5Object", ["ie8DontEnum"], function(t, e, n, r, o, i, a) {
                        __p && __p();
                        var s = {}.hasOwnProperty;

                        function c() {}(t = {}).create = function(t) {
                            var e = typeof t;
                            if ("object" != e && "function" != e) throw new TypeError("Object prototype may only be a Object or null");
                            return c.prototype = t, new c
                        }, t.keys = function(t) {
                            var e = typeof t;
                            if ("object" != e && "function" != e || null === t) throw new TypeError("Object.keys called on non-object");
                            var n = [];
                            for (var r in t) s.call(t, r) && n.push(r);
                            return a(t, function(t) {
                                return n.push(t)
                            }), n
                        }, t.freeze = function(t) {
                            return t
                        }, t.isFrozen = function() {
                            return !1
                        }, t.seal = function(t) {
                            return t
                        }, o.exports = t
                    }, null), __d("ES5StringPrototype", [], function(t, e, n, r, o, i) {
                        __p && __p(), (t = {}).trim = function() {
                            if (null == this) throw new TypeError("String.prototype.trim called on null or undefined");
                            return String.prototype.replace.call(this, /^\s+|\s+$/g, "")
                        }, t.startsWith = function(t) {
                            var e = String(this);
                            if (null == this) throw new TypeError("String.prototype.startsWith called on null or undefined");
                            var n = arguments.length > 1 ? Number(arguments[1]) : 0;
                            isNaN(n) && (n = 0);
                            var r = Math.min(Math.max(n, 0), e.length);
                            return e.indexOf(String(t), n) == r
                        }, t.endsWith = function(t) {
                            var e = String(this);
                            if (null == this) throw new TypeError("String.prototype.endsWith called on null or undefined");
                            var n = e.length,
                                r = String(t),
                                o = arguments.length > 1 ? Number(arguments[1]) : n;
                            isNaN(o) && (o = 0);
                            var i = Math.min(Math.max(o, 0), n) - r.length;
                            return !(i < 0) && e.lastIndexOf(r, i) == i
                        }, t.includes = function(t) {
                            if (null == this) throw new TypeError("String.prototype.contains called on null or undefined");
                            var e = String(this),
                                n = arguments.length > 1 ? Number(arguments[1]) : 0;
                            return isNaN(n) && (n = 0), -1 != e.indexOf(String(t), n)
                        }, t.contains = t.includes, t.repeat = function(t) {
                            if (__p && __p(), null == this) throw new TypeError("String.prototype.repeat called on null or undefined");
                            var e = String(this);
                            if (t = t ? Number(t) : 0, isNaN(t) && (t = 0), t < 0 || t === Infinity) throw RangeError();
                            if (1 === t) return e;
                            if (0 === t) return "";
                            for (var n = ""; t;) 1 & t && (n += e), (t >>= 1) && (e += e);
                            return n
                        }, o.exports = t
                    }, null), __d("ES6Array", [], function(t, e, n, r, o, i) {
                        __p && __p(), t = {
                            from: function(t) {
                                if (__p && __p(), null == t) throw new TypeError("Object is null or undefined");
                                var e, n, r = arguments[1],
                                    o = arguments[2],
                                    i = this,
                                    a = Object(t),
                                    s = "function" == typeof Symbol && "function" == typeof Symbol ? Symbol.iterator : "@@iterator",
                                    c = "function" == typeof r,
                                    u = 0;
                                if ("function" == typeof a[s]) {
                                    e = "function" == typeof i ? new i : [];
                                    for (var _, l = a[s](); !(_ = l.next()).done;) n = _.value, c && (n = r.call(o, n, u)), e[u] = n, u += 1;
                                    return e.length = u, e
                                }
                                var p = a.length;
                                for ((isNaN(p) || p < 0) && (p = 0), e = "function" == typeof i ? new i(p) : new Array(p); u < p;) n = a[u], c && (n = r.call(o, n, u)), e[u] = n, u += 1;
                                return e.length = u, e
                            }
                        }, o.exports = t
                    }, null), __d("ES6ArrayPrototype", [], function(t, e, n, r, o, i) {
                        __p && __p();
                        var a = {
                            find: function(t, e) {
                                if (null == this) throw new TypeError("Array.prototype.find called on null or undefined");
                                if ("function" != typeof t) throw new TypeError("predicate must be a function");
                                return -1 === (t = a.findIndex.call(this, t, e)) ? void 0 : this[t]
                            },
                            findIndex: function(t, e) {
                                if (null == this) throw new TypeError("Array.prototype.findIndex called on null or undefined");
                                if ("function" != typeof t) throw new TypeError("predicate must be a function");
                                for (var n = Object(this), r = n.length >>> 0, o = 0; o < r; o++)
                                    if (t.call(e, n[o], o, n)) return o;
                                return -1
                            },
                            fill: function(t) {
                                if (null == this) throw new TypeError("Array.prototype.fill called on null or undefined");
                                for (var e = Object(this), n = e.length >>> 0, r = arguments[1] | 0, o = r < 0 ? Math.max(n + r, 0) : Math.min(r, n), i = arguments[2], a = i === undefined ? n : i | 0, s = a < 0 ? Math.max(n + a, 0) : Math.min(a, n); o < s;) e[o] = t, o++;
                                return e
                            }
                        };
                        o.exports = a
                    }, null), __d("ES6DatePrototype", [], function(t, e, n, r, o, i) {
                        function a(t) {
                            return (t < 10 ? "0" : "") + t
                        }
                        t = {
                            toISOString: function() {
                                if (!isFinite(this)) throw new Error("Invalid time value");
                                var t = this.getUTCFullYear();
                                return (t = (t < 0 ? "-" : t > 9999 ? "+" : "") + ("00000" + Math.abs(t)).slice(0 <= t && t <= 9999 ? -4 : -6)) + "-" + a(this.getUTCMonth() + 1) + "-" + a(this.getUTCDate()) + "T" + a(this.getUTCHours()) + ":" + a(this.getUTCMinutes()) + ":" + a(this.getUTCSeconds()) + "." + (this.getUTCMilliseconds() / 1e3).toFixed(3).slice(2, 5) + "Z"
                            }
                        }, o.exports = t
                    }, null), __d("ES6Number", [], function(t, e, n, r, o, i) {
                        __p && __p(), t = Math.pow(2, -52), n = -1 * (e = Math.pow(2, 53) - 1), r = {
                            isFinite: function(t) {
                                function e(e) {
                                    return t.apply(this, arguments)
                                }
                                return e.toString = function() {
                                    return t.toString()
                                }, e
                            }(function(t) {
                                return "number" == typeof t && isFinite(t)
                            }),
                            isNaN: function(t) {
                                function e(e) {
                                    return t.apply(this, arguments)
                                }
                                return e.toString = function() {
                                    return t.toString()
                                }, e
                            }(function(t) {
                                return "number" == typeof t && isNaN(t)
                            }),
                            isInteger: function(t) {
                                return this.isFinite(t) && Math.floor(t) === t
                            },
                            isSafeInteger: function(t) {
                                return this.isFinite(t) && t >= this.MIN_SAFE_INTEGER && t <= this.MAX_SAFE_INTEGER && Math.floor(t) === t
                            },
                            EPSILON: t,
                            MAX_SAFE_INTEGER: e,
                            MIN_SAFE_INTEGER: n
                        }, o.exports = r
                    }, null), __d("ES6Object", ["ie8DontEnum"], function(t, e, n, r, o, i, a) {
                        __p && __p();
                        var s = {}.hasOwnProperty;
                        t = {
                            assign: function(t) {
                                if (__p && __p(), null == t) throw new TypeError("Object.assign target cannot be null or undefined");
                                t = Object(t);
                                for (var e = 0; e < (arguments.length <= 1 ? 0 : arguments.length - 1); e++) {
                                    var n = e + 1 < 1 || arguments.length <= e + 1 ? undefined : arguments[e + 1];
                                    if (null != n) {
                                        for (var r in n = Object(n)) s.call(n, r) && (t[r] = n[r]);
                                        a(n, function(e) {
                                            return t[e] = n[e]
                                        })
                                    }
                                }
                                return t
                            },
                            is: function(t, e) {
                                return t === e ? 0 !== t || 1 / t == 1 / e : t != t && e != e
                            }
                        }, o.exports = t
                    }, null), __d("ES7ArrayPrototype", ["ES5Array", "ES5ArrayPrototype"], function(t, e, n, r, o, i, a, s) {
                        __p && __p();
                        var c = a.isArray,
                            u = s.indexOf;

                        function _(t) {
                            return t = Number(t), isFinite(t) && 0 !== t ? function(t) {
                                return t >= 0 ? 1 : -1
                            }(t) * Math.floor(Math.abs(t)) : t
                        }
                        t = {
                            includes: function(t) {
                                if (__p && __p(), t !== undefined && c(this) && ("number" != typeof t || !isNaN(t))) return -1 !== u.apply(this, arguments);
                                var e = Object(this),
                                    n = e.length ? function(t) {
                                        return Math.min(Math.max(_(t), 0), Number.MAX_SAFE_INTEGER)
                                    }(e.length) : 0;
                                if (0 === n) return !1;
                                for (var r = arguments.length > 1 ? _(arguments[1]) : 0, o = r < 0 ? Math.max(n + r, 0) : r, i = isNaN(t) && "number" == typeof t; o < n;) {
                                    var a = e[o];
                                    if (a === t || "number" == typeof a && i && isNaN(a)) return !0;
                                    o++
                                }
                                return !1
                            }
                        }, o.exports = t
                    }, null), __d("ES7Object", ["ie8DontEnum"], function(t, e, n, r, o, i, a) {
                        __p && __p();
                        var s = {}.hasOwnProperty;
                        (t = {}).entries = function(t) {
                            if (null == t) throw new TypeError("Object.entries called on non-object");
                            var e = [];
                            for (var n in t) s.call(t, n) && e.push([n, t[n]]);
                            return a(t, function(n) {
                                return e.push([n, t[n]])
                            }), e
                        }, t.values = function(t) {
                            if (null == t) throw new TypeError("Object.values called on non-object");
                            var e = [];
                            for (var n in t) s.call(t, n) && e.push(t[n]);
                            return a(t, function(n) {
                                return e.push(t[n])
                            }), e
                        }, o.exports = t
                    }, null), __d("ES7StringPrototype", [], function(t, e, n, r, o, i) {
                        (t = {}).trimLeft = function() {
                            return this.replace(/^\s+/, "")
                        }, t.trimRight = function() {
                            return this.replace(/\s+$/, "")
                        }, o.exports = t
                    }, null), __d("json3-3.3.2", [], function(t, e, n, r, o, i) {
                        __p && __p();
                        var a = {},
                            s = {
                                exports: a
                            };
                        var c = !1,
                            u = function() {
                                return c || (c = !0, function() {
                                    __p && __p(),
                                        function() {
                                            __p && __p();
                                            var e = {
                                                    function: !0,
                                                    object: !0
                                                },
                                                n = e.object && a && !a.nodeType && a,
                                                r = e[typeof window] && window || this,
                                                o = n && e.object && s && !s.nodeType && "object" == typeof t && t;

                                            function i(t, n) {
                                                __p && __p(), t || (t = r.Object()), n || (n = r.Object());
                                                var o = t.Number || r.Number,
                                                    a = t.String || r.String,
                                                    s = t.Object || r.Object,
                                                    c = t.Date || r.Date,
                                                    u = t.SyntaxError || r.SyntaxError,
                                                    _ = t.TypeError || r.TypeError,
                                                    l = t.Math || r.Math;
                                                "object" == typeof(t = t.JSON || r.JSON) && t && (n.stringify = t.stringify, n.parse = t.parse);
                                                var p, f, E, h = (t = s.prototype).toString,
                                                    g = new c(-0xc782b5b800cec);
                                                try {
                                                    g = -109252 == g.getUTCFullYear() && 0 === g.getUTCMonth() && 1 === g.getUTCDate() && 10 == g.getUTCHours() && 37 == g.getUTCMinutes() && 6 == g.getUTCSeconds() && 708 == g.getUTCMilliseconds()
                                                } catch (n) {}

                                                function d(t) {
                                                    if (__p && __p(), d[t] !== E) return d[t];
                                                    var e;
                                                    if ("bug-string-char-index" == t) e = "a" != "a" [0];
                                                    else if ("json" == t) e = d("json-stringify") && d("json-parse");
                                                    else {
                                                        var r, i = '{"a":[1,true,false,null,"\\u0000\\b\\n\\f\\r\\t"]}';
                                                        if ("json-stringify" == t) {
                                                            var s = n.stringify,
                                                                u = "function" == typeof s && g;
                                                            if (u) {
                                                                (r = function() {
                                                                    return 1
                                                                }).toJSON = r;
                                                                try {
                                                                    u = "0" === s(0) && "0" === s(new o) && '""' == s(new a) && s(h) === E && s(E) === E && s() === E && "1" === s(r) && "[1]" == s([r]) && "[null]" == s([E]) && "null" == s(null) && "[null,null,null]" == s([E, h, null]) && s({
                                                                        a: [r, !0, !1, null, "\0\b\n\f\r\t"]
                                                                    }) == i && "1" === s(null, r) && "[\n 1,\n 2\n]" == s([1, 2], null, 1) && '"-271821-04-20T00:00:00.000Z"' == s(new c(-864e13)) && '"+275760-09-13T00:00:00.000Z"' == s(new c(864e13)) && '"-000001-01-01T00:00:00.000Z"' == s(new c(-621987552e5)) && '"1969-12-31T23:59:59.999Z"' == s(new c(-1))
                                                                } catch (t) {
                                                                    u = !1
                                                                }
                                                            }
                                                            e = u
                                                        }
                                                        if ("json-parse" == t) {
                                                            if ("function" == typeof(s = n.parse)) try {
                                                                if (0 === s("0") && !s(!1)) {
                                                                    var _ = 5 == (r = s(i)).a.length && 1 === r.a[0];
                                                                    if (_) {
                                                                        try {
                                                                            _ = !s('"\t"')
                                                                        } catch (t) {}
                                                                        if (_) try {
                                                                            _ = 1 !== s("01")
                                                                        } catch (t) {}
                                                                        if (_) try {
                                                                            _ = 1 !== s("1.")
                                                                        } catch (t) {}
                                                                    }
                                                                }
                                                            } catch (t) {
                                                                _ = !1
                                                            }
                                                            e = _
                                                        }
                                                    }
                                                    return d[t] = !!e
                                                }
                                                if (!d("json")) {
                                                    var A = "[object Function]",
                                                        S = "[object Number]",
                                                        y = "[object String]",
                                                        m = "[object Array]",
                                                        T = d("bug-string-char-index");
                                                    if (!g) var I = l.floor,
                                                        b = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334],
                                                        N = function(t, e) {
                                                            return b[e] + 365 * (t - 1970) + I((t - 1969 + (e = +(e > 1))) / 4) - I((t - 1901 + e) / 100) + I((t - 1601 + e) / 400)
                                                        };
                                                    if ((p = t.hasOwnProperty) || (p = function(t) {
                                                            var e, n = {};
                                                            return (n.__proto__ = null, n.__proto__ = {
                                                                toString: 1
                                                            }, n).toString != h ? p = function(t) {
                                                                var e = this.__proto__;
                                                                return t = t in (this.__proto__ = null, this), this.__proto__ = e, t
                                                            } : (e = n.constructor, p = function(t) {
                                                                var n = (this.constructor || e).prototype;
                                                                return t in this && !(t in n && this[t] === n[t])
                                                            }), p.call(this, t)
                                                        }), f = function(t, n) {
                                                            __p && __p();
                                                            var r, o, i = 0;
                                                            for (r in (r = function() {
                                                                    this.valueOf = 0
                                                                }).prototype.valueOf = 0, o = new r) p.call(o, r) && i++;
                                                            return o = null, i ? f = 2 == i ? function(t, e) {
                                                                var n, r = {},
                                                                    o = h.call(t) == A;
                                                                for (n in t)(!o || "prototype" != n) && !p.call(r, n) && (r[n] = 1) && p.call(t, n) && e(n)
                                                            } : function(t, e) {
                                                                var n, r, o = h.call(t) == A;
                                                                for (n in t)(!o || "prototype" != n) && p.call(t, n) && !(r = "constructor" === n) && e(n);
                                                                (r || p.call(t, n = "constructor")) && e(n)
                                                            } : (o = ["valueOf", "toString", "toLocaleString", "propertyIsEnumerable", "isPrototypeOf", "hasOwnProperty", "constructor"], f = function(t, n) {
                                                                var r, i = h.call(t) == A,
                                                                    a = !i && "function" != typeof t.constructor && e[typeof t.hasOwnProperty] && t.hasOwnProperty || p;
                                                                for (r in t)(!i || "prototype" != r) && a.call(t, r) && n(r);
                                                                for (i = o.length; r = o[--i]; a.call(t, r) && n(r));
                                                            }), f(t, n)
                                                        }, !d("json-stringify")) {
                                                        var v = {
                                                                92: "\\\\",
                                                                34: '\\"',
                                                                8: "\\b",
                                                                12: "\\f",
                                                                10: "\\n",
                                                                13: "\\r",
                                                                9: "\\t"
                                                            },
                                                            O = function(t, e) {
                                                                return ("000000" + (e || 0)).slice(-t)
                                                            },
                                                            C = function(t) {
                                                                __p && __p();
                                                                for (var e = '"', n = 0, r = t.length, o = !T || r > 10, i = o && (T ? t.split("") : t); n < r; n++) {
                                                                    var a = t.charCodeAt(n);
                                                                    switch (a) {
                                                                        case 8:
                                                                        case 9:
                                                                        case 10:
                                                                        case 12:
                                                                        case 13:
                                                                        case 34:
                                                                        case 92:
                                                                            e += v[a];
                                                                            break;
                                                                        default:
                                                                            if (a < 32) {
                                                                                e += "\\u00" + O(2, a.toString(16));
                                                                                break
                                                                            }
                                                                            e += o ? i[n] : t.charAt(n)
                                                                    }
                                                                }
                                                                return e + '"'
                                                            },
                                                            R = function(t, e, n, r, o, i, a) {
                                                                var s, c, u, l, g, d, A, T, b, v;
                                                                __p && __p();
                                                                try {
                                                                    s = e[t]
                                                                } catch (t) {}
                                                                if ("object" == typeof s && s)
                                                                    if ("[object Date]" != (c = h.call(s)) || p.call(s, "toJSON")) "function" == typeof s.toJSON && (c != S && c != y && c != m || p.call(s, "toJSON")) && (s = s.toJSON(t));
                                                                    else if (s > -1 / 0 && s < 1 / 0) {
                                                                    if (N) {
                                                                        for (g = I(s / 864e5), u = I(g / 365.2425) + 1970 - 1; N(u + 1, 0) <= g; u++);
                                                                        for (l = I((g - N(u, 0)) / 30.42); N(u, l + 1) <= g; l++);
                                                                        g = 1 + g - N(u, l), A = I((d = (s % 864e5 + 864e5) % 864e5) / 36e5) % 24, T = I(d / 6e4) % 60, b = I(d / 1e3) % 60, d %= 1e3
                                                                    } else u = s.getUTCFullYear(), l = s.getUTCMonth(), g = s.getUTCDate(), A = s.getUTCHours(), T = s.getUTCMinutes(), b = s.getUTCSeconds(), d = s.getUTCMilliseconds();
                                                                    s = (u <= 0 || u >= 1e4 ? (u < 0 ? "-" : "+") + O(6, u < 0 ? -u : u) : O(4, u)) + "-" + O(2, l + 1) + "-" + O(2, g) + "T" + O(2, A) + ":" + O(2, T) + ":" + O(2, b) + "." + O(3, d) + "Z"
                                                                } else s = null;
                                                                if (n && (s = n.call(e, t, s)), null === s) return "null";
                                                                if ("[object Boolean]" == (c = h.call(s))) return "" + s;
                                                                if (c == S) return s > -1 / 0 && s < 1 / 0 ? "" + s : "null";
                                                                if (c == y) return C("" + s);
                                                                if ("object" == typeof s) {
                                                                    for (u = a.length; u--;)
                                                                        if (a[u] === s) throw _();
                                                                    if (a.push(s), v = [], l = i, i += o, c == m) {
                                                                        for (g = 0, u = s.length; g < u; g++) A = R(g, s, n, r, o, i, a), v.push(A === E ? "null" : A);
                                                                        T = v.length ? o ? "[\n" + i + v.join(",\n" + i) + "\n" + l + "]" : "[" + v.join(",") + "]" : "[]"
                                                                    } else f(r || s, function(t) {
                                                                        var e = R(t, s, n, r, o, i, a);
                                                                        e !== E && v.push(C(t) + ":" + (o ? " " : "") + e)
                                                                    }), T = v.length ? o ? "{\n" + i + v.join(",\n" + i) + "\n" + l + "}" : "{" + v.join(",") + "}" : "{}";
                                                                    return a.pop(), T
                                                                }
                                                            };
                                                        n.stringify = function(t, n, r) {
                                                            var o, i, a, s;
                                                            if (__p && __p(), e[typeof n] && n)
                                                                if ((s = h.call(n)) == A) i = n;
                                                                else if (s == m) {
                                                                a = {};
                                                                for (var c, u = 0, _ = n.length; u < _; c = n[u++], ((s = h.call(c)) == y || s == S) && (a[c] = 1));
                                                            }
                                                            if (r)
                                                                if ((s = h.call(r)) == S) {
                                                                    if ((r -= r % 1) > 0)
                                                                        for (o = "", r > 10 && (r = 10); o.length < r; o += " ");
                                                                } else s == y && (o = r.length <= 10 ? r : r.slice(0, 10));
                                                            return R("", ((c = {})[""] = t, c), i, a, o, "", [])
                                                        }
                                                    }
                                                    if (!d("json-parse")) {
                                                        var P, w, D = a.fromCharCode,
                                                            L = {
                                                                92: "\\",
                                                                34: '"',
                                                                47: "/",
                                                                98: "\b",
                                                                116: "\t",
                                                                110: "\n",
                                                                102: "\f",
                                                                114: "\r"
                                                            },
                                                            M = function() {
                                                                throw P = w = null, u()
                                                            },
                                                            x = function() {
                                                                __p && __p();
                                                                for (var t, e, n, r, o, i = w, a = i.length; P < a;) switch (o = i.charCodeAt(P)) {
                                                                    case 9:
                                                                    case 10:
                                                                    case 13:
                                                                    case 32:
                                                                        P++;
                                                                        break;
                                                                    case 123:
                                                                    case 125:
                                                                    case 91:
                                                                    case 93:
                                                                    case 58:
                                                                    case 44:
                                                                        return t = T ? i.charAt(P) : i[P], P++, t;
                                                                    case 34:
                                                                        for (t = "@", P++; P < a;)
                                                                            if ((o = i.charCodeAt(P)) < 32) M();
                                                                            else if (92 == o) switch (o = i.charCodeAt(++P)) {
                                                                            case 92:
                                                                            case 34:
                                                                            case 47:
                                                                            case 98:
                                                                            case 116:
                                                                            case 110:
                                                                            case 102:
                                                                            case 114:
                                                                                t += L[o], P++;
                                                                                break;
                                                                            case 117:
                                                                                for (e = ++P, n = P + 4; P < n; P++)(o = i.charCodeAt(P)) >= 48 && o <= 57 || o >= 97 && o <= 102 || o >= 65 && o <= 70 || M();
                                                                                t += D("0x" + i.slice(e, P));
                                                                                break;
                                                                            default:
                                                                                M()
                                                                        } else {
                                                                            if (34 == o) break;
                                                                            for (o = i.charCodeAt(P), e = P; o >= 32 && 92 != o && 34 != o;) o = i.charCodeAt(++P);
                                                                            t += i.slice(e, P)
                                                                        }
                                                                        if (34 == i.charCodeAt(P)) return P++, t;
                                                                        M();
                                                                    default:
                                                                        if (e = P, 45 == o && (r = !0, o = i.charCodeAt(++P)), o >= 48 && o <= 57) {
                                                                            for (48 == o && (o = i.charCodeAt(P + 1)) >= 48 && o <= 57 && M(), r = !1; P < a && (o = i.charCodeAt(P)) >= 48 && o <= 57; P++);
                                                                            if (46 == i.charCodeAt(P)) {
                                                                                for (n = ++P; n < a && (o = i.charCodeAt(n)) >= 48 && o <= 57; n++);
                                                                                n == P && M(), P = n
                                                                            }
                                                                            if (101 == (o = i.charCodeAt(P)) || 69 == o) {
                                                                                for ((43 == (o = i.charCodeAt(++P)) || 45 == o) && P++, n = P; n < a && (o = i.charCodeAt(n)) >= 48 && o <= 57; n++);
                                                                                n == P && M(), P = n
                                                                            }
                                                                            return +i.slice(e, P)
                                                                        }
                                                                        if (r && M(), "true" == i.slice(P, P + 4)) return P += 4, !0;
                                                                        if ("false" == i.slice(P, P + 5)) return P += 5, !1;
                                                                        if ("null" == i.slice(P, P + 4)) return P += 4, null;
                                                                        M()
                                                                }
                                                                return "$"
                                                            },
                                                            $ = function(t) {
                                                                var e, n;
                                                                if (__p && __p(), "$" == t && M(), "string" == typeof t) {
                                                                    if ("@" == (T ? t.charAt(0) : t[0])) return t.slice(1);
                                                                    if ("[" == t) {
                                                                        for (e = [];
                                                                            "]" != (t = x()); n || (n = !0)) n && ("," == t ? "]" == (t = x()) && M() : M()), "," == t && M(), e.push($(t));
                                                                        return e
                                                                    }
                                                                    if ("{" == t) {
                                                                        for (e = {};
                                                                            "}" != (t = x()); n || (n = !0)) n && ("," == t ? "}" == (t = x()) && M() : M()), ("," == t || "string" != typeof t || "@" != (T ? t.charAt(0) : t[0]) || ":" != x()) && M(), e[t.slice(1)] = $(x());
                                                                        return e
                                                                    }
                                                                    M()
                                                                }
                                                                return t
                                                            },
                                                            G = function(t, e, n) {
                                                                (n = B(t, e, n)) === E ? delete t[e] : t[e] = n
                                                            },
                                                            B = function(t, e, n) {
                                                                var r, o = t[e];
                                                                if ("object" == typeof o && o)
                                                                    if (h.call(o) == m)
                                                                        for (r = o.length; r--;) G(o, r, n);
                                                                    else f(o, function(t) {
                                                                        G(o, t, n)
                                                                    });
                                                                return n.call(t, e, o)
                                                            };
                                                        n.parse = function(t, e) {
                                                            var n;
                                                            return P = 0, w = "" + t, t = $(x()), "$" != x() && M(), P = w = null, e && h.call(e) == A ? B(((n = {})[""] = t, n), "", e) : t
                                                        }
                                                    }
                                                }
                                                return n.runInContext = i, n
                                            }
                                            if (o && (o.global === o || o.window === o || o.self === o) && (r = o), n) i(r, n);
                                            else {
                                                var c = r.JSON,
                                                    u = r.JSON3,
                                                    _ = !1,
                                                    l = i(r, r.JSON3 = {
                                                        noConflict: function() {
                                                            return _ || (_ = !0, r.JSON = c, r.JSON3 = u, c = u = null), l
                                                        }
                                                    });
                                                r.JSON = {
                                                    parse: l.parse,
                                                    stringify: l.stringify
                                                }
                                            }
                                        }.call(this)
                                }()), s.exports
                            };
                        e = function(t) {
                            if (t === undefined) return u()
                        }, o.exports = e
                    }, null), __d("json3", ["json3-3.3.2"], function(t, e, n, r, o, i) {
                        o.exports = e("json3-3.3.2")()
                    }, null), __d("ES", ["ES5Array", "ES5ArrayPrototype", "ES5Date", "ES5FunctionPrototype", "ES5Object", "ES5StringPrototype", "ES6Array", "ES6ArrayPrototype", "ES6DatePrototype", "ES6Number", "ES6Object", "ES7ArrayPrototype", "ES7Object", "ES7StringPrototype", "json3"], function(t, e, n, r, o, i, a, s, c, u, _, l, p, f, E, h, g, d, A, S, y) {
                        __p && __p();
                        var m = {}.toString,
                            T = {
                                "JSON.stringify": y.stringify,
                                "JSON.parse": y.parse
                            };

                        function t(t) {
                            for (var e in __p && __p(), t)
                                if (Object.prototype.hasOwnProperty.call(t, e)) {
                                    var n = t[e],
                                        r = e.split(".");
                                    if (2 === r.length) {
                                        var o = r[0],
                                            i = r[1];
                                        if (!(o && i && window[o] && window[o][i])) {
                                            var a = o ? window[o] : "-",
                                                s = o && window[o] && i ? window[o][i] : "-";
                                            throw new Error("Unexpected state (t11975770): " + o + ", " + i + ", " + a + ", " + s + ", " + e)
                                        }
                                    }
                                    for (var c in o = 2 === r.length ? window[r[0]][r[1]] : window[e], n) Object.prototype.hasOwnProperty.call(n, c) && ("function" == typeof n[c] ? (i = o[c], T[e + "." + c] = i && /\{\s+\[native code\]\s\}/.test(i) ? i : n[c]) : T[e + "." + c] = n[c])
                                }
                        }
                        r = {
                            Object: g,
                            "Array.prototype": f,
                            "Date.prototype": E,
                            Number: h,
                            Array: p
                        }, i = {
                            Object: A,
                            "String.prototype": S,
                            "Array.prototype": d
                        }, t({
                            "Array.prototype": s,
                            "Function.prototype": u,
                            "String.prototype": l,
                            Object: _,
                            Array: a,
                            Date: c
                        }), t(r), t(i), o.exports = function(t, e, n) {
                            var r = n ? m.call(t).slice(8, -1) + ".prototype" : t,
                                o = T[r + "." + e] || t[e];
                            if ("function" == typeof o) {
                                for (var i = arguments.length, a = new Array(i > 3 ? i - 3 : 0), s = 3; s < i; s++) a[s - 3] = arguments[s];
                                return o.apply(t, a)
                            }
                            if (o) return o;
                            throw new Error("Polyfill " + r + " does not have implementation of " + e)
                        }
                    }, null), __d("sdk.babelHelpers", ["ES5FunctionPrototype", "ES5Object", "ES6Object"], function(t, e, n, r, o, i, a, s, c) {
                        __p && __p(), t = {};
                        var u = Object.prototype.hasOwnProperty;
                        t.inherits = function(t, e) {
                            return c.assign(t, e), t.prototype = s.create(e && e.prototype), t.prototype.constructor = t, t.__superConstructor__ = e, e
                        }, t._extends = c.assign, t.extends = t._extends, t.objectWithoutProperties = function(t, e) {
                            var n = {};
                            for (var r in t) !u.call(t, r) || e.indexOf(r) >= 0 || (n[r] = t[r]);
                            return n
                        }, t.taggedTemplateLiteralLoose = function(t, e) {
                            return t.raw = e, t
                        }, t.bind = a.bind, o.exports = t
                    }, null);
                var ES = require("ES"),
                    babelHelpers = require("sdk.babelHelpers");
                ! function(t, e) {
                    var n = "keys",
                        r = "values",
                        o = "entries",
                        i = function() {
                            var t, i = s(Array);
                            return i || (t = function() {
                                function t(t, e) {
                                    this.$1 = t, this.$2 = e, this.$3 = 0
                                }
                                return t.prototype.next = function() {
                                    if (null == this.$1) return {
                                        value: e,
                                        done: !0
                                    };
                                    var t = this.$1,
                                        i = this.$1.length,
                                        a = this.$3,
                                        s = this.$2;
                                    return a >= i ? (this.$1 = e, {
                                        value: e,
                                        done: !0
                                    }) : (this.$3 = a + 1, s === n ? {
                                        value: a,
                                        done: !1
                                    } : s === r ? {
                                        value: t[a],
                                        done: !1
                                    } : s === o ? {
                                        value: [a, t[a]],
                                        done: !1
                                    } : void 0)
                                }, t.prototype["function" == typeof Symbol ? Symbol.iterator : "@@iterator"] = function() {
                                    return this
                                }, t
                            }()), {
                                keys: i ? function(t) {
                                    return t.keys()
                                } : function(e) {
                                    return new t(e, n)
                                },
                                values: i ? function(t) {
                                    return t.values()
                                } : function(e) {
                                    return new t(e, r)
                                },
                                entries: i ? function(t) {
                                    return t.entries()
                                } : function(e) {
                                    return new t(e, o)
                                }
                            }
                        }(),
                        a = function() {
                            var t, n = s(String);
                            return n || (t = function() {
                                function t(t) {
                                    this.$1 = t, this.$2 = 0
                                }
                                return t.prototype.next = function() {
                                    if (null == this.$1) return {
                                        value: e,
                                        done: !0
                                    };
                                    var t = this.$2,
                                        n = this.$1,
                                        r = n.length;
                                    if (t >= r) return this.$1 = e, {
                                        value: e,
                                        done: !0
                                    };
                                    var o = n.charCodeAt(t);
                                    return o = o < 55296 || o > 56319 || t + 1 === r || (r = n.charCodeAt(t + 1)) < 56320 || r > 57343 ? n[t] : n[t] + n[t + 1], this.$2 = t + o.length, {
                                        value: o,
                                        done: !1
                                    }
                                }, t.prototype["function" == typeof Symbol ? Symbol.iterator : "@@iterator"] = function() {
                                    return this
                                }, t
                            }()), {
                                keys: function() {
                                    throw TypeError("Strings default iterator doesn't implement keys.")
                                },
                                values: n ? function(t) {
                                    return t["function" == typeof Symbol ? Symbol.iterator : "@@iterator"]()
                                } : function(e) {
                                    return new t(e)
                                },
                                entries: function() {
                                    throw TypeError("Strings default iterator doesn't implement entries.")
                                }
                            }
                        }();

                    function s(t) {
                        return "function" == typeof t.prototype["function" == typeof Symbol ? Symbol.iterator : "@@iterator"] && "function" == typeof t.prototype.values && "function" == typeof t.prototype.keys && "function" == typeof t.prototype.entries
                    }

                    function c(t, e) {
                        this.$1 = t, this.$2 = e, this.$3 = ES("Object", "keys", !1, t), this.$4 = 0
                    }
                    c.prototype.next = function() {
                        var t = this.$3.length,
                            i = this.$4,
                            a = this.$2,
                            s = this.$3[i];
                        return i >= t ? (this.$1 = e, {
                            value: e,
                            done: !0
                        }) : (this.$4 = i + 1, a === n ? {
                            value: s,
                            done: !1
                        } : a === r ? {
                            value: this.$1[s],
                            done: !1
                        } : a === o ? {
                            value: [s, this.$1[s]],
                            done: !1
                        } : void 0)
                    }, c.prototype["function" == typeof Symbol ? Symbol.iterator : "@@iterator"] = function() {
                        return this
                    };
                    var u = {
                        keys: function(t) {
                            return new c(t, n)
                        },
                        values: function(t) {
                            return new c(t, r)
                        },
                        entries: function(t) {
                            return new c(t, o)
                        }
                    };

                    function _(t, e) {
                        return "string" == typeof t ? a[e || r](t) : ES("Array", "isArray", !1, t) ? i[e || r](t) : t["function" == typeof Symbol ? Symbol.iterator : "@@iterator"] ? t["function" == typeof Symbol ? Symbol.iterator : "@@iterator"]() : u[e || o](t)
                    }
                    ES("Object", "assign", !1, _, {
                        KIND_KEYS: n,
                        KIND_VALUES: r,
                        KIND_ENTRIES: o,
                        keys: function(t) {
                            return _(t, n)
                        },
                        values: function(t) {
                            return _(t, r)
                        },
                        entries: function(t) {
                            return _(t, o)
                        },
                        generic: u.entries
                    }), t.FB_enumerate = _
                }(void 0 === global ? this : global),
                function(t, e) {
                    var n = t.window || t;

                    function r(t) {
                        var e = t ? t.ownerDocument || t : document;
                        return e = e.defaultView || n, !(!t || !("function" == typeof e.Node ? t instanceof e.Node : "object" == typeof t && "number" == typeof t.nodeType && "string" == typeof t.nodeName))
                    }

                    function o(t) {
                        if (null == (t = n[t])) return !0;
                        if ("function" != typeof n.Symbol) return !0;
                        var e = t.prototype;
                        return null == t || "function" != typeof t || "function" != typeof e.clear || 0 !== (new t).size || "function" != typeof e.keys || "function" != typeof e.forEach
                    }
                    var i = t.FB_enumerate,
                        a = function() {
                            if (!o("Map")) return n.Map;
                            var t = "key",
                                a = "value",
                                s = "key+value",
                                c = "$map_";

                            function u(t) {
                                if (!E(this)) throw new TypeError("Wrong map object type.");
                                var e;
                                if (f(this), null != t)
                                    for (t = i(t); !(e = t.next()).done;) {
                                        if (!E(e.value)) throw new TypeError("Expected iterable items to be pair objects.");
                                        this.set(e.value[0], e.value[1])
                                    }
                            }

                            function _(e, n) {
                                if (!E(e) || !e._mapData) throw new TypeError("Object is not a map.");
                                if (-1 === ES([t, s, a], "indexOf", !0, n)) throw new Error("Invalid iteration kind.");
                                this._map = e, this._nextIndex = 0, this._kind = n
                            }

                            function l(t, n) {
                                if (E(n)) {
                                    var r = A(n);
                                    return r ? t._objectIndex[r] : e
                                }
                                return r = c + n, "string" == typeof n ? t._stringIndex[r] : t._otherIndex[r]
                            }

                            function p(t, e, n) {
                                var r = null == n;
                                if (E(e)) {
                                    var o = A(e);
                                    o || (o = S(e)), r ? delete t._objectIndex[o] : t._objectIndex[o] = n
                                } else o = c + e, "string" == typeof e ? r ? delete t._stringIndex[o] : t._stringIndex[o] = n : r ? delete t._otherIndex[o] : t._otherIndex[o] = n
                            }

                            function f(t) {
                                t._mapData = [], t._objectIndex = {}, t._stringIndex = {}, t._otherIndex = {}, t.size = 0
                            }

                            function E(t) {
                                return null != t && ("object" == typeof t || "function" == typeof t)
                            }

                            function h(t, e) {
                                return {
                                    value: t,
                                    done: e
                                }
                            }

                            function g(t) {
                                var e;
                                switch (t.nodeType) {
                                    case 1:
                                        e = t.uniqueID;
                                        break;
                                    case 9:
                                        e = t.documentElement.uniqueID;
                                        break;
                                    default:
                                        return null
                                }
                                return e ? "IE_HASH_" + e : null
                            }
                            u.prototype.clear = function() {
                                f(this)
                            }, u.prototype.has = function(t) {
                                return !(null == (t = l(this, t)) || !this._mapData[t])
                            }, u.prototype.set = function(t, e) {
                                var n = l(this, t);
                                return null != n && this._mapData[n] ? this._mapData[n][1] = e : (p(this, t, n = this._mapData.push([t, e]) - 1), this.size += 1), this
                            }, u.prototype.get = function(t) {
                                return null == (t = l(this, t)) ? e : this._mapData[t][1]
                            }, u.prototype.delete = function(t) {
                                var n = l(this, t);
                                return !(null == n || !this._mapData[n]) && (p(this, t, e), this._mapData[n] = e, this.size -= 1, !0)
                            }, u.prototype.entries = function() {
                                return new _(this, s)
                            }, u.prototype.keys = function() {
                                return new _(this, t)
                            }, u.prototype.values = function() {
                                return new _(this, a)
                            }, u.prototype.forEach = function(t, n) {
                                if ("function" != typeof t) throw new TypeError("Callback must be callable.");
                                t = ES(t, "bind", !0, n || e), n = this._mapData;
                                for (var r = 0; r < n.length; r++) {
                                    var o = n[r];
                                    null != o && t(o[1], o[0], this)
                                }
                            }, u.prototype["function" == typeof Symbol ? Symbol.iterator : "@@iterator"] = function() {
                                return this.entries()
                            }, _.prototype.next = function() {
                                if (!this instanceof u) throw new TypeError("Expected to be called on a MapIterator.");
                                var n = this._map,
                                    r = this._nextIndex,
                                    o = this._kind;
                                if (null == n) return h(e, !0);
                                for (n = n._mapData; r < n.length;) {
                                    var i = n[r];
                                    if (r += 1, this._nextIndex = r, i) {
                                        if (o === t) return h(i[0], !1);
                                        if (o === a) return h(i[1], !1);
                                        if (o) return h(i, !1)
                                    }
                                }
                                return this._map = e, h(e, !0)
                            }, _.prototype["function" == typeof Symbol ? Symbol.iterator : "@@iterator"] = function() {
                                return this
                            }, u.__isES5 = function() {
                                try {
                                    return Object.defineProperty({}, "__.$#x", {}), !0
                                } catch (t) {
                                    return !1
                                }
                            }();
                            var d = "f" + (Math.random() * (1 << 30)).toString(16).replace(".", "");

                            function A(t) {
                                return t[d] ? t[d] : !u.__isES5 && t.propertyIsEnumerable && t.propertyIsEnumerable[d] ? t.propertyIsEnumerable[d] : !u.__isES5 && r(t) && g(t) ? g(t) : !u.__isES5 && t[d] ? t[d] : void 0
                            }
                            var S = function() {
                                var t = Object.prototype.propertyIsEnumerable,
                                    e = 0;
                                return function(n) {
                                    if (function(t) {
                                            return !u.__isES5 || !Object.isExtensible || Object.isExtensible(t)
                                        }(n)) {
                                        if (e += 1, u.__isES5) Object.defineProperty(n, d, {
                                            enumerable: !1,
                                            writable: !1,
                                            configurable: !1,
                                            value: e
                                        });
                                        else if (n.propertyIsEnumerable) n.propertyIsEnumerable = function() {
                                            return t.apply(this, arguments)
                                        }, n.propertyIsEnumerable[d] = e;
                                        else {
                                            if (!r(n)) throw new Error("Unable to set a non-enumerable property on object.");
                                            n[d] = e
                                        }
                                        return e
                                    }
                                    throw new Error("Non-extensible objects are not allowed as keys.")
                                }
                            }();
                            return __annotator(u, {
                                name: "Map"
                            })
                        }(),
                        s = function() {
                            if (!o("Set")) return n.Set;

                            function t(t) {
                                if (null == this || "object" != typeof this && "function" != typeof this) throw new TypeError("Wrong set object type.");
                                var n;
                                if (e(this), null != t)
                                    for (t = i(t); !(n = t.next()).done;) this.add(n.value)
                            }

                            function e(t) {
                                t._map = new a, t.size = t._map.size
                            }
                            return t.prototype.add = function(t) {
                                return this._map.set(t, t), this.size = this._map.size, this
                            }, t.prototype.clear = function() {
                                e(this)
                            }, t.prototype.delete = function(t) {
                                return t = this._map.delete(t), this.size = this._map.size, t
                            }, t.prototype.entries = function() {
                                return this._map.entries()
                            }, t.prototype.forEach = function(t) {
                                for (var e, n = arguments[1], r = this._map.keys(); !(e = r.next()).done;) t.call(n, e.value, e.value, this)
                            }, t.prototype.has = function(t) {
                                return this._map.has(t)
                            }, t.prototype.values = function() {
                                return this._map.values()
                            }, t.prototype.keys = function() {
                                return this.values()
                            }, t.prototype["function" == typeof Symbol ? Symbol.iterator : "@@iterator"] = function() {
                                return this.values()
                            }, __annotator(t, {
                                name: "Set"
                            })
                        }();
                    t.Map = a, t.Set = s
                }(void 0 === global ? this : global), __d("ImmediateImplementationExperiments", [], {
                    prefer_message_channel: !1
                }), __d("PromiseUsePolyfillSetImmediateGK", [], {
                    www_always_use_polyfill_setimmediate: !1
                }), __d("ServerNonce", [], {
                    ServerNonce: "PGWCTTRglyyuMR6bP7LWCL"
                }), __d("InstantGameSavedHighlightSource", [], function(t, e, n, r, o, i) {
                    o.exports = ES("Object", "freeze", !1, {
                        CUSTOM_SHARE: "CUSTOM_SHARE",
                        CUSTOM_UPDATE: "CUSTOM_UPDATE"
                    })
                }, null), __d("InstantGamesGameState", [], function(t, e, n, r, o, i) {
                    o.exports = {
                        INITIAL: "initial",
                        LOADING: "loading",
                        READY: "ready",
                        PLAYING: "playing",
                        GAMEOVER: "gameover"
                    }
                }, null), __d("InstantGamesPassThroughRequestType", [], function(t, e, n, r, o, i) {
                    o.exports = ES("Object", "freeze", !1, {
                        APP_CUSTOM_EVENT: "APP_CUSTOM_EVENT",
                        CAN_PLAYER_MATCH: "CAN_PLAYER_MATCH",
                        ECHO: "ECHO",
                        ERROR: "ERROR",
                        GET_ENTRY_POINT: "GET_ENTRY_POINT",
                        GET_PLAYER_STATS: "GET_PLAYER_STATS",
                        HEARTBEAT: "HEARTBEAT",
                        INCREMENT_PLAYER_STATS: "INCREMENT_PLAYER_STATS",
                        JOIN_ROOM: "JOIN_ROOM",
                        LEADERBOARD_FETCH: "LEADERBOARD_FETCH",
                        LEADERBOARD_OPERATION: "LEADERBOARD_OPERATION",
                        LEADERBOARD_UPDATE: "LEADERBOARD_UPDATE",
                        PLAYER_CAN_SUBSCRIBE_GAME_BOT: "PLAYER_CAN_SUBSCRIBE_GAME_BOT",
                        QE_LOG_EXPOSURE: "QE_LOG_EXPOSURE",
                        QE_PARAM_NO_EXPOSURE_FETCH: "QE_PARAM_NO_EXPOSURE_FETCH",
                        REFERRAL_OPERATION: "REFERRAL_OPERATION",
                        SDK_EVENT: "SDK_EVENT",
                        SET_PLAYER_STATS: "SET_PLAYER_STATS",
                        STORE_SENDER_INFO: "STORE_SENDER_INFO",
                        SWITCH_GAME: "SWITCH_GAME",
                        SAVE_HIGHLIGHT: "SAVE_HIGHLIGHT",
                        SAVE_REFERRAL: "SAVE_REFERRAL",
                        UPDATE: "UPDATE",
                        GET_IS_CONTEXT_DISCOVERABLE: "GET_IS_CONTEXT_DISCOVERABLE"
                    })
                }, null), __d("InstantGamesSDKFeatures", [], function(t, e, n, r, o, i) {
                    t = {
                        FLEXIBLE: "flexible"
                    }, o.exports = t
                }, null), __d("InstantGamesSDKMessages", [], function(t, e, n, r, o, i) {
                    t = {
                        AD_CLICK: "adclick",
                        ANALYTICS_LOG_EVENT: "analyticslogevent",
                        AVERAGE_FRAME_TIME: "averageframetime",
                        CAN_CREATE_SHORTCUT_ASYNC: "cancreateshortcutasync",
                        CHANGE_CONTEXT_ASYNC: "changecontextasync",
                        CONTEXT_ADD_PLAYER_ASYNC: "contextaddplayerasync",
                        CONTEXT_CHOOSE_ASYNC: "contextchooseasync",
                        CONTEXT_CREATE_ASYNC: "contextcreateasync",
                        CONTEXT_SWITCH_ASYNC: "contextswitchasync",
                        CONTEXT_MATCH_CREATE_ASYNC: "contextmatchcreateasync",
                        CONTEXT_MATCH_DATA_FETCH_ASYNC: "contextmatchdatafetchasync",
                        CONTEXT_MATCH_DATA_INC_ASYNC: "contextmatchdataincasync",
                        CONTEXT_MATCH_DATA_SAVE_ASYNC: "contextmatchdatasaveasync",
                        CONTEXT_MATCH_END_ASYNC: "contextmatchendasync",
                        CONTEXT_MATCH_FETCH_ASYNC: "contextmatchfetchasync",
                        CONTEXT_PLAYERS_FETCH_ASYNC: "contextplayersfetchasync",
                        CREATE_SHORTCUT_ASYNC: "createshortcutasync",
                        DVR_CLIP_REQUESTED: "dvrcliprequested",
                        DVR_CLIP_RESULT: "dvrclipresult",
                        FLUSH_PLAYER_DATA_ASYNC: "flushplayerdataasync",
                        GAME_START: "gamestart",
                        GAME_SWITCH: "gameswitch",
                        GAME_TOS: "gametos",
                        GAME_YIELD: "gameyield",
                        GET_CONNECTED_PLAYERS_ASYNC: "getconnectedplayersasync",
                        GET_INTERSTITIAL_AD_ASYNC: "getinterstitialadasync",
                        GET_REWARDED_VIDEO_ASYNC: "getrewardedvideoasync",
                        GET_SIGNED_PLAYER_INFO_ASYNC: "getsignedplayerinfoasync",
                        GET_PLAYER_DATA_ASYNC: "getplayerdataasync",
                        INITIALIZE_ASYNC: "initializeasync",
                        INVENTORY_UNLOCK_ITEM_ASYNC: "inventoryunlockitemasync",
                        LOAD_AD_ASYNC: "loadadasync",
                        MATCH_PLAYER_ASYNC: "matchplayerasync",
                        MEDIA_SEND_IMAGE_ASYNC: "mediasendimageasync",
                        ON_BEGIN_LOAD: "onbeginload",
                        ON_CONSOLE: "onconsole",
                        ON_END_GAME: "onendgame",
                        ON_FRAME_DROP: "onframedrop",
                        ON_GAME_READY: "ongameready",
                        ON_PICTURE: "onpicture",
                        ON_PROGRESS_LOAD: "onprogressload",
                        ON_SCORE: "onscore",
                        ON_SCREENSHOT: "onscreenshot",
                        PAUSE: "pause",
                        PAYMENTS_CONSUME_PURCHASE_ASYNC: "paymentsconsumepurchaseasync",
                        PAYMENTS_FETCH_CATALOG_ASYNC: "paymentsfetchcatalogasync",
                        PAYMENTS_FETCH_PURCHASES_ASYNC: "paymentsfetchpurchasesasync",
                        PAYMENTS_INITIALIZED: "paymentsinitialized",
                        PAYMENTS_PURCHASE_ASYNC: "paymentspurchaseasync",
                        PAYMENTS_RESTORE_PURCHASES_ASYNC: "paymentsrestorepurchasesasync",
                        QUIT: "quit",
                        REALTIME_RECEIVE_MESSAGE: "realtimereceivemessage",
                        REALTIME_RECEIVE_STATE_UPDATE: "realtimereceivestateupdate",
                        REALTIME_SEND_MESSAGE: "realtimesendmessage",
                        REALTIME_SEND_STATE_UPDATE: "realtimesendstateupdate",
                        REJECT_PROMISE: "rejectpromise",
                        RESOLVE_PROMISE: "resolvepromise",
                        RESTART: "restart",
                        RESUME: "resume",
                        SEND_PASS_THROUGH_ASYNC: "sendpassthroughasync",
                        SHOW_GENERIC_DIALOG_ASYNC: "showgenericdialogasync",
                        SET_PLAYER_DATA_ASYNC: "setplayerdataasync",
                        SET_SESSION_DATA: "setsessiondata",
                        SHARE_ASYNC: "shareasync",
                        SHOW_AD_ASYNC: "showadasync",
                        SUBSCRIBE_BOT_ASYNC: "subscribebotasync"
                    }, o.exports = t
                }, null), __d("ExecutionContextObservers", [], function(t, e, n, r, o, i) {
                    n = {
                        beforeIDs: {
                            MUTATION_COUNTING: 0,
                            PROFILING_COUNTERS: 1,
                            REFERENCE_COUNTING: 2,
                            HEARTBEAT: 3,
                            CALL_STACK: 4,
                            ASYNC_PROFILER: 5,
                            TIMESLICE_EXECUTION_LOGGER: 6
                        },
                        afterIDs: {
                            MUTATION_COUNTING: 0,
                            REFERENCE_COUNTING: 1,
                            PROFILING_COUNTERS: 2,
                            HEARTBEAT: 3,
                            CALL_STACK: 4,
                            ASYNC_PROFILER: 5,
                            TIMESLICE_EXECUTION_LOGGER: 6
                        }
                    }, o.exports = n
                }, null), __d("ifRequired", [], function(t, e, n, r, o, i) {
                    o.exports = function(t, e, n) {
                        var o;
                        return r && r.call(null, [t], function(t) {
                            o = t
                        }), o && e ? e(o) : !o && n ? n() : void 0
                    }
                }, null), __d("uniqueID", [], function(t, e, n, r, o, i) {
                    var a = "js_",
                        s = 36,
                        c = 0;
                    o.exports = function() {
                        return a + (c++).toString(s)
                    }
                }, null), __d("CallStackExecutionObserver", ["ExecutionContextObservers", "ifRequired", "uniqueID"], function(t, e, n, r, o, i, a, s, c) {
                    __p && __p();
                    var u = null;

                    function _(t, e) {
                        if (__p && __p(), e) {
                            var n = e.id,
                                r = e.name;
                            e = e.interactions;
                            var o = Error.stackTraceLimit;
                            Error.stackTraceLimit = 1e3;
                            var i = (new Error).stack;
                            Error.stackTraceLimit = o, ES(e, "forEach", !0, function(e) {
                                e.inform(t + ":" + r, {
                                    rawStackTrace: i
                                }).addStringAnnotation("id", n)
                            })
                        }
                    }
                    t = {
                        onNewContextCreated: function(t, e, n) {
                            if (__p && __p(), t = (t = s("TimeSliceAutoclosedInteraction", function(t) {
                                    return t
                                })) ? t.getInteractionsActiveRightNow() : [], t = ES(t, "filter", !0, function(t) {
                                    return t.isEnabledForMode("full")
                                }), n && n.isContinuation && t.length) {
                                var r = c();
                                n = Error.stackTraceLimit, Error.stackTraceLimit = 1e3;
                                var o = (new Error).stack;
                                return Error.stackTraceLimit = n, ES(t, "forEach", !0, function(t) {
                                    var n = t.inform("created_continuation:" + e, {
                                        rawStackTrace: o
                                    }).addStringAnnotation("id", r);
                                    u && n.addStringAnnotation("parentID", u), t.trace().addStringAnnotation("has_stack_trace", "1")
                                }), {
                                    id: r,
                                    parentID: u,
                                    name: e,
                                    interactions: t
                                }
                            }
                            return null
                        },
                        onContextCanceled: function(t, e) {
                            _("cancelling_continuation", e)
                        },
                        onBeforeContextStarted: function(t, e, n) {
                            return t = u, e && e.id && (u = e.id), {
                                executionParentID: t
                            }
                        },
                        onAfterContextStarted: function(t, e, n, r) {
                            return _("executing_continuation", e), n
                        },
                        onAfterContextEnded: function(t, e, n, r) {
                            n && (u = n.executionParentID), _("executing_continuation_end", e)
                        },
                        getBeforeID: function() {
                            return a.beforeIDs.CALL_STACK
                        },
                        getAfterID: function() {
                            return a.afterIDs.CALL_STACK
                        }
                    }, o.exports = t
                }, null), __d("Env", [], function(t, e, n, r, o, i) {
                    e = {
                        start: ES("Date", "now", !1),
                        nocatch: !1,
                        ajaxpipe_token: null
                    }, t.Env && ES("Object", "assign", !1, e, t.Env), t.Env = e, o.exports = e
                }, null), __d("javascript_shared_TAAL_OpCode", [], function(t, e, n, r, o, i) {
                    o.exports = ES("Object", "freeze", !1, {
                        PREVIOUS_FILE: 1,
                        PREVIOUS_FRAME: 2,
                        PREVIOUS_DIR: 3,
                        FORCED_KEY: 4
                    })
                }, null), __d("TAALOpcodes", ["javascript_shared_TAAL_OpCode"], function(t, e, n, r, o, i, a) {
                    t = {
                        previousFile: function() {
                            return a.PREVIOUS_FILE
                        },
                        previousFrame: function() {
                            return a.PREVIOUS_FRAME
                        },
                        previousDirectory: function() {
                            return a.PREVIOUS_DIR
                        },
                        getString: function(t) {
                            return t && t.length ? " TAAL[" + t.join(";") + "]" : ""
                        }
                    }, o.exports = t
                }, null), __d("TAAL", ["TAALOpcodes"], function(t, e, n, r, o, i, a) {
                    t = {
                        blameToPreviousFile: function(t) {
                            return this.applyOpcodes(t, [a.previousFile()])
                        },
                        blameToPreviousFrame: function(t) {
                            return this.applyOpcodes(t, [a.previousFrame()])
                        },
                        blameToPreviousDirectory: function(t) {
                            return this.applyOpcodes(t, [a.previousDirectory()])
                        },
                        applyOpcodes: function(t, e) {
                            return t + a.getString(e)
                        }
                    }, o.exports = t
                }, null), __d("eprintf", [], function(t, e, n, r, o, i) {
                    __p && __p(), o.exports = function t(e) {
                        for (var n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), o = 1; o < n; o++) r[o - 1] = arguments[o];
                        var i = ES(r, "map", !0, function(t) {
                            return String(t)
                        });
                        if (e.split("%s").length - 1 !== i.length) return t("eprintf args number mismatch: %s", ES("JSON", "stringify", !1, [e].concat(i)));
                        var a = 0;
                        return e.replace(/%s/g, function() {
                            return String(i[a++])
                        })
                    }
                }, null), __d("ex", ["eprintf"], function(t, e, n, r, o, i, a) {
                    function s(t) {
                        for (var e = arguments.length, n = new Array(e > 1 ? e - 1 : 0), r = 1; r < e; r++) n[r - 1] = arguments[r];
                        var o = ES(n, "map", !0, function(t) {
                            return String(t)
                        });
                        return t.split("%s").length - 1 !== o.length ? s("ex args number mismatch: %s", ES("JSON", "stringify", !1, [t].concat(o))) : s._prefix + ES("JSON", "stringify", !1, [t].concat(o)) + s._suffix
                    }
                    s._prefix = "<![EX[", s._suffix = "]]>", o.exports = s
                }, null), __d("sprintf", [], function(t, e, n, r, o, i) {
                    o.exports = function(t) {
                        for (var e = arguments.length, n = new Array(e > 1 ? e - 1 : 0), r = 1; r < e; r++) n[r - 1] = arguments[r];
                        var o = 0;
                        return t.replace(/%s/g, function() {
                            return String(n[o++])
                        })
                    }
                }, null), __d("invariant", ["Env", "TAAL", "ex", "sprintf"], function(t, e, n, r, o, i, a, s, c, u) {
                    __p && __p();
                    var _ = c;

                    function l(t, e) {
                        var n = "Minified invariant #" + t + "; %s";
                        return e.length > 0 && (n += " Params: " + ES(e, "map", !0, function(t) {
                            return "%s"
                        }).join(", ")), t = !0 === a.show_invariant_decoder ? "visit " + function(t, e) {
                            return t = "https://our.intern.facebook.com/intern/invariant/" + t + "/", e.length > 0 && (t += "?" + ES(e, "map", !0, function(t, e) {
                                return "args[" + e + "]=" + encodeURIComponent(String(t))
                            }).join("&")), t
                        }(t, e) + " to see the full message." : "", {
                            message: n,
                            decoderLink: t
                        }
                    }
                    o.exports = function(t, e) {
                        if (__p && __p(), !t) {
                            for (var n = e, r = arguments.length, o = new Array(r > 2 ? r - 2 : 0), i = 2; i < r; i++) o[i - 2] = arguments[i];
                            if ("number" == typeof n) {
                                var a = l(n, o),
                                    c = a.message,
                                    u = a.decoderLink;
                                n = c, o.unshift(u)
                            } else if (n === undefined) {
                                n = "Invariant: ";
                                for (var p = 0; p < o.length; p++) n += "%s,"
                            }
                            n = s.blameToPreviousFrame(n);
                            var f = new Error(_.apply(undefined, [n].concat(o)));
                            throw f.name = "Invariant Violation", f.messageWithParams = [n].concat(o), f
                        }
                    }
                }, null), __d("CircularBuffer", ["invariant"], function(t, e, n, r, o, i, a) {
                    function t(t) {
                        t > 0 || a(0, 2222), this.$1 = t, this.$2 = 0, this.$3 = [], this.$4 = []
                    }
                    __p && __p(), t.prototype.write = function(t) {
                        return this.$3.length < this.$1 ? this.$3.push(t) : (ES(this.$4, "forEach", !0, ES(function(t) {
                            return t(this.$3[this.$2])
                        }, "bind", !0, this)), this.$3[this.$2] = t, this.$2++, this.$2 %= this.$1), this
                    }, t.prototype.onEvict = function(t) {
                        return this.$4.push(t), this
                    }, t.prototype.read = function() {
                        return this.$3.slice(this.$2).concat(this.$3.slice(0, this.$2))
                    }, t.prototype.expand = function(t) {
                        if (t > this.$1) {
                            var e = this.read();
                            this.$2 = 0, this.$3 = e, this.$1 = t
                        }
                        return this
                    }, t.prototype.dropFirst = function(t) {
                        if (t <= this.$1) {
                            var e = this.read();
                            this.$2 = 0, e.splice(0, t), this.$3 = e
                        }
                        return this
                    }, t.prototype.clear = function() {
                        return this.$2 = 0, this.$3 = [], this
                    }, t.prototype.currentSize = function() {
                        return this.$3.length
                    }, o.exports = t
                }, null), __d("ErrorConstants", [], function(t, e, n, r, o, i) {
                    t = {
                        ANONYMOUS_GUARD_TAG: "<anonymous guard>",
                        EVAL_FRAME_PATTERN_CHROME: /^at .*eval eval (at .*\:\d+\:\d+), .*$/,
                        GLOBAL_ERROR_HANDLER_TAG: void 0 === window ? "<self.onerror>" : "<window.onerror>",
                        GLOBAL_REACT_ERROR_HANDLER_TAG: "<global.react>",
                        IE_AND_OTHER_FRAME_PATTERN: /(.*)[@\s][^\s]+$/,
                        IE_STACK_TRACE_REFERENCES: ["Unknown script code", "Function code", "eval code"]
                    }, o.exports = t
                }, null), __d("CometErrorUtils", ["ErrorConstants"], function(t, e, n, r, o, i, a) {
                    __p && __p(), null != Error.stackTraceLimit && Error.stackTraceLimit < 40 && (Error.stackTraceLimit = 40);
                    var s = {
                        getColumn: function(t) {
                            return t = null != (t = t.columnNumber) ? t : "", String(t)
                        },
                        getColumnFromStackData: function(t) {
                            return t[0] && t[0].column || ""
                        },
                        getIEFrame: function(t) {
                            for (var e = 0; e < a.IE_STACK_TRACE_REFERENCES.length; e++) {
                                var n = " " + a.IE_STACK_TRACE_REFERENCES[e];
                                if (ES(t, "endsWith", !0, n)) return [t, t.substring(0, t.length - n.length)]
                            }
                            return null
                        },
                        getLine: function(t) {
                            return t = null != (t = t.lineNumber) ? t : "", String(t)
                        },
                        getLineFromStackData: function(t) {
                            return t[0] && t[0].line || ""
                        },
                        getReactComponentStack: function(t) {
                            return null == t || "" === t ? null : ((t = t.split("\n")).splice(0, 1), ES(t, "map", !0, function(t) {
                                return ES(t, "trim", !0)
                            }))
                        },
                        getScript: function(t) {
                            return t = null != (t = t.fileName) ? t : "", String(t)
                        },
                        getScriptFromStackData: function(t) {
                            return t[0] && t[0].script || ""
                        },
                        normalizeError: function(t) {
                            var e = s.normalizeErrorStack(t),
                                n = s.getReactComponentStack(t.reactComponentStackForLogging);
                            for (var r in n = {
                                    _originalError: t,
                                    cerror: !0,
                                    column: s.getColumn(t) || s.getColumnFromStackData(e),
                                    deferredSource: null,
                                    extra: {},
                                    fbloggerMetadata: [],
                                    guard: "",
                                    guardList: [],
                                    line: s.getLine(t) || s.getLineFromStackData(e),
                                    message: t.message,
                                    messageWithParams: [],
                                    name: t.name,
                                    reactComponentStack: n,
                                    script: s.getScript(t) || s.getScriptFromStackData(e),
                                    serverHash: null,
                                    stack: ES(e, "map", !0, function(t) {
                                        return t.text
                                    }).join("\n"),
                                    stackFrames: e,
                                    type: ""
                                }, "string" == typeof n.message ? n.messageWithParams = [n.message] : (n.messageObject = n.message, n.message = String(n.message) + " (" + typeof n.message + ")"), void 0 !== window && window && window.location && (n.windowLocationURL = window.location.href), n) null == n[r] && delete n[r];
                            return n
                        },
                        normalizeErrorStack: function(t) {
                            __p && __p();
                            var e = t.stack;
                            if (null == e) return [];
                            t = t.message;
                            var n = e.replace(/^[\w \.\<\>:]+:\s/, "");
                            return t = null != t && ES(n, "startsWith", !0, t) ? n.substr(t.length + 1) : n !== e ? n.replace(/^.*?\n/, "") : e, ES(t.split(/\n\n/)[0].replace(/[\(\)]|\[.*?\]/g, "").split("\n"), "map", !0, function(t) {
                                __p && __p();
                                var e, n, r, o = (t = ES(t, "trim", !0)).match(a.EVAL_FRAME_PATTERN_CHROME);
                                o && (t = o[1]), (o = t.match(/:(\d+)(?::(\d+))?$/)) && (e = o[1], n = o[2], t = t.slice(0, -o[0].length)), (o = s.getIEFrame(t) || t.match(a.IE_AND_OTHER_FRAME_PATTERN)) && (t = t.substring(o[1].length + 1), r = (o = o[1].match(/(?:at)?\s*(.*)(?:[^\s]+|$)/)) ? o[1] : ""), ES(t, "includes", !0, "charset=utf-8;base64,") && (t = "<inlined-file>"), o = {
                                    column: n,
                                    identifier: r,
                                    line: e,
                                    script: t
                                };
                                var i = null != r && "" !== r ? " " + r + " (" : " ";
                                return i = " at" + i + t + (null != e && "" !== e ? ":" + e : "") + (null != n && "" !== n ? ":" + n : "") + (i.length > 1 ? ")" : ""), babelHelpers.extends({}, o, {
                                    text: i
                                })
                            })
                        }
                    };
                    o.exports = s
                }, null), __d("FBLoggerMetadata", [], function(t, e, n, r, o, i) {
                    __p && __p();
                    var a = [];

                    function t() {
                        this.metadata = [].concat(a)
                    }
                    t.prototype.addMetadata = function(t, e, n) {
                        return this.metadata.push([t, e, n]), this
                    }, t.prototype.isEmpty = function() {
                        return 0 === this.metadata.length
                    }, t.prototype.getAll = function() {
                        __p && __p();
                        var t = [],
                            e = ES(this.metadata, "filter", !0, function(e) {
                                if (null == e) return !1;
                                var n = ES(e, "filter", !0, function(t) {
                                    return String(t) && ES(String(t), "indexOf", !0, ":") > -1
                                });
                                return !(n.length > 0) || (t.push(e), !1)
                            });
                        return {
                            invalidMetadata: t,
                            validMetadata: e
                        }
                    }, t.addGlobalMetadata = function(t, e, n) {
                        a.push([t, e, n])
                    }, t.getGlobalMetadata = function() {
                        return a
                    }, t.unsetGlobalMetadata = function(t, e) {
                        a = ES(a, "filter", !0, function(n) {
                            return !(ES("Array", "isArray", !1, n) && n[0] === t && n[1] === e)
                        })
                    }, o.exports = t
                }, null), __d("erx", ["ex"], function(t, e, n, r, o, i, a) {
                    __p && __p(), o.exports = function(t) {
                        if (__p && __p(), "string" != typeof t) return t;
                        var e = ES(t, "indexOf", !0, a._prefix),
                            n = t.lastIndexOf(a._suffix);
                        if (e < 0 || n < 0) return [t];
                        var r = e + a._prefix.length,
                            o = n + a._suffix.length;
                        if (r >= n) return ["erx slice failure: %s", t];
                        e = t.substring(0, e), o = t.substring(o), t = t.substring(r, n);
                        try {
                            return (r = ES("JSON", "parse", !1, t))[0] = e + r[0] + o, r
                        } catch (e) {
                            return ["erx parse failure: %s because %s", t, e.message]
                        }
                    }
                }, null), __d("removeFromArray", [], function(t, e, n, r, o, i) {
                    o.exports = function(t, e) {
                        -1 !== (e = ES(t, "indexOf", !0, e)) && t.splice(e, 1)
                    }
                }, null), __d("ErrorUtils", ["CometErrorUtils", "Env", "ErrorConstants", "FBLoggerMetadata", "eprintf", "erx", "removeFromArray", "sprintf"], function(t, e, n, r, o, i, a, s, c, u, _, l, p, f) {
                    __p && __p();
                    var E, h = "<generated guard>",
                        g = /^https?:\/\//i,
                        d = /^Type Mismatch for/,
                        A = [],
                        S = [],
                        y = [],
                        m = !1,
                        T = !1,
                        I = !1,
                        b = /\bnocatch\b/.test(location.search);

                    function N(t) {
                        return null != (t = t.columnNumber || t.column) ? String(t) : ""
                    }

                    function v(t) {
                        return t[0] && t[0].column || ""
                    }

                    function O(t) {
                        return null != (t = t.lineNumber || t.line) ? String(t) : ""
                    }

                    function C(t) {
                        return t[0] && t[0].line || ""
                    }

                    function R(t) {
                        return null != (t = t.fileName || t.sourceURL) ? String(t) : ""
                    }

                    function P(t) {
                        return t[0] && t[0].script || ""
                    }

                    function w(t) {
                        __p && __p();
                        var e = t.stackTrace || t.stack;
                        if (null == e) return [];
                        t = t.message;
                        var n = e.replace(/^[\w \.\<\>:]+:\s/, "");
                        return t = null != t && ES(n, "startsWith", !0, t) ? n.substr(t.length + 1) : n !== e ? n.replace(/^.*?\n/, "") : e, ES(t.split(/\n\n/)[0].replace(/[\(\)]|\[.*?\]/g, "").split("\n"), "map", !0, function(t) {
                            __p && __p();
                            var e, n, r, o = (t = ES(t, "trim", !0)).match(c.EVAL_FRAME_PATTERN_CHROME);
                            return o && (t = o[1]), (o = t.match(/:(\d+)(?::(\d+))?$/)) && (e = o[1], n = o[2], t = t.slice(0, -o[0].length)), (o = a.getIEFrame(t) || t.match(c.IE_AND_OTHER_FRAME_PATTERN)) && (t = t.substring(o[1].length + 1), r = (o = o[1].match(/(?:at)?\s*(.*)(?:[^\s]+|$)/)) ? o[1] : ""), ES(t, "includes", !0, "charset=utf-8;base64,") && (t = "<inlined-file>"), o = {
                                column: n,
                                identifier: r,
                                line: e,
                                script: t
                            }, E && E(o), t = " at" + (o.identifier ? " " + o.identifier + " (" : " ") + o.script + (o.line ? ":" + o.line : "") + (o.column ? ":" + o.column : "") + (o.identifier ? ")" : ""), babelHelpers.extends({}, o, {
                                text: t
                            })
                        })
                    }

                    function D(t) {
                        y.unshift(t), m = !0
                    }

                    function L() {
                        y.shift(), m = 0 !== y.length
                    }
                    var M = {
                        ANONYMOUS_GUARD_TAG: c.ANONYMOUS_GUARD_TAG,
                        GENERATED_GUARD_TAG: h,
                        GLOBAL_ERROR_HANDLER_TAG: c.GLOBAL_ERROR_HANDLER_TAG,
                        history: S,
                        addListener: function(t, e) {
                            void 0 === e && (e = !1), A.push(t), e || ES(S, "forEach", !0, function(e) {
                                return t(e.error, e.loggingType)
                            })
                        },
                        removeListener: function(t) {
                            p(A, t)
                        },
                        setSourceResolver: function(t) {
                            E = t
                        },
                        applyWithGuard: function(e, n, r, o, i, a) {
                            if (__p && __p(), D(i || c.ANONYMOUS_GUARD_TAG), s.nocatch && (b = !0), b) {
                                try {
                                    i = e.apply(n, r || [])
                                } finally {
                                    L()
                                }
                                return i
                            }
                            try {
                                return Function.prototype.apply.call(e, n, r || [])
                            } catch (s) {
                                if (null == (i = s)) try {
                                    var u = n,
                                        _ = function(t) {
                                            return __p && __p(), null == t ? "<unset>" : "object" == typeof t && t.toString || "boolean" == typeof t && t.toString || "number" == typeof t && t.toString ? t.toString() : "string" == typeof t ? t : "symbol" == typeof t && t.toString || "function" == typeof t && t.toString ? t.toString() : "<unset>"
                                        };
                                    if (null != n)
                                        if (n == window) u = "[The window object]";
                                        else if (n == t) u = "[The global object]";
                                    else {
                                        var l = n,
                                            p = {};
                                        ES(ES("Object", "keys", !1, l), "map", !0, function(t, e) {
                                            e = l[t], p[t] = _(e)
                                        }), u = p
                                    }
                                    n = ES(r || [], "map", !0, _);
                                    var E = "applyWithGuard threw null or undefined:\nFunc: %s\nContext: %s\nArgs: %s",
                                        h = e.toString && e.toString().substr(0, 1024);
                                    u = ES("JSON", "stringify", !1, u).substr(0, 1024), n = ES("JSON", "stringify", !1, n).substr(0, 1024);
                                    var g = f(E, h || "this function does not support toString", u, n);
                                    (i = new Error(g)).messageWithParams = [E, h || "this function does not support toString", u, n]
                                } catch (t) {
                                    g = "applyWithGuard threw null or undefined with unserializable data:\nFunc: %s\nMetaEx: %s", E = e.toString && e.toString().substr(0, 1024), h = f(g, E || "this function does not support toString", t.message), (i = new Error(h)).messageWithParams = [h, E || "this function does not support toString", t.message]
                                }
                                if (a && a.deferredSource && (i.deferredSource = a.deferredSource), u = M.normalizeError(i), o && o(u), u.extra || (u.extra = {}), e) try {
                                    u.extra[e.toString().substring(0, 100)] = "function"
                                } catch (t) {}
                                r && (u.extra[ES("Array", "from", !1, r).toString().substring(0, 100)] = "args"), u.guard = y[0], u.guardList = y.slice(), M.reportError(u, !1, "GUARDED")
                            } finally {
                                L()
                            }
                        },
                        guard: function(t, e, n) {
                            function r() {
                                return M.applyWithGuard(t, n || this, [].concat(Array.prototype.slice.call(arguments)), null, e)
                            }
                            return e = e || t.name || h, t.__SMmeta && (r.__SMmeta = t.__SMmeta), r
                        },
                        inGuard: function() {
                            return m
                        },
                        normalizeError: function(t) {
                            __p && __p();
                            var e = t;
                            if (t = null != t ? t : {}, Object.prototype.hasOwnProperty.call(t, "_originalError")) return t;
                            var n = w(t),
                                r = !1;
                            if (t.framesToPop) {
                                for (var o, i = t.framesToPop; i > 0 && n.length > 0;) o = n.shift(), i--, r = !0;
                                d.test(t.message) && 2 === t.framesToPop && o && g.test(o.script) && (t.message += " at " + o.script + (o.line ? ":" + o.line : "") + (o.column ? ":" + o.column : ""))
                            }
                            i = a.getReactComponentStack(t.reactComponentStackForLogging);
                            var s = t.fbloggerMetadata ? t.fbloggerMetadata : [],
                                c = ES(u.getGlobalMetadata(), "map", !0, function(t) {
                                    return t.join(":")
                                });
                            for (var p in 0 === (s = [].concat(s, c)).length && (s = undefined), "string" == typeof(c = {
                                    _originalError: e,
                                    cerror: !1,
                                    column: r ? v(n) : N(t) || v(n),
                                    deferredSource: t.deferredSource,
                                    extra: t.extra,
                                    fbloggerMetadata: s,
                                    guard: t.guard,
                                    guardList: t.guardList,
                                    line: r ? C(n) : O(t) || C(n),
                                    message: t.message,
                                    messageWithParams: t.messageWithParams,
                                    name: t.name,
                                    reactComponentStack: i,
                                    script: r ? P(n) : R(t) || P(n),
                                    serverHash: t.serverHash,
                                    snapshot: t.snapshot,
                                    stack: ES(n, "map", !0, function(t) {
                                        return t.text
                                    }).join("\n"),
                                    stackFrames: n,
                                    type: t.type
                                }).message ? c.messageWithParams = c.messageWithParams || l(c.message) : (c.messageObject = c.message, c.message = String(c.message) + " (" + typeof c.message + ")"), c.messageWithParams && (c.message = _.apply(undefined, c.messageWithParams)), void 0 !== window && window && window.location && (c.windowLocationURL = window.location.href), E && E(c), c) null == c[p] && delete c[p];
                            return c
                        },
                        onerror: function(t, e, n, r, o) {
                            (o = o || {}).message = o.message || t, o.script = o.script || e, o.line = o.line || n, o.column = o.column || r, o.guard = c.GLOBAL_ERROR_HANDLER_TAG, o.guardList = [c.GLOBAL_ERROR_HANDLER_TAG], M.reportError(o, !0, "FATAL")
                        },
                        reportError: function(e, n, r) {
                            if (__p && __p(), void 0 === n && (n = !1), void 0 === r && (r = "DEPRECATED"), T) return !1;
                            if (e.reactComponentStack && D(c.GLOBAL_REACT_ERROR_HANDLER_TAG), y.length > 0 && (e.guard = e.guard || y[0], e.guardList = y.slice()), e.reactComponentStack && L(), e = M.normalizeError(e), !n) {
                                n = t.console;
                                var o = e._originalError;
                                o = null != o ? "" + o.message : "", n[e.type] && "error" !== e.type || I || (o = o.length > 80 ? o.slice(0, 77) + "..." : o, n.error('ErrorUtils caught an error: "' + o + "\". Subsequent errors won't be logged; see https://fburl.com/debugjs."), I = !0)
                            }
                            S.length > 50 && S.splice(25, 1), S.push({
                                error: e,
                                loggingType: r
                            }), T = !0;
                            for (n = 0; n < A.length; n++) try {
                                A[n](e, r)
                            } catch (t) {}
                            return T = !1, !0
                        }
                    };
                    t.onerror = M.onerror, o.exports = t.ErrorUtils = M, "function" == typeof __t && __t.setHandler && __t.setHandler(M.reportError)
                }, 3), __d("defaultTo", [], function(t, e, n, r, o, i) {
                    o.exports = function(t, e) {
                        return null == t || "string" == typeof t && "" === t ? e : t
                    }
                }, null), __d("ErrorGuard", ["CometErrorUtils", "ErrorConstants", "defaultTo"], function(t, e, n, r, o, i, a, s, c) {
                    __p && __p();
                    var u = !1,
                        _ = !1,
                        l = [],
                        p = [],
                        f = {
                            guardList: [],
                            isGuarding: !1,
                            addListener: function(t, e) {
                                void 0 === e && (e = !1), p.push(t), e || ES(l, "forEach", !0, function(e) {
                                    return t(e.error, e.loggingType)
                                })
                            },
                            applyWithGuard: function(t, e, n, r) {
                                __p && __p(), f.pushGuard(r && null != r.name && "" !== r.name ? r.name : s.ANONYMOUS_GUARD_TAG);
                                try {
                                    return Function.prototype.apply.call(t, e, n || [])
                                } catch (o) {
                                    if (e = a.normalizeError(o), r && r.deferredSource && (e.deferredSource = r.deferredSource), r && r.onError && r.onError(e), null == e.extra && (e.extra = {}), "object" == typeof e.extra) {
                                        if (t) try {
                                            e.extra[t.toString().substring(0, 100)] = "function"
                                        } catch (t) {}
                                        n && (e.extra[ES("Array", "from", !1, n).toString().substring(0, 100)] = "args")
                                    }
                                    e.guard = f.guardList[0], e.guardList = f.guardList.slice(), f.reportError(e, !1, "GUARDED")
                                } finally {
                                    f.popGuard()
                                }
                                return null
                            },
                            onerror: function(t, e, n, r, o) {
                                (o = o || new Error(t)).message = o.message || t, o.lineNumber = Number(c(String(o.lineNumber), n)), o.columnNumber = Number(c(String(o.columnNumber), r)), (o = a.normalizeError(o)).script = c(o.script, e), o.guard = s.GLOBAL_ERROR_HANDLER_TAG, o.guardList = [s.GLOBAL_ERROR_HANDLER_TAG], f.reportError(o, !0, "FATAL")
                            },
                            popGuard: function() {
                                f.guardList.shift(), f.isGuarding = 0 !== f.guardList.length
                            },
                            pushGuard: function(t) {
                                f.guardList.unshift(t), f.isGuarding = !0
                            },
                            removeListener: function(t) {
                                -1 !== (t = ES(l, "indexOf", !0, t)) && l.splice(t, 1)
                            },
                            reportError: function(e, n, r) {
                                if (__p && __p(), void 0 === n && (n = !1), void 0 === r && (r = "DEPRECATED"), u) return !1;
                                (e.cerror = !0, null == e.reactComponentStack && f.pushGuard(s.GLOBAL_REACT_ERROR_HANDLER_TAG), f.guardList.length > 0) && (e.guard = null != (o = e.guard) ? o : f.guardList[0], e.guardList = f.guardList.slice());
                                e.reactComponentStack && f.popGuard(), n || (o = t.console, n = "" + e.message, o[e.type] && "error" !== e.type || _ || (n = n.length > 80 ? n.slice(0, 77) + "..." : n, o.error('ErrorUtils caught an error: "' + n + "\". Subsequent errors won't be logged; see https://fburl.com/debugjs."), _ = !0)), l.length > 50 && l.splice(25, 1), l.push({
                                    error: e,
                                    loggingType: r
                                }), u = !0;
                                for (var o = 0; o < p.length; o++) try {
                                    p[o](e, r)
                                } catch (t) {}
                                return u = !1, !0
                            }
                        };
                    t.onerror = f.onerror, o.exports = f
                }, null), __d("FBLogMessageCore", ["CometErrorUtils", "ErrorGuard"], function(t, e, n, r, o, i, a, s) {
                    __p && __p();
                    var c = {
                        info: "log",
                        mustfix: "error",
                        warn: "warn"
                    };

                    function u(t) {
                        for (var e = arguments.length, n = new Array(e > 1 ? e - 1 : 0), r = 1; r < e; r++) n[r - 1] = arguments[r];
                        return "<![EX[" + ES("JSON", "stringify", !1, [t].concat(ES(n, "map", !0, function(t) {
                            return String(t)
                        }))) + "]]"
                    }

                    function _(t) {
                        this.project = t
                    }
                    _.prototype.$1 = function(t, e) {
                        var n;
                        __p && __p();
                        for (var r = arguments.length, o = new Array(r > 2 ? r - 2 : 0), i = 2; i < r; i++) o[i - 2] = arguments[i];
                        if (this.error) {
                            n = this.error;
                            var l = e + " from %s: %s";
                            o.push(n.name), o.push(n.message), n.message = u.apply(undefined, [l].concat(o))
                        } else n = new Error(u.apply(undefined, [e].concat(o)));
                        this.error && ES(n.name, "startsWith", !0, "<level:") && new _("fblogger").warn("Double logging detected");
                        var p = "FBLogger" + (this.error ? " caught " + n.name : "");
                        n.name = "<level:" + t + "> <name:" + this.project + "> " + p;
                        var f = a.normalizeError(n);
                        f.type = c[t], s.reportError(f, !1, "FBLOGGER")
                    }, _.prototype.mustfix = function(t) {
                        for (var e = arguments.length, n = new Array(e > 1 ? e - 1 : 0), r = 1; r < e; r++) n[r - 1] = arguments[r];
                        this.$1.apply(this, ["mustfix", t].concat(n))
                    }, _.prototype.warn = function(t) {
                        for (var e = arguments.length, n = new Array(e > 1 ? e - 1 : 0), r = 1; r < e; r++) n[r - 1] = arguments[r];
                        this.$1.apply(this, ["warn", t].concat(n))
                    }, _.prototype.info = function(t) {}, _.prototype.debug = function(t) {}, _.prototype.catching = function(t) {
                        return t instanceof Error ? this.error = t : new _("fblogger").warn("Catching non-Error object is not supported"), this
                    }, o.exports = _
                }, null), __d("FBLogMessage", ["ErrorUtils", "FBLoggerMetadata", "FBLogMessageCore", "TAAL", "TAALOpcodes", "erx", "ex", "sprintf"], function(t, e, n, r, o, i, a, s, c, u, _, l, p, f) {
                    __p && __p();
                    var E, h = {
                            mustfix: "error",
                            warn: "warn",
                            info: "log"
                        },
                        g = p,
                        d = function t(e) {
                            return function(n) {
                                e > 0 && (n(), t(e - 1)(n))
                            }
                        };

                    function A(t) {
                        E.constructor.call(this, t), this.metadata = new s, this.taalOpcodes = []
                    }
                    t = babelHelpers.inherits(A, c), E = t && t.prototype, A.prototype.$FBLogMessage1 = function(t, e) {
                        __p && __p();
                        var n;
                        if (e === undefined) {
                            var r = new A("fblogger");
                            return d(2)(function() {
                                return r.blameToPreviousFrame()
                            }), void r.mustfix("You provided an undefined format string to FBLogger, dropping log line")
                        }
                        for (var o = arguments.length, i = new Array(o > 2 ? o - 2 : 0), s = 2; s < o; s++) i[s - 2] = arguments[s];
                        if (this.error) {
                            n = this.error;
                            var c = e + " from %s: %s";
                            i.push(n.name), i.push(n.message ? f.apply(null, l(n.message)) : ""), n.message = g.apply(undefined, [c].concat(i))
                        } else if (d(2)(ES(function() {
                                return this.taalOpcodes.unshift(_.previousFrame())
                            }, "bind", !0, this)), this.taalOpcodes) {
                            var p = u.applyOpcodes(e, this.taalOpcodes);
                            n = new Error(g.apply(undefined, [p].concat(i)))
                        } else n = new Error(g.apply(undefined, [e].concat(i)));
                        if (this.error && ES(n.name, "startsWith", !0, "<level:")) {
                            var E = new A("fblogger");
                            d(2)(function() {
                                return E.blameToPreviousFrame()
                            }), E.warn("Double logging detected")
                        }
                        var S = "FBLogger" + (this.error ? " caught " + n.name : "");
                        if (n.name = f("<level:%s> <name:%s> %s", t, this.project, S), n = a.normalizeError(n), !this.metadata.isEmpty()) {
                            var y = this.metadata.getAll(),
                                m = y.invalidMetadata,
                                T = y.validMetadata;
                            if (m.length > 0) {
                                var I = new A("fblogger");
                                d(2)(function() {
                                    return I.blameToPreviousFrame()
                                }), I.warn("Metadata cannot contain colon %s", ES(m, "map", !0, function(t) {
                                    return t.join(":")
                                }).join(" "))
                            }
                            n.fbloggerMetadata = ES(T, "map", !0, function(t) {
                                return t.join(":")
                            })
                        }
                        var b = h[t];
                        if (n.type = b, this.error && this.taalOpcodes && this.taalOpcodes.length) {
                            var N = new A("fblogger");
                            d(2)(function() {
                                return N.blameToPreviousFrame()
                            }), N.warn("Blame helpers do not work with catching")
                        }
                        a.reportError(n, !1, "FBLOGGER")
                    }, A.prototype.mustfix = function(t) {
                        for (var e = arguments.length, n = new Array(e > 1 ? e - 1 : 0), r = 1; r < e; r++) n[r - 1] = arguments[r];
                        this.$FBLogMessage1.apply(this, ["mustfix", t].concat(n))
                    }, A.prototype.warn = function(t) {
                        for (var e = arguments.length, n = new Array(e > 1 ? e - 1 : 0), r = 1; r < e; r++) n[r - 1] = arguments[r];
                        this.$FBLogMessage1.apply(this, ["warn", t].concat(n))
                    }, A.prototype.info = function(t) {}, A.prototype.debug = function(t) {}, A.prototype.catching = function(t) {
                        return t instanceof Error ? E.catching.call(this, t) : new A("fblogger").blameToPreviousFrame().warn("Catching non-Error object is not supported"), this
                    }, A.prototype.blameToPreviousFile = function() {
                        return this.taalOpcodes.push(_.previousFile()), this
                    }, A.prototype.blameToPreviousFrame = function() {
                        return this.taalOpcodes.push(_.previousFrame()), this
                    }, A.prototype.blameToPreviousDirectory = function() {
                        return this.taalOpcodes.push(_.previousDirectory()), this
                    }, A.prototype.addMetadata = function(t, e, n) {
                        return this.metadata.addMetadata(t, e, n), this
                    }, o.exports = A
                }, null), __d("FBLogger", ["FBLoggerMetadata", "FBLogMessage"], function(t, e, n, r, o, i, a, s) {
                    (t = function(t) {
                        return new s(t)
                    }).addGlobalMetadata = function(t, e, n) {
                        a.addGlobalMetadata(t, e, n)
                    }, o.exports = t
                }, null), __d("IntervalTrackingBoundedBuffer", ["CircularBuffer", "ErrorUtils"], function(t, e, n, r, o, i, a, s) {
                    __p && __p();
                    var c = 5e3;

                    function t(t) {
                        if (__p && __p(), this.$6 = 0, null != t) {
                            if (t <= 0) throw new Error("Size for a buffer must be greater than zero.")
                        } else t = c;
                        this.$4 = t, this.$1 = new a(t), this.$1.onEvict(ES(function() {
                            this.$6++
                        }, "bind", !0, this)), this.$2 = [], this.$3 = 1, this.$5 = 0
                    }
                    t.prototype.open = function() {
                        __p && __p();
                        var t, e = this.$3++,
                            n = !1,
                            r = this.$5,
                            o = {
                                id: e,
                                startIdx: r,
                                hasOverflown: function() {
                                    return o.getOverflowSize() > 0
                                },
                                getOverflowSize: ES(function() {
                                    return null != t ? t : Math.max(this.$6 - r, 0)
                                }, "bind", !0, this),
                                close: ES(function() {
                                    return n ? [] : (n = !0, t = this.$6 - r, this.$7(e))
                                }, "bind", !0, this)
                            };
                        return this.$2.push(o), o
                    }, t.prototype.pushElement = function(t) {
                        return this.$2.length > 0 && (this.$1.write(t), this.$5++), this
                    }, t.prototype.isActive = function() {
                        return this.$2.length > 0
                    }, t.prototype.$8 = function(t) {
                        return Math.max(t - this.$6, 0)
                    }, t.prototype.$7 = function(t) {
                        var e, n, r, o;
                        __p && __p();
                        for (var i = 0; i < this.$2.length; i++) {
                            var a = this.$2[i],
                                c = a.startIdx;
                            (a = a.id) === t ? (r = i, o = c) : (null == n || c < n) && (n = c), (null == e || c < e) && (e = c)
                        }
                        return null == r || null == e || null == o ? (s.reportError(new Error("messed up state inside IntervalTrackingBoundedBuffer")), []) : (this.$2.splice(r, 1), a = this.$8(o), c = this.$1.read().slice(a), (i = this.$8(null == n ? this.$5 : n) - this.$8(e)) > 0 && (this.$1.dropFirst(i), this.$6 += i), c)
                    }, o.exports = t
                }, null), __d("WorkerUtils", [], function(t, e, n, r, o, i) {
                    o.exports = {
                        isWorkerContext: function() {
                            try {
                                return "WorkerGlobalScope" in t && t instanceof t.WorkerGlobalScope
                            } catch (t) {
                                return !1
                            }
                        }
                    }
                }, null), __d("getReusableTimeSliceContinuation", [], function(t, e, n, r, o, i) {
                    __p && __p(), o.exports = function(t, e, n) {
                        __p && __p();
                        var r = !1,
                            o = t.getGuardedContinuation(n),
                            i = function(e) {
                                o(function() {
                                    r || (o = t.getGuardedContinuation(n)), e()
                                })
                            };

                        function a() {
                            r = !0, o = function(t) {
                                t()
                            }
                        }
                        return i.last = function(t) {
                            var e = o;
                            a(), e(t)
                        }, i[e] = {
                            cancel: function() {
                                r || (t.cancel(o), a(), r = !0)
                            },
                            tokens: [],
                            invoked: !1
                        }, i
                    }
                }, null), __d("nullthrows", [], function(t, e, n, r, o, i) {
                    t = function(t, e) {
                        if (void 0 === e && (e = "Got unexpected null or undefined"), null != t) return t;
                        throw (t = new Error(e)).framesToPop = 1, t
                    }, o.exports = t
                }, null), __d("ExecutionEnvironment", [], function(t, e, n, r, o, i) {
                    e = {
                        canUseDOM: t = !(void 0 === window || !window.document || !window.document.createElement),
                        canUseWorkers: "undefined" != typeof Worker,
                        canUseEventListeners: t && !(!window.addEventListener && !window.attachEvent),
                        canUseViewport: t && !!window.screen,
                        isInWorker: !t
                    }, o.exports = e
                }, null), __d("performance", ["ExecutionEnvironment"], function(t, e, n, r, o, i, a) {
                    var s;
                    a.canUseDOM && (s = window.performance || window.msPerformance || window.webkitPerformance), o.exports = s || {}
                }, null), __d("performanceAbsoluteNow", ["performance"], function(t, e, n, r, o, i, a) {
                    if (a.now && a.timing && a.timing.navigationStart) {
                        var s = a.timing.navigationStart;
                        t = function() {
                            return a.now() + s
                        }
                    } else t = function() {
                        return ES("Date", "now", !1)
                    };
                    o.exports = t
                }, null), __d("wrapFunction", [], function(t, e, n, r, o, i) {
                    __p && __p();
                    var a = {};
                    t = function(t, e, n) {
                        return function() {
                            for (var r = (e in a ? a[e](t, n) : t), o = arguments.length, i = new Array(o), s = 0; s < o; s++) i[s] = arguments[s];
                            return r.apply(this, i)
                        }
                    }, t.setWrapper = function(t, e) {
                        a[e] = t
                    }, o.exports = t
                }, null), __d("TimeSlice", ["CallStackExecutionObserver", "CircularBuffer", "Env", "ErrorUtils", "FBLogger", "IntervalTrackingBoundedBuffer", "WorkerUtils", "getReusableTimeSliceContinuation", "invariant", "nullthrows", "performanceAbsoluteNow", "wrapFunction"], function(t, e, n, r, o, i, a, s, c, u, _, l, p, f, E, h, g, d) {
                    __p && __p();
                    var A = [],
                        S = [],
                        y = "key" + Math.random(),
                        m = 1,
                        T = !1,
                        I = {},
                        b = 0,
                        N = new s(100),
                        v = 0,
                        O = 0;
                    null == (e = c.timesliceBufferSize) && (e = 5e3);
                    var C = new l(e),
                        R = "stackTraceLimit" in Error,
                        P = [],
                        w = [],
                        D = [];

                    function L() {
                        return M(P)
                    }

                    function M(t) {
                        return t.length > 0 ? t[t.length - 1] : null
                    }

                    function x(t, e, n) {
                        ES(A, "forEach", !0, function(r) {
                            var o = r.onNewContextCreated(L(), e, n);
                            t[r.getBeforeID()] = o
                        })
                    }

                    function $(t, e) {
                        ES(A, "forEach", !0, function(n) {
                            n.onContextCanceled(t, e[n.getBeforeID()])
                        })
                    }

                    function G(t, e, n) {
                        ES(S, "forEach", !0, function(r) {
                            r.onAfterContextEnded(t, e[r.getBeforeID()], n[r.getBeforeID()], t.meta)
                        })
                    }

                    function B(t, e, n) {
                        ES(A, "forEach", !0, function(r) {
                            var o = r.onBeforeContextStarted(t, e[r.getBeforeID()], t.meta);
                            n[r.getBeforeID()] = o
                        })
                    }

                    function F(t, e, n) {
                        ES(A, "forEach", !0, function(r) {
                            var o = r.onAfterContextStarted(t, e[r.getBeforeID()], n[r.getBeforeID()], t.meta);
                            n[r.getBeforeID()] = o
                        })
                    }
                    var U = {
                        PropagationType: {
                            CONTINUATION: 0,
                            EXECUTION: 1,
                            ORPHAN: 2
                        },
                        guard: function(t, e, n) {
                            __p && __p(), "function" == typeof t || E(0, 3725), "string" == typeof e || E(0, 3726);
                            var r, o = function(t) {
                                __p && __p();
                                var e = {};
                                switch (t && t.propagateCounterAttribution !== undefined && (e.propagateCounterAttribution = t.propagateCounterAttribution), t && t.root !== undefined && (e.root = t.root), t && t.propagationType) {
                                    case U.PropagationType.CONTINUATION:
                                        e.isContinuation = !0, e.extendsExecution = !0;
                                        break;
                                    case U.PropagationType.ORPHAN:
                                        e.isContinuation = !1, e.extendsExecution = !1;
                                        break;
                                    case U.PropagationType.EXECUTION:
                                    default:
                                        e.isContinuation = !1, e.extendsExecution = !0
                                }
                                return e
                            }(n);
                            if (t[y]) return t;
                            o.root || U.checkCoverage(), T && (r = L());
                            var i = {},
                                a = 0,
                                s = undefined,
                                l = c.deferred_stack_trace_rate || 0;
                            0 !== l && Math.random() * l <= 1 && c.timeslice_heartbeat_config && c.timeslice_heartbeat_config.isArtilleryOn && n && n.registerCallStack && (s = u.normalizeError(new Error("deferred execution source")));
                            var f = {
                                cancel: function() {
                                    f.invoked || u.applyWithGuard($, null, [e, i])
                                },
                                tokens: [],
                                invoked: !1
                            };
                            return l = function() {
                                __p && __p();
                                var n = g(),
                                    c = {
                                        contextID: m++,
                                        name: e,
                                        isRoot: !T,
                                        executionNumber: a++,
                                        meta: o,
                                        absBeginTimeMs: n
                                    };
                                if (f.invoked || (f.invoked = !0, f.tokens.length && (ES(f.tokens, "forEach", !0, function(t) {
                                        delete I[t]
                                    }), f.tokens = [])), function(t, e) {
                                        var n = {};
                                        u.applyWithGuard(B, null, [t, e, n]), u.applyWithGuard(F, null, [t, e, n]), P.push(t), w.push(e), D.push(n)
                                    }(c, i), null != r) {
                                    var l = !!o.isContinuation;
                                    r.isRoot ? (c.indirectParentID = r.contextID, c.isEdgeContinuation = l) : (c.indirectParentID = r.indirectParentID, c.isEdgeContinuation = !(!l || !r.isEdgeContinuation))
                                }
                                var E = p.isWorkerContext();
                                T = !0;
                                try {
                                    if (!c.isRoot || E) return t.apply(this, arguments);
                                    var h = "TimeSlice" + (e ? ": " + e : "");
                                    return u.applyWithGuard(t, this, [].concat(Array.prototype.slice.call(arguments)), null, h, {
                                        deferredSource: s
                                    })
                                } finally {
                                    var d = L();
                                    if (null == d) _("TimeSlice").mustfix("timeslice stack misaligned, not logging the block"), T = !1;
                                    else {
                                        var A = d.isRoot,
                                            S = d.contextID,
                                            y = d.indirectParentID,
                                            b = d.isEdgeContinuation,
                                            N = g();
                                        if (d.absEndTimeMs = N, A && null != n) {
                                            O += N - n;
                                            var v = babelHelpers.extends({
                                                begin: n,
                                                end: N,
                                                id: S,
                                                indirectParentID: y,
                                                representsExecution: !0,
                                                isEdgeContinuation: r && b,
                                                guard: e
                                            }, o, t.__SMmeta);
                                            C.pushElement(v)
                                        }! function() {
                                            __p && __p();
                                            var t = L(),
                                                e = M(w),
                                                n = M(D);
                                            if (null == t || null == e || null == n) return _("TimeSlice").mustfix("popped too many times off the timeslice stack"), void(T = !1);
                                            u.applyWithGuard(G, null, [t, e, n]), T = !t.isRoot, P.pop(), w.pop(), D.pop()
                                        }()
                                    }
                                }
                            }, l[y] = f, u.applyWithGuard(x, null, [i, e, o]), l
                        },
                        copyGuardForWrapper: function(t, e) {
                            return t && t[y] && (e[y] = t[y]), e
                        },
                        cancel: function(t) {
                            (t = t ? t[y] : null) && !t.invoked && (t.cancel(), ES(t.tokens, "forEach", !0, function(t) {
                                delete I[t]
                            }), t.invoked = !0)
                        },
                        cancelWithToken: function(t) {
                            I[t] && U.cancel(I[t])
                        },
                        registerForCancelling: function(t, e) {
                            t && e[y] && (I[t] || e[y].invoked || (I[t] = e, e[y].tokens.push(t)))
                        },
                        inGuard: function() {
                            return T
                        },
                        checkCoverage: function() {
                            var t;
                            if (2 !== b && !T) {
                                R && (t = Error.stackTraceLimit, Error.stackTraceLimit = 50);
                                var e = new Error("Missing TimeSlice coverage");
                                R && (Error.stackTraceLimit = t), 1 === b && Math.random() < v ? _("TimeSlice").catching(e).debug("Missing TimeSlice coverage") : 0 === b && h(N).write(e)
                            }
                        },
                        setLogging: function(t, e) {
                            0 === b && (v = e, t ? (b = 1, ES(h(N).read(), "forEach", !0, function(t) {
                                Math.random() < v && _("TimeSlice").catching(t).warn("error from logging buffer")
                            })) : b = 2, h(N).clear(), N = undefined)
                        },
                        getContext: function() {
                            return L()
                        },
                        getTotalTime: function() {
                            return O
                        },
                        getGuardedContinuation: function(t) {
                            return U.guard(function(t) {
                                for (var e = arguments.length, n = new Array(e > 1 ? e - 1 : 0), r = 1; r < e; r++) n[r - 1] = arguments[r];
                                return t.apply(this, n)
                            }, t, {
                                propagationType: U.PropagationType.CONTINUATION
                            })
                        },
                        getReusableContinuation: function(t) {
                            return f(U, y, t)
                        },
                        getPlaceholderReusableContinuation: function() {
                            var t = function(t) {
                                return t()
                            };
                            return t.last = t, t
                        },
                        getGuardNameStack: function() {
                            return ES(P, "map", !0, function(t) {
                                return t.name
                            })
                        },
                        registerExecutionContextObserver: function(t) {
                            __p && __p();
                            for (var e = !1, n = 0; n < A.length; n++)
                                if (A[n].getBeforeID() > t.getBeforeID()) {
                                    A.splice(n, 0, t), e = !0;
                                    break
                                }
                            e || A.push(t);
                            for (n = 0; n < S.length; n++)
                                if (S[n].getAfterID() > t.getAfterID()) return void S.splice(n, 0, t);
                            S.push(t)
                        },
                        catchUpOnDemandExecutionContextObservers: function(t) {
                            for (var e = 0; e < P.length; e++) {
                                var n = P[e],
                                    r = w[e],
                                    o = D[e] || {};
                                r = t.onBeforeContextStartedWhileEnabled(n, r[t.getBeforeID()], n.meta), o[t.getBeforeID()] = r, D[e] = o
                            }
                        },
                        getBuffer: function() {
                            return C
                        }
                    };
                    c.sample_continuation_stacktraces && U.registerExecutionContextObserver(a), d.setWrapper(U.guard, "entry"), t.TimeSlice = U, o.exports = U
                }, 3), __d("TimerStorage", [], function(t, e, n, r, o, i) {
                    __p && __p();
                    var a = {};
                    ES(ES("Object", "keys", !1, t = {
                        ANIMATION_FRAME: "ANIMATION_FRAME",
                        IDLE_CALLBACK: "IDLE_CALLBACK",
                        IMMEDIATE: "IMMEDIATE",
                        INTERVAL: "INTERVAL",
                        TIMEOUT: "TIMEOUT"
                    }), "forEach", !0, function(t) {
                        return a[t] = {}
                    }), e = babelHelpers.extends({}, t, {
                        set: function(t, e) {
                            a[t][e] = !0
                        },
                        unset: function(t, e) {
                            delete a[t][e]
                        },
                        clearAll: function(t, e) {
                            ES(ES("Object", "keys", !1, a[t]), "forEach", !0, e), a[t] = {}
                        },
                        getStorages: function() {
                            return {}
                        }
                    }), o.exports = e
                }, null), __d("ImmediateImplementation", ["ImmediateImplementationExperiments"], function(t, e, n, r, o, i, a) {
                    __p && __p(),
                        function(t) {
                            __p && __p();
                            var e, n = 1,
                                r = {},
                                o = {},
                                s = o,
                                c = !1,
                                u = t.document;

                            function _(t) {
                                var e = t[0];
                                return t = Array.prototype.slice.call(t, 1), r[n] = function() {
                                    e.apply(undefined, t)
                                }, (s = s.next = {
                                    handle: n++
                                }).handle
                            }

                            function l() {
                                var t, n;
                                for (__p && __p(); !c && (t = o.next);)
                                    if (o = t, n = r[t.handle]) {
                                        c = !0;
                                        try {
                                            n(), c = !1
                                        } finally {
                                            p(t.handle), c && (c = !1, o.next && e(l))
                                        }
                                    }
                            }

                            function p(t) {
                                delete r[t]
                            }

                            function f() {
                                var t = new MessageChannel;
                                t.port1.onmessage = l, e = function() {
                                    var e = _(arguments);
                                    return t.port2.postMessage(e), e
                                }
                            }! function() {
                                if (__p && __p(), t.postMessage && !t.importScripts) {
                                    var e = !0,
                                        n = function n() {
                                            e = !1, t.removeEventListener ? t.removeEventListener("message", n, !1) : t.detachEvent("onmessage", n)
                                        };
                                    if (t.addEventListener) t.addEventListener("message", n, !1);
                                    else {
                                        if (!t.attachEvent) return !1;
                                        t.attachEvent("onmessage", n)
                                    }
                                    return t.postMessage("", "*"), e
                                }
                            }() ? t.MessageChannel ? f() : u && u.createElement && "onreadystatechange" in u.createElement("script") ? function() {
                                var t = u.documentElement;
                                e = function() {
                                    var e = _(arguments),
                                        n = u.createElement("script");
                                    return n.onreadystatechange = function() {
                                        n.onreadystatechange = null, t.removeChild(n), n = null, l()
                                    }, t.appendChild(n), e
                                }
                            }() : e = function() {
                                return setTimeout(l, 0), _(arguments)
                            }: t.MessageChannel && a.prefer_message_channel ? f() : function() {
                                var n = "setImmediate$" + Math.random() + "$",
                                    r = function(e) {
                                        e.source === t && "string" == typeof e.data && 0 === ES(e.data, "indexOf", !0, n) && l()
                                    };
                                t.addEventListener ? t.addEventListener("message", r, !1) : t.attachEvent("onmessage", r), e = function() {
                                    var e = _(arguments);
                                    return t.originalPostMessage ? t.originalPostMessage(n + e, "*") : t.postMessage(n + e, "*"), e
                                }
                            }(), i.setImmediate = e, i.clearImmediate = p
                        }(Function("return this")())
                }, null), __d("setImmediatePolyfill", ["PromiseUsePolyfillSetImmediateGK", "invariant", "ImmediateImplementation"], function(t, e, n, r, o, i, a, s) {
                    __p && __p();
                    var c = t.setImmediate;
                    !a.www_always_use_polyfill_setimmediate && c || (r = e("ImmediateImplementation"), c = r.setImmediate), o.exports = function(t) {
                        "function" == typeof t || s(0, 5912);
                        for (var e = arguments.length, n = new Array(e > 1 ? e - 1 : 0), r = 1; r < e; r++) n[r - 1] = arguments[r];
                        return c.apply(undefined, [t].concat(n))
                    }
                }, null), __d("setImmediateAcrossTransitions", ["TimerStorage", "TimeSlice", "setImmediatePolyfill"], function(t, e, n, r, o, i, a, s, c) {
                    var u = a.IMMEDIATE;
                    o.exports = function(t) {
                        for (var e = s.guard(t, "setImmediate", {
                                propagationType: s.PropagationType.CONTINUATION,
                                registerCallStack: !0
                            }), n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), o = 1; o < n; o++) r[o - 1] = arguments[o];
                        var i = c.apply(undefined, [e].concat(r)),
                            a = u + String(i);
                        return s.registerForCancelling(a, e), i
                    }
                }, null), __d("setTimeoutAcrossTransitions", ["TimerStorage", "TimeSlice"], function(t, e, n, r, o, i, a, s) {
                    var c = t.__fbNativeSetTimeout || t.setTimeout,
                        u = a.TIMEOUT;
                    o.exports = function(e, n) {
                        for (var r = s.guard(e, "setTimeout", {
                                propagationType: s.PropagationType.CONTINUATION,
                                registerCallStack: !0
                            }), o = arguments.length, i = new Array(o > 2 ? o - 2 : 0), a = 2; a < o; a++) i[a - 2] = arguments[a];
                        var _ = Function.prototype.apply.call(c, t, [r, n].concat(i)),
                            l = u + _;
                        return s.registerForCancelling(l, r), _
                    }
                }, null), __d("Promise", ["TimeSlice", "ifRequired", "invariant", "setImmediateAcrossTransitions", "setTimeoutAcrossTransitions"], function(t, e, n, r, o, i, a, s, c, u, _) {
                    function l() {}
                    __p && __p();
                    var p = null,
                        f = {};

                    function E(t) {
                        if (__p && __p(), "object" != typeof this) throw new TypeError("Promises must be constructed via new");
                        if ("function" != typeof t) throw new TypeError("not a function");
                        this._state = 0, this._value = null, this._deferreds = [], t !== l && y(t, this)
                    }

                    function h(t, e) {
                        for (__p && __p(); 3 === t._state;) t = t._value;
                        0 !== t._state ? u(function() {
                            var n = 1 === t._state ? e.onFulfilled : e.onRejected;
                            if (null === n) return e.continuation(function() {}), void(1 === t._state ? g(e.promise, t._value) : d(e.promise, t._value));
                            n = function(t, e) {
                                try {
                                    return t(e)
                                } catch (t) {
                                    return p = t, f
                                }
                            }(ES(e.continuation, "bind", !0, null, n), t._value), n === f ? d(e.promise, p) : g(e.promise, n)
                        }) : t._deferreds.push(e)
                    }

                    function g(t, e) {
                        if (__p && __p(), e === t) return d(t, new TypeError("A promise cannot be resolved with itself."));
                        if (e && ("object" == typeof e || "function" == typeof e)) {
                            var n = function(t) {
                                try {
                                    return t.then
                                } catch (t) {
                                    return p = t, f
                                }
                            }(e);
                            if (n === f) return d(t, p);
                            if (n === t.then && e instanceof E) return t._state = 3, t._value = e, void A(t);
                            if ("function" == typeof n) return void y(ES(n, "bind", !0, e), t)
                        }
                        t._state = 1, t._value = e, A(t)
                    }

                    function d(t, e) {
                        t._state = 2, t._value = e, A(t)
                    }

                    function A(t) {
                        for (var e = 0; e < t._deferreds.length; e++) h(t, t._deferreds[e]);
                        t._deferreds = null
                    }

                    function S(t, e, n) {
                        this.onFulfilled = "function" == typeof t ? t : null, this.onRejected = "function" == typeof e ? e : null, this.continuation = a.getGuardedContinuation("Promise Handler"), s("JSTracing", ES(function(t) {
                            this.continuation = t.wrap(this.continuation)
                        }, "bind", !0, this)), this.promise = n
                    }

                    function y(t, e) {
                        __p && __p();
                        var n = !1;
                        t = function(t, e, n) {
                            try {
                                t(e, n)
                            } catch (t) {
                                return p = t, f
                            }
                        }(t, function(t) {
                            n || (n = !0, g(e, t))
                        }, function(t) {
                            n || (n = !0, d(e, t))
                        }), !n && t === f && (n = !0, d(e, p))
                    }
                    E._noop = l, E.prototype.then = function(t, e) {
                        if (this.constructor !== E) return function(t, e, n) {
                            return new t.constructor(function(r, o) {
                                var i = new E(l);
                                i.then(r, o), h(t, new S(e, n, i))
                            })
                        }(this, t, e);
                        var n = new E(l);
                        return h(this, new S(t, e, n)), n
                    }, E.prototype.done = function(t, e) {
                        var n = new Error("Promise.done");
                        (arguments.length ? this.then.apply(this, arguments) : this).then(null, function(t) {
                            _(function() {
                                throw t instanceof Error ? t : (n.message = "" + t, n)
                            }, 0)
                        })
                    };
                    var m = O(!0),
                        T = O(!1),
                        I = O(null),
                        b = O(undefined),
                        N = O(0),
                        v = O("");

                    function O(t) {
                        var e = new E(E._noop);
                        return e._state = 1, e._value = t, e
                    }
                    E.resolve = function(t) {
                        if (__p && __p(), t instanceof E) return t;
                        if (null === t) return I;
                        if (t === undefined) return b;
                        if (!0 === t) return m;
                        if (!1 === t) return T;
                        if (0 === t) return N;
                        if ("" === t) return v;
                        if ("object" == typeof t || "function" == typeof t) try {
                            var e = t.then;
                            if ("function" == typeof e) return new E(ES(e, "bind", !0, t))
                        } catch (t) {
                            return new E(function(e, n) {
                                n(t)
                            })
                        }
                        return O(t)
                    }, E.all = function(t) {
                        __p && __p(), ES("Array", "isArray", !1, t) || (t = [new E(function() {
                            throw new TypeError("Promise.all must be passed an iterable.")
                        })]);
                        var e = Array.prototype.slice.call(t);
                        return new E(function(t, n) {
                            if (__p && __p(), 0 === e.length) return t([]);
                            var r = e.length;

                            function o(i, a) {
                                if (__p && __p(), a && ("object" == typeof a || "function" == typeof a)) {
                                    if (a instanceof E && a.then === E.prototype.then) {
                                        for (; 3 === a._state;) a = a._value;
                                        return 1 === a._state ? o(i, a._value) : (2 === a._state && n(a._value), void a.then(function(t) {
                                            o(i, t)
                                        }, n))
                                    }
                                    var s = a.then;
                                    if ("function" == typeof s) return void(s = new E(ES(s, "bind", !0, a))).then(function(t) {
                                        o(i, t)
                                    }, n)
                                }
                                e[i] = a, 0 === --r && t(e)
                            }
                            for (var i = 0; i < e.length; i++) o(i, e[i])
                        })
                    }, E.reject = function(t) {
                        return new E(function(e, n) {
                            n(t)
                        })
                    }, E.race = function(t) {
                        return new E(function(e, n) {
                            ES(t, "forEach", !0, function(t) {
                                E.resolve(t).then(e, n)
                            })
                        })
                    }, E.prototype.catch = function(t) {
                        return this.then(null, t)
                    }, E.prototype.finally = function(t) {
                        return this.then(function(e) {
                            return E.resolve(t()).then(function() {
                                return e
                            })
                        }, function(e) {
                            return E.resolve(t()).then(function() {
                                throw e
                            })
                        })
                    }, o.exports = E
                }, null), __d("fbinstant/common/consoleLogger", [], function(t, e, n, r, o, i) {
                    __p && __p(), t = {
                        init: function(t) {
                            t && window.addEventListener("error", function(e) {
                                e = {
                                    type: "error",
                                    message: e && e.message || null,
                                    filename: e && e.filename || null,
                                    lineno: e && e.lineno || null,
                                    colno: e && e.colno || null,
                                    stack: e && e.error && e.error.stack || null
                                };
                                try {
                                    e.print = ES("JSON", "stringify", !1, e)
                                } catch (t) {
                                    e.print = e.message
                                }
                                t(e)
                            })
                        }
                    }, o.exports = t
                }, null), __d("InstantGamesErrorCode", [], function(t, e, n, r, o, i) {
                    o.exports = ES("Object", "freeze", !1, {
                        ADS_FREQUENT_LOAD: "ADS_FREQUENT_LOAD",
                        ADS_NO_FILL: "ADS_NO_FILL",
                        ADS_NOT_LOADED: "ADS_NOT_LOADED",
                        ADS_TOO_MANY_INSTANCES: "ADS_TOO_MANY_INSTANCES",
                        ANALYTICS_POST_EXCEPTION: "ANALYTICS_POST_EXCEPTION",
                        CLIENT_REQUIRES_UPDATE: "CLIENT_REQUIRES_UPDATE",
                        CLIENT_UNSUPPORTED_OPERATION: "CLIENT_UNSUPPORTED_OPERATION",
                        INVALID_OPERATION: "INVALID_OPERATION",
                        INVALID_PARAM: "INVALID_PARAM",
                        LEADERBOARD_NOT_FOUND: "LEADERBOARD_NOT_FOUND",
                        LEADERBOARD_WRONG_CONTEXT: "LEADERBOARD_WRONG_CONTEXT",
                        NETWORK_FAILURE: "NETWORK_FAILURE",
                        PAYMENTS_INVALID: "PAYMENTS_INVALID",
                        PAYMENTS_NOT_ALLOWED: "PAYMENTS_NOT_ALLOWED",
                        PAYMENTS_NOT_INITIALIZED: "PAYMENTS_NOT_INITIALIZED",
                        PAYMENTS_PURCHASE_CREATION_FAILED: "PAYMENTS_PURCHASE_CREATION_FAILED",
                        PAYMENTS_USER_CANCELLED: "PAYMENTS_USER_CANCELLED",
                        PENDING_REQUEST: "PENDING_REQUEST",
                        RATE_LIMITED: "RATE_LIMITED",
                        SAME_CONTEXT: "SAME_CONTEXT",
                        UNKNOWN: "UNKNOWN",
                        USER_INPUT: "USER_INPUT"
                    })
                }, null), __d("fbinstant/common/errorCode", ["InstantGamesErrorCode"], function(t, e, n, r, o, i, a) {
                    t = a, o.exports = t
                }, null), __d("fbinstant/common/getUrlParam", [], function(t, e, n, r, o, i) {
                    __p && __p();
                    var a = window.location.href;
                    t = function(t) {
                        __p && __p();
                        try {
                            if ((r = a.split("?")).length < 2) return null;
                            r = r[1].split("&");
                            for (var e = ES("Array", "isArray", !1, r = r), n = 0, r = e ? r : r["function" == typeof Symbol ? Symbol.iterator : "@@iterator"]();;) {
                                var o;
                                if (e) {
                                    if (n >= r.length) break;
                                    o = r[n++]
                                } else {
                                    if ((n = r.next()).done) break;
                                    o = n.value
                                }
                                if ((o = o.split("=")).length > 1 && o[0] === t) return o[1]
                            }
                            return null
                        } catch (t) {
                            return null
                        }
                    }, o.exports = t
                }, null), __d("fbinstant/common/event", [], function(t, e, n, r, o, i) {
                    function t() {
                        this.$1 = []
                    }
                    __p && __p(), t.prototype.on = function(t) {
                        this.$1.push(t)
                    }, t.prototype.off = function(t) {
                        for (var e = this.$1.length, n = 0; n < e; n++)
                            if (this.$1[n] === t) return void this.$1.splice(n, 1)
                    }, t.prototype.unbind = function() {
                        this.$1 = []
                    }, t.prototype.triggerSubscribers = function(t) {
                        __p && __p();
                        var e = this.$1.slice(),
                            n = ES("Array", "isArray", !1, e = e),
                            r = 0;
                        for (e = n ? e : e["function" == typeof Symbol ? Symbol.iterator : "@@iterator"]();;) {
                            var o;
                            if (n) {
                                if (r >= e.length) break;
                                o = e[r++]
                            } else {
                                if ((r = e.next()).done) break;
                                o = r.value
                            }
                            o(t)
                        }
                    }, o.exports = t
                }, null), __d("fbinstant/common/requestAnimationFrameListener", ["fbinstant/common/event"], function(t, e, n, r, o, i, a) {
                    __p && __p();
                    var s = ["requestAnimationFrame", "webkitRequestAnimationFrame", "mozRequestAnimationFrame", "msRequestAnimationFrame"];

                    function t() {
                        this.$1 = new a
                    }
                    t.prototype.init = function() {
                        for (var t = 0; t < s.length; t++) {
                            var e = s[t];
                            this.$2(e)
                        }
                    }, t.prototype.on = function(t) {
                        this.$1.on(t)
                    }, t.prototype.$2 = function(t) {
                        var e = window[t];
                        e && (window[t] = ES(function(t) {
                            e(ES(function(e) {
                                t(e), this.$1.triggerSubscribers(e)
                            }, "bind", !0, this))
                        }, "bind", !0, this))
                    }, o.exports = new t
                }, null), __d("fbinstant/common/performanceTracker", ["InstantGamesSDKMessages", "fbinstant/common/requestAnimationFrameListener"], function(t, e, n, r, o, i, a, s) {
                    __p && __p();

                    function t() {
                        this.$1 = 0, this.$2 = 0, this.$3 = 0, this.$4 = 0
                    }! function() {
                        if (window.performance || (window.performance = {}), !window.performance.now) {
                            var t = ES("Date", "now", !1);
                            window.performance.now = function() {
                                return ES("Date", "now", !1) - t
                            }
                        }
                    }(), t.prototype.init = function(t) {
                        __p && __p(), this.$5 = t, s.init(), this.$1 = window.performance.now(), s.on(ES(function(t) {
                            var e = t - this.$1;
                            this.$4 && e > 1.5 * this.$4 && this.$5.send(a.ON_FRAME_DROP, e), this.$2 += e, this.$3++, this.$1 = t
                        }, "bind", !0, this)), window.setInterval(ES(function() {
                            if (this.$3) {
                                var t = this.$2 / this.$3;
                                this.$4 = t, this.$5.send(a.AVERAGE_FRAME_TIME, t)
                            }
                            this.$2 = 0, this.$3 = 0
                        }, "bind", !0, this), 1e3)
                    }, o.exports = new t
                }, null), __d("fbinstant/common/platform", [], function(t, e, n, r, o, i) {
                    o.exports = {
                        IOS: "IOS",
                        ANDROID: "ANDROID",
                        WEB: "WEB",
                        MOBILE_WEB: "MOBILE_WEB"
                    }
                }, null), __d("fbinstant/common/supportedFeaturesManager", [], function(t, e, n, r, o, i) {
                    function t() {
                        this.$1 = new Set
                    }
                    t.prototype.setSupported = function(t) {
                        this.$1 = new Set(t)
                    }, t.prototype.isSupported = function(t) {
                        return !!this.$1.has(t)
                    }, o.exports = new t
                }, null), __d("fbinstant/common/validator", ["Promise", "fbinstant/common/errorCode"], function(t, e, n, r, o, i, a, s) {
                    var c, u, _, l, p, f, E;

                    function t() {}

                    function h() {
                        this.errors = [], this.isOptional = !1, this.type = "Any"
                    }

                    function g() {
                        c.constructor.call(this), this.$ObjectSchema1 = {}, this.$ObjectSchema2 = null, this.$ObjectSchema3 = null, this.type = "Object"
                    }

                    function d() {
                        u.constructor.call(this), this.$ArraySchema1 = new h, this.$ArraySchema2 = null, this.type = "Array"
                    }

                    function A() {
                        _.constructor.call(this), this.type = "String"
                    }

                    function S() {
                        l.constructor.call(this), this.type = "Number"
                    }

                    function y() {
                        p.constructor.call(this), this.type = "Integer"
                    }

                    function m() {
                        f.constructor.call(this), this.type = "Boolean"
                    }

                    function T(t) {
                        __p && __p(), E.constructor.call(this), this.$UnionSchema1 = t;
                        var e = " or ",
                            n = "",
                            r = ES("Array", "isArray", !1, t = t),
                            o = 0;
                        for (t = r ? t : t["function" == typeof Symbol ? Symbol.iterator : "@@iterator"]();;) {
                            var i;
                            if (r) {
                                if (o >= t.length) break;
                                i = t[o++]
                            } else {
                                if ((o = t.next()).done) break;
                                i = o.value
                            }
                            n += i.type + e
                        }
                        this.type = n.substring(0, n.length - 4)
                    }
                    __p && __p(), t.prototype.validate = function(t, e) {
                        return e.validate(t).catch(function(t) {
                            throw t = {
                                code: s.INVALID_PARAM,
                                message: t.message
                            }
                        })
                    }, t.prototype.object = function() {
                        return new g
                    }, t.prototype.array = function() {
                        return new d
                    }, t.prototype.string = function() {
                        return new A
                    }, t.prototype.number = function() {
                        return new S
                    }, t.prototype.integer = function() {
                        return new y
                    }, t.prototype.boolean = function() {
                        return new m
                    }, t.prototype.union = function(t) {
                        return new T(t)
                    }, h.prototype.validate = function(t) {
                        return this.validator(t), new a(ES(function(e, n) {
                            return this.errors.length > 0 ? n(new Error(ES(this.errors, "map", !0, function(t) {
                                return t.message
                            }).join("\n"))) : e(t)
                        }, "bind", !0, this))
                    }, h.prototype.validator = function(t) {}, h.prototype.optional = function() {
                        return this.isOptional = !0, this
                    }, h.prototype.addError = function(t, e) {
                        e ? this.errors.push(new Error(e)) : this.errors.push(new Error("Expected a value of type " + this.type + ", received: " + String(t)))
                    }, h.prototype.getErrors = function() {
                        return this.errors
                    }, h.prototype.getType = function() {
                        return this.type
                    }, e = babelHelpers.inherits(g, h), c = e && e.prototype, g.prototype.keys = function(t) {
                        return this.$ObjectSchema1 = t, this
                    }, g.prototype.maxSize = function(t) {
                        return this.$ObjectSchema2 = t, this
                    }, g.prototype.minSize = function(t) {
                        return this.$ObjectSchema3 = t, this
                    }, g.prototype.validator = function(t) {
                        if (__p && __p(), null != t || !this.isOptional)
                            for (var e in ("object" != typeof t || ES("Array", "isArray", !1, t)) && this.addError(t), this.$ObjectSchema4(t), this.$ObjectSchema1) {
                                var n = t[e];
                                if (!(a = this.$ObjectSchema1[e]).validator) return void this.addError(n, "Bad/missing validator for key: " + e);
                                if (a.validator(n), (a = a.getErrors()).length > 0) {
                                    for (var r = "For key " + e + ": ", o = ES("Array", "isArray", !1, a = a), i = 0, a = o ? a : a["function" == typeof Symbol ? Symbol.iterator : "@@iterator"]();;) {
                                        var s;
                                        if (o) {
                                            if (i >= a.length) break;
                                            s = a[i++]
                                        } else {
                                            if ((i = a.next()).done) break;
                                            s = i.value
                                        }
                                        r += "[" + s.message + "],"
                                    }
                                    this.addError(n, r)
                                }
                            }
                    }, g.prototype.$ObjectSchema4 = function(t) {
                        (this.$ObjectSchema2 || this.$ObjectSchema3) && (t = ES("JSON", "stringify", !1, t).length, this.$ObjectSchema2 && t > this.$ObjectSchema2 && this.errors.push(new Error("Object must be at most " + String(this.$ObjectSchema2) + " characters when stringified, was " + String(t))), this.$ObjectSchema3 && t < this.$ObjectSchema3 && this.errors.push(new Error("Object must be at least " + String(this.$ObjectSchema3) + " characters when stringified, was " + String(t))))
                    }, n = babelHelpers.inherits(d, h), u = n && n.prototype, d.prototype.schemaType = function(t) {
                        return this.$ArraySchema1 = t, this
                    }, d.prototype.length = function(t) {
                        return this.$ArraySchema2 = t, this
                    }, d.prototype.validator = function(t) {
                        if (__p && __p(), null != t || !this.isOptional)
                            if (ES("Array", "isArray", !1, t))
                                if (this.$ArraySchema2 && t.length !== this.$ArraySchema2) this.addError(t, "Received an array of length " + String(t.length) + ", expected an array of length " + String(this.$ArraySchema2));
                                else {
                                    var e = ES("Array", "isArray", !1, t = t),
                                        n = 0;
                                    for (t = e ? t : t["function" == typeof Symbol ? Symbol.iterator : "@@iterator"]();;) {
                                        var r;
                                        if (e) {
                                            if (n >= t.length) break;
                                            r = t[n++]
                                        } else {
                                            if ((n = t.next()).done) break;
                                            r = n.value
                                        }
                                        if (!this.$ArraySchema1.validator) return void this.addError(r, "Bad/missing validator for Array");
                                        this.$ArraySchema1.validator(r);
                                        var o = this.$ArraySchema1.getErrors();
                                        if (o.length > 0) return o = "Array of type " + (o = this.$ArraySchema1.getType()) + " contained a value of another type: " + String(r), void this.addError(r, o)
                                    }
                                }
                        else this.addError(t)
                    }, r = babelHelpers.inherits(A, h), _ = r && r.prototype, A.prototype.validator = function(t) {
                        null == t && this.isOptional || "string" != typeof t && this.addError(t)
                    }, i = babelHelpers.inherits(S, h), l = i && i.prototype, S.prototype.validator = function(t) {
                        null == t && this.isOptional || ("number" == typeof t && !isNaN(t) || this.addError(t))
                    }, e = babelHelpers.inherits(y, S), p = e && e.prototype, y.prototype.validator = function(t) {
                        null == t && this.isOptional || ES("Number", "isInteger", !1, t) || this.addError(t)
                    }, n = babelHelpers.inherits(m, h), f = n && n.prototype, m.prototype.validator = function(t) {
                        null == t && this.isOptional || "boolean" != typeof t && this.addError(t)
                    }, r = babelHelpers.inherits(T, h), E = r && r.prototype, T.prototype.validator = function(t) {
                        if (__p && __p(), null != t || !this.isOptional) {
                            var e = [],
                                n = this.$UnionSchema1,
                                r = ES("Array", "isArray", !1, n),
                                o = 0;
                            for (n = r ? n : n["function" == typeof Symbol ? Symbol.iterator : "@@iterator"]();;) {
                                if (r) {
                                    if (o >= n.length) break;
                                    i = n[o++]
                                } else {
                                    if ((o = n.next()).done) break;
                                    i = o.value
                                }
                                if (i.validator(t), 0 === (i = i.getErrors()).length) return;
                                e.concat(i)
                            }
                            this.addError(t);
                            for (var i = 0; i < e.length; i++) o = e[i], this.errors.push(o)
                        }
                    }, o.exports = new t
                }, null), __d("fbinstant/common/codedError", ["fbinstant/common/errorCode"], function(t, e, n, r, o, i, a) {
                    o.exports = function(t) {
                        this.code = t.code || a.UNKNOWN, this.message = t.message
                    }
                }, null), __d("AppCustomEventType", [], function(t, e, n, r, o, i) {
                    o.exports = {
                        FB_MOBILE_ACTIVATE_APP: "fb_mobile_activate_app",
                        FB_MOBILE_COMPLETE_REGISTRATION: "fb_mobile_complete_registration",
                        FB_MOBILE_CONTACT: "Contact",
                        FB_MOBILE_CONTENT_VIEW: "fb_mobile_content_view",
                        FB_MOBILE_CUSTOMIZE_PRODUCT: "CustomizeProduct",
                        FB_MOBILE_DONATE: "Donate",
                        FB_MOBILE_FIND_LOCATION: "FindLocation",
                        FB_MOBILE_RATE: "fb_mobile_rate",
                        FB_MOBILE_SCHEDULE: "Schedule",
                        FB_MOBILE_SEARCH: "fb_mobile_search",
                        FB_MOBILE_START_TRIAL: "StartTrial",
                        FB_MOBILE_SUBMIT_APPLICATION: "SubmitApplication",
                        FB_MOBILE_SUBSCRIBE: "Subscribe",
                        FB_MOBILE_TUTORIAL_COMPLETION: "fb_mobile_tutorial_completion",
                        FB_MOBILE_AD_CLICK: "AdClick",
                        FB_MOBILE_AD_IMPRESSION: "AdImpression",
                        FB_MOBILE_ADD_TO_CART: "fb_mobile_add_to_cart",
                        FB_MOBILE_ADD_TO_WISHLIST: "fb_mobile_add_to_wishlist",
                        FB_MOBILE_INITIATED_CHECKOUT: "fb_mobile_initiated_checkout",
                        FB_MOBILE_ADD_PAYMENT_INFO: "fb_mobile_add_payment_info",
                        FB_MOBILE_PURCHASE: "fb_mobile_purchase",
                        FB_MOBILE_LEVEL_ACHIEVED: "fb_mobile_level_achieved",
                        FB_MOBILE_ACHIEVEMENT_UNLOCKED: "fb_mobile_achievement_unlocked",
                        FB_MOBILE_SPENT_CREDITS: "fb_mobile_spent_credits",
                        FB_DIRECT_INSTALL_SUCCESS: "fb_direct_install_success",
                        APPMANAGER_CRASH_REPORT: "appmanager_crash_report",
                        FB_MOBILE_D2_RETENTION: "fb_mobile_d2_retention",
                        FB_MOBILE_D7_RETENTION: "fb_mobile_d7_retention",
                        FB_PAGE_VIEW: "fb_page_view",
                        FB_WEB_NEW_USER: "fb_web_new_user",
                        FB_OTHER: "fb_other",
                        FB_MESSENGER_BOT_NEW_USER: "fb_messenger_bot_new_user",
                        FB_MESSENGER_BOT_MESSAGE_SENT: "fb_messenger_bot_message_sent",
                        FB_MESSENGER_BOT_MESSAGE_RECEIVED: "fb_messenger_bot_message_received",
                        FB_MESSENGER_BOT_THREAD_DELETED: "fb_messenger_bot_thread_deleted",
                        FB_MESSENGER_BOT_STOPPED: "fb_messenger_bot_stopped",
                        FB_MESSENGER_BOT_STARTED: "fb_messenger_bot_started",
                        FB_MESSENGER_BOT_POSTBACK_CALLED: "fb_messenger_bot_postback_called",
                        FB_INSTANT_EXPERIENCES_LAUNCH: "fb_instant_experiences_launch",
                        FB_INSTANT_EXPERIENCES_NEW_USER: "fb_instant_experiences_new_user",
                        FB_INSTANT_ARTICLES_CTA_SIGN_UP: "fb_instant_articles_cta_sign_up",
                        FB_INSTANT_ARTICLES_CTA_IMPRESSION: "fb_instant_articles_cta_impression",
                        FB_INSTANT_ARTICLES_NEW_USER: "fb_instant_articles_new_user",
                        FB_INSTANT_ARTICLES_CLICK: "fb_instant_articles_click",
                        FB_INSTANT_GAMES_NEW_USER: "fb_instant_games_new_user",
                        FB_INSTANT_GAMES_LAUNCH: "fb_instant_games_launch",
                        FB_INSTANT_GAMES_UPDATE_SENT: "fb_instant_games_update_sent",
                        FB_INSTANT_GAMES_UPDATE_CLICK: "fb_instant_games_update_click",
                        FB_INSTANT_GAMES_BOT_MESSAGE_SEND: "fb_instant_games_bot_message_sent",
                        FB_INSTANT_GAMES_BOT_MESSAGE_CLICK: "fb_instant_games_bot_message_click",
                        FB_INSTANT_GAMES_SESSION_PLAY: "fb_instant_games_session_play",
                        FB_INSTANT_GAMES_PLATFORM_EVENT: "fb_instant_games_platform_event",
                        FB_OFFLINE_PURCHASE: "fb_offline_purchase",
                        FB_OFFLINE_NEW_USER: "fb_offline_new_user",
                        FB_OFFLINE_LEAD: "fb_offline_lead",
                        FB_PAGES_NEW_USER: "fb_pages_new_user",
                        FB_PAGES_PAGE_CHECKIN: "fb_pages_page_checkin",
                        FB_PAGES_PAGE_FOLLOW: "fb_pages_page_follow",
                        FB_PAGES_PAGE_LIKE: "fb_pages_page_like",
                        FB_PAGES_PAGE_UNFOLLOW: "fb_pages_page_unfollow",
                        FB_PAGES_PAGE_UNLIKE: "fb_pages_page_unlike",
                        FB_PAGES_PAGE_VIEW: "fb_pages_page_view",
                        FB_PAGES_POST_ANSWER: "fb_pages_post_answer",
                        FB_PAGES_POST_CLICK: "fb_pages_post_click",
                        FB_PAGES_POST_COMMENT: "fb_pages_post_comment",
                        FB_PAGES_POST_IMPRESSION: "fb_pages_post_impression",
                        FB_PAGES_POST_PHOTO_VIEW_CLICK: "fb_pages_post_photo_view_click",
                        FB_PAGES_POST_REACTION: "fb_pages_post_reaction",
                        FB_PAGES_POST_RSVP: "fb_pages_post_rsvp",
                        FB_PAGES_POST_SHARE: "fb_pages_post_share",
                        FB_PAGES_POST_VIDEO_PLAY_CLICK: "fb_pages_post_video_play_click",
                        FB_PAGES_VIDEO_VIEW: "fb_pages_video_view",
                        FB_IG_NEW_USER: "fb_ig_new_user",
                        FB_IG_CAROUSEL_IMPRESSION: "fb_ig_carousel_impression",
                        FB_IG_POST_COMMENT: "fb_ig_post_comment",
                        FB_IG_POST_IMPRESSION: "fb_ig_post_impression",
                        FB_IG_POST_REACTION: "fb_ig_post_reaction",
                        FB_IG_POST_SHARE: "fb_ig_post_share",
                        FB_IG_POST_SAVE: "fb_ig_post_save",
                        FB_IG_PROFILE_FOLLOW: "fb_ig_profile_follow",
                        FB_IG_PROFILE_UNFOLLOW: "fb_ig_profile_unfollow",
                        FB_IG_PROFILE_VIEW: "fb_ig_profile_view",
                        FB_IG_STORY_COMMENT: "fb_ig_story_comment",
                        FB_IG_STORY_IMPRESSION: "fb_ig_story_impression",
                        FB_IG_STORY_NAVIGATION: "fb_ig_story_navigation",
                        FB_IG_STORY_PRESENT_BROWSER: "fb_ig_story_present_browser",
                        FB_IG_STORY_REACTION: "fb_ig_story_reaction",
                        FB_IG_STORY_SEND_MESSAGE: "fb_ig_story_send_message",
                        FB_IG_VIDEO_VIEW: "fb_ig_video_view",
                        FB_PAGES_MESSAGING_THREAD_READ: "fb_pages_messaging_thread_read",
                        FB_PAGES_MESSAGING_MESSAGE_RECEIVED: "fb_pages_messaging_message_received",
                        FB_PAGES_MESSAGING_MESSAGE_SENT: "fb_pages_messaging_message_sent",
                        FB_PAGES_MESSAGING_BLOCK: "fb_pages_messaging_block",
                        FB_PAGES_MESSAGING_DELETE_THREAD: "fb_pages_messaging_delete_thread",
                        FB_PAGES_MESSAGING_MARK_SPAM: "fb_pages_messaging_mark_spam",
                        FB_PAGES_MESSAGING_LABEL_ADDED: "fb_pages_messaging_label_added",
                        FB_PAGES_MESSAGING_LABEL_REMOVED: "fb_pages_messaging_label_removed",
                        FB_PAGES_MESSAGING_NEW_CONVERSATION: "fb_pages_messaging_new_conversation",
                        FB_CAMERA_EFFECT_OPENED: "fb_camera_effect_opened",
                        FB_CAMERA_EFFECT_SHARED: "fb_camera_effect_shared",
                        FB_CAMERA_EFFECT_SHARE_IMPRESSION: "fb_camera_effect_share_impression",
                        FB_CAMERA_EFFECT_TIME_SPENT: "fb_camera_effect_time_spent",
                        FB_CAMERA_EFFECT_POST_IMPRESSION: "fb_camera_effect_post_impression",
                        FB_CAMERA_EFFECT_CAMERA_CAPTURE: "fb_camera_effect_camera_capture",
                        FB_VIDEO_ASSET_VIDEO_VIEW: "fb_video_asset_video_view",
                        FB_VIDEO_ASSET_IMPRESSION: "fb_video_asset_impression",
                        FB_VIDEO_ASSET_REACTION: "fb_video_asset_reaction",
                        FB_VIDEO_ASSET_COMMENT: "fb_video_asset_comment",
                        FB_VIDEO_ASSET_SHARE: "fb_video_asset_share",
                        FB_VIDEO_POST_VIDEO_VIEW: "fb_video_post_video_view",
                        FB_VIDEO_POST_IMPRESSION: "fb_video_post_impression",
                        FB_VIDEO_POST_REACTION: "fb_video_post_reaction",
                        FB_VIDEO_POST_COMMENT: "fb_video_post_comment",
                        FB_VIDEO_POST_SHARE: "fb_video_post_share",
                        FB_JOURNEY_4_HOUR: "fb_journey_4_hour",
                        FB_JOURNEY_1_DAY: "fb_journey_1_day",
                        FB_JOURNEY_3_DAY: "fb_journey_3_day",
                        FB_JOURNEY_7_DAY: "fb_journey_7_day",
                        FB_JOURNEY_14_DAY: "fb_journey_14_day",
                        FB_JOURNEY_28_DAY: "fb_journey_28_day",
                        FB_MOBILE_INSTALL: "fb_mobile_first_app_launch",
                        FB_MOBILE_DEACTIVATE_APP: "fb_mobile_deactivate_app",
                        FB_BASE_EVENT: "fb_base_event",
                        FB_NEW_USER: "fb_new_user",
                        FB_PURCHASE: "fb_purchase",
                        FB_PAGE_MESSAGING_ACTIVE_CONVERSATION: "fb_pages_messaging_active_conversation",
                        FB_IMPRESSION: "fb_impression",
                        FB_REACTION: "fb_reaction",
                        FB_SHARE: "fb_share",
                        FB_COMMENT: "fb_comment",
                        FB_FOLLOW: "fb_follow",
                        FB_UNFOLLOW: "fb_unfollow"
                    }
                }, null), __d("AppEventField", [], function(t, e, n, r, o, i) {
                    o.exports = {
                        ANALYTICS_PARTNER_APP_ID: "_analyticsPartnerAppid",
                        APP_USER_ID: "_app_user_id",
                        APP_VERSION: "_appVersion",
                        EVENT_NAME: "_eventName",
                        EVENT_NAME_MD5: "_eventName_md5",
                        FB_CURRENCY: "_currency",
                        IMPLICITLY_LOGGED: "_implicitlyLogged",
                        IS_TIMED_EVENT: "_isTimedEvent",
                        LOG_TIME: "_logTime",
                        ORDER_ID: "fb_order_id",
                        SESSION_ID: "_session_id",
                        UI: "_ui",
                        VALUE_TO_SUM: "_valueToSum",
                        IS_CODELESS: "_is_fb_codeless",
                        IS_REFERRED_PIXEL_EVENT: "_fb_pixel_referral_id",
                        FB_PIXEL_PARAMETER: "fb_pixel_id",
                        TRACE_ID: "trace_id",
                        USER_AGENT: "user_agent",
                        CORE_LIB_INCLUDED: "core_lib_included",
                        LOGIN_LIB_INCLUDED: "login_lib_included",
                        SHARE_LIB_INCLUDED: "share_lib_included",
                        PLACE_LIB_INCLUDED: "place_lib_included",
                        MESSENGER_LIB_INCLUDED: "messenger_lib_included",
                        APPLINKS_LIB_INCLUDED: "applinks_lib_included",
                        MARKETING_LIB_INCLUDED: "marketing_lib_included",
                        CODELESS_DEBUG_ACTION: "_codeless_action",
                        MARKETING_LIB_INITIALIZED: "sdk_initialized",
                        BILLING_CLIENT_LIB_INCLUDED: "billing_client_lib_included",
                        BILLING_SERVICE_LIB_INCLUDED: "billing_service_lib_included",
                        COUNT: "$aggr.count"
                    }
                }, null), __d("FBEventsParamList", [], function(t, e, n, r, o, i) {
                    __p && __p();
                    var a = "deep";

                    function t() {
                        this.list = []
                    }
                    t.prototype = {
                        append: function(t, e) {
                            this._append(encodeURIComponent(t), e, a)
                        },
                        _append: function(t, e, n) {
                            Object(e) !== e ? this._appendPrimitive(t, e) : n === a ? this._appendObject(t, e) : this._appendPrimitive(t, function(t) {
                                return "undefined" != typeof JSON && null !== JSON && ES("JSON", "stringify", !1) ? ES("JSON", "stringify", !1, t) : Object.prototype.toString.call(t)
                            }(e))
                        },
                        _appendPrimitive: function(t, e) {
                            null != e && this.list.push([t, e])
                        },
                        _appendObject: function(t, e) {
                            for (var n in e)
                                if (Object.prototype.hasOwnProperty.call(e, n)) {
                                    var r = t + "[" + encodeURIComponent(n) + "]";
                                    this._append(r, e[n], "shallow")
                                }
                        },
                        each: function(t) {
                            for (var e = this.list, n = 0, r = e.length; n < r; n++) t(e[n][0], e[n][1])
                        },
                        toQueryString: function() {
                            var t = [];
                            return this.each(function(e, n) {
                                t.push(e + "=" + encodeURIComponent(n))
                            }), t.join("&")
                        }
                    }, o.exports = t
                }, null), __d("GraphApplicationActivitiesUserIDType", [], function(t, e, n, r, o, i) {
                    o.exports = ES("Object", "freeze", !1, {
                        INSTANT_GAMES_PLAYER_ID: "INSTANT_GAMES_PLAYER_ID"
                    })
                }, null), __d("fbinstant/common/postEvent", [], function(t, e, n, r, o, i) {
                    t = function(t, e) {
                        var n = new XMLHttpRequest;
                        n.open("POST", t), n.setRequestHeader("Content-type", "application/x-www-form-urlencoded"), n.send(e.toQueryString())
                    }, o.exports = t
                }, null), __d("fbinstant/common/analytics", ["AppCustomEventType", "AppEventField", "FBEventsParamList", "GraphApplicationActivitiesUserIDType", "fbinstant/common/errorCode", "fbinstant/common/postEvent"], function(t, e, n, r, o, i, a, s, c, u, _, l) {
                    __p && __p();
                    var p = a.FB_INSTANT_GAMES_LAUNCH,
                        f = u.INSTANT_GAMES_PLAYER_ID;

                    function t() {
                        this.$1 = "WAITING", this.$6 = [], this.$2 = null, this.$3 = /^apps-(\d+)\..*\.fbsbx\.com$/i, this.$4 = new Set
                    }
                    t.prototype.init = function(t, e) {
                        this.$2 = t, this.$5 = e, this.$2 || (this.$2 = this.$7()), this.$2 ? (this.$8(), this.$1 = "DONE") : this.$1 = "FAILED"
                    }, t.prototype.logActive = function() {
                        return this.logEvent(p)
                    }, t.prototype.logEvent = function(t, e, n) {
                        var r = {
                            eventName: t,
                            valueToSum: e,
                            parameters: n
                        };
                        return "WAITING" === this.$1 ? (this.$6.push(r), null) : "DONE" === this.$1 ? this.$9([r]) : {
                            code: _.ANALYTICS_POST_EXCEPTION,
                            message: "Failed to log analytics event"
                        }
                    }, t.prototype.logAPICall = function(t) {
                        if (this.$4.has(t)) return {
                            code: _.ANALYTICS_POST_EXCEPTION,
                            message: "Already logged this API event"
                        };
                        var e = this.logEvent("_FBInstant", null, {
                            name: t
                        });
                        return e || this.$4.add(t), e
                    }, t.prototype.logBeginAsyncAPICall = function(t) {
                        return this.logAPICall(t)
                    }, t.prototype.logResolveAsyncAPICall = function(t) {
                        return this.logAPICall(t)
                    }, t.prototype.logRejectAsyncAPICall = function(t, e) {
                        return this.logAPICall(t)
                    }, t.prototype.$10 = function() {
                        return this.$2 ? "https://graph.facebook.com/" + this.$2 + "/activities" : null
                    }, t.prototype.$11 = function(t) {
                        var e = babelHelpers.extends({}, t.parameters, {
                            app_id: this.$2
                        });
                        return e[s.EVENT_NAME] = t.eventName, e[s.VALUE_TO_SUM] = t.valueToSum, ES("JSON", "stringify", !1, e)
                    }, t.prototype.$9 = function(t) {
                        if (__p && __p(), !this.$2) return {
                            code: _.ANALYTICS_POST_EXCEPTION,
                            message: "Analytics failed to resolve the application ID."
                        };
                        try {
                            t = ES(t, "map", !0, ES(function(t) {
                                return this.$11(t)
                            }, "bind", !0, this));
                            var e = new c;
                            if (e.append("event", "CUSTOM_APP_EVENTS"), e.append("extinfo", ["ig1"]), e.append("user_id", this.$5), e.append("user_id_type", f), e.append("advertiser_tracking_enabled", 1), e.append("application_tracking_enabled", 1), e.append("custom_events", t), !(t = this.$10())) return {
                                code: _.ANALYTICS_POST_EXCEPTION,
                                message: "Unable to use the analytics endpoint"
                            };
                            l(t, e)
                        } catch (t) {
                            return {
                                code: _.ANALYTICS_POST_EXCEPTION,
                                message: t.message
                            }
                        }
                        return null
                    }, t.prototype.$8 = function() {
                        if (0 === this.$6.length) return null;
                        this.$9(this.$6), this.$6 = []
                    }, t.prototype.$7 = function() {
                        var t = window.location.hostname;
                        return t && (t = this.$3.exec(t)) && t.length && t.length > 1 && t[1] ? t[1] : null
                    }, o.exports = t
                }, null), __d("fbinstant/common/supportedMessagesManager", ["InstantGamesSDKMessages"], function(t, e, n, r, o, i, a) {
                    var s = new Set([a.INITIALIZE_ASYNC, a.ON_BEGIN_LOAD, a.ON_CONSOLE, a.ON_PROGRESS_LOAD, a.ON_GAME_READY, a.ON_SCORE, a.ON_SCREENSHOT, a.ON_PICTURE, a.ON_END_GAME, a.GET_PLAYER_DATA_ASYNC, a.SET_PLAYER_DATA_ASYNC]);

                    function t() {
                        this.$1 = new Set
                    }
                    t.prototype.setSupported = function(t) {
                        this.$1 = new Set(t)
                    }, t.prototype.isSupported = function(t) {
                        return !!s.has(t) || this.$1.has(t)
                    }, o.exports = new t
                }, null), __d("fbinstant/releases/6.1/contextType", [], function(t, e, n, r, o, i) {
                    o.exports = {
                        GROUP: "GROUP",
                        POST: "POST",
                        SOLO: "SOLO",
                        THREAD: "THREAD"
                    }
                }, null), __d("fbinstant/releases/6.1/gameContext", ["fbinstant/releases/6.1/contextType"], function(t, e, n, r, o, i, a) {
                    function t(t) {
                        __p && __p(), this.$4 = null;
                        var e = t.id,
                            n = t.type;
                        if (t = t.size, !e || !n || n === a.SOLO) return this.$1 = null, this.$2 = null, void(this.$3 = a.SOLO);
                        this.$3 = n, this.$1 = e, this.$2 = t || null
                    }
                    __p && __p(), t.prototype.getID = function() {
                        return this.$1
                    }, t.prototype.getType = function() {
                        return this.$3
                    }, t.prototype.getSize = function() {
                        return this.$2
                    }, t.prototype.getContextSizeResponse = function() {
                        return this.$4
                    }, t.prototype.setContextSizeResponse = function(t) {
                        this.$4 = t
                    }, o.exports = t
                }, null), __d("fbinstant/common/eventBatcher", [], function(t, e, n, r, o, i) {
                    __p && __p();

                    function t(t) {
                        this.$4 = ES(function() {
                            this.$3(this.$2), this.$2 = []
                        }, "bind", !0, this), this.$3 = t, this.$2 = [], this.$1 = null
                    }
                    t.prototype.startInterval = function(t) {
                        void 0 === t && (t = 5e3), null !== this.$1 && this.stopInterval(), this.$1 = setInterval(this.$4, t)
                    }, t.prototype.stopInterval = function() {
                        this.$1 && (clearInterval(this.$1), this.$1 = null)
                    }, t.prototype.logEvent = function(t) {
                        this.$2.push(t)
                    }, o.exports = t
                }, null), __d("Alea", [], function(t, e, n, r, o, i) {
                    function a() {
                        __p && __p();
                        var t = 4022871197,
                            e = function(e) {
                                __p && __p(), e = e.toString();
                                for (var n = 0; n < e.length; n++) {
                                    var r = .02519603282416938 * (t += e.charCodeAt(n));
                                    r -= t = r >>> 0, t = (r *= t) >>> 0, t += 4294967296 * (r -= t)
                                }
                                return 2.3283064365386963e-10 * (t >>> 0)
                            };
                        return e.version = "Mash 0.9", e
                    }
                    __p && __p(), o.exports = function() {
                        return __p && __p(),
                            function(t) {
                                __p && __p();
                                var e = 0,
                                    n = 0,
                                    r = 0,
                                    o = 1;
                                0 === t.length && (t = [new Date]);
                                var i = new a;
                                e = i(" "), n = i(" "), r = i(" ");
                                for (var s = 0; s < t.length; s++)(e -= i(t[s])) < 0 && (e += 1), (n -= i(t[s])) < 0 && (n += 1), (r -= i(t[s])) < 0 && (r += 1);
                                return i = null, s = function() {
                                    var t = 2091639 * e + 2.3283064365386963e-10 * o;
                                    return e = n, n = r, r = t - (o = 0 | t)
                                }, s.version = "Alea 0.9", s.args = t, s
                            }(Array.prototype.slice.call(arguments))
                    }
                }, null), __d("Random", ["Alea", "ServerNonce"], function(t, e, n, r, o, i, a) {
                    __p && __p();
                    var s = 4294967296,
                        c = a(e("ServerNonce").ServerNonce),
                        u = {
                            random: function() {
                                if (window !== undefined && window.Uint32Array !== undefined) {
                                    var t = new window.Uint32Array(1),
                                        e = window.crypto || window.msCrypto;
                                    if (e && e.getRandomValues) return e.getRandomValues(t), t[0] / s
                                }
                                return c()
                            },
                            uint32: function() {
                                return Math.floor(this.random() * s)
                            },
                            coinflip: function(t) {
                                return 0 !== t && (t <= 1 || u.random() * t <= 1)
                            }
                        };
                    o.exports = u
                }, null), __d("fbinstant/common/messageLocksMap", ["InstantGamesSDKMessages"], function(t, e, n, r, o, i, a) {
                    __p && __p(), t = [a.CONTEXT_CHOOSE_ASYNC, a.CONTEXT_CREATE_ASYNC, a.CONTEXT_SWITCH_ASYNC, a.CREATE_SHORTCUT_ASYNC, a.SHARE_ASYNC, a.SHOW_AD_ASYNC], e = [a.FLUSH_PLAYER_DATA_ASYNC, a.SET_PLAYER_DATA_ASYNC], (n = {})[a.SHARE_ASYNC] = t, n[a.CONTEXT_CHOOSE_ASYNC] = t, n[a.CONTEXT_CREATE_ASYNC] = t, n[a.CONTEXT_SWITCH_ASYNC] = t, n[a.CREATE_SHORTCUT_ASYNC] = t, n[a.SHOW_AD_ASYNC] = t, n[a.FLUSH_PLAYER_DATA_ASYNC] = e, n[a.CONTEXT_MATCH_CREATE_ASYNC] = [a.CONTEXT_MATCH_CREATE_ASYNC], o.exports = n
                }, null), __d("fbinstant/common/exclusiveMessageManager", ["Promise", "InstantGamesErrorCode", "fbinstant/common/messageLocksMap", "invariant"], function(t, e, n, r, o, i, a, s, c, u) {
                    function t() {
                        this.$1 = new Map
                    }
                    __p && __p(), t.prototype.isLocked = function(t) {
                        return this.$1.has(t)
                    }, t.prototype.lockOrThrow = function(t) {
                        if (__p && __p(), this.isLocked(t)) {
                            var e = this.$1.get(t);
                            return this.$2(String(e))
                        }
                        if (!(e = c[t])) return a.resolve();
                        for (var n = 0, r = (o = ES("Array", "isArray", !1, r = e)) ? r : r["function" == typeof Symbol ? Symbol.iterator : "@@iterator"]();;) {
                            if (o) {
                                if (n >= r.length) break;
                                i = r[n++]
                            } else {
                                if ((n = r.next()).done) break;
                                i = n.value
                            }
                            if (this.$1.has(i)) return (i = this.$1.get(i)) !== undefined || u(0, 1560), this.$2(i)
                        }
                        for (var o = 0, i = (n = ES("Array", "isArray", !1, i = e)) ? i : i["function" == typeof Symbol ? Symbol.iterator : "@@iterator"]();;) {
                            if (n) {
                                if (o >= i.length) break;
                                r = i[o++]
                            } else {
                                if ((o = i.next()).done) break;
                                r = o.value
                            }
                            e = r, this.$1.set(e, t)
                        }
                        return a.resolve()
                    }, t.prototype.release = function(t) {
                        if (__p && __p(), t = c[t]) {
                            var e = ES("Array", "isArray", !1, t = t),
                                n = 0;
                            for (t = e ? t : t["function" == typeof Symbol ? Symbol.iterator : "@@iterator"]();;) {
                                var r;
                                if (e) {
                                    if (n >= t.length) break;
                                    r = t[n++]
                                } else {
                                    if ((n = t.next()).done) break;
                                    r = n.value
                                }
                                this.$1.delete(r)
                            }
                        }
                    }, t.prototype.reset_TESTINGONLY = function() {
                        this.$1 = new Map
                    }, t.prototype.$2 = function(t) {
                        return a.reject({
                            code: s.PENDING_REQUEST,
                            message: "There is currently a pending request for locking message: " + t
                        })
                    }, o.exports = new t
                }, null), __d("fbinstant/releases/6.1/apiError", ["fbinstant/common/errorCode"], function(t, e, n, r, o, i, a) {
                    o.exports = function(t) {
                        this.code = t.code || a.UNKNOWN, this.message = t.message, this.code === a.CLIENT_REQUIRES_UPDATE && (this.code = a.CLIENT_UNSUPPORTED_OPERATION)
                    }
                }, null), __d("fbinstant/releases/6.1/messageSender", ["Promise", "InstantGamesSDKMessages", "Random", "fbinstant/common/errorCode", "fbinstant/common/event", "fbinstant/common/exclusiveMessageManager", "fbinstant/common/supportedMessagesManager", "fbinstant/releases/6.1/apiError"], function(t, e, n, r, o, i, a, s, c, u, _, l, p, f) {
                    function t(t) {
                        this.$4 = t, this.$1 = {}, this.$2 = new _, this.$3 = new _
                    }
                    __p && __p(), t.prototype.initialize = function(t) {
                        __p && __p(), this.$6 = t.source, this.$5 = t.sender, this.$2.on(ES(function(t) {
                            this.$7(t, !0)
                        }, "bind", !0, this)), this.$3.on(ES(function(t) {
                            this.$7(t, !1)
                        }, "bind", !0, this)), (t = (t = new RegExp("[?&]IsMobileWeb(=([^&#]*)|&|#|$)", "i")).exec(window.location.href)) && t[2] && (window.IsMobileWeb = 1 === parseInt(t[2], 10))
                    }, t.prototype.getResolvePromiseEvent = function() {
                        return this.$2
                    }, t.prototype.getRejectPromiseEvent = function() {
                        return this.$3
                    }, t.prototype.send = function(t, e) {
                        this.$6 && this.$5 && p.isSupported(t) && this.$5.postMessage(this.$8({
                            type: t,
                            content: e,
                            destination: this.$6
                        }), "*")
                    }, t.prototype.sendAsync = function(t, e) {
                        return p.isSupported(t) ? l.lockOrThrow(t).then(ES(function() {
                            return this.$9(t, e).then(function(e) {
                                return l.release(t), e
                            }).catch(function(e) {
                                throw l.release(t), e
                            })
                        }, "bind", !0, this)).catch(function(t) {
                            throw new f(t)
                        }) : a.reject(new f({
                            code: u.CLIENT_UNSUPPORTED_OPERATION,
                            message: "Client does not support the message: " + t
                        }))
                    }, t.prototype.sendPassThroughAsync = function(t, e) {
                        return e = {
                            data: e = ES("JSON", "stringify", !1, e || {}),
                            request: t,
                            sdkVersion: this.$4
                        }, this.sendAsync(s.SEND_PASS_THROUGH_ASYNC, e).then(function(t) {
                            if (!t) return a.reject(new f({
                                code: u.UNKNOWN,
                                message: "No response data provided"
                            }));
                            var e = (t = ES("JSON", "parse", !1, t)).data,
                                n = t.errorCode;
                            return t = t.errorMessage, n ? a.reject(new f({
                                code: n,
                                message: t || ""
                            })) : e
                        })
                    }, t.prototype.$8 = function(t) {
                        switch (this.$6) {
                            case "Android":
                            case "quicksilver-rn":
                                return ES("JSON", "stringify", !1, t)
                        }
                        return t
                    }, t.prototype.$10 = function(t) {
                        return t + "_" + c.uint32().toString()
                    }, t.prototype.$11 = function(t, e, n) {
                        this.$1[t] = {
                            resolve: e,
                            reject: n
                        }
                    }, t.prototype.$7 = function(t, e) {
                        __p && __p();
                        var n = t.promiseID;
                        if (n && this.$1[n]) {
                            var r = this.$1[n];
                            e && r.resolve ? r.resolve(t.data) : !e && r.reject && (e = t.data, e = new f(e ? {
                                code: e.code || u.UNKNOWN,
                                message: e.message || ""
                            } : {
                                message: ""
                            }), r.reject(e)), delete this.$1[n]
                        }
                    }, t.prototype.$9 = function(t, e) {
                        return new a(ES(function(n, r) {
                            var o = this.$10(t);
                            this.$11(o, n, r), (n = e || {}).promiseID = o, this.send(t, n)
                        }, "bind", !0, this))
                    }, o.exports = t
                }, null), __d("fbinstant/releases/6.1/internalEventLogger", ["InstantGamesPassThroughRequestType", "fbinstant/common/eventBatcher", "fbinstant/releases/6.1/messageSender"], function(t, e, n, r, o, i, a, s, c) {
                    function t() {
                        this.$3 = ES(function(t) {
                            this.$2 && (t.length <= 0 || this.$2.sendPassThroughAsync(a.SDK_EVENT, {
                                events: t
                            }))
                        }, "bind", !0, this), this.$1 = new s(this.$3)
                    }
                    __p && __p(), t.prototype.initialize = function(t) {
                        this.$2 = t, this.$1.startInterval()
                    }, t.prototype.logEvent = function(t, e, n) {
                        this.$1.logEvent({
                            type: t,
                            data: babelHelpers.extends({}, n, {
                                contextID: e.getContext().getID()
                            })
                        })
                    }, o.exports = t
                }, null), __d("promiseDone", ["TAAL", "setTimeoutAcrossTransitions"], function(t, e, n, r, o, i, a, s) {
                    __p && __p(), o.exports = function(t, e, n) {
                        var r = new Error("promiseDone");
                        (arguments.length > 1 ? t.then(e, n) : t).then(null, function(t) {
                            s(function() {
                                throw t instanceof Error ? t : (r.message = a.blameToPreviousFile(t), r)
                            }, 0)
                        })
                    }
                }, null), __d("fbinstant/releases/6.1/paymentsState", ["Promise", "fbinstant/common/event", "promiseDone"], function(t, e, n, r, o, i, a, s, c) {
                    function t() {
                        this.$3 = !1, this.$1 = new s, this.$2 = new a(ES(function(t, e) {
                            this.$1.on(ES(function() {
                                this.$3 = !0, t(), this.$1.unbind()
                            }, "bind", !0, this))
                        }, "bind", !0, this))
                    }
                    __p && __p(), t.prototype.getPaymentsInitializedEvent = function() {
                        return this.$1
                    }, t.prototype.isClientReady = function() {
                        return this.$3
                    }, t.prototype.onInitialized = function(t) {
                        c(this.$2, t)
                    }, o.exports = t
                }, null), __d("fbinstant/releases/6.1/internalStates", ["InstantGamesGameState", "fbinstant/common/analytics", "fbinstant/common/event", "fbinstant/common/supportedFeaturesManager", "fbinstant/common/supportedMessagesManager", "fbinstant/releases/6.1/contextType", "fbinstant/releases/6.1/gameContext", "fbinstant/releases/6.1/internalEventLogger", "fbinstant/releases/6.1/messageSender", "fbinstant/releases/6.1/paymentsState"], function(t, e, n, r, o, i, a, s, c, u, _, l, p, f, E, h) {
                    function t() {
                        this.$26 = "fbinstant.6.1".substring(10), this.$16 = new E(this.$26), this.$1 = new s, this.$2 = new c, this.$3 = null, this.$4 = null, this.$5 = new p({
                            type: l.SOLO
                        }), this.$6 = null, this.$7 = 0, this.$9 = null, this.$8 = null, this.$10 = a.LOADING, this.$11 = new c, this.$12 = !1, this.$13 = new f, this.$14 = null, this.$15 = null, this.$18 = new h, this.$19 = null, this.$20 = null, this.$21 = null, this.$22 = null, this.$23 = null, this.$24 = null, this.$25 = new c, this.$17 = new c, this.$27 = this.$28()
                    }
                    __p && __p(), t.prototype.$28 = function() {
                        __p && __p();
                        try {
                            if ((n = window.location.href.split("?")).length < 2) return !1;
                            n = n[1].split("&");
                            for (var t = ES("Array", "isArray", !1, n = n), e = 0, n = t ? n : n["function" == typeof Symbol ? Symbol.iterator : "@@iterator"]();;) {
                                var r;
                                if (t) {
                                    if (e >= n.length) break;
                                    r = n[e++]
                                } else {
                                    if ((e = n.next()).done) break;
                                    r = e.value
                                }
                                if ((r = r.split("=")).length > 1 && "psev" === r[0] && "1" === r[1]) return !0
                            }
                            return !1
                        } catch (n) {
                            return !1
                        }
                    }, t.prototype.initialize = function(t) {
                        if (__p && __p(), t.appID && this.setAppID(t.appID), t.locale && this.setLocale(t.locale), t.playerID && this.setPlayerID(t.playerID), t.playerName && this.setPlayerName(t.playerName), t.playerPhoto && this.setPlayerPhoto(t.playerPhoto), t.supportedMessages && ES("Array", "isArray", !1, t.supportedMessages) && _.setSupported(t.supportedMessages), t.supportedFeatures && ES("Array", "isArray", !1, t.supportedFeatures) && u.setSupported(t.supportedFeatures), t.entryPointData) try {
                            this.setEntryPointData(ES("JSON", "parse", !1, t.entryPointData))
                        } catch (t) {}
                        t.entryPoint && this.setRawSource(t.entryPoint), this.updateContext(t), this.setInitialized(), this.getAnalytics().init(this.getAppID(), this.getPlayerID()), this.getAnalyticsLogEvent().on(ES(function(t) {
                            var e = t.eventName,
                                n = t.valueToSum,
                                r = t.parameters;
                            e && this.getAnalytics().logEvent(e, null != n ? n : null, r || null)
                        }, "bind", !0, this)), this.getInternalEventLogger().initialize(this.getMessageSender())
                    }, t.prototype.updateContext = function(t) {
                        t.contextType && (this.setContextPlayersPromise(null), this.$5 = new p({
                            id: t.contextID,
                            size: t.contextSize,
                            type: t.contextType.toUpperCase()
                        }))
                    }, t.prototype.setAppID = function(t) {
                        this.$3 = t
                    }, t.prototype.setLocale = function(t) {
                        this.$14 = t
                    }, t.prototype.setPlayerID = function(t) {
                        this.$20 = t
                    }, t.prototype.setPlayerName = function(t) {
                        this.$21 = t
                    }, t.prototype.setPlayerPhoto = function(t) {
                        this.$22 = t
                    }, t.prototype.setRawSource = function(t) {
                        this.$24 = t
                    }, t.prototype.setEntryPoint = function(t) {
                        this.$9 = t
                    }, t.prototype.setEntryPointData = function(t) {
                        this.$8 = t
                    }, t.prototype.setInitialized = function() {
                        this.$12 = !0
                    }, t.prototype.setPlatform = function(t) {
                        this.$19 = t
                    }, t.prototype.setLoadingProgress = function(t) {
                        this.$7 = t
                    }, t.prototype.setGameState = function(t) {
                        this.$10 = t
                    }, t.prototype.setConnectedPlayersPromise = function(t) {
                        this.$4 = t
                    }, t.prototype.setContextPlayersPromise = function(t) {
                        this.$6 = t
                    }, t.prototype.setMatchPlayerPromise = function(t) {
                        this.$15 = t
                    }, t.prototype.setQEParams = function(t) {
                        this.$23 = t
                    }, t.prototype.getAnalytics = function() {
                        return this.$1
                    }, t.prototype.getAppID = function() {
                        return this.$3
                    }, t.prototype.getConnectedPlayersPromise = function() {
                        return this.$4
                    }, t.prototype.getContext = function() {
                        return this.$5
                    }, t.prototype.getContextPlayersPromise = function() {
                        return this.$6
                    }, t.prototype.getLoadingProgress = function() {
                        return this.$7
                    }, t.prototype.getEntryPoint = function() {
                        return this.$9
                    }, t.prototype.getEntryPointData = function() {
                        return this.$8
                    }, t.prototype.getGameState = function() {
                        return this.$10
                    }, t.prototype.getGameStartEvent = function() {
                        return this.$11
                    }, t.prototype.isInitialized = function() {
                        return this.$12
                    }, t.prototype.getInternalEventLogger = function() {
                        return this.$13
                    }, t.prototype.getLocale = function() {
                        return this.$14
                    }, t.prototype.getMatchPlayerPromise = function() {
                        return this.$15
                    }, t.prototype.getMessageSender = function() {
                        return this.$16
                    }, t.prototype.getPaymentsState = function() {
                        return this.$18
                    }, t.prototype.getPlatform = function() {
                        return this.$19
                    }, t.prototype.getPlayerID = function() {
                        return this.$20
                    }, t.prototype.getPlayerName = function() {
                        return this.$21
                    }, t.prototype.getPlayerPhoto = function() {
                        return this.$22
                    }, t.prototype.getRestartEvent = function() {
                        return this.$25
                    }, t.prototype.getPauseEvent = function() {
                        return this.$17
                    }, t.prototype.getAnalyticsLogEvent = function() {
                        return this.$2
                    }, t.prototype.getSdkVersion = function() {
                        return this.$26
                    }, t.prototype.getRawSource = function() {
                        return this.$24
                    }, t.prototype.getQEParams = function() {
                        return this.$23
                    }, t.prototype.getApplySEVFix = function() {
                        return this.$27
                    }, o.exports = new t
                }, null), __d("InstantGamesSDKEventType", [], function(t, e, n, r, o, i) {
                    o.exports = ES("Object", "freeze", !1, {
                        API_CALL: "api_call",
                        API_BEGIN_ASYNC: "api_begin_async",
                        API_REJECT_ASYNC: "api_reject_async",
                        API_RESOLVE_ASYNC: "api_resolve_async",
                        PRE_GAME_START_API_CALL: "pre_game_start_api_call",
                        NOT_TOSED: "not_tosed",
                        PASSTHROUGH_REQUEST: "passthrough_request",
                        TOSED: "tosed",
                        UPDATE_POLICY: "update_policy"
                    })
                }, null), __d("InstantGamesSDKEvents", [], function(t, e, n, r, o, i) {
                    o.exports = ES("Object", "freeze", !1, {
                        API: "API",
                        CLIENT: "CLIENT",
                        SERVER: "SERVER"
                    })
                }, null), __d("fbinstant/releases/6.1/logger", ["InstantGamesSDKEvents", "InstantGamesSDKEventType", "fbinstant/releases/6.1/internalStates"], function(t, e, n, r, o, i, a, s, c) {
                    function u(t, e) {
                        c.getAnalytics().logRejectAsyncAPICall(t, e), l(a.API, {
                            type: s.API_REJECT_ASYNC,
                            name: t,
                            code: e
                        })
                    }

                    function _(t) {
                        c.getAnalytics().logResolveAsyncAPICall(t), l(a.API, {
                            type: s.API_RESOLVE_ASYNC,
                            name: t
                        })
                    }

                    function l(t, e) {
                        e.gameState = c.getGameState(), c.getInternalEventLogger().logEvent(t, c, e)
                    }
                    __p && __p(), o.exports = {
                        logAPICall: function(t) {
                            c.getAnalytics().logAPICall(t), l(a.API, {
                                type: s.API_CALL,
                                name: t
                            })
                        },
                        logBeginAsync: function(t) {
                            c.getAnalytics().logBeginAsyncAPICall(t), l(a.API, {
                                type: s.API_BEGIN_ASYNC,
                                name: t
                            })
                        },
                        logAsyncResult: function(t, e) {
                            return t.then(function(t) {
                                return _(e), t
                            }).catch(function(t) {
                                var n = t && t.code || null;
                                throw u(e, n), t
                            })
                        },
                        logReject: u,
                        logResolve: _
                    }
                }, null), __d("fbinstant/releases/6.1/ads", ["Promise", "InstantGamesGameState", "InstantGamesSDKMessages", "fbinstant/common/codedError", "fbinstant/common/errorCode", "fbinstant/common/validator", "fbinstant/releases/6.1/internalStates", "fbinstant/releases/6.1/logger"], function(t, e, n, r, o, i, a, s, c, u, _, l, p, f) {
                    function E(t) {
                        this.$1 = t
                    }
                    __p && __p(), E.prototype.getPlacementID = function() {
                        return this.$1.placementID
                    }, E.prototype.loadAsync = function() {
                        var t = "AdInstance_loadAsync";
                        f.logBeginAsync(t);
                        var e = p.getMessageSender().sendAsync(c.LOAD_AD_ASYNC, {
                            adInstanceID: this.$1.adInstanceID
                        });
                        return f.logAsyncResult(e, t).then(function() {})
                    }, E.prototype.showAsync = function() {
                        var t = "AdInstance_showAsync";
                        if (f.logBeginAsync(t), p.getGameState() !== s.PLAYING) return f.logReject(t), a.reject(new u({
                            code: _.INVALID_OPERATION,
                            message: "Can not perform this operation before game start."
                        }));
                        var e = p.getMessageSender().sendAsync(c.SHOW_AD_ASYNC, {
                            adInstanceID: this.$1.adInstanceID
                        });
                        return f.logAsyncResult(e, t).then(function() {})
                    }, o.exports = {
                        AdInstance: E,
                        getInterstitialAdAsync: function(t) {
                            return l.validate(t, l.string()).then(function() {
                                return p.getMessageSender().sendAsync(c.GET_INTERSTITIAL_AD_ASYNC, {
                                    placementID: t
                                })
                            }).then(function(t) {
                                return new E(t)
                            })
                        },
                        getRewardedVideoAsync: function(t) {
                            return l.validate(t, l.string()).then(function() {
                                return p.getMessageSender().sendAsync(c.GET_REWARDED_VIDEO_ASYNC, {
                                    placementID: t
                                })
                            }).then(function(t) {
                                return new E(t)
                            })
                        }
                    }
                }, null), __d("InstantGamesChallengePickerFilter", [], function(t, e, n, r, o, i) {
                    o.exports = ES("Object", "freeze", !1, {
                        NEW_CONTEXT_ONLY: "NEW_CONTEXT_ONLY",
                        INCLUDE_EXISTING_CHALLENGES: "INCLUDE_EXISTING_CHALLENGES",
                        NEW_PLAYERS_ONLY: "NEW_PLAYERS_ONLY",
                        DUMMY_FILTER: "DUMMY_FILTER"
                    })
                }, null), __d("InstantGamesContextMatchStatus", [], function(t, e, n, r, o, i) {
                    o.exports = ES("Object", "freeze", !1, {
                        ACTIVE: "ACTIVE",
                        ENDED: "ENDED"
                    })
                }, null), __d("fbinstant/releases/6.1/activityStore", ["Promise", "InstantGamesContextMatchStatus", "InstantGamesSDKMessages", "fbinstant/common/errorCode", "fbinstant/common/validator", "fbinstant/releases/6.1/apiError", "fbinstant/releases/6.1/internalStates", "fbinstant/releases/6.1/logger"], function(t, e, n, r, o, i, a, s, c, u, _, l, p, f) {
                    __p && __p();

                    function t(t) {
                        var e = t.id,
                            n = t.contextID,
                            r = t.status;
                        if (!e || !n || !r) throw new l({
                            code: u.UNKNOWN,
                            message: "Context activity store has an invalid configuration"
                        });
                        this.$1 = t, this.$1.name = null != this.$1.name ? this.$1.name : null, this.$2 = !1
                    }
                    t.prototype.getID = function() {
                        return f.logAPICall("activityStore_getID"), this.$1.id
                    }, t.prototype.getContextID = function() {
                        return f.logAPICall("activityStore_getContextID"), this.$1.contextID
                    }, t.prototype.getName = function() {
                        return f.logAPICall("activityStore_getName"), this.$1.name
                    }, t.prototype.getStatus = function() {
                        return f.logAPICall("activityStore_getStatus"), this.$1.status
                    }, t.prototype.endAsync = function() {
                        __p && __p();
                        var t = "activityStore_endAsync";
                        f.logBeginAsync(t);
                        var e = this.$3().then(ES(function() {
                            return p.getMessageSender().sendAsync(c.CONTEXT_MATCH_END_ASYNC, {
                                contextID: this.$1.contextID,
                                matchID: this.$1.id
                            }).then(ES(function(t) {
                                return this.$4().then(function() {
                                    return t
                                })
                            }, "bind", !0, this)).catch(ES(function(t) {
                                return this.$4().then(function() {
                                    throw t
                                })
                            }, "bind", !0, this))
                        }, "bind", !0, this)).then(ES(function(t) {
                            return this.$1 = t, this
                        }, "bind", !0, this));
                        return f.logAsyncResult(e, t)
                    }, t.prototype.getDataAsync = function(t) {
                        var e = "activityStore_getDataAsync";
                        f.logBeginAsync(e);
                        var n = _.validate(t, _.array().schemaType(_.string())).then(ES(function() {
                            return p.getMessageSender().sendAsync(c.CONTEXT_MATCH_DATA_FETCH_ASYNC, {
                                contextID: this.$1.contextID,
                                keys: t,
                                matchID: this.$1.id
                            })
                        }, "bind", !0, this)).then(this.$5);
                        return f.logAsyncResult(n, e)
                    }, t.prototype.saveDataAsync = function(t) {
                        __p && __p();
                        var e = "activityStore_saveDataAsync";
                        f.logBeginAsync(e);
                        var n = this.$3().then(ES(function() {
                            return _.validate(t, _.object()).then(this.$6).then(ES(function(t) {
                                return p.getMessageSender().sendAsync(c.CONTEXT_MATCH_DATA_SAVE_ASYNC, {
                                    contextID: this.$1.contextID,
                                    matchID: this.$1.id,
                                    data: t
                                })
                            }, "bind", !0, this)).then(ES(function() {
                                return this.$4().then(function() {})
                            }, "bind", !0, this)).catch(ES(function(t) {
                                return this.$4().then(function() {
                                    throw t
                                })
                            }, "bind", !0, this))
                        }, "bind", !0, this));
                        return f.logAsyncResult(n, e)
                    }, t.prototype.incrementDataAsync = function(t) {
                        __p && __p();
                        var e = "activityStore_incrementDataAsync";
                        f.logBeginAsync(e);
                        var n = _.validate(t, _.object()).then(function() {
                            for (var e in t)
                                if (!ES("Number", "isInteger", !1, t[e])) return a.reject(new l({
                                    code: u.INVALID_PARAM,
                                    message: 'Provided key "' + e + '" contained a non-integer value: ' + String(t[e])
                                }));
                            return a.resolve(ES("JSON", "stringify", !1, t))
                        }).then(ES(function() {
                            return this.$3()
                        }, "bind", !0, this)).then(ES(function() {
                            return p.getMessageSender().sendAsync(c.CONTEXT_MATCH_DATA_INC_ASYNC, {
                                contextID: this.$1.contextID,
                                data: t,
                                keys: ES("Object", "keys", !1, t),
                                matchID: this.$1.id
                            }).then(ES(function(t) {
                                return this.$4().then(function() {
                                    return t
                                })
                            }, "bind", !0, this)).catch(ES(function(t) {
                                return this.$4().then(function() {
                                    throw t
                                })
                            }, "bind", !0, this))
                        }, "bind", !0, this)).then(this.$5);
                        return f.logAsyncResult(n, e)
                    }, t.prototype.$3 = function() {
                        return this.$2 ? a.reject(new l({
                            code: u.PENDING_REQUEST,
                            message: "Cannot mutate a store that has a pending mutation."
                        })) : this.getStatus() === s.ENDED ? a.reject(new l({
                            code: u.INVALID_OPERATION,
                            message: "Cannot mutate a store that has ended."
                        })) : p.getContext().getID() !== this.$1.contextID ? a.reject(new l({
                            code: u.INVALID_PARAM,
                            message: "Cannot mutate a store in a context other than the current one."
                        })) : (this.$2 = !0, a.resolve())
                    }, t.prototype.$4 = function() {
                        return this.$2 = !1, a.resolve()
                    }, t.prototype.$6 = function(t) {
                        __p && __p();
                        var e = {};
                        for (var n in t) {
                            if (new Blob([n]).size > 64) return a.reject(new l({
                                code: u.INVALID_PARAM,
                                message: 'Key "' + n + '" in provided data was greater than ' + String(64) + " byte limit"
                            }));
                            var r = t[n];
                            if (r = ES("JSON", "stringify", !1, r), new Blob([r]).size > 2048) return a.reject(new l({
                                code: u.INVALID_PARAM,
                                message: 'Value "' + r + '" in provided data was greater than ' + String(2048) + " byte limit"
                            }));
                            e[n] = r
                        }
                        return a.resolve(ES("JSON", "stringify", !1, e))
                    }, t.prototype.$5 = function(t) {
                        t = ES("JSON", "parse", !1, t);
                        var e = {};
                        for (var n in t) {
                            var r = t[n];
                            r = ES("JSON", "parse", !1, r), e[n] = r
                        }
                        return a.resolve(e)
                    }, o.exports = t
                }, null), __d("fbinstant/releases/6.1/connectedPlayers", ["InstantGamesSDKMessages", "fbinstant/releases/6.1/internalStates"], function(t, e, n, r, o, i, a, s) {
                    function c(t) {
                        this.$1 = t
                    }
                    __p && __p(), c.prototype.getID = function() {
                        return this.$1.id
                    }, c.prototype.getName = function() {
                        return this.$1.name || null
                    }, c.prototype.getPhoto = function() {
                        return this.$1.photo || null
                    }, t = {
                        fetchAsync: function() {
                            return s.getMessageSender().sendAsync(a.GET_CONNECTED_PLAYERS_ASYNC, {}).then(function(t) {
                                return ES(t, "map", !0, function(t) {
                                    return new c(t)
                                })
                            })
                        },
                        ConnectedPlayer: c
                    }, o.exports = t
                }, null), __d("fbinstant/releases/6.1/contextPlayers", ["InstantGamesSDKMessages", "fbinstant/releases/6.1/internalStates"], function(t, e, n, r, o, i, a, s) {
                    function c(t) {
                        this.$1 = t
                    }
                    __p && __p(), c.prototype.getID = function() {
                        return this.$1.id
                    }, c.prototype.getName = function() {
                        return this.$1.name || null
                    }, c.prototype.getPhoto = function() {
                        return this.$1.photo || null
                    }, t = {
                        fetchAsync: function() {
                            return s.getMessageSender().sendAsync(a.CONTEXT_PLAYERS_FETCH_ASYNC, {}).then(function(t) {
                                return ES(t, "map", !0, function(t) {
                                    return new c(t)
                                })
                            })
                        },
                        ContextPlayer: c
                    }, o.exports = t
                }, null), __d("fbinstant/releases/6.1/context", ["Promise", "InstantGamesChallengePickerFilter", "InstantGamesContextMatchStatus", "InstantGamesGameState", "InstantGamesSDKMessages", "fbinstant/common/errorCode", "fbinstant/common/getUrlParam", "fbinstant/common/validator", "fbinstant/releases/6.1/activityStore", "fbinstant/releases/6.1/apiError", "fbinstant/releases/6.1/connectedPlayers", "fbinstant/releases/6.1/contextPlayers", "fbinstant/releases/6.1/contextType", "fbinstant/releases/6.1/internalStates", "fbinstant/releases/6.1/logger"], function(t, e, n, r, o, i, a, s, c, u, _, l, p, f, E, h, g, d, A, S, y) {
                    __p && __p(), t = {
                        getID: function() {
                            return y.logAPICall("context_getID"), S.getGameState() !== u.PLAYING && S.getApplySEVFix() ? null : S.getContext().getID()
                        },
                        getType: function() {
                            if (y.logAPICall("context_getType"), S.getGameState() !== u.PLAYING && S.getApplySEVFix()) return A.SOLO;
                            var t = S.getContext().getType();
                            return "POST" === t && p("oct") && (t = "THREAD"), t
                        },
                        isSizeBetween: function(t, e) {
                            if (__p && __p(), y.logAPICall("context_isSizeBetween"), S.getGameState() !== u.PLAYING && S.getApplySEVFix()) return null;
                            var n = S.getContext().getContextSizeResponse();
                            if (n) return n;
                            if (n = S.getContext().getSize(), null !== t && !ES("Number", "isInteger", !1, t) || null !== e && !ES("Number", "isInteger", !1, e) || null == n) return null;
                            var r = !1;
                            return (!t || n >= t) && (!e || n <= e) && (r = !0), n = {
                                answer: r,
                                minSize: t,
                                maxSize: e
                            }, S.getContext().setContextSizeResponse(n), n
                        },
                        switchAsync: function(t) {
                            __p && __p();
                            var e = "context_switchAsync";
                            if (y.logBeginAsync(e), S.getGameState() !== u.PLAYING) return y.logReject(e, l.INVALID_OPERATION), a.reject(new h({
                                code: l.INVALID_OPERATION,
                                message: "Can not perform this operation before game start."
                            }));
                            if (t === S.getContext().getID()) return y.logReject(e, l.SAME_CONTEXT), a.reject(new h({
                                code: l.SAME_CONTEXT,
                                message: "Must specify a context other than the current one."
                            }));
                            var n = f.validate(t, f.string()).then(function() {
                                return S.getMessageSender().sendAsync(_.CONTEXT_SWITCH_ASYNC, {
                                    id: t
                                })
                            }).then(function(t) {
                                S.updateContext(t)
                            });
                            return y.logAsyncResult(n, e)
                        },
                        chooseAsync: function(t) {
                            __p && __p();
                            var e = "context_chooseAsync";
                            if (y.logBeginAsync(e), S.getGameState() !== u.PLAYING) return y.logReject(e, l.INVALID_OPERATION), a.reject(new h({
                                code: l.INVALID_OPERATION,
                                message: "Can not perform this operation before game start."
                            }));
                            var n = t || {};
                            if (n.filters = n.filters || [], n.maxSize = n.maxSize || null, n.minSize = n.minSize || null, n.maxSize && n.maxSize < 2) return y.logReject(e, l.INVALID_PARAM), a.reject(new h({
                                code: l.INVALID_PARAM,
                                message: "The maximum context size must be at least 2"
                            }));
                            if (n.minSize && n.minSize < 2) return y.logReject(e, l.INVALID_PARAM), a.reject(new h({
                                code: l.INVALID_PARAM,
                                message: "The minimum context size must be at least 2"
                            }));
                            if (n.maxSize && n.minSize && n.minSize > n.maxSize) return y.logReject(e, l.INVALID_PARAM), a.reject(new h({
                                code: l.INVALID_PARAM,
                                message: "The min size cannot be greater than the max size"
                            }));
                            t = n.filters;
                            var r = ES("Array", "isArray", !1, t),
                                o = 0;
                            for (t = r ? t : t["function" == typeof Symbol ? Symbol.iterator : "@@iterator"]();;) {
                                var i;
                                if (r) {
                                    if (o >= t.length) break;
                                    i = t[o++]
                                } else {
                                    if ((o = t.next()).done) break;
                                    i = o.value
                                }
                                if (!Object.prototype.hasOwnProperty.call(s, i)) return y.logReject(e, l.INVALID_PARAM), a.reject(new h({
                                    code: l.INVALID_PARAM,
                                    message: 'Filter "' + i + '" is not supported'
                                }))
                            }
                            return i = f.object().keys({
                                filters: f.array().schemaType(f.string()),
                                maxSize: f.number().optional(),
                                minSize: f.number().optional()
                            }), o = f.validate(n, i).then(function() {
                                return S.getMessageSender().sendAsync(_.CONTEXT_CHOOSE_ASYNC, n)
                            }).then(function(t) {
                                S.updateContext(t)
                            }), y.logAsyncResult(o, e)
                        },
                        createAsync: function(t) {
                            __p && __p();
                            var e = "context_createAsync";
                            if (y.logBeginAsync(e), S.getGameState() !== u.PLAYING) return y.logReject(e, l.INVALID_OPERATION), a.reject(new h({
                                code: l.INVALID_OPERATION,
                                message: "Can not perform this operation before game start."
                            }));
                            var n = [t];
                            return f.validate(n, f.array().schemaType(f.string()).length(1)).then(function() {
                                __p && __p();
                                var t = ES(n, "indexOf", !0, S.getPlayerID() || "");
                                return t > -1 && n.splice(t, 1), 0 === n.length ? (y.logReject(e, l.INVALID_PARAM), a.reject(new h({
                                    code: l.INVALID_PARAM,
                                    message: "At least one player id besides the current player'smust be provided."
                                }))) : ((t = S.getConnectedPlayersPromise()) || (t = g.fetchAsync(), S.setConnectedPlayersPromise(t)), t)
                            }).then(function(t) {
                                __p && __p(), t = new Set(ES(t, "map", !0, function(t) {
                                    return t.getID()
                                }));
                                for (var r = 0; r < n.length; r++) {
                                    var o = n[r];
                                    if (!t.has(o)) return y.logReject(e, l.INVALID_PARAM), a.reject(new h({
                                        code: l.INVALID_PARAM,
                                        message: "Provided ID " + String(o) + " is not a connected player of the current player."
                                    }))
                                }
                                return S.getMessageSender().sendAsync(_.CONTEXT_CREATE_ASYNC, {
                                    playerIDs: n
                                })
                            }).then(function(t) {
                                S.updateContext(t), y.logResolve(e)
                            }).catch(function(t) {
                                throw y.logReject(e), t
                            })
                        },
                        createStoreAsync: function(t) {
                            __p && __p();
                            var e = "context_createStoreAsync";
                            return y.logBeginAsync(e), null === S.getContext().getID() ? (y.logReject(e, l.INVALID_OPERATION), a.reject(new h({
                                code: l.INVALID_OPERATION,
                                message: "Cannot create a new activity store in a solo context"
                            }))) : f.validate(t, f.string().optional()).then(function() {
                                return S.getMessageSender().sendAsync(_.CONTEXT_MATCH_CREATE_ASYNC, {
                                    name: t || null
                                })
                            }).then(function(t) {
                                return new E(t)
                            }).then(function(t) {
                                return y.logResolve(e), t
                            }).catch(function(t) {
                                throw y.logReject(e), t
                            })
                        },
                        getStoresAsync: function(t) {
                            __p && __p();
                            var e = "context_getStoresAsync";
                            y.logBeginAsync(e);
                            var n = {};
                            return n.contextID = t && t.contextID || S.getContext().getID() || null, n.matches = t && t.stores || null, n.status = t && t.status || null, null === n.status || Object.prototype.hasOwnProperty.call(c, n.status) ? (t = f.object().keys({
                                contextID: f.string(),
                                matches: f.array().optional().schemaType(f.string()),
                                status: f.string().optional()
                            }), f.validate(n, t).then(function() {
                                return S.getMessageSender().sendAsync(_.CONTEXT_MATCH_FETCH_ASYNC, n)
                            }).then(function(t) {
                                return t && ES("Array", "isArray", !1, t) ? ES(t, "map", !0, function(t) {
                                    return new E(t)
                                }) : (y.logReject(e, l.UNKNOWN), a.reject(new h({
                                    code: l.UNKNOWN,
                                    message: "Response data was invalid."
                                })))
                            }).then(function(t) {
                                return y.logResolve(e), t
                            }).catch(function(t) {
                                throw y.logReject(e), t
                            })) : (y.logReject(e, l.INVALID_PARAM), a.reject(new h({
                                code: l.INVALID_PARAM,
                                message: 'Value provided for property "status" was not a valid option'
                            })))
                        },
                        getPlayersAsync: function() {
                            __p && __p();
                            var t = "context_fetchPlayers";
                            if (y.logBeginAsync(t), S.getGameState() !== u.PLAYING) return y.logReject(t, l.INVALID_OPERATION), a.reject(new h({
                                code: l.INVALID_OPERATION,
                                message: "Can not perform this operation before game start."
                            }));
                            if (null === S.getContext().getID()) return y.logReject(t, l.INVALID_OPERATION), a.reject(new h({
                                code: l.INVALID_OPERATION,
                                message: "Cannot get context players in a solo context"
                            }));
                            var e = d.fetchAsync().then(function(t) {
                                return new a(function(e, n) {
                                    S.getGameState() !== u.PLAYING ? (n = function n() {
                                        S.getGameStartEvent().off(n), e(t)
                                    }, S.getGameStartEvent().on(n)) : e(t)
                                })
                            }).then(function(e) {
                                return y.logResolve(t), e
                            }).catch(function(e) {
                                throw y.logReject(t), S.setContextPlayersPromise(null), e
                            });
                            return e
                        }
                    }, o.exports = t
                }, null), __d("InstantGameSDKCustomUpdateNotificationType", [], function(t, e, n, r, o, i) {
                    o.exports = ES("Object", "freeze", !1, {
                        PUSH: "PUSH",
                        NO_PUSH: "NO_PUSH"
                    })
                }, null), __d("InstantGameSDKEndAction", [], function(t, e, n, r, o, i) {
                    o.exports = ES("Object", "freeze", !1, {
                        SCORE: "SCORE",
                        CUSTOM: "CUSTOM",
                        NONE: "NONE"
                    })
                }, null), __d("InstantGamesCustomUpdateDeliveryPolicy", [], function(t, e, n, r, o, i) {
                    o.exports = {
                        IMMEDIATE: "IMMEDIATE",
                        LAST: "LAST",
                        IMMEDIATE_CLEAR: "IMMEDIATE_CLEAR"
                    }
                }, null), __d("fbinstant/releases/6.1/endGamePayload", ["Promise", "InstantGamesCustomUpdateDeliveryPolicy", "InstantGameSDKCustomUpdateNotificationType", "InstantGameSDKEndAction", "fbinstant/common/errorCode", "fbinstant/common/validator", "fbinstant/releases/6.1/apiError"], function(t, e, n, r, o, i, a, s, c, u, _, l, p) {
                    function t() {}
                    __p && __p(), t.prototype.format = function(t) {
                        return t && t instanceof Object && t.action && t.action === u.CUSTOM ? this.$1(t) : a.reject(new p({
                            code: _.INVALID_PARAM,
                            message: 'Update action property must be "CUSTOM"'
                        }))
                    }, t.prototype.$1 = function(t) {
                        var e = t.strategy && t.strategy in s ? t.strategy : s.IMMEDIATE,
                            n = t.notification && t.notification in c ? t.notification : c.NO_PUSH;
                        return t = babelHelpers.extends({}, t, {
                            strategy: e,
                            notification: n
                        }), e = l.object().keys({
                            action: l.string(),
                            template: l.string(),
                            cta: l.union([l.string(), l.object()]).optional(),
                            image: l.string(),
                            text: l.union([l.string(), l.object()]),
                            data: l.object().optional().maxSize(1e3),
                            strategy: l.string(),
                            notification: l.string()
                        }), this.$2(t, e, ["action", "cta", "image", "text", "data", "strategy"], ["data"])
                    }, t.prototype.$2 = function(t, e, n, r) {
                        return void 0 === r && (r = []), l.validate(t, e).then(ES(function(t) {
                            return a.resolve(this.$3(t, n, r))
                        }, "bind", !0, this))
                    }, t.prototype.$3 = function(t, e, n) {
                        __p && __p(), void 0 === n && (n = []);
                        var r = this.$4(t);
                        for (var o in t = babelHelpers.extends({}, t, r), r = {}, t)
                            if (-1 !== ES(n, "indexOf", !0, o)) try {
                                t[o] = ES("JSON", "stringify", !1, t[o])
                            } catch (t) {}
                        for (var i in t) - 1 === ES(e, "indexOf", !0, i) && (r[i] = t[i], delete t[i]);
                        return t.extra = ES("JSON", "stringify", !1, r), t
                    }, t.prototype.$4 = function(t) {
                        var e = {},
                            n = t.text,
                            r = t.cta;
                        return "object" == typeof n && (e.text_localizations = n.localizations, t.text = n.default), null != r && "string" != typeof r && (e.cta_localizations = r.localizations, t.cta = r.default), e
                    }, o.exports = new t
                }, null), __d("InstantGamesHeartbeatAction", [], function(t, e, n, r, o, i) {
                    o.exports = ES("Object", "freeze", !1, {
                        START: "start",
                        UPDATE: "update",
                        END: "end"
                    })
                }, null), __d("fbinstant/releases/6.1/heartbeat", ["InstantGamesHeartbeatAction", "InstantGamesPassThroughRequestType", "fbinstant/releases/6.1/internalStates"], function(t, e, n, r, o, i, a, s, c) {
                    t = {
                        _heartbeatInterval: null,
                        startHeartbeat: function() {
                            this._heartbeatInterval && this.stopHeartbeat(), this.sendHeartbeat(a.START), this._heartbeatInterval = setInterval(ES(function() {
                                this.sendHeartbeat(a.UPDATE)
                            }, "bind", !0, this), 6e4)
                        },
                        stopHeartbeat: function() {
                            clearInterval(this._heartbeatInterval), this._heartbeatInterval = null, this.sendHeartbeat(a.END)
                        },
                        sendHeartbeat: function(t) {
                            c.getMessageSender().sendPassThroughAsync(s.HEARTBEAT, {
                                action: t,
                                contextID: c.getContext().getID()
                            })
                        }
                    }, o.exports = t
                }, null), __d("InstantGameLeaderboardAPIOperation", [], function(t, e, n, r, o, i) {
                    o.exports = ES("Object", "freeze", !1, {
                        COUNT: "COUNT",
                        GET_ENTRIES: "GET_ENTRIES",
                        GET_ENTRY: "GET_ENTRY",
                        GET_FRIENDS_ENTRIES: "GET_FRIENDS_ENTRIES",
                        SET_SCORE: "SET_SCORE"
                    })
                }, null), __d("fbinstant/common/rateLimiter", [], function(t, e, n, r, o, i) {
                    function t(t, e) {
                        this.$4 = ES(function() {
                            this.$1 = 0
                        }, "bind", !0, this), this.$2 = t, this.$1 = 0, null != e && (this.$3 = setInterval(this.$4, e))
                    }
                    __p && __p(), t.prototype.check = function() {
                        return this.$1 < this.$2
                    }, t.prototype.bump = function() {
                        return !!this.check() && (this.$1 += 1, !0)
                    }, o.exports = t
                }, null), __d("fbinstant/releases/6.1/leaderboards", ["Promise", "InstantGameLeaderboardAPIOperation", "InstantGamesPassThroughRequestType", "fbinstant/common/errorCode", "fbinstant/common/rateLimiter", "fbinstant/common/validator", "fbinstant/releases/6.1/apiError", "fbinstant/releases/6.1/internalStates", "fbinstant/releases/6.1/logger"], function(t, e, n, r, o, i, a, s, c, u, _, l, p, f, E) {
                    __p && __p();
                    var h = new _(20, 2e3);

                    function g() {
                        return h.bump() ? a.resolve() : a.reject(new p({
                            code: u.RATE_LIMITED,
                            message: "Game called too many leaderboard APIs too quickly. Reduce the rate of requests in order to avoid being rate-limited."
                        }))
                    }

                    function d(t) {
                        var e = t.id,
                            n = t.name;
                        t = t.contextID, this.$1 = e, this.$2 = n, this.$3 = t
                    }

                    function A(t) {
                        this.$1 = t.score, this.$2 = t.format_score, this.$5 = t.rank, this.$3 = t.extra_data, this.$4 = t.ts, this.$6 = new S(t.player.name, t.player.photo, t.player.player_id)
                    }

                    function S(t, e, n) {
                        this.$1 = t, this.$2 = n, this.$3 = e
                    }
                    d.prototype.getName = function() {
                        return this.$2
                    }, d.prototype.getContextID = function() {
                        return this.$3
                    }, d.prototype.getEntryCountAsync = function() {
                        var t = "Leaderboard_getEntryCountAsync";
                        E.logBeginAsync(t);
                        var e = g().then(ES(function() {
                            return f.getMessageSender().sendPassThroughAsync(c.LEADERBOARD_OPERATION, {
                                leaderboard_id: this.$1,
                                operation: s.COUNT
                            })
                        }, "bind", !0, this));
                        return E.logAsyncResult(e, t)
                    }, d.prototype.setScoreAsync = function(t, e) {
                        void 0 === e && (e = null);
                        var n = "Leaderboard_setScoreAsync";
                        E.logBeginAsync(n);
                        var r = l.integer(),
                            o = l.string().optional();
                        return r = l.validate(t, r).then(function() {
                            return l.validate(e, o)
                        }).then(g).then(ES(function() {
                            return f.getMessageSender().sendPassThroughAsync(c.LEADERBOARD_OPERATION, {
                                context_id: f.getContext().getID(),
                                leaderboard_id: this.$1,
                                operation: s.SET_SCORE,
                                score: t,
                                extra_data: e
                            })
                        }, "bind", !0, this)).then(function(t) {
                            return new A(t)
                        }), E.logAsyncResult(r, n)
                    }, d.prototype.getPlayerEntryAsync = function() {
                        var t = "Leaderboard_getPlayerEntryAsync";
                        E.logBeginAsync(t);
                        var e = g().then(ES(function() {
                            return f.getMessageSender().sendPassThroughAsync(c.LEADERBOARD_OPERATION, {
                                leaderboard_id: this.$1,
                                operation: s.GET_ENTRY
                            })
                        }, "bind", !0, this)).then(function(t) {
                            return t ? new A(t) : null
                        });
                        return E.logAsyncResult(e, t)
                    }, d.prototype.getEntriesAsync = function(t, e) {
                        var n = "Leaderboard_getEntriesAsync";
                        E.logBeginAsync(n);
                        var r = l.integer().optional(),
                            o = l.integer().optional();
                        return r = l.validate(t, r).then(function() {
                            return l.validate(e, o)
                        }).then(g).then(ES(function() {
                            return f.getMessageSender().sendPassThroughAsync(c.LEADERBOARD_OPERATION, {
                                leaderboard_id: this.$1,
                                operation: s.GET_ENTRIES,
                                limit: t,
                                offset: e
                            })
                        }, "bind", !0, this)).then(function(t) {
                            return ES(t, "map", !0, function(t) {
                                return new A(t)
                            })
                        }), E.logAsyncResult(r, n)
                    }, A.prototype.getScore = function() {
                        return this.$1
                    }, A.prototype.getFormattedScore = function() {
                        return this.$2
                    }, A.prototype.getTimestamp = function() {
                        return this.$4
                    }, A.prototype.getRank = function() {
                        return this.$5
                    }, A.prototype.getExtraData = function() {
                        return this.$3
                    }, A.prototype.getPlayer = function() {
                        return this.$6
                    }, S.prototype.getName = function() {
                        return this.$1
                    }, S.prototype.getPhoto = function() {
                        return this.$3
                    }, S.prototype.getID = function() {
                        return this.$2
                    }, o.exports = {
                        getLeaderboardAsync: function(t) {
                            return f.getMessageSender().sendPassThroughAsync(c.LEADERBOARD_FETCH, {
                                name: t
                            }).then(function(t) {
                                return new d({
                                    id: t.id,
                                    name: t.name,
                                    contextID: t = t.context_id
                                })
                            })
                        },
                        sendUpdateAsync: function(t) {
                            var e = l.object().keys({
                                name: l.string(),
                                text: l.string().optional()
                            });
                            return l.validate(t, e).then(function(t) {
                                return f.getMessageSender().sendPassThroughAsync(c.LEADERBOARD_UPDATE, {
                                    context_token_id: f.getContext().getID(),
                                    leaderboard_name: t.name,
                                    text: t.text
                                })
                            }).then(function() {})
                        },
                        Leaderboard: d
                    }
                }, null), __d("fbinstant/releases/6.1/messageConfig", [], function(t, e, n, r, o, i) {
                    __p && __p(), t = {
                        getConfig: function() {
                            if (window.QuicksilverAndroid) return {
                                sender: window.QuicksilverAndroid,
                                source: "Android"
                            };
                            if (window.webkit && window.webkit.messageHandlers) return {
                                sender: window.webkit.messageHandlers.quicksilver || parent,
                                source: "iOS"
                            };
                            var t = new RegExp("[?&]source(=([^&#]*)|&|#|$)", "i");
                            return t = t.exec(window.location.href), {
                                sender: parent,
                                source: t && t[2] && decodeURIComponent(t[2].replace(/\+/g, " "))
                            }
                        }
                    }, o.exports = t
                }, null), __d("fbinstant/releases/6.1/messageReceiver", [], function(t, e, n, r, o, i) {
                    function t() {
                        this.$1 = null
                    }
                    __p && __p(), t.prototype.$2 = function(t) {
                        if (t.data && t.data.source) {
                            var e = t.data.type;
                            e && (e = this.$1 && this.$1[e]) && e(t.data.content)
                        }
                    }, t.prototype.init = function() {
                        this.$1 = {}, window.addEventListener("message", ES(this.$2, "bind", !0, this))
                    }, t.prototype.registerMessageHandler = function(t, e, n) {
                        var r = this.$1;
                        r && (r[t] = n ? ES(e.triggerSubscribers, "bind", !0, e, n) : ES(e.triggerSubscribers, "bind", !0, e))
                    }, o.exports = new t
                }, null), __d("fbinstant/releases/6.1/payments", ["Promise", "InstantGamesGameState", "InstantGamesSDKMessages", "fbinstant/common/errorCode", "fbinstant/common/supportedMessagesManager", "fbinstant/common/validator", "fbinstant/releases/6.1/apiError", "fbinstant/releases/6.1/internalStates", "fbinstant/releases/6.1/logger"], function(t, e, n, r, o, i, a, s, c, u, _, l, p, f, E) {
                    function r(t) {
                        var e = "payments_consumePurchaseAsync";
                        E.logBeginAsync(e);
                        var n = l.string();
                        return n = l.validate(t, n).then(function() {
                            return h(c.PAYMENTS_CONSUME_PURCHASE_ASYNC)
                        }).then(function() {
                            return f.getMessageSender().sendAsync(c.PAYMENTS_CONSUME_PURCHASE_ASYNC, {
                                token: t
                            })
                        }), E.logAsyncResult(n, e).then(function() {})
                    }

                    function h(t) {
                        return _.isSupported(t) ? a.resolve() : a.reject(new p({
                            code: u.CLIENT_UNSUPPORTED_OPERATION,
                            message: "Client does not support this API"
                        }))
                    }
                    __p && __p(), r = {
                        consumePurchaseAsync: r,
                        getCatalogAsync: function() {
                            var t = "payments_getCatalogAsync";
                            E.logBeginAsync(t);
                            var e = h(c.PAYMENTS_FETCH_CATALOG_ASYNC).then(function() {
                                return f.getMessageSender().sendAsync(c.PAYMENTS_FETCH_CATALOG_ASYNC, {})
                            });
                            return E.logAsyncResult(e, t)
                        },
                        getPurchasesAsync: function() {
                            var t = "payments_getPurchasesAsync";
                            E.logBeginAsync(t);
                            var e = h(c.PAYMENTS_FETCH_PURCHASES_ASYNC).then(function() {
                                return f.getMessageSender().sendAsync(c.PAYMENTS_FETCH_PURCHASES_ASYNC, {})
                            });
                            return E.logAsyncResult(e, t)
                        },
                        purchaseAsync: function(t) {
                            var e = "payments_purchaseAsync";
                            if (f.getGameState() !== s.PLAYING) return a.reject(new p({
                                code: u.INVALID_OPERATION,
                                message: "Cannot purchase until startGameAsync() resolves."
                            }));
                            E.logBeginAsync(e);
                            var n = l.object().keys({
                                productID: l.string(),
                                developerPayload: l.string().optional()
                            });
                            return n = l.validate(t, n).then(function() {
                                return h(c.PAYMENTS_PURCHASE_ASYNC)
                            }).then(function() {
                                return f.getMessageSender().sendAsync(c.PAYMENTS_PURCHASE_ASYNC, {
                                    config: t
                                })
                            }), E.logAsyncResult(n, e)
                        },
                        onReady: function(t) {
                            f.getPaymentsState().onInitialized(t)
                        },
                        restorePurchasesAsync: function() {
                            var t = "payments_restorePurchasesAsync";
                            E.logBeginAsync(t);
                            var e = h(c.PAYMENTS_RESTORE_PURCHASES_ASYNC).then(function() {
                                return f.getMessageSender().sendAsync(c.PAYMENTS_RESTORE_PURCHASES_ASYNC, {})
                            });
                            return E.logAsyncResult(e, t).then(function() {})
                        }
                    }, o.exports = r
                }, null), __d("fbinstant/releases/6.1/auth", ["InstantGamesSDKMessages", "fbinstant/releases/6.1/internalStates"], function(t, e, n, r, o, i, a, s) {
                    function c(t) {
                        this.$1 = t
                    }
                    __p && __p(), c.prototype.getPlayerID = function() {
                        return this.$1.playerID
                    }, c.prototype.getSignature = function() {
                        return this.$1.signature
                    }, o.exports = {
                        SignedPlayerInfo: c,
                        getSignedPlayerInfoAsync: function(t) {
                            return s.getMessageSender().sendAsync(a.GET_SIGNED_PLAYER_INFO_ASYNC, {
                                requestPayload: t || null
                            }).then(function(t) {
                                return new c(t)
                            })
                        }
                    }
                }, null), __d("fbinstant/releases/6.1/botSubscription", ["Promise", "InstantGamesGameState", "InstantGamesPassThroughRequestType", "InstantGamesSDKMessages", "fbinstant/common/errorCode", "fbinstant/releases/6.1/apiError", "fbinstant/releases/6.1/internalStates", "promiseDone"], function(t, e, n, r, o, i, a, s, c, u, _, l, p, f) {
                    __p && __p();
                    var E = 1,
                        h = 0,
                        g = null;
                    o.exports = {
                        canSubscribeBotAsync: function() {
                            if (__p && __p(), p.getGameState() !== s.PLAYING) return a.resolve(!1);
                            if (h >= E) return g = !1, a.resolve(!1);
                            if (null != g) return a.resolve(g);
                            var t = p.getMessageSender().sendPassThroughAsync(c.PLAYER_CAN_SUBSCRIBE_GAME_BOT);
                            return f(t.then(function(t) {
                                return g = t
                            })), t
                        },
                        subscribeBotAsync: function() {
                            return __p && __p(), p.getGameState() !== s.PLAYING ? a.reject(new l({
                                code: _.INVALID_OPERATION,
                                message: "Cannot perform this operation before the game has started."
                            })) : h >= E ? a.reject(new l({
                                code: _.INVALID_OPERATION,
                                message: "Player can only see the subscription dialog once per session."
                            })) : null == g ? a.reject(new l({
                                code: _.INVALID_OPERATION,
                                message: "Cannot directly use subscribeBotAsync(). Please check canSubscribeBotAsync() before calling this API."
                            })) : g ? (g = null, h += 1, p.getMessageSender().sendAsync(u.SUBSCRIBE_BOT_ASYNC)) : a.reject(new l({
                                code: _.INVALID_OPERATION,
                                message: "Cannot use subscribeBotAsync() to the player. Please check canSubscribeBotAsync() before calling this API."
                            }))
                        }
                    }
                }, null), __d("fbinstant/releases/6.1/playerStats", ["Promise", "InstantGamesPassThroughRequestType", "fbinstant/common/errorCode", "fbinstant/common/validator", "fbinstant/releases/6.1/apiError", "fbinstant/releases/6.1/internalStates"], function(t, e, n, r, o, i, a, s, c, u, _, l) {
                    function t() {
                        this.$1 = !1
                    }
                    __p && __p(), t.prototype.getAsync = function(t) {
                        if (!t) return l.getMessageSender().sendPassThroughAsync(s.GET_PLAYER_STATS, {});
                        var e = u.array().schemaType(u.string());
                        return u.validate(t, e).then(ES(function() {
                            return this.$2(), l.getMessageSender().sendPassThroughAsync(s.GET_PLAYER_STATS, {
                                stat_keys: t
                            })
                        }, "bind", !0, this))
                    }, t.prototype.setAsync = function(t) {
                        return u.validate(t, u.object()).then(function(e) {
                            return a.all(ES(ES("Object", "keys", !1, t), "map", !0, function(e) {
                                return u.validate(t[e], u.integer())
                            }))
                        }).then(ES(function(e) {
                            return this.$3(), l.getMessageSender().sendPassThroughAsync(s.SET_PLAYER_STATS, {
                                stats: t
                            }).then(ES(function(t) {
                                return this.$4(), t
                            }, "bind", !0, this)).catch(ES(function(t) {
                                throw this.$4(), t
                            }, "bind", !0, this))
                        }, "bind", !0, this))
                    }, t.prototype.incrementAsync = function(t) {
                        return u.validate(t, u.object()).then(function(e) {
                            return a.all(ES(ES("Object", "keys", !1, t), "map", !0, function(e) {
                                return u.validate(t[e], u.integer())
                            }))
                        }).then(ES(function(e) {
                            return this.$3(), l.getMessageSender().sendPassThroughAsync(s.INCREMENT_PLAYER_STATS, {
                                increments: t
                            }).then(ES(function(t) {
                                return this.$4(), t
                            }, "bind", !0, this)).catch(ES(function(t) {
                                throw this.$4(), t
                            }, "bind", !0, this))
                        }, "bind", !0, this))
                    }, t.prototype.$2 = function() {
                        if (this.$1) throw new _({
                            code: c.PENDING_REQUEST,
                            message: "A set or increment stats request is pending, please wait for it to resolve or reject before making another stats request."
                        })
                    }, t.prototype.$3 = function() {
                        this.$2(), this.$1 = !0
                    }, t.prototype.$4 = function() {
                        this.$1 = !1
                    }, o.exports = new t
                }, null), __d("fbinstant/releases/6.1/player", ["Promise", "InstantGamesGameState", "InstantGamesSDKMessages", "fbinstant/common/errorCode", "fbinstant/common/validator", "fbinstant/releases/6.1/apiError", "fbinstant/releases/6.1/auth", "fbinstant/releases/6.1/botSubscription", "fbinstant/releases/6.1/connectedPlayers", "fbinstant/releases/6.1/internalStates", "fbinstant/releases/6.1/logger", "fbinstant/releases/6.1/playerStats"], function(t, e, n, r, o, i, a, s, c, u, _, l, p, f, E, h, g, d) {
                    __p && __p(), t = {
                        getID: function() {
                            return g.logAPICall("player_getID"), h.getPlayerID()
                        },
                        getSignedPlayerInfoAsync: function(t) {
                            var e = "player_getSignedPlayerInfoAsync";
                            g.logBeginAsync(e);
                            var n = _.string().optional();
                            return n = _.validate(t, n).then(function() {
                                return p.getSignedPlayerInfoAsync(t)
                            }), g.logAsyncResult(n, e)
                        },
                        canSubscribeBotAsync: function() {
                            var t = "getPlayerCanSubscribeBotAsync";
                            g.logBeginAsync(t);
                            var e = f.canSubscribeBotAsync();
                            return g.logAsyncResult(e, t)
                        },
                        subscribeBotAsync: function() {
                            var t = "subscribeBotAsync";
                            g.logBeginAsync(t);
                            var e = f.subscribeBotAsync();
                            return g.logAsyncResult(e, t)
                        },
                        getName: function() {
                            return g.logAPICall("player_getName"), h.getGameState() !== s.PLAYING ? null : h.getPlayerName()
                        },
                        getPhoto: function() {
                            return g.logAPICall("player_getPhoto"), h.getGameState() !== s.PLAYING ? null : h.getPlayerPhoto()
                        },
                        getDataAsync: function(t) {
                            var e = "player_getDataAsync";
                            g.logBeginAsync(e);
                            var n = _.array().schemaType(_.string());
                            return n = _.validate(t, n).then(function() {
                                return h.getMessageSender().sendAsync(c.GET_PLAYER_DATA_ASYNC, {
                                    keys: t
                                })
                            }), g.logAsyncResult(n, e)
                        },
                        setDataAsync: function(t) {
                            __p && __p();
                            var e = "player_setDataAsync";
                            g.logBeginAsync(e);
                            var n = _.validate(t, _.object()).then(function(t) {
                                return function(t) {
                                    for (var e = ES("Object", "keys", !1, t), n = 0; n < e.length; n++) {
                                        var r = e[n];
                                        if ("function" == typeof(r = t[r])) return !0
                                    }
                                    return !1
                                }(t) || function(t) {
                                    try {
                                        return ES("JSON", "stringify", !1, t), !1
                                    } catch (t) {
                                        return !0
                                    }
                                }(t) ? (g.logReject(e, u.INVALID_PARAM), a.reject(new l({
                                    code: u.INVALID_PARAM,
                                    message: "Object is not serializable"
                                }))) : t
                            }).then(function(e) {
                                return h.getMessageSender().sendAsync(c.SET_PLAYER_DATA_ASYNC, {
                                    data: t
                                })
                            });
                            return g.logAsyncResult(n, e).then(function() {})
                        },
                        flushDataAsync: function() {
                            var t = "player_flushDataAsync";
                            g.logBeginAsync(t);
                            var e = h.getMessageSender().sendAsync(c.FLUSH_PLAYER_DATA_ASYNC, null);
                            return g.logAsyncResult(e, t).then(function() {})
                        },
                        getStatsAsync: function(t) {
                            var e = "player_getStatsAsync";
                            return g.logBeginAsync(e), t = d.getAsync(t), g.logAsyncResult(t, e)
                        },
                        setStatsAsync: function(t) {
                            var e = "player_setStatsAsync";
                            return g.logBeginAsync(e), t = d.setAsync(t), g.logAsyncResult(t, e).then(function() {})
                        },
                        incrementStatsAsync: function(t) {
                            var e = "player_incrementStatsAsync";
                            return g.logBeginAsync(e), t = d.incrementAsync(t), g.logAsyncResult(t, e)
                        },
                        getConnectedPlayersAsync: function() {
                            __p && __p();
                            var t = "player_getConnectedPlayers",
                                e = h.getConnectedPlayersPromise();
                            return e || (g.logBeginAsync(t), h.getGameState() !== s.PLAYING ? (g.logReject(t, u.INVALID_OPERATION), a.reject(new l({
                                code: u.INVALID_OPERATION,
                                message: "Can not perform this operation before game start."
                            }))) : (e = g.logAsyncResult(E.fetchAsync(), t).then(function(t) {
                                return new a(function(e, n) {
                                    h.getGameState() !== s.PLAYING ? (n = function n() {
                                        h.getGameStartEvent().off(n), e(t)
                                    }, h.getGameStartEvent().on(n)) : e(t)
                                })
                            }).catch(function(t) {
                                throw h.setConnectedPlayersPromise(null), t
                            }), h.setConnectedPlayersPromise(e), e))
                        }
                    }, o.exports = t
                }, null), __d("ES6Array", [], function(t, e, n, r, o, i) {
                    __p && __p(), t = {
                        from: function(t) {
                            if (__p && __p(), null == t) throw new TypeError("Object is null or undefined");
                            var e, n, r = arguments[1],
                                o = arguments[2],
                                i = this,
                                a = Object(t),
                                s = "function" == typeof Symbol && "function" == typeof Symbol ? Symbol.iterator : "@@iterator",
                                c = "function" == typeof r,
                                u = 0;
                            if ("function" == typeof a[s]) {
                                e = "function" == typeof i ? new i : [];
                                for (var _, l = a[s](); !(_ = l.next()).done;) n = _.value, c && (n = r.call(o, n, u)), e[u] = n, u += 1;
                                return e.length = u, e
                            }
                            var p = a.length;
                            for ((isNaN(p) || p < 0) && (p = 0), e = "function" == typeof i ? new i(p) : new Array(p); u < p;) n = a[u], c && (n = r.call(o, n, u)), e[u] = n, u += 1;
                            return e.length = u, e
                        }
                    }, o.exports = t
                }, null), __d("fbinstant/releases/6.1/supportedFunctions", ["ES6Array", "InstantGamesSDKFeatures", "InstantGamesSDKMessages", "fbinstant/common/supportedFeaturesManager", "fbinstant/common/supportedMessagesManager"], function(t, e, n, r, o, i, a, s, c, u, _) {
                    __p && __p();
                    var l = new Set(["getLocale", "getPlatform", "getSDKVersion", "getSupportedAPIs", "getEntryPointData", "payments.onReady", "player.getID", "player.getName", "player.getPhoto", "context.getID", "context.getType", "context.isSizeBetween", "logEvent", "onPause"]),
                        p = {
                            matchPlayerAsync: c.MATCH_PLAYER_ASYNC,
                            initializeAsync: c.INITIALIZE_ASYNC,
                            setLoadingProgress: c.ON_PROGRESS_LOAD,
                            setSessionData: c.SET_SESSION_DATA,
                            startGameAsync: c.ON_GAME_READY,
                            "player.flushDataAsync": c.FLUSH_PLAYER_DATA_ASYNC,
                            "player.getDataAsync": c.GET_PLAYER_DATA_ASYNC,
                            "player.setDataAsync": c.SET_PLAYER_DATA_ASYNC,
                            "player.subscribeBotAsync": c.SUBSCRIBE_BOT_ASYNC,
                            "player.getConnectedPlayersAsync": c.GET_CONNECTED_PLAYERS_ASYNC,
                            "player.getSignedPlayerInfoAsync": c.GET_SIGNED_PLAYER_INFO_ASYNC,
                            "context.switchAsync": c.CONTEXT_SWITCH_ASYNC,
                            "context.chooseAsync": c.CONTEXT_CHOOSE_ASYNC,
                            "context.createAsync": c.CONTEXT_CREATE_ASYNC,
                            "context.getPlayersAsync": c.CONTEXT_PLAYERS_FETCH_ASYNC,
                            getInterstitialAdAsync: c.GET_INTERSTITIAL_AD_ASYNC,
                            getRewardedVideoAsync: c.GET_REWARDED_VIDEO_ASYNC,
                            "payments.consumePurchaseAsync": c.PAYMENTS_CONSUME_PURCHASE_ASYNC,
                            "payments.getCatalogAsync": c.PAYMENTS_FETCH_CATALOG_ASYNC,
                            "payments.getPurchasesAsync": c.PAYMENTS_FETCH_PURCHASES_ASYNC,
                            "payments.purchaseAsync": c.PAYMENTS_PURCHASE_ASYNC,
                            shareAsync: c.SHARE_ASYNC,
                            switchGameAsync: c.GAME_SWITCH,
                            quit: c.QUIT,
                            canCreateShortcutAsync: c.CAN_CREATE_SHORTCUT_ASYNC,
                            createShortcutAsync: c.CREATE_SHORTCUT_ASYNC
                        },
                        f = new Set(["getEntryPointAsync", "getLeaderboardAsync", "checkCanPlayerMatchAsync", "player.canSubscribeBotAsync", "player.getStatsAsync", "player.setStatsAsync", "player.incrementStatsAsync"]),
                        E = {
                            updateAsync: function() {
                                return u.isSupported(s.FLEXIBLE)
                            }
                        };

                    function t() {
                        var t = function() {
                                var t = new Set;
                                for (var e in p) {
                                    var n = p[e];
                                    _.isSupported(n) && t.add(e)
                                }
                                return ES("Array", "from", !1, t)
                            }(),
                            e = _.isSupported(c.SEND_PASS_THROUGH_ASYNC) ? ES("Array", "from", !1, f) : [],
                            n = function() {
                                var t = new Set;
                                for (var e in E) {
                                    E[e]() && t.add(e)
                                }
                                return ES("Array", "from", !1, t)
                            }();
                        return ES("Array", "from", !1, l).concat(t).concat(e).concat(n)
                    }
                    e = {
                        getSupported: t
                    }, o.exports = e
                }, null), __d("fbinstant/releases/6.1", ["Promise", "InstantGameSavedHighlightSource", "InstantGamesGameState", "InstantGamesPassThroughRequestType", "InstantGamesSDKFeatures", "InstantGamesSDKMessages", "TimeSlice", "fbinstant/common/consoleLogger", "fbinstant/common/errorCode", "fbinstant/common/getUrlParam", "fbinstant/common/performanceTracker", "fbinstant/common/platform", "fbinstant/common/supportedFeaturesManager", "fbinstant/common/validator", "fbinstant/releases/6.1/ads", "fbinstant/releases/6.1/apiError", "fbinstant/releases/6.1/context", "fbinstant/releases/6.1/endGamePayload", "fbinstant/releases/6.1/heartbeat", "fbinstant/releases/6.1/internalStates", "fbinstant/releases/6.1/leaderboards", "fbinstant/releases/6.1/logger", "fbinstant/releases/6.1/messageConfig", "fbinstant/releases/6.1/messageReceiver", "fbinstant/releases/6.1/payments", "fbinstant/releases/6.1/player", "fbinstant/releases/6.1/supportedFunctions", "promiseDone"], function(t, e, n, r, o, i, a, s, c, u, _, l, p, f, E, h, g, d, A, S, y, m, T, I, b, N, v, O, C, R, P, w, D, L) {
                    __p && __p();
                    var M = "CUSTOM",
                        x = "LEADERBOARD";
                    t = {
                        getLocale: function() {
                            return O.logAPICall("getLocale"), N.getGameState() !== c.PLAYING && N.getApplySEVFix() ? "en_US" : N.getLocale()
                        },
                        getPlatform: function() {
                            return O.logAPICall("getPlatform"), N.getPlatform()
                        },
                        getSDKVersion: function() {
                            return O.logAPICall("getSDKVersion"), N.getSdkVersion()
                        },
                        initializeAsync: function() {
                            __p && __p();
                            var t = "initializeAsync";
                            if (N.isInitialized()) return a.reject(new m({
                                code: E.INVALID_OPERATION,
                                message: "Game has already been initialized."
                            }));
                            var e = this;
                            return new a(function(n, r) {
                                __p && __p(), O.logBeginAsync(t);
                                var o = N.getMessageSender();
                                o.initialize(C.getConfig()), o.send(l.ON_BEGIN_LOAD, 100), f.init(function(t) {
                                    o.send(l.ON_CONSOLE, t)
                                }), R.init(), R.registerMessageHandler(l.RESTART, N.getRestartEvent(), null), R.registerMessageHandler(l.RESOLVE_PROMISE, o.getResolvePromiseEvent(), null), R.registerMessageHandler(l.REJECT_PROMISE, o.getRejectPromiseEvent(), null), R.registerMessageHandler(l.PAUSE, N.getPauseEvent(), null), R.registerMessageHandler(l.ANALYTICS_LOG_EVENT, N.getAnalyticsLogEvent(), null), N.getGameStartEvent().on(function() {
                                    N.setGameState(c.PLAYING)
                                }), R.registerMessageHandler(l.GAME_START, N.getGameStartEvent(), null), R.registerMessageHandler(l.PAYMENTS_INITIALIZED, N.getPaymentsState().getPaymentsInitializedEvent(), null), e._populatePlatform();
                                var i = o.sendAsync(l.INITIALIZE_ASYNC, {
                                    sdkVersion: e.sdkVersion
                                });
                                L(O.logAsyncResult(i, t).then(function(t) {
                                    N.isInitialized() || N.initialize(t), N.getMessageSender().sendPassThroughAsync(u.QE_PARAM_NO_EXPOSURE_FETCH, {}).then(function(t) {
                                        N.setQEParams(t)
                                    }).catch(), n()
                                }).catch(function(t) {
                                    r(t)
                                }))
                            })
                        },
                        _populatePlatform: function() {
                            window.IsQuicksilverReactNativeIOS || window.webkit ? N.setPlatform(d.IOS) : window.IsQuicksilverReactNativeAndroid || window.QuicksilverAndroid ? N.setPlatform(d.ANDROID) : window.IsMobileWeb ? N.setPlatform(d.MOBILE_WEB) : N.setPlatform(d.WEB)
                        },
                        setLoadingProgress: function(t) {
                            if (t >= 0 && t <= 100 && t > N.getLoadingProgress()) N.getMessageSender().send(l.ON_PROGRESS_LOAD, t), N.setLoadingProgress(t);
                            else {
                                t < 0 || t > 100 || N.getLoadingProgress()
                            }
                        },
                        getSupportedAPIs: function() {
                            return O.logAPICall("getSupportedAPIs"), D.getSupported()
                        },
                        getEntryPointData: function() {
                            return O.logAPICall("getEntryPointData"), N.getGameState() !== c.PLAYING && N.getApplySEVFix() ? null : N.getEntryPointData()
                        },
                        getEntryPointAsync: function() {
                            __p && __p();
                            var t = "getEntryPointAsync";
                            if (O.logBeginAsync(t), N.getGameState() !== c.PLAYING) return O.logReject(t, E.INVALID_OPERATION), a.reject(new m({
                                code: E.INVALID_OPERATION,
                                message: "Can not perform this operation before game start."
                            }));
                            var e = N.getEntryPoint();
                            return null != e ? a.resolve(e) : (e = N.getMessageSender().sendPassThroughAsync(u.GET_ENTRY_POINT, {
                                source: N.getRawSource()
                            }), O.logAsyncResult(e, t).then(function(t) {
                                return N.setEntryPoint(t.entry_point), a.resolve(t.entry_point)
                            }))
                        },
                        setSessionData: function(t) {
                            O.logAPICall("setSessionData");
                            var e = t;
                            L(S.validate(e, S.object().maxSize(1e3)), function() {
                                N.getMessageSender().send(l.SET_SESSION_DATA, ES("JSON", "stringify", !1, e))
                            })
                        },
                        startGameAsync: function() {
                            return this._startGameAsyncImpl(!1)
                        },
                        _startGameAsyncImpl: function(t) {
                            __p && __p();
                            var e = "startGameAsync";
                            return new a(function(n, r) {
                                __p && __p();
                                var o = N.getAnalytics();
                                if (O.logBeginAsync(e), N.getGameState() === c.PLAYING) O.logResolve(e), n();
                                else {
                                    var i = N.getMessageSender();
                                    g.init(i), i.send(l.ON_GAME_READY), t || N.setLoadingProgress(100), i = function t(i) {
                                        if (__p && __p(), N.getGameStartEvent().off(t), N.setGameState(c.PLAYING), o.logActive(), N.getMessageSender().sendPassThroughAsync(u.APP_CUSTOM_EVENT, {}), i) {
                                            if (N.updateContext(i), i.playerName && N.setPlayerName(i.playerName), i.playerPhoto && N.setPlayerPhoto(i.playerPhoto), i.locale && N.setLocale(i.locale), i.entryPointData) try {
                                                N.setEntryPointData(ES("JSON", "parse", !1, i.entryPointData))
                                            } catch (t) {}
                                            i.entryPoint && (N.setRawSource(i.entryPoint), N.setEntryPoint(null))
                                        }
                                        if (!A.isSupported(_.FLEXIBLE)) return O.logReject(e, E.CLIENT_UNSUPPORTED_OPERATION), void r(new m({
                                            code: E.CLIENT_UNSUPPORTED_OPERATION,
                                            message: "Client does not support the flexible platform."
                                        }));
                                        O.logResolve(e), n()
                                    }, N.getGameStartEvent().on(i)
                                }
                                b.startHeartbeat()
                            })
                        },
                        player: w,
                        context: T,
                        payments: P,
                        shareAsync: function(t) {
                            __p && __p();
                            var e = "shareAsync",
                                n = S.object().keys({
                                    intent: S.string(),
                                    image: S.string(),
                                    text: S.string(),
                                    data: S.object().optional().maxSize(1e3)
                                });
                            return O.logBeginAsync(e), N.getGameState() !== c.PLAYING ? (O.logReject(e, E.INVALID_OPERATION), a.reject(new m({
                                code: E.INVALID_OPERATION,
                                message: "Can not perform this operation before game start."
                            }))) : (n = S.validate(t, n).then(function() {
                                var e = babelHelpers.extends({}, t);
                                return t.data && (e.data = ES("JSON", "stringify", !1, t.data)), N.getMessageSender().sendPassThroughAsync(u.SAVE_HIGHLIGHT, {
                                    source: s.CUSTOM_SHARE,
                                    text: t.text,
                                    image_base64: t.image,
                                    entry_point_data: t.data
                                }).catch(function() {}), N.getMessageSender().sendAsync(l.SHARE_ASYNC, e)
                            }), O.logAsyncResult(n, e).then(function() {}))
                        },
                        updateAsync: function(t) {
                            __p && __p();
                            var e = "updateAsync";
                            if (t.action === x) {
                                var n = t;
                                return O.logBeginAsync(e), n = v.sendUpdateAsync(n), O.logAsyncResult(n, e)
                            }
                            if (t.action === M) {
                                var r = t;
                                return new a(function(t, n) {
                                    __p && __p(), I.format(r).then(function(r) {
                                        __p && __p(), O.logBeginAsync(e), N.getMessageSender().send(l.ON_END_GAME, r), N.getRestartEvent().on(function(r) {
                                            if (r && r.error) return O.logReject(e), void n(new m({
                                                code: r.error.code,
                                                message: r.error.message
                                            }));
                                            r && r.contextType && N.updateContext(r), O.logResolve(e), t(), N.getRestartEvent().unbind()
                                        })
                                    }).catch(function(t) {
                                        n(t)
                                    })
                                })
                            }
                            return a.reject(new m({
                                code: E.INVALID_PARAM,
                                message: 'Invalid update action. Must be "CUSTOM" or "LEADERBOARD".'
                            }))
                        },
                        switchGameAsync: function(t, e) {
                            __p && __p();
                            var n = "switchGameAsync";
                            if (O.logBeginAsync(n), N.getGameState() !== c.PLAYING) return O.logReject(n, E.INVALID_OPERATION), a.reject(new m({
                                code: E.INVALID_OPERATION,
                                message: "Can not perform this operation before game start."
                            }));
                            var r = S.validate(t, S.string()).then(function() {
                                return S.validate(e, S.object().optional().maxSize(1e3))
                            }).then(function() {
                                return N.getMessageSender().sendPassThroughAsync(u.SWITCH_GAME, {
                                    app_id: t
                                })
                            }).then(function() {
                                var n = {
                                    app_id: t,
                                    payload: null != e ? ES("JSON", "stringify", !1, e) : null
                                };
                                return N.getMessageSender().sendAsync(l.GAME_SWITCH, n)
                            });
                            return O.logAsyncResult(r, n)
                        },
                        canCreateShortcutAsync: function() {
                            __p && __p();
                            var t = "canCreateShortcutAsync";
                            if (O.logBeginAsync(t), N.getGameState() !== c.PLAYING) return O.logReject(t, E.INVALID_OPERATION), a.reject(new m({
                                code: E.INVALID_OPERATION,
                                message: "Can not perform this operation before game start."
                            }));
                            var e = N.getMessageSender().sendAsync(l.CAN_CREATE_SHORTCUT_ASYNC, null);
                            return O.logAsyncResult(e, t).then(function(t) {
                                return t.canCreateShortcut
                            }).catch(function(t) {
                                return !1
                            })
                        },
                        createShortcutAsync: function() {
                            var t = "createShortcutAsync";
                            if (O.logBeginAsync(t), N.getGameState() !== c.PLAYING) return O.logReject(t, E.INVALID_OPERATION), a.reject(new m({
                                code: E.INVALID_OPERATION,
                                message: "Can not perform this operation before game start."
                            }));
                            var e = N.getMessageSender().sendAsync(l.CREATE_SHORTCUT_ASYNC, null);
                            return O.logAsyncResult(e, t)
                        },
                        quit: function() {
                            O.logAPICall("quit"), N.getMessageSender().send(l.QUIT, {}), b.stopHeartbeat()
                        },
                        logEvent: function(t, e, n) {
                            return (t = N.getAnalytics().logEvent(t, e, n)) ? new m({
                                code: t.code,
                                message: t.message
                            }) : null
                        },
                        onPause: function(t) {
                            O.logAPICall("onPause"), N.getPauseEvent().on(t)
                        },
                        getInterstitialAdAsync: function(t) {
                            var e = "getInterstitialAdAsync";
                            O.logBeginAsync(e);
                            var n = S.string();
                            return n = S.validate(t, n).then(function() {
                                return y.getInterstitialAdAsync(t)
                            }), O.logAsyncResult(n, e)
                        },
                        getRewardedVideoAsync: function(t) {
                            var e = "getRewardedVideoAsync";
                            O.logBeginAsync(e);
                            var n = S.string();
                            return n = S.validate(t, n).then(function() {
                                return y.getRewardedVideoAsync(t)
                            }), O.logAsyncResult(n, e)
                        },
                        matchPlayerAsync: function(t, e) {
                            __p && __p();
                            var n = "matchPlayerAsync",
                                r = N.getMatchPlayerPromise();
                            if (r) return r;
                            if (O.logBeginAsync(n), N.getGameState() !== c.PLAYING) return O.logReject(n, E.INVALID_OPERATION), a.reject(new m({
                                code: E.INVALID_OPERATION,
                                message: "Can not perform this operation before game start."
                            }));
                            var o = {};
                            return o.matchTag = t || null, o.switchContextWhenMatched = e || !1, r = /^[a-zA-Z0-9_]+$/, o.matchTag && -1 === o.matchTag.search(r) ? (O.logReject(n), a.reject(new m({
                                code: E.INVALID_PARAM,
                                message: "Match Tag must only include letters, numbers and underscores."
                            }))) : o.matchTag && o.matchTag.length > 100 ? (O.logReject(n), a.reject(new m({
                                code: E.INVALID_PARAM,
                                message: "Match Tag must be 100 characters or less."
                            }))) : (t = S.object().keys({
                                matchTag: S.string().optional(),
                                switchContextWhenMatched: S.boolean()
                            }), e = S.validate(o, t).then(function(t) {
                                return N.getMessageSender().sendPassThroughAsync(u.CAN_PLAYER_MATCH, {
                                    contextID: N.getContext().getID()
                                })
                            }).then(function(t) {
                                if (__p && __p(), !t.can_match) throw new m({
                                    code: E.INVALID_OPERATION,
                                    message: "The player is not currently eligible to match."
                                });
                                return o.dialogTitle = t.dialog_title, o.dialogTextLineOne = t.dialog_text_line_one, o.dialogTextLineTwo = t.dialog_text_line_two, o.dialogButtonText = t.dialog_button_text, o.bannerSearchText = t.banner_search_text, o.bannerRetryText = t.banner_retry_text, o.bannerMatchFoundText = t.banner_match_found_text, o.useV2 = t.use_v2 || !1, N.getMessageSender().sendAsync(l.MATCH_PLAYER_ASYNC, o)
                            }).then(function(t) {
                                N.updateContext(t), N.setMatchPlayerPromise(null)
                            }).catch(function(t) {
                                throw N.setMatchPlayerPromise(null), t
                            }), e = O.logAsyncResult(e, n), N.setMatchPlayerPromise(e), e)
                        },
                        checkCanPlayerMatchAsync: function() {
                            var t = "checkCanPlayerMatchAsync";
                            O.logBeginAsync(t);
                            var e = N.getMessageSender().sendPassThroughAsync(u.CAN_PLAYER_MATCH, {
                                contextID: N.getContext().getID()
                            }).then(function(t) {
                                return t.can_match
                            });
                            return O.logAsyncResult(e, t)
                        },
                        getLeaderboardAsync: function(t) {
                            var e = "getLeaderboardAsync";
                            O.logBeginAsync(e);
                            var n = S.string();
                            return n = S.validate(t, n).then(function() {
                                return v.getLeaderboardAsync(t)
                            }), O.logAsyncResult(n, e)
                        }
                    }, p.setLogging(!1, 0), o.exports = t
                }, null), __d("legacy:fbinstant.6.1.all", ["fbinstant/releases/6.1"], function(t, e, n, r, o, i) {
                    window.FBInstant = e("fbinstant/releases/6.1")
                }, 3)
            }
        }).call(global)
    }(window.inDapIF ? parent.window : window, window)
} catch (e) {
    (new Image).src = "https://www.facebook.com/common/scribe_endpoint.php?c=jssdk_error&m=" + encodeURIComponent('{"error":"LOAD", "extra": {"name":"' + e.name + '","line":"' + (e.lineNumber || e.line) + '","script":"' + (e.fileName || e.sourceURL || e.script) + '","stack":"' + (e.stackTrace || e.stack) + '","revision":"4447945","namespace":"FB","message":"' + e.message + '"}}')
}