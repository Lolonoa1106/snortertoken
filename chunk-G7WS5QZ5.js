import { a as jr, b as ti } from "./chunk-I34GCY7M.js";
import { f as Rr } from "./chunk-UUTKIRVD.js";
var Yr = Rr((bt) => {
  "use strict";
  var Qt = jr(),
    _t = ti(),
    Sr =
      typeof Symbol == "function" && typeof Symbol.for == "function"
        ? Symbol.for("nodejs.util.inspect.custom")
        : null;
  bt.Buffer = v;
  bt.SlowBuffer = oi;
  bt.INSPECT_MAX_BYTES = 50;
  var Ut = 2147483647;
  bt.kMaxLength = Ut;
  v.TYPED_ARRAY_SUPPORT = ri();
  !v.TYPED_ARRAY_SUPPORT &&
    typeof console < "u" &&
    typeof console.error == "function" &&
    console.error(
      "This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support."
    );
  function ri() {
    try {
      let o = new Uint8Array(1),
        i = {
          foo: function () {
            return 42;
          },
        };
      return (
        Object.setPrototypeOf(i, Uint8Array.prototype),
        Object.setPrototypeOf(o, i),
        o.foo() === 42
      );
    } catch {
      return !1;
    }
  }
  Object.defineProperty(v.prototype, "parent", {
    enumerable: !0,
    get: function () {
      if (v.isBuffer(this)) return this.buffer;
    },
  });
  Object.defineProperty(v.prototype, "offset", {
    enumerable: !0,
    get: function () {
      if (v.isBuffer(this)) return this.byteOffset;
    },
  });
  function wt(o) {
    if (o > Ut)
      throw new RangeError(
        'The value "' + o + '" is invalid for option "size"'
      );
    let i = new Uint8Array(o);
    return Object.setPrototypeOf(i, v.prototype), i;
  }
  function v(o, i, r) {
    if (typeof o == "number") {
      if (typeof i == "string")
        throw new TypeError(
          'The "string" argument must be of type string. Received type number'
        );
      return ir(o);
    }
    return Nr(o, i, r);
  }
  v.poolSize = 8192;
  function Nr(o, i, r) {
    if (typeof o == "string") return ei(o, i);
    if (ArrayBuffer.isView(o)) return ni(o);
    if (o == null)
      throw new TypeError(
        "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " +
          typeof o
      );
    if (
      vt(o, ArrayBuffer) ||
      (o && vt(o.buffer, ArrayBuffer)) ||
      (typeof SharedArrayBuffer < "u" &&
        (vt(o, SharedArrayBuffer) || (o && vt(o.buffer, SharedArrayBuffer))))
    )
      return tr(o, i, r);
    if (typeof o == "number")
      throw new TypeError(
        'The "value" argument must not be of type number. Received type number'
      );
    let u = o.valueOf && o.valueOf();
    if (u != null && u !== o) return v.from(u, i, r);
    let h = hi(o);
    if (h) return h;
    if (
      typeof Symbol < "u" &&
      Symbol.toPrimitive != null &&
      typeof o[Symbol.toPrimitive] == "function"
    )
      return v.from(o[Symbol.toPrimitive]("string"), i, r);
    throw new TypeError(
      "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " +
        typeof o
    );
  }
  v.from = function (o, i, r) {
    return Nr(o, i, r);
  };
  Object.setPrototypeOf(v.prototype, Uint8Array.prototype);
  Object.setPrototypeOf(v, Uint8Array);
  function Cr(o) {
    if (typeof o != "number")
      throw new TypeError('"size" argument must be of type number');
    if (o < 0)
      throw new RangeError(
        'The value "' + o + '" is invalid for option "size"'
      );
  }
  function ii(o, i, r) {
    return (
      Cr(o),
      o <= 0
        ? wt(o)
        : i !== void 0
        ? typeof r == "string"
          ? wt(o).fill(i, r)
          : wt(o).fill(i)
        : wt(o)
    );
  }
  v.alloc = function (o, i, r) {
    return ii(o, i, r);
  };
  function ir(o) {
    return Cr(o), wt(o < 0 ? 0 : er(o) | 0);
  }
  v.allocUnsafe = function (o) {
    return ir(o);
  };
  v.allocUnsafeSlow = function (o) {
    return ir(o);
  };
  function ei(o, i) {
    if (((typeof i != "string" || i === "") && (i = "utf8"), !v.isEncoding(i)))
      throw new TypeError("Unknown encoding: " + i);
    let r = qr(o, i) | 0,
      u = wt(r),
      h = u.write(o, i);
    return h !== r && (u = u.slice(0, h)), u;
  }
  function jt(o) {
    let i = o.length < 0 ? 0 : er(o.length) | 0,
      r = wt(i);
    for (let u = 0; u < i; u += 1) r[u] = o[u] & 255;
    return r;
  }
  function ni(o) {
    if (vt(o, Uint8Array)) {
      let i = new Uint8Array(o);
      return tr(i.buffer, i.byteOffset, i.byteLength);
    }
    return jt(o);
  }
  function tr(o, i, r) {
    if (i < 0 || o.byteLength < i)
      throw new RangeError('"offset" is outside of buffer bounds');
    if (o.byteLength < i + (r || 0))
      throw new RangeError('"length" is outside of buffer bounds');
    let u;
    return (
      i === void 0 && r === void 0
        ? (u = new Uint8Array(o))
        : r === void 0
        ? (u = new Uint8Array(o, i))
        : (u = new Uint8Array(o, i, r)),
      Object.setPrototypeOf(u, v.prototype),
      u
    );
  }
  function hi(o) {
    if (v.isBuffer(o)) {
      let i = er(o.length) | 0,
        r = wt(i);
      return r.length === 0 || o.copy(r, 0, 0, i), r;
    }
    if (o.length !== void 0)
      return typeof o.length != "number" || hr(o.length) ? wt(0) : jt(o);
    if (o.type === "Buffer" && Array.isArray(o.data)) return jt(o.data);
  }
  function er(o) {
    if (o >= Ut)
      throw new RangeError(
        "Attempt to allocate Buffer larger than maximum size: 0x" +
          Ut.toString(16) +
          " bytes"
      );
    return o | 0;
  }
  function oi(o) {
    return +o != o && (o = 0), v.alloc(+o);
  }
  v.isBuffer = function (i) {
    return i != null && i._isBuffer === !0 && i !== v.prototype;
  };
  v.compare = function (i, r) {
    if (
      (vt(i, Uint8Array) && (i = v.from(i, i.offset, i.byteLength)),
      vt(r, Uint8Array) && (r = v.from(r, r.offset, r.byteLength)),
      !v.isBuffer(i) || !v.isBuffer(r))
    )
      throw new TypeError(
        'The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array'
      );
    if (i === r) return 0;
    let u = i.length,
      h = r.length;
    for (let g = 0, w = Math.min(u, h); g < w; ++g)
      if (i[g] !== r[g]) {
        (u = i[g]), (h = r[g]);
        break;
      }
    return u < h ? -1 : h < u ? 1 : 0;
  };
  v.isEncoding = function (i) {
    switch (String(i).toLowerCase()) {
      case "hex":
      case "utf8":
      case "utf-8":
      case "ascii":
      case "latin1":
      case "binary":
      case "base64":
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return !0;
      default:
        return !1;
    }
  };
  v.concat = function (i, r) {
    if (!Array.isArray(i))
      throw new TypeError('"list" argument must be an Array of Buffers');
    if (i.length === 0) return v.alloc(0);
    let u;
    if (r === void 0) for (r = 0, u = 0; u < i.length; ++u) r += i[u].length;
    let h = v.allocUnsafe(r),
      g = 0;
    for (u = 0; u < i.length; ++u) {
      let w = i[u];
      if (vt(w, Uint8Array))
        g + w.length > h.length
          ? (v.isBuffer(w) || (w = v.from(w)), w.copy(h, g))
          : Uint8Array.prototype.set.call(h, w, g);
      else if (v.isBuffer(w)) w.copy(h, g);
      else throw new TypeError('"list" argument must be an Array of Buffers');
      g += w.length;
    }
    return h;
  };
  function qr(o, i) {
    if (v.isBuffer(o)) return o.length;
    if (ArrayBuffer.isView(o) || vt(o, ArrayBuffer)) return o.byteLength;
    if (typeof o != "string")
      throw new TypeError(
        'The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' +
          typeof o
      );
    let r = o.length,
      u = arguments.length > 2 && arguments[2] === !0;
    if (!u && r === 0) return 0;
    let h = !1;
    for (;;)
      switch (i) {
        case "ascii":
        case "latin1":
        case "binary":
          return r;
        case "utf8":
        case "utf-8":
          return rr(o).length;
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return r * 2;
        case "hex":
          return r >>> 1;
        case "base64":
          return Wr(o).length;
        default:
          if (h) return u ? -1 : rr(o).length;
          (i = ("" + i).toLowerCase()), (h = !0);
      }
  }
  v.byteLength = qr;
  function fi(o, i, r) {
    let u = !1;
    if (
      ((i === void 0 || i < 0) && (i = 0),
      i > this.length ||
        ((r === void 0 || r > this.length) && (r = this.length), r <= 0) ||
        ((r >>>= 0), (i >>>= 0), r <= i))
    )
      return "";
    for (o || (o = "utf8"); ; )
      switch (o) {
        case "hex":
          return vi(this, i, r);
        case "utf8":
        case "utf-8":
          return Pr(this, i, r);
        case "ascii":
          return mi(this, i, r);
        case "latin1":
        case "binary":
          return gi(this, i, r);
        case "base64":
          return ci(this, i, r);
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return wi(this, i, r);
        default:
          if (u) throw new TypeError("Unknown encoding: " + o);
          (o = (o + "").toLowerCase()), (u = !0);
      }
  }
  v.prototype._isBuffer = !0;
  function Bt(o, i, r) {
    let u = o[i];
    (o[i] = o[r]), (o[r] = u);
  }
  v.prototype.swap16 = function () {
    let i = this.length;
    if (i % 2 !== 0)
      throw new RangeError("Buffer size must be a multiple of 16-bits");
    for (let r = 0; r < i; r += 2) Bt(this, r, r + 1);
    return this;
  };
  v.prototype.swap32 = function () {
    let i = this.length;
    if (i % 4 !== 0)
      throw new RangeError("Buffer size must be a multiple of 32-bits");
    for (let r = 0; r < i; r += 4) Bt(this, r, r + 3), Bt(this, r + 1, r + 2);
    return this;
  };
  v.prototype.swap64 = function () {
    let i = this.length;
    if (i % 8 !== 0)
      throw new RangeError("Buffer size must be a multiple of 64-bits");
    for (let r = 0; r < i; r += 8)
      Bt(this, r, r + 7),
        Bt(this, r + 1, r + 6),
        Bt(this, r + 2, r + 5),
        Bt(this, r + 3, r + 4);
    return this;
  };
  v.prototype.toString = function () {
    let i = this.length;
    return i === 0
      ? ""
      : arguments.length === 0
      ? Pr(this, 0, i)
      : fi.apply(this, arguments);
  };
  v.prototype.toLocaleString = v.prototype.toString;
  v.prototype.equals = function (i) {
    if (!v.isBuffer(i)) throw new TypeError("Argument must be a Buffer");
    return this === i ? !0 : v.compare(this, i) === 0;
  };
  v.prototype.inspect = function () {
    let i = "",
      r = bt.INSPECT_MAX_BYTES;
    return (
      (i = this.toString("hex", 0, r)
        .replace(/(.{2})/g, "$1 ")
        .trim()),
      this.length > r && (i += " ... "),
      "<Buffer " + i + ">"
    );
  };
  Sr && (v.prototype[Sr] = v.prototype.inspect);
  v.prototype.compare = function (i, r, u, h, g) {
    if (
      (vt(i, Uint8Array) && (i = v.from(i, i.offset, i.byteLength)),
      !v.isBuffer(i))
    )
      throw new TypeError(
        'The "target" argument must be one of type Buffer or Uint8Array. Received type ' +
          typeof i
      );
    if (
      (r === void 0 && (r = 0),
      u === void 0 && (u = i ? i.length : 0),
      h === void 0 && (h = 0),
      g === void 0 && (g = this.length),
      r < 0 || u > i.length || h < 0 || g > this.length)
    )
      throw new RangeError("out of range index");
    if (h >= g && r >= u) return 0;
    if (h >= g) return -1;
    if (r >= u) return 1;
    if (((r >>>= 0), (u >>>= 0), (h >>>= 0), (g >>>= 0), this === i)) return 0;
    let w = g - h,
      B = u - r,
      R = Math.min(w, B),
      b = this.slice(h, g),
      A = i.slice(r, u);
    for (let _ = 0; _ < R; ++_)
      if (b[_] !== A[_]) {
        (w = b[_]), (B = A[_]);
        break;
      }
    return w < B ? -1 : B < w ? 1 : 0;
  };
  function Dr(o, i, r, u, h) {
    if (o.length === 0) return -1;
    if (
      (typeof r == "string"
        ? ((u = r), (r = 0))
        : r > 2147483647
        ? (r = 2147483647)
        : r < -2147483648 && (r = -2147483648),
      (r = +r),
      hr(r) && (r = h ? 0 : o.length - 1),
      r < 0 && (r = o.length + r),
      r >= o.length)
    ) {
      if (h) return -1;
      r = o.length - 1;
    } else if (r < 0)
      if (h) r = 0;
      else return -1;
    if ((typeof i == "string" && (i = v.from(i, u)), v.isBuffer(i)))
      return i.length === 0 ? -1 : Tr(o, i, r, u, h);
    if (typeof i == "number")
      return (
        (i = i & 255),
        typeof Uint8Array.prototype.indexOf == "function"
          ? h
            ? Uint8Array.prototype.indexOf.call(o, i, r)
            : Uint8Array.prototype.lastIndexOf.call(o, i, r)
          : Tr(o, [i], r, u, h)
      );
    throw new TypeError("val must be string, number or Buffer");
  }
  function Tr(o, i, r, u, h) {
    let g = 1,
      w = o.length,
      B = i.length;
    if (
      u !== void 0 &&
      ((u = String(u).toLowerCase()),
      u === "ucs2" || u === "ucs-2" || u === "utf16le" || u === "utf-16le")
    ) {
      if (o.length < 2 || i.length < 2) return -1;
      (g = 2), (w /= 2), (B /= 2), (r /= 2);
    }
    function R(A, _) {
      return g === 1 ? A[_] : A.readUInt16BE(_ * g);
    }
    let b;
    if (h) {
      let A = -1;
      for (b = r; b < w; b++)
        if (R(o, b) === R(i, A === -1 ? 0 : b - A)) {
          if ((A === -1 && (A = b), b - A + 1 === B)) return A * g;
        } else A !== -1 && (b -= b - A), (A = -1);
    } else
      for (r + B > w && (r = w - B), b = r; b >= 0; b--) {
        let A = !0;
        for (let _ = 0; _ < B; _++)
          if (R(o, b + _) !== R(i, _)) {
            A = !1;
            break;
          }
        if (A) return b;
      }
    return -1;
  }
  v.prototype.includes = function (i, r, u) {
    return this.indexOf(i, r, u) !== -1;
  };
  v.prototype.indexOf = function (i, r, u) {
    return Dr(this, i, r, u, !0);
  };
  v.prototype.lastIndexOf = function (i, r, u) {
    return Dr(this, i, r, u, !1);
  };
  function si(o, i, r, u) {
    r = Number(r) || 0;
    let h = o.length - r;
    u ? ((u = Number(u)), u > h && (u = h)) : (u = h);
    let g = i.length;
    u > g / 2 && (u = g / 2);
    let w;
    for (w = 0; w < u; ++w) {
      let B = parseInt(i.substr(w * 2, 2), 16);
      if (hr(B)) return w;
      o[r + w] = B;
    }
    return w;
  }
  function ui(o, i, r, u) {
    return Rt(rr(i, o.length - r), o, r, u);
  }
  function ai(o, i, r, u) {
    return Rt(Bi(i), o, r, u);
  }
  function li(o, i, r, u) {
    return Rt(Wr(i), o, r, u);
  }
  function pi(o, i, r, u) {
    return Rt(Ei(i, o.length - r), o, r, u);
  }
  v.prototype.write = function (i, r, u, h) {
    if (r === void 0) (h = "utf8"), (u = this.length), (r = 0);
    else if (u === void 0 && typeof r == "string")
      (h = r), (u = this.length), (r = 0);
    else if (isFinite(r))
      (r = r >>> 0),
        isFinite(u)
          ? ((u = u >>> 0), h === void 0 && (h = "utf8"))
          : ((h = u), (u = void 0));
    else
      throw new Error(
        "Buffer.write(string, encoding, offset[, length]) is no longer supported"
      );
    let g = this.length - r;
    if (
      ((u === void 0 || u > g) && (u = g),
      (i.length > 0 && (u < 0 || r < 0)) || r > this.length)
    )
      throw new RangeError("Attempt to write outside buffer bounds");
    h || (h = "utf8");
    let w = !1;
    for (;;)
      switch (h) {
        case "hex":
          return si(this, i, r, u);
        case "utf8":
        case "utf-8":
          return ui(this, i, r, u);
        case "ascii":
        case "latin1":
        case "binary":
          return ai(this, i, r, u);
        case "base64":
          return li(this, i, r, u);
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return pi(this, i, r, u);
        default:
          if (w) throw new TypeError("Unknown encoding: " + h);
          (h = ("" + h).toLowerCase()), (w = !0);
      }
  };
  v.prototype.toJSON = function () {
    return {
      type: "Buffer",
      data: Array.prototype.slice.call(this._arr || this, 0),
    };
  };
  function ci(o, i, r) {
    return i === 0 && r === o.length
      ? Qt.fromByteArray(o)
      : Qt.fromByteArray(o.slice(i, r));
  }
  function Pr(o, i, r) {
    r = Math.min(o.length, r);
    let u = [],
      h = i;
    for (; h < r; ) {
      let g = o[h],
        w = null,
        B = g > 239 ? 4 : g > 223 ? 3 : g > 191 ? 2 : 1;
      if (h + B <= r) {
        let R, b, A, _;
        switch (B) {
          case 1:
            g < 128 && (w = g);
            break;
          case 2:
            (R = o[h + 1]),
              (R & 192) === 128 &&
                ((_ = ((g & 31) << 6) | (R & 63)), _ > 127 && (w = _));
            break;
          case 3:
            (R = o[h + 1]),
              (b = o[h + 2]),
              (R & 192) === 128 &&
                (b & 192) === 128 &&
                ((_ = ((g & 15) << 12) | ((R & 63) << 6) | (b & 63)),
                _ > 2047 && (_ < 55296 || _ > 57343) && (w = _));
            break;
          case 4:
            (R = o[h + 1]),
              (b = o[h + 2]),
              (A = o[h + 3]),
              (R & 192) === 128 &&
                (b & 192) === 128 &&
                (A & 192) === 128 &&
                ((_ =
                  ((g & 15) << 18) |
                  ((R & 63) << 12) |
                  ((b & 63) << 6) |
                  (A & 63)),
                _ > 65535 && _ < 1114112 && (w = _));
        }
      }
      w === null
        ? ((w = 65533), (B = 1))
        : w > 65535 &&
          ((w -= 65536),
          u.push(((w >>> 10) & 1023) | 55296),
          (w = 56320 | (w & 1023))),
        u.push(w),
        (h += B);
    }
    return di(u);
  }
  var kr = 4096;
  function di(o) {
    let i = o.length;
    if (i <= kr) return String.fromCharCode.apply(String, o);
    let r = "",
      u = 0;
    for (; u < i; )
      r += String.fromCharCode.apply(String, o.slice(u, (u += kr)));
    return r;
  }
  function mi(o, i, r) {
    let u = "";
    r = Math.min(o.length, r);
    for (let h = i; h < r; ++h) u += String.fromCharCode(o[h] & 127);
    return u;
  }
  function gi(o, i, r) {
    let u = "";
    r = Math.min(o.length, r);
    for (let h = i; h < r; ++h) u += String.fromCharCode(o[h]);
    return u;
  }
  function vi(o, i, r) {
    let u = o.length;
    (!i || i < 0) && (i = 0), (!r || r < 0 || r > u) && (r = u);
    let h = "";
    for (let g = i; g < r; ++g) h += _i[o[g]];
    return h;
  }
  function wi(o, i, r) {
    let u = o.slice(i, r),
      h = "";
    for (let g = 0; g < u.length - 1; g += 2)
      h += String.fromCharCode(u[g] + u[g + 1] * 256);
    return h;
  }
  v.prototype.slice = function (i, r) {
    let u = this.length;
    (i = ~~i),
      (r = r === void 0 ? u : ~~r),
      i < 0 ? ((i += u), i < 0 && (i = 0)) : i > u && (i = u),
      r < 0 ? ((r += u), r < 0 && (r = 0)) : r > u && (r = u),
      r < i && (r = i);
    let h = this.subarray(i, r);
    return Object.setPrototypeOf(h, v.prototype), h;
  };
  function ct(o, i, r) {
    if (o % 1 !== 0 || o < 0) throw new RangeError("offset is not uint");
    if (o + i > r)
      throw new RangeError("Trying to access beyond buffer length");
  }
  v.prototype.readUintLE = v.prototype.readUIntLE = function (i, r, u) {
    (i = i >>> 0), (r = r >>> 0), u || ct(i, r, this.length);
    let h = this[i],
      g = 1,
      w = 0;
    for (; ++w < r && (g *= 256); ) h += this[i + w] * g;
    return h;
  };
  v.prototype.readUintBE = v.prototype.readUIntBE = function (i, r, u) {
    (i = i >>> 0), (r = r >>> 0), u || ct(i, r, this.length);
    let h = this[i + --r],
      g = 1;
    for (; r > 0 && (g *= 256); ) h += this[i + --r] * g;
    return h;
  };
  v.prototype.readUint8 = v.prototype.readUInt8 = function (i, r) {
    return (i = i >>> 0), r || ct(i, 1, this.length), this[i];
  };
  v.prototype.readUint16LE = v.prototype.readUInt16LE = function (i, r) {
    return (
      (i = i >>> 0), r || ct(i, 2, this.length), this[i] | (this[i + 1] << 8)
    );
  };
  v.prototype.readUint16BE = v.prototype.readUInt16BE = function (i, r) {
    return (
      (i = i >>> 0), r || ct(i, 2, this.length), (this[i] << 8) | this[i + 1]
    );
  };
  v.prototype.readUint32LE = v.prototype.readUInt32LE = function (i, r) {
    return (
      (i = i >>> 0),
      r || ct(i, 4, this.length),
      (this[i] | (this[i + 1] << 8) | (this[i + 2] << 16)) +
        this[i + 3] * 16777216
    );
  };
  v.prototype.readUint32BE = v.prototype.readUInt32BE = function (i, r) {
    return (
      (i = i >>> 0),
      r || ct(i, 4, this.length),
      this[i] * 16777216 +
        ((this[i + 1] << 16) | (this[i + 2] << 8) | this[i + 3])
    );
  };
  v.prototype.readBigUInt64LE = Mt(function (i) {
    (i = i >>> 0), It(i, "offset");
    let r = this[i],
      u = this[i + 7];
    (r === void 0 || u === void 0) && At(i, this.length - 8);
    let h = r + this[++i] * 2 ** 8 + this[++i] * 2 ** 16 + this[++i] * 2 ** 24,
      g = this[++i] + this[++i] * 2 ** 8 + this[++i] * 2 ** 16 + u * 2 ** 24;
    return BigInt(h) + (BigInt(g) << BigInt(32));
  });
  v.prototype.readBigUInt64BE = Mt(function (i) {
    (i = i >>> 0), It(i, "offset");
    let r = this[i],
      u = this[i + 7];
    (r === void 0 || u === void 0) && At(i, this.length - 8);
    let h = r * 2 ** 24 + this[++i] * 2 ** 16 + this[++i] * 2 ** 8 + this[++i],
      g = this[++i] * 2 ** 24 + this[++i] * 2 ** 16 + this[++i] * 2 ** 8 + u;
    return (BigInt(h) << BigInt(32)) + BigInt(g);
  });
  v.prototype.readIntLE = function (i, r, u) {
    (i = i >>> 0), (r = r >>> 0), u || ct(i, r, this.length);
    let h = this[i],
      g = 1,
      w = 0;
    for (; ++w < r && (g *= 256); ) h += this[i + w] * g;
    return (g *= 128), h >= g && (h -= Math.pow(2, 8 * r)), h;
  };
  v.prototype.readIntBE = function (i, r, u) {
    (i = i >>> 0), (r = r >>> 0), u || ct(i, r, this.length);
    let h = r,
      g = 1,
      w = this[i + --h];
    for (; h > 0 && (g *= 256); ) w += this[i + --h] * g;
    return (g *= 128), w >= g && (w -= Math.pow(2, 8 * r)), w;
  };
  v.prototype.readInt8 = function (i, r) {
    return (
      (i = i >>> 0),
      r || ct(i, 1, this.length),
      this[i] & 128 ? (255 - this[i] + 1) * -1 : this[i]
    );
  };
  v.prototype.readInt16LE = function (i, r) {
    (i = i >>> 0), r || ct(i, 2, this.length);
    let u = this[i] | (this[i + 1] << 8);
    return u & 32768 ? u | 4294901760 : u;
  };
  v.prototype.readInt16BE = function (i, r) {
    (i = i >>> 0), r || ct(i, 2, this.length);
    let u = this[i + 1] | (this[i] << 8);
    return u & 32768 ? u | 4294901760 : u;
  };
  v.prototype.readInt32LE = function (i, r) {
    return (
      (i = i >>> 0),
      r || ct(i, 4, this.length),
      this[i] | (this[i + 1] << 8) | (this[i + 2] << 16) | (this[i + 3] << 24)
    );
  };
  v.prototype.readInt32BE = function (i, r) {
    return (
      (i = i >>> 0),
      r || ct(i, 4, this.length),
      (this[i] << 24) | (this[i + 1] << 16) | (this[i + 2] << 8) | this[i + 3]
    );
  };
  v.prototype.readBigInt64LE = Mt(function (i) {
    (i = i >>> 0), It(i, "offset");
    let r = this[i],
      u = this[i + 7];
    (r === void 0 || u === void 0) && At(i, this.length - 8);
    let h =
      this[i + 4] + this[i + 5] * 2 ** 8 + this[i + 6] * 2 ** 16 + (u << 24);
    return (
      (BigInt(h) << BigInt(32)) +
      BigInt(r + this[++i] * 2 ** 8 + this[++i] * 2 ** 16 + this[++i] * 2 ** 24)
    );
  });
  v.prototype.readBigInt64BE = Mt(function (i) {
    (i = i >>> 0), It(i, "offset");
    let r = this[i],
      u = this[i + 7];
    (r === void 0 || u === void 0) && At(i, this.length - 8);
    let h = (r << 24) + this[++i] * 2 ** 16 + this[++i] * 2 ** 8 + this[++i];
    return (
      (BigInt(h) << BigInt(32)) +
      BigInt(this[++i] * 2 ** 24 + this[++i] * 2 ** 16 + this[++i] * 2 ** 8 + u)
    );
  });
  v.prototype.readFloatLE = function (i, r) {
    return (
      (i = i >>> 0), r || ct(i, 4, this.length), _t.read(this, i, !0, 23, 4)
    );
  };
  v.prototype.readFloatBE = function (i, r) {
    return (
      (i = i >>> 0), r || ct(i, 4, this.length), _t.read(this, i, !1, 23, 4)
    );
  };
  v.prototype.readDoubleLE = function (i, r) {
    return (
      (i = i >>> 0), r || ct(i, 8, this.length), _t.read(this, i, !0, 52, 8)
    );
  };
  v.prototype.readDoubleBE = function (i, r) {
    return (
      (i = i >>> 0), r || ct(i, 8, this.length), _t.read(this, i, !1, 52, 8)
    );
  };
  function dt(o, i, r, u, h, g) {
    if (!v.isBuffer(o))
      throw new TypeError('"buffer" argument must be a Buffer instance');
    if (i > h || i < g)
      throw new RangeError('"value" argument is out of bounds');
    if (r + u > o.length) throw new RangeError("Index out of range");
  }
  v.prototype.writeUintLE = v.prototype.writeUIntLE = function (i, r, u, h) {
    if (((i = +i), (r = r >>> 0), (u = u >>> 0), !h)) {
      let B = Math.pow(2, 8 * u) - 1;
      dt(this, i, r, u, B, 0);
    }
    let g = 1,
      w = 0;
    for (this[r] = i & 255; ++w < u && (g *= 256); )
      this[r + w] = (i / g) & 255;
    return r + u;
  };
  v.prototype.writeUintBE = v.prototype.writeUIntBE = function (i, r, u, h) {
    if (((i = +i), (r = r >>> 0), (u = u >>> 0), !h)) {
      let B = Math.pow(2, 8 * u) - 1;
      dt(this, i, r, u, B, 0);
    }
    let g = u - 1,
      w = 1;
    for (this[r + g] = i & 255; --g >= 0 && (w *= 256); )
      this[r + g] = (i / w) & 255;
    return r + u;
  };
  v.prototype.writeUint8 = v.prototype.writeUInt8 = function (i, r, u) {
    return (
      (i = +i),
      (r = r >>> 0),
      u || dt(this, i, r, 1, 255, 0),
      (this[r] = i & 255),
      r + 1
    );
  };
  v.prototype.writeUint16LE = v.prototype.writeUInt16LE = function (i, r, u) {
    return (
      (i = +i),
      (r = r >>> 0),
      u || dt(this, i, r, 2, 65535, 0),
      (this[r] = i & 255),
      (this[r + 1] = i >>> 8),
      r + 2
    );
  };
  v.prototype.writeUint16BE = v.prototype.writeUInt16BE = function (i, r, u) {
    return (
      (i = +i),
      (r = r >>> 0),
      u || dt(this, i, r, 2, 65535, 0),
      (this[r] = i >>> 8),
      (this[r + 1] = i & 255),
      r + 2
    );
  };
  v.prototype.writeUint32LE = v.prototype.writeUInt32LE = function (i, r, u) {
    return (
      (i = +i),
      (r = r >>> 0),
      u || dt(this, i, r, 4, 4294967295, 0),
      (this[r + 3] = i >>> 24),
      (this[r + 2] = i >>> 16),
      (this[r + 1] = i >>> 8),
      (this[r] = i & 255),
      r + 4
    );
  };
  v.prototype.writeUint32BE = v.prototype.writeUInt32BE = function (i, r, u) {
    return (
      (i = +i),
      (r = r >>> 0),
      u || dt(this, i, r, 4, 4294967295, 0),
      (this[r] = i >>> 24),
      (this[r + 1] = i >>> 16),
      (this[r + 2] = i >>> 8),
      (this[r + 3] = i & 255),
      r + 4
    );
  };
  function $r(o, i, r, u, h) {
    Kr(i, u, h, o, r, 7);
    let g = Number(i & BigInt(4294967295));
    (o[r++] = g),
      (g = g >> 8),
      (o[r++] = g),
      (g = g >> 8),
      (o[r++] = g),
      (g = g >> 8),
      (o[r++] = g);
    let w = Number((i >> BigInt(32)) & BigInt(4294967295));
    return (
      (o[r++] = w),
      (w = w >> 8),
      (o[r++] = w),
      (w = w >> 8),
      (o[r++] = w),
      (w = w >> 8),
      (o[r++] = w),
      r
    );
  }
  function Or(o, i, r, u, h) {
    Kr(i, u, h, o, r, 7);
    let g = Number(i & BigInt(4294967295));
    (o[r + 7] = g),
      (g = g >> 8),
      (o[r + 6] = g),
      (g = g >> 8),
      (o[r + 5] = g),
      (g = g >> 8),
      (o[r + 4] = g);
    let w = Number((i >> BigInt(32)) & BigInt(4294967295));
    return (
      (o[r + 3] = w),
      (w = w >> 8),
      (o[r + 2] = w),
      (w = w >> 8),
      (o[r + 1] = w),
      (w = w >> 8),
      (o[r] = w),
      r + 8
    );
  }
  v.prototype.writeBigUInt64LE = Mt(function (i, r = 0) {
    return $r(this, i, r, BigInt(0), BigInt("0xffffffffffffffff"));
  });
  v.prototype.writeBigUInt64BE = Mt(function (i, r = 0) {
    return Or(this, i, r, BigInt(0), BigInt("0xffffffffffffffff"));
  });
  v.prototype.writeIntLE = function (i, r, u, h) {
    if (((i = +i), (r = r >>> 0), !h)) {
      let R = Math.pow(2, 8 * u - 1);
      dt(this, i, r, u, R - 1, -R);
    }
    let g = 0,
      w = 1,
      B = 0;
    for (this[r] = i & 255; ++g < u && (w *= 256); )
      i < 0 && B === 0 && this[r + g - 1] !== 0 && (B = 1),
        (this[r + g] = (((i / w) >> 0) - B) & 255);
    return r + u;
  };
  v.prototype.writeIntBE = function (i, r, u, h) {
    if (((i = +i), (r = r >>> 0), !h)) {
      let R = Math.pow(2, 8 * u - 1);
      dt(this, i, r, u, R - 1, -R);
    }
    let g = u - 1,
      w = 1,
      B = 0;
    for (this[r + g] = i & 255; --g >= 0 && (w *= 256); )
      i < 0 && B === 0 && this[r + g + 1] !== 0 && (B = 1),
        (this[r + g] = (((i / w) >> 0) - B) & 255);
    return r + u;
  };
  v.prototype.writeInt8 = function (i, r, u) {
    return (
      (i = +i),
      (r = r >>> 0),
      u || dt(this, i, r, 1, 127, -128),
      i < 0 && (i = 255 + i + 1),
      (this[r] = i & 255),
      r + 1
    );
  };
  v.prototype.writeInt16LE = function (i, r, u) {
    return (
      (i = +i),
      (r = r >>> 0),
      u || dt(this, i, r, 2, 32767, -32768),
      (this[r] = i & 255),
      (this[r + 1] = i >>> 8),
      r + 2
    );
  };
  v.prototype.writeInt16BE = function (i, r, u) {
    return (
      (i = +i),
      (r = r >>> 0),
      u || dt(this, i, r, 2, 32767, -32768),
      (this[r] = i >>> 8),
      (this[r + 1] = i & 255),
      r + 2
    );
  };
  v.prototype.writeInt32LE = function (i, r, u) {
    return (
      (i = +i),
      (r = r >>> 0),
      u || dt(this, i, r, 4, 2147483647, -2147483648),
      (this[r] = i & 255),
      (this[r + 1] = i >>> 8),
      (this[r + 2] = i >>> 16),
      (this[r + 3] = i >>> 24),
      r + 4
    );
  };
  v.prototype.writeInt32BE = function (i, r, u) {
    return (
      (i = +i),
      (r = r >>> 0),
      u || dt(this, i, r, 4, 2147483647, -2147483648),
      i < 0 && (i = 4294967295 + i + 1),
      (this[r] = i >>> 24),
      (this[r + 1] = i >>> 16),
      (this[r + 2] = i >>> 8),
      (this[r + 3] = i & 255),
      r + 4
    );
  };
  v.prototype.writeBigInt64LE = Mt(function (i, r = 0) {
    return $r(
      this,
      i,
      r,
      -BigInt("0x8000000000000000"),
      BigInt("0x7fffffffffffffff")
    );
  });
  v.prototype.writeBigInt64BE = Mt(function (i, r = 0) {
    return Or(
      this,
      i,
      r,
      -BigInt("0x8000000000000000"),
      BigInt("0x7fffffffffffffff")
    );
  });
  function Zr(o, i, r, u, h, g) {
    if (r + u > o.length) throw new RangeError("Index out of range");
    if (r < 0) throw new RangeError("Index out of range");
  }
  function zr(o, i, r, u, h) {
    return (
      (i = +i),
      (r = r >>> 0),
      h || Zr(o, i, r, 4, 34028234663852886e22, -34028234663852886e22),
      _t.write(o, i, r, u, 23, 4),
      r + 4
    );
  }
  v.prototype.writeFloatLE = function (i, r, u) {
    return zr(this, i, r, !0, u);
  };
  v.prototype.writeFloatBE = function (i, r, u) {
    return zr(this, i, r, !1, u);
  };
  function Gr(o, i, r, u, h) {
    return (
      (i = +i),
      (r = r >>> 0),
      h || Zr(o, i, r, 8, 17976931348623157e292, -17976931348623157e292),
      _t.write(o, i, r, u, 52, 8),
      r + 8
    );
  }
  v.prototype.writeDoubleLE = function (i, r, u) {
    return Gr(this, i, r, !0, u);
  };
  v.prototype.writeDoubleBE = function (i, r, u) {
    return Gr(this, i, r, !1, u);
  };
  v.prototype.copy = function (i, r, u, h) {
    if (!v.isBuffer(i)) throw new TypeError("argument should be a Buffer");
    if (
      (u || (u = 0),
      !h && h !== 0 && (h = this.length),
      r >= i.length && (r = i.length),
      r || (r = 0),
      h > 0 && h < u && (h = u),
      h === u || i.length === 0 || this.length === 0)
    )
      return 0;
    if (r < 0) throw new RangeError("targetStart out of bounds");
    if (u < 0 || u >= this.length) throw new RangeError("Index out of range");
    if (h < 0) throw new RangeError("sourceEnd out of bounds");
    h > this.length && (h = this.length),
      i.length - r < h - u && (h = i.length - r + u);
    let g = h - u;
    return (
      this === i && typeof Uint8Array.prototype.copyWithin == "function"
        ? this.copyWithin(r, u, h)
        : Uint8Array.prototype.set.call(i, this.subarray(u, h), r),
      g
    );
  };
  v.prototype.fill = function (i, r, u, h) {
    if (typeof i == "string") {
      if (
        (typeof r == "string"
          ? ((h = r), (r = 0), (u = this.length))
          : typeof u == "string" && ((h = u), (u = this.length)),
        h !== void 0 && typeof h != "string")
      )
        throw new TypeError("encoding must be a string");
      if (typeof h == "string" && !v.isEncoding(h))
        throw new TypeError("Unknown encoding: " + h);
      if (i.length === 1) {
        let w = i.charCodeAt(0);
        ((h === "utf8" && w < 128) || h === "latin1") && (i = w);
      }
    } else
      typeof i == "number"
        ? (i = i & 255)
        : typeof i == "boolean" && (i = Number(i));
    if (r < 0 || this.length < r || this.length < u)
      throw new RangeError("Out of range index");
    if (u <= r) return this;
    (r = r >>> 0), (u = u === void 0 ? this.length : u >>> 0), i || (i = 0);
    let g;
    if (typeof i == "number") for (g = r; g < u; ++g) this[g] = i;
    else {
      let w = v.isBuffer(i) ? i : v.from(i, h),
        B = w.length;
      if (B === 0)
        throw new TypeError(
          'The value "' + i + '" is invalid for argument "value"'
        );
      for (g = 0; g < u - r; ++g) this[g + r] = w[g % B];
    }
    return this;
  };
  var Et = {};
  function nr(o, i, r) {
    Et[o] = class extends r {
      constructor() {
        super(),
          Object.defineProperty(this, "message", {
            value: i.apply(this, arguments),
            writable: !0,
            configurable: !0,
          }),
          (this.name = `${this.name} [${o}]`),
          this.stack,
          delete this.name;
      }
      get code() {
        return o;
      }
      set code(h) {
        Object.defineProperty(this, "code", {
          configurable: !0,
          enumerable: !0,
          value: h,
          writable: !0,
        });
      }
      toString() {
        return `${this.name} [${o}]: ${this.message}`;
      }
    };
  }
  nr(
    "ERR_BUFFER_OUT_OF_BOUNDS",
    function (o) {
      return o
        ? `${o} is outside of buffer bounds`
        : "Attempt to access memory outside buffer bounds";
    },
    RangeError
  );
  nr(
    "ERR_INVALID_ARG_TYPE",
    function (o, i) {
      return `The "${o}" argument must be of type number. Received type ${typeof i}`;
    },
    TypeError
  );
  nr(
    "ERR_OUT_OF_RANGE",
    function (o, i, r) {
      let u = `The value of "${o}" is out of range.`,
        h = r;
      return (
        Number.isInteger(r) && Math.abs(r) > 2 ** 32
          ? (h = Lr(String(r)))
          : typeof r == "bigint" &&
            ((h = String(r)),
            (r > BigInt(2) ** BigInt(32) || r < -(BigInt(2) ** BigInt(32))) &&
              (h = Lr(h)),
            (h += "n")),
        (u += ` It must be ${i}. Received ${h}`),
        u
      );
    },
    RangeError
  );
  function Lr(o) {
    let i = "",
      r = o.length,
      u = o[0] === "-" ? 1 : 0;
    for (; r >= u + 4; r -= 3) i = `_${o.slice(r - 3, r)}${i}`;
    return `${o.slice(0, r)}${i}`;
  }
  function yi(o, i, r) {
    It(i, "offset"),
      (o[i] === void 0 || o[i + r] === void 0) && At(i, o.length - (r + 1));
  }
  function Kr(o, i, r, u, h, g) {
    if (o > r || o < i) {
      let w = typeof i == "bigint" ? "n" : "",
        B;
      throw (
        (g > 3
          ? i === 0 || i === BigInt(0)
            ? (B = `>= 0${w} and < 2${w} ** ${(g + 1) * 8}${w}`)
            : (B = `>= -(2${w} ** ${(g + 1) * 8 - 1}${w}) and < 2 ** ${
                (g + 1) * 8 - 1
              }${w}`)
          : (B = `>= ${i}${w} and <= ${r}${w}`),
        new Et.ERR_OUT_OF_RANGE("value", B, o))
      );
    }
    yi(u, h, g);
  }
  function It(o, i) {
    if (typeof o != "number") throw new Et.ERR_INVALID_ARG_TYPE(i, "number", o);
  }
  function At(o, i, r) {
    throw Math.floor(o) !== o
      ? (It(o, r), new Et.ERR_OUT_OF_RANGE(r || "offset", "an integer", o))
      : i < 0
      ? new Et.ERR_BUFFER_OUT_OF_BOUNDS()
      : new Et.ERR_OUT_OF_RANGE(
          r || "offset",
          `>= ${r ? 1 : 0} and <= ${i}`,
          o
        );
  }
  var Mi = /[^+/0-9A-Za-z-_]/g;
  function xi(o) {
    if (((o = o.split("=")[0]), (o = o.trim().replace(Mi, "")), o.length < 2))
      return "";
    for (; o.length % 4 !== 0; ) o = o + "=";
    return o;
  }
  function rr(o, i) {
    i = i || 1 / 0;
    let r,
      u = o.length,
      h = null,
      g = [];
    for (let w = 0; w < u; ++w) {
      if (((r = o.charCodeAt(w)), r > 55295 && r < 57344)) {
        if (!h) {
          if (r > 56319) {
            (i -= 3) > -1 && g.push(239, 191, 189);
            continue;
          } else if (w + 1 === u) {
            (i -= 3) > -1 && g.push(239, 191, 189);
            continue;
          }
          h = r;
          continue;
        }
        if (r < 56320) {
          (i -= 3) > -1 && g.push(239, 191, 189), (h = r);
          continue;
        }
        r = (((h - 55296) << 10) | (r - 56320)) + 65536;
      } else h && (i -= 3) > -1 && g.push(239, 191, 189);
      if (((h = null), r < 128)) {
        if ((i -= 1) < 0) break;
        g.push(r);
      } else if (r < 2048) {
        if ((i -= 2) < 0) break;
        g.push((r >> 6) | 192, (r & 63) | 128);
      } else if (r < 65536) {
        if ((i -= 3) < 0) break;
        g.push((r >> 12) | 224, ((r >> 6) & 63) | 128, (r & 63) | 128);
      } else if (r < 1114112) {
        if ((i -= 4) < 0) break;
        g.push(
          (r >> 18) | 240,
          ((r >> 12) & 63) | 128,
          ((r >> 6) & 63) | 128,
          (r & 63) | 128
        );
      } else throw new Error("Invalid code point");
    }
    return g;
  }
  function Bi(o) {
    let i = [];
    for (let r = 0; r < o.length; ++r) i.push(o.charCodeAt(r) & 255);
    return i;
  }
  function Ei(o, i) {
    let r,
      u,
      h,
      g = [];
    for (let w = 0; w < o.length && !((i -= 2) < 0); ++w)
      (r = o.charCodeAt(w)), (u = r >> 8), (h = r % 256), g.push(h), g.push(u);
    return g;
  }
  function Wr(o) {
    return Qt.toByteArray(xi(o));
  }
  function Rt(o, i, r, u) {
    let h;
    for (h = 0; h < u && !(h + r >= i.length || h >= o.length); ++h)
      i[h + r] = o[h];
    return h;
  }
  function vt(o, i) {
    return (
      o instanceof i ||
      (o != null &&
        o.constructor != null &&
        o.constructor.name != null &&
        o.constructor.name === i.name)
    );
  }
  function hr(o) {
    return o !== o;
  }
  var _i = (function () {
    let o = "0123456789abcdef",
      i = new Array(256);
    for (let r = 0; r < 16; ++r) {
      let u = r * 16;
      for (let h = 0; h < 16; ++h) i[u + h] = o[r] + o[h];
    }
    return i;
  })();
  function Mt(o) {
    return typeof BigInt > "u" ? Ii : o;
  }
  function Ii() {
    throw new Error("BigInt not supported");
  }
});
var bi = Rr((Hr, or) => {
  "use strict";
  (function (o, i) {
    "use strict";
    function r(c, t) {
      if (!c) throw new Error(t || "Assertion failed");
    }
    function u(c, t) {
      c.super_ = t;
      var n = function () {};
      (n.prototype = t.prototype),
        (c.prototype = new n()),
        (c.prototype.constructor = c);
    }
    function h(c, t, n) {
      if (h.isBN(c)) return c;
      (this.negative = 0),
        (this.words = null),
        (this.length = 0),
        (this.red = null),
        c !== null &&
          ((t === "le" || t === "be") && ((n = t), (t = 10)),
          this._init(c || 0, t || 10, n || "be"));
    }
    typeof o == "object" ? (o.exports = h) : (i.BN = h),
      (h.BN = h),
      (h.wordSize = 26);
    var g;
    try {
      typeof window < "u" && typeof window.Buffer < "u"
        ? (g = window.Buffer)
        : (g = Yr().Buffer);
    } catch {}
    (h.isBN = function (t) {
      return t instanceof h
        ? !0
        : t !== null &&
            typeof t == "object" &&
            t.constructor.wordSize === h.wordSize &&
            Array.isArray(t.words);
    }),
      (h.max = function (t, n) {
        return t.cmp(n) > 0 ? t : n;
      }),
      (h.min = function (t, n) {
        return t.cmp(n) < 0 ? t : n;
      }),
      (h.prototype._init = function (t, n, f) {
        if (typeof t == "number") return this._initNumber(t, n, f);
        if (typeof t == "object") return this._initArray(t, n, f);
        n === "hex" && (n = 16),
          r(n === (n | 0) && n >= 2 && n <= 36),
          (t = t.toString().replace(/\s+/g, ""));
        var s = 0;
        t[0] === "-" && (s++, (this.negative = 1)),
          s < t.length &&
            (n === 16
              ? this._parseHex(t, s, f)
              : (this._parseBase(t, n, s),
                f === "le" && this._initArray(this.toArray(), n, f)));
      }),
      (h.prototype._initNumber = function (t, n, f) {
        t < 0 && ((this.negative = 1), (t = -t)),
          t < 67108864
            ? ((this.words = [t & 67108863]), (this.length = 1))
            : t < 4503599627370496
            ? ((this.words = [t & 67108863, (t / 67108864) & 67108863]),
              (this.length = 2))
            : (r(t < 9007199254740992),
              (this.words = [t & 67108863, (t / 67108864) & 67108863, 1]),
              (this.length = 3)),
          f === "le" && this._initArray(this.toArray(), n, f);
      }),
      (h.prototype._initArray = function (t, n, f) {
        if ((r(typeof t.length == "number"), t.length <= 0))
          return (this.words = [0]), (this.length = 1), this;
        (this.length = Math.ceil(t.length / 3)),
          (this.words = new Array(this.length));
        for (var s = 0; s < this.length; s++) this.words[s] = 0;
        var l,
          d,
          m = 0;
        if (f === "be")
          for (s = t.length - 1, l = 0; s >= 0; s -= 3)
            (d = t[s] | (t[s - 1] << 8) | (t[s - 2] << 16)),
              (this.words[l] |= (d << m) & 67108863),
              (this.words[l + 1] = (d >>> (26 - m)) & 67108863),
              (m += 24),
              m >= 26 && ((m -= 26), l++);
        else if (f === "le")
          for (s = 0, l = 0; s < t.length; s += 3)
            (d = t[s] | (t[s + 1] << 8) | (t[s + 2] << 16)),
              (this.words[l] |= (d << m) & 67108863),
              (this.words[l + 1] = (d >>> (26 - m)) & 67108863),
              (m += 24),
              m >= 26 && ((m -= 26), l++);
        return this._strip();
      });
    function w(c, t) {
      var n = c.charCodeAt(t);
      if (n >= 48 && n <= 57) return n - 48;
      if (n >= 65 && n <= 70) return n - 55;
      if (n >= 97 && n <= 102) return n - 87;
      r(!1, "Invalid character in " + c);
    }
    function B(c, t, n) {
      var f = w(c, n);
      return n - 1 >= t && (f |= w(c, n - 1) << 4), f;
    }
    h.prototype._parseHex = function (t, n, f) {
      (this.length = Math.ceil((t.length - n) / 6)),
        (this.words = new Array(this.length));
      for (var s = 0; s < this.length; s++) this.words[s] = 0;
      var l = 0,
        d = 0,
        m;
      if (f === "be")
        for (s = t.length - 1; s >= n; s -= 2)
          (m = B(t, n, s) << l),
            (this.words[d] |= m & 67108863),
            l >= 18
              ? ((l -= 18), (d += 1), (this.words[d] |= m >>> 26))
              : (l += 8);
      else {
        var a = t.length - n;
        for (s = a % 2 === 0 ? n + 1 : n; s < t.length; s += 2)
          (m = B(t, n, s) << l),
            (this.words[d] |= m & 67108863),
            l >= 18
              ? ((l -= 18), (d += 1), (this.words[d] |= m >>> 26))
              : (l += 8);
      }
      this._strip();
    };
    function R(c, t, n, f) {
      for (var s = 0, l = 0, d = Math.min(c.length, n), m = t; m < d; m++) {
        var a = c.charCodeAt(m) - 48;
        (s *= f),
          a >= 49 ? (l = a - 49 + 10) : a >= 17 ? (l = a - 17 + 10) : (l = a),
          r(a >= 0 && l < f, "Invalid character"),
          (s += l);
      }
      return s;
    }
    (h.prototype._parseBase = function (t, n, f) {
      (this.words = [0]), (this.length = 1);
      for (var s = 0, l = 1; l <= 67108863; l *= n) s++;
      s--, (l = (l / n) | 0);
      for (
        var d = t.length - f,
          m = d % s,
          a = Math.min(d, d - m) + f,
          e = 0,
          p = f;
        p < a;
        p += s
      )
        (e = R(t, p, p + s, n)),
          this.imuln(l),
          this.words[0] + e < 67108864 ? (this.words[0] += e) : this._iaddn(e);
      if (m !== 0) {
        var y = 1;
        for (e = R(t, p, t.length, n), p = 0; p < m; p++) y *= n;
        this.imuln(y),
          this.words[0] + e < 67108864 ? (this.words[0] += e) : this._iaddn(e);
      }
      this._strip();
    }),
      (h.prototype.copy = function (t) {
        t.words = new Array(this.length);
        for (var n = 0; n < this.length; n++) t.words[n] = this.words[n];
        (t.length = this.length),
          (t.negative = this.negative),
          (t.red = this.red);
      });
    function b(c, t) {
      (c.words = t.words),
        (c.length = t.length),
        (c.negative = t.negative),
        (c.red = t.red);
    }
    if (
      ((h.prototype._move = function (t) {
        b(t, this);
      }),
      (h.prototype.clone = function () {
        var t = new h(null);
        return this.copy(t), t;
      }),
      (h.prototype._expand = function (t) {
        for (; this.length < t; ) this.words[this.length++] = 0;
        return this;
      }),
      (h.prototype._strip = function () {
        for (; this.length > 1 && this.words[this.length - 1] === 0; )
          this.length--;
        return this._normSign();
      }),
      (h.prototype._normSign = function () {
        return (
          this.length === 1 && this.words[0] === 0 && (this.negative = 0), this
        );
      }),
      typeof Symbol < "u" && typeof Symbol.for == "function")
    )
      try {
        h.prototype[Symbol.for("nodejs.util.inspect.custom")] = A;
      } catch {
        h.prototype.inspect = A;
      }
    else h.prototype.inspect = A;
    function A() {
      return (this.red ? "<BN-R: " : "<BN: ") + this.toString(16) + ">";
    }
    var _ = [
        "",
        "0",
        "00",
        "000",
        "0000",
        "00000",
        "000000",
        "0000000",
        "00000000",
        "000000000",
        "0000000000",
        "00000000000",
        "000000000000",
        "0000000000000",
        "00000000000000",
        "000000000000000",
        "0000000000000000",
        "00000000000000000",
        "000000000000000000",
        "0000000000000000000",
        "00000000000000000000",
        "000000000000000000000",
        "0000000000000000000000",
        "00000000000000000000000",
        "000000000000000000000000",
        "0000000000000000000000000",
      ],
      Jr = [
        0, 0, 25, 16, 12, 11, 10, 9, 8, 8, 7, 7, 7, 7, 6, 6, 6, 6, 6, 6, 6, 5,
        5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5,
      ],
      Vr = [
        0, 0, 33554432, 43046721, 16777216, 48828125, 60466176, 40353607,
        16777216, 43046721, 1e7, 19487171, 35831808, 62748517, 7529536,
        11390625, 16777216, 24137569, 34012224, 47045881, 64e6, 4084101,
        5153632, 6436343, 7962624, 9765625, 11881376, 14348907, 17210368,
        20511149, 243e5, 28629151, 33554432, 39135393, 45435424, 52521875,
        60466176,
      ];
    (h.prototype.toString = function (t, n) {
      (t = t || 10), (n = n | 0 || 1);
      var f;
      if (t === 16 || t === "hex") {
        f = "";
        for (var s = 0, l = 0, d = 0; d < this.length; d++) {
          var m = this.words[d],
            a = (((m << s) | l) & 16777215).toString(16);
          (l = (m >>> (24 - s)) & 16777215),
            (s += 2),
            s >= 26 && ((s -= 26), d--),
            l !== 0 || d !== this.length - 1
              ? (f = _[6 - a.length] + a + f)
              : (f = a + f);
        }
        for (l !== 0 && (f = l.toString(16) + f); f.length % n !== 0; )
          f = "0" + f;
        return this.negative !== 0 && (f = "-" + f), f;
      }
      if (t === (t | 0) && t >= 2 && t <= 36) {
        var e = Jr[t],
          p = Vr[t];
        f = "";
        var y = this.clone();
        for (y.negative = 0; !y.isZero(); ) {
          var M = y.modrn(p).toString(t);
          (y = y.idivn(p)),
            y.isZero() ? (f = M + f) : (f = _[e - M.length] + M + f);
        }
        for (this.isZero() && (f = "0" + f); f.length % n !== 0; ) f = "0" + f;
        return this.negative !== 0 && (f = "-" + f), f;
      }
      r(!1, "Base should be between 2 and 36");
    }),
      (h.prototype.toNumber = function () {
        var t = this.words[0];
        return (
          this.length === 2
            ? (t += this.words[1] * 67108864)
            : this.length === 3 && this.words[2] === 1
            ? (t += 4503599627370496 + this.words[1] * 67108864)
            : this.length > 2 &&
              r(!1, "Number can only safely store up to 53 bits"),
          this.negative !== 0 ? -t : t
        );
      }),
      (h.prototype.toJSON = function () {
        return this.toString(16, 2);
      }),
      g &&
        (h.prototype.toBuffer = function (t, n) {
          return this.toArrayLike(g, t, n);
        }),
      (h.prototype.toArray = function (t, n) {
        return this.toArrayLike(Array, t, n);
      });
    var Xr = function (t, n) {
      return t.allocUnsafe ? t.allocUnsafe(n) : new t(n);
    };
    (h.prototype.toArrayLike = function (t, n, f) {
      this._strip();
      var s = this.byteLength(),
        l = f || Math.max(1, s);
      r(s <= l, "byte array longer than desired length"),
        r(l > 0, "Requested array length <= 0");
      var d = Xr(t, l),
        m = n === "le" ? "LE" : "BE";
      return this["_toArrayLike" + m](d, s), d;
    }),
      (h.prototype._toArrayLikeLE = function (t, n) {
        for (var f = 0, s = 0, l = 0, d = 0; l < this.length; l++) {
          var m = (this.words[l] << d) | s;
          (t[f++] = m & 255),
            f < t.length && (t[f++] = (m >> 8) & 255),
            f < t.length && (t[f++] = (m >> 16) & 255),
            d === 6
              ? (f < t.length && (t[f++] = (m >> 24) & 255), (s = 0), (d = 0))
              : ((s = m >>> 24), (d += 2));
        }
        if (f < t.length) for (t[f++] = s; f < t.length; ) t[f++] = 0;
      }),
      (h.prototype._toArrayLikeBE = function (t, n) {
        for (var f = t.length - 1, s = 0, l = 0, d = 0; l < this.length; l++) {
          var m = (this.words[l] << d) | s;
          (t[f--] = m & 255),
            f >= 0 && (t[f--] = (m >> 8) & 255),
            f >= 0 && (t[f--] = (m >> 16) & 255),
            d === 6
              ? (f >= 0 && (t[f--] = (m >> 24) & 255), (s = 0), (d = 0))
              : ((s = m >>> 24), (d += 2));
        }
        if (f >= 0) for (t[f--] = s; f >= 0; ) t[f--] = 0;
      }),
      Math.clz32
        ? (h.prototype._countBits = function (t) {
            return 32 - Math.clz32(t);
          })
        : (h.prototype._countBits = function (t) {
            var n = t,
              f = 0;
            return (
              n >= 4096 && ((f += 13), (n >>>= 13)),
              n >= 64 && ((f += 7), (n >>>= 7)),
              n >= 8 && ((f += 4), (n >>>= 4)),
              n >= 2 && ((f += 2), (n >>>= 2)),
              f + n
            );
          }),
      (h.prototype._zeroBits = function (t) {
        if (t === 0) return 26;
        var n = t,
          f = 0;
        return (
          n & 8191 || ((f += 13), (n >>>= 13)),
          n & 127 || ((f += 7), (n >>>= 7)),
          n & 15 || ((f += 4), (n >>>= 4)),
          n & 3 || ((f += 2), (n >>>= 2)),
          n & 1 || f++,
          f
        );
      }),
      (h.prototype.bitLength = function () {
        var t = this.words[this.length - 1],
          n = this._countBits(t);
        return (this.length - 1) * 26 + n;
      });
    function Qr(c) {
      for (var t = new Array(c.bitLength()), n = 0; n < t.length; n++) {
        var f = (n / 26) | 0,
          s = n % 26;
        t[n] = (c.words[f] >>> s) & 1;
      }
      return t;
    }
    (h.prototype.zeroBits = function () {
      if (this.isZero()) return 0;
      for (var t = 0, n = 0; n < this.length; n++) {
        var f = this._zeroBits(this.words[n]);
        if (((t += f), f !== 26)) break;
      }
      return t;
    }),
      (h.prototype.byteLength = function () {
        return Math.ceil(this.bitLength() / 8);
      }),
      (h.prototype.toTwos = function (t) {
        return this.negative !== 0
          ? this.abs().inotn(t).iaddn(1)
          : this.clone();
      }),
      (h.prototype.fromTwos = function (t) {
        return this.testn(t - 1) ? this.notn(t).iaddn(1).ineg() : this.clone();
      }),
      (h.prototype.isNeg = function () {
        return this.negative !== 0;
      }),
      (h.prototype.neg = function () {
        return this.clone().ineg();
      }),
      (h.prototype.ineg = function () {
        return this.isZero() || (this.negative ^= 1), this;
      }),
      (h.prototype.iuor = function (t) {
        for (; this.length < t.length; ) this.words[this.length++] = 0;
        for (var n = 0; n < t.length; n++)
          this.words[n] = this.words[n] | t.words[n];
        return this._strip();
      }),
      (h.prototype.ior = function (t) {
        return r((this.negative | t.negative) === 0), this.iuor(t);
      }),
      (h.prototype.or = function (t) {
        return this.length > t.length
          ? this.clone().ior(t)
          : t.clone().ior(this);
      }),
      (h.prototype.uor = function (t) {
        return this.length > t.length
          ? this.clone().iuor(t)
          : t.clone().iuor(this);
      }),
      (h.prototype.iuand = function (t) {
        var n;
        this.length > t.length ? (n = t) : (n = this);
        for (var f = 0; f < n.length; f++)
          this.words[f] = this.words[f] & t.words[f];
        return (this.length = n.length), this._strip();
      }),
      (h.prototype.iand = function (t) {
        return r((this.negative | t.negative) === 0), this.iuand(t);
      }),
      (h.prototype.and = function (t) {
        return this.length > t.length
          ? this.clone().iand(t)
          : t.clone().iand(this);
      }),
      (h.prototype.uand = function (t) {
        return this.length > t.length
          ? this.clone().iuand(t)
          : t.clone().iuand(this);
      }),
      (h.prototype.iuxor = function (t) {
        var n, f;
        this.length > t.length ? ((n = this), (f = t)) : ((n = t), (f = this));
        for (var s = 0; s < f.length; s++)
          this.words[s] = n.words[s] ^ f.words[s];
        if (this !== n) for (; s < n.length; s++) this.words[s] = n.words[s];
        return (this.length = n.length), this._strip();
      }),
      (h.prototype.ixor = function (t) {
        return r((this.negative | t.negative) === 0), this.iuxor(t);
      }),
      (h.prototype.xor = function (t) {
        return this.length > t.length
          ? this.clone().ixor(t)
          : t.clone().ixor(this);
      }),
      (h.prototype.uxor = function (t) {
        return this.length > t.length
          ? this.clone().iuxor(t)
          : t.clone().iuxor(this);
      }),
      (h.prototype.inotn = function (t) {
        r(typeof t == "number" && t >= 0);
        var n = Math.ceil(t / 26) | 0,
          f = t % 26;
        this._expand(n), f > 0 && n--;
        for (var s = 0; s < n; s++) this.words[s] = ~this.words[s] & 67108863;
        return (
          f > 0 && (this.words[s] = ~this.words[s] & (67108863 >> (26 - f))),
          this._strip()
        );
      }),
      (h.prototype.notn = function (t) {
        return this.clone().inotn(t);
      }),
      (h.prototype.setn = function (t, n) {
        r(typeof t == "number" && t >= 0);
        var f = (t / 26) | 0,
          s = t % 26;
        return (
          this._expand(f + 1),
          n
            ? (this.words[f] = this.words[f] | (1 << s))
            : (this.words[f] = this.words[f] & ~(1 << s)),
          this._strip()
        );
      }),
      (h.prototype.iadd = function (t) {
        var n;
        if (this.negative !== 0 && t.negative === 0)
          return (
            (this.negative = 0),
            (n = this.isub(t)),
            (this.negative ^= 1),
            this._normSign()
          );
        if (this.negative === 0 && t.negative !== 0)
          return (
            (t.negative = 0),
            (n = this.isub(t)),
            (t.negative = 1),
            n._normSign()
          );
        var f, s;
        this.length > t.length ? ((f = this), (s = t)) : ((f = t), (s = this));
        for (var l = 0, d = 0; d < s.length; d++)
          (n = (f.words[d] | 0) + (s.words[d] | 0) + l),
            (this.words[d] = n & 67108863),
            (l = n >>> 26);
        for (; l !== 0 && d < f.length; d++)
          (n = (f.words[d] | 0) + l),
            (this.words[d] = n & 67108863),
            (l = n >>> 26);
        if (((this.length = f.length), l !== 0))
          (this.words[this.length] = l), this.length++;
        else if (f !== this)
          for (; d < f.length; d++) this.words[d] = f.words[d];
        return this;
      }),
      (h.prototype.add = function (t) {
        var n;
        return t.negative !== 0 && this.negative === 0
          ? ((t.negative = 0), (n = this.sub(t)), (t.negative ^= 1), n)
          : t.negative === 0 && this.negative !== 0
          ? ((this.negative = 0), (n = t.sub(this)), (this.negative = 1), n)
          : this.length > t.length
          ? this.clone().iadd(t)
          : t.clone().iadd(this);
      }),
      (h.prototype.isub = function (t) {
        if (t.negative !== 0) {
          t.negative = 0;
          var n = this.iadd(t);
          return (t.negative = 1), n._normSign();
        } else if (this.negative !== 0)
          return (
            (this.negative = 0),
            this.iadd(t),
            (this.negative = 1),
            this._normSign()
          );
        var f = this.cmp(t);
        if (f === 0)
          return (
            (this.negative = 0), (this.length = 1), (this.words[0] = 0), this
          );
        var s, l;
        f > 0 ? ((s = this), (l = t)) : ((s = t), (l = this));
        for (var d = 0, m = 0; m < l.length; m++)
          (n = (s.words[m] | 0) - (l.words[m] | 0) + d),
            (d = n >> 26),
            (this.words[m] = n & 67108863);
        for (; d !== 0 && m < s.length; m++)
          (n = (s.words[m] | 0) + d),
            (d = n >> 26),
            (this.words[m] = n & 67108863);
        if (d === 0 && m < s.length && s !== this)
          for (; m < s.length; m++) this.words[m] = s.words[m];
        return (
          (this.length = Math.max(this.length, m)),
          s !== this && (this.negative = 1),
          this._strip()
        );
      }),
      (h.prototype.sub = function (t) {
        return this.clone().isub(t);
      });
    function fr(c, t, n) {
      n.negative = t.negative ^ c.negative;
      var f = (c.length + t.length) | 0;
      (n.length = f), (f = (f - 1) | 0);
      var s = c.words[0] | 0,
        l = t.words[0] | 0,
        d = s * l,
        m = d & 67108863,
        a = (d / 67108864) | 0;
      n.words[0] = m;
      for (var e = 1; e < f; e++) {
        for (
          var p = a >>> 26,
            y = a & 67108863,
            M = Math.min(e, t.length - 1),
            x = Math.max(0, e - c.length + 1);
          x <= M;
          x++
        ) {
          var E = (e - x) | 0;
          (s = c.words[E] | 0),
            (l = t.words[x] | 0),
            (d = s * l + y),
            (p += (d / 67108864) | 0),
            (y = d & 67108863);
        }
        (n.words[e] = y | 0), (a = p | 0);
      }
      return a !== 0 ? (n.words[e] = a | 0) : n.length--, n._strip();
    }
    var sr = function (t, n, f) {
      var s = t.words,
        l = n.words,
        d = f.words,
        m = 0,
        a,
        e,
        p,
        y = s[0] | 0,
        M = y & 8191,
        x = y >>> 13,
        E = s[1] | 0,
        I = E & 8191,
        F = E >>> 13,
        yt = s[2] | 0,
        U = yt & 8191,
        S = yt >>> 13,
        cr = s[3] | 0,
        k = cr & 8191,
        L = cr >>> 13,
        dr = s[4] | 0,
        N = dr & 8191,
        C = dr >>> 13,
        mr = s[5] | 0,
        q = mr & 8191,
        D = mr >>> 13,
        gr = s[6] | 0,
        P = gr & 8191,
        $ = gr >>> 13,
        vr = s[7] | 0,
        O = vr & 8191,
        Z = vr >>> 13,
        wr = s[8] | 0,
        z = wr & 8191,
        G = wr >>> 13,
        yr = s[9] | 0,
        K = yr & 8191,
        W = yr >>> 13,
        Mr = l[0] | 0,
        Y = Mr & 8191,
        H = Mr >>> 13,
        xr = l[1] | 0,
        J = xr & 8191,
        V = xr >>> 13,
        Br = l[2] | 0,
        X = Br & 8191,
        Q = Br >>> 13,
        Er = l[3] | 0,
        j = Er & 8191,
        tt = Er >>> 13,
        _r = l[4] | 0,
        rt = _r & 8191,
        it = _r >>> 13,
        Ir = l[5] | 0,
        et = Ir & 8191,
        nt = Ir >>> 13,
        br = l[6] | 0,
        ht = br & 8191,
        ot = br >>> 13,
        Ar = l[7] | 0,
        ft = Ar & 8191,
        st = Ar >>> 13,
        Fr = l[8] | 0,
        ut = Fr & 8191,
        at = Fr >>> 13,
        Ur = l[9] | 0,
        lt = Ur & 8191,
        pt = Ur >>> 13;
      (f.negative = t.negative ^ n.negative),
        (f.length = 19),
        (a = Math.imul(M, Y)),
        (e = Math.imul(M, H)),
        (e = (e + Math.imul(x, Y)) | 0),
        (p = Math.imul(x, H));
      var kt = (((m + a) | 0) + ((e & 8191) << 13)) | 0;
      (m = (((p + (e >>> 13)) | 0) + (kt >>> 26)) | 0),
        (kt &= 67108863),
        (a = Math.imul(I, Y)),
        (e = Math.imul(I, H)),
        (e = (e + Math.imul(F, Y)) | 0),
        (p = Math.imul(F, H)),
        (a = (a + Math.imul(M, J)) | 0),
        (e = (e + Math.imul(M, V)) | 0),
        (e = (e + Math.imul(x, J)) | 0),
        (p = (p + Math.imul(x, V)) | 0);
      var Lt = (((m + a) | 0) + ((e & 8191) << 13)) | 0;
      (m = (((p + (e >>> 13)) | 0) + (Lt >>> 26)) | 0),
        (Lt &= 67108863),
        (a = Math.imul(U, Y)),
        (e = Math.imul(U, H)),
        (e = (e + Math.imul(S, Y)) | 0),
        (p = Math.imul(S, H)),
        (a = (a + Math.imul(I, J)) | 0),
        (e = (e + Math.imul(I, V)) | 0),
        (e = (e + Math.imul(F, J)) | 0),
        (p = (p + Math.imul(F, V)) | 0),
        (a = (a + Math.imul(M, X)) | 0),
        (e = (e + Math.imul(M, Q)) | 0),
        (e = (e + Math.imul(x, X)) | 0),
        (p = (p + Math.imul(x, Q)) | 0);
      var Nt = (((m + a) | 0) + ((e & 8191) << 13)) | 0;
      (m = (((p + (e >>> 13)) | 0) + (Nt >>> 26)) | 0),
        (Nt &= 67108863),
        (a = Math.imul(k, Y)),
        (e = Math.imul(k, H)),
        (e = (e + Math.imul(L, Y)) | 0),
        (p = Math.imul(L, H)),
        (a = (a + Math.imul(U, J)) | 0),
        (e = (e + Math.imul(U, V)) | 0),
        (e = (e + Math.imul(S, J)) | 0),
        (p = (p + Math.imul(S, V)) | 0),
        (a = (a + Math.imul(I, X)) | 0),
        (e = (e + Math.imul(I, Q)) | 0),
        (e = (e + Math.imul(F, X)) | 0),
        (p = (p + Math.imul(F, Q)) | 0),
        (a = (a + Math.imul(M, j)) | 0),
        (e = (e + Math.imul(M, tt)) | 0),
        (e = (e + Math.imul(x, j)) | 0),
        (p = (p + Math.imul(x, tt)) | 0);
      var Ct = (((m + a) | 0) + ((e & 8191) << 13)) | 0;
      (m = (((p + (e >>> 13)) | 0) + (Ct >>> 26)) | 0),
        (Ct &= 67108863),
        (a = Math.imul(N, Y)),
        (e = Math.imul(N, H)),
        (e = (e + Math.imul(C, Y)) | 0),
        (p = Math.imul(C, H)),
        (a = (a + Math.imul(k, J)) | 0),
        (e = (e + Math.imul(k, V)) | 0),
        (e = (e + Math.imul(L, J)) | 0),
        (p = (p + Math.imul(L, V)) | 0),
        (a = (a + Math.imul(U, X)) | 0),
        (e = (e + Math.imul(U, Q)) | 0),
        (e = (e + Math.imul(S, X)) | 0),
        (p = (p + Math.imul(S, Q)) | 0),
        (a = (a + Math.imul(I, j)) | 0),
        (e = (e + Math.imul(I, tt)) | 0),
        (e = (e + Math.imul(F, j)) | 0),
        (p = (p + Math.imul(F, tt)) | 0),
        (a = (a + Math.imul(M, rt)) | 0),
        (e = (e + Math.imul(M, it)) | 0),
        (e = (e + Math.imul(x, rt)) | 0),
        (p = (p + Math.imul(x, it)) | 0);
      var qt = (((m + a) | 0) + ((e & 8191) << 13)) | 0;
      (m = (((p + (e >>> 13)) | 0) + (qt >>> 26)) | 0),
        (qt &= 67108863),
        (a = Math.imul(q, Y)),
        (e = Math.imul(q, H)),
        (e = (e + Math.imul(D, Y)) | 0),
        (p = Math.imul(D, H)),
        (a = (a + Math.imul(N, J)) | 0),
        (e = (e + Math.imul(N, V)) | 0),
        (e = (e + Math.imul(C, J)) | 0),
        (p = (p + Math.imul(C, V)) | 0),
        (a = (a + Math.imul(k, X)) | 0),
        (e = (e + Math.imul(k, Q)) | 0),
        (e = (e + Math.imul(L, X)) | 0),
        (p = (p + Math.imul(L, Q)) | 0),
        (a = (a + Math.imul(U, j)) | 0),
        (e = (e + Math.imul(U, tt)) | 0),
        (e = (e + Math.imul(S, j)) | 0),
        (p = (p + Math.imul(S, tt)) | 0),
        (a = (a + Math.imul(I, rt)) | 0),
        (e = (e + Math.imul(I, it)) | 0),
        (e = (e + Math.imul(F, rt)) | 0),
        (p = (p + Math.imul(F, it)) | 0),
        (a = (a + Math.imul(M, et)) | 0),
        (e = (e + Math.imul(M, nt)) | 0),
        (e = (e + Math.imul(x, et)) | 0),
        (p = (p + Math.imul(x, nt)) | 0);
      var Dt = (((m + a) | 0) + ((e & 8191) << 13)) | 0;
      (m = (((p + (e >>> 13)) | 0) + (Dt >>> 26)) | 0),
        (Dt &= 67108863),
        (a = Math.imul(P, Y)),
        (e = Math.imul(P, H)),
        (e = (e + Math.imul($, Y)) | 0),
        (p = Math.imul($, H)),
        (a = (a + Math.imul(q, J)) | 0),
        (e = (e + Math.imul(q, V)) | 0),
        (e = (e + Math.imul(D, J)) | 0),
        (p = (p + Math.imul(D, V)) | 0),
        (a = (a + Math.imul(N, X)) | 0),
        (e = (e + Math.imul(N, Q)) | 0),
        (e = (e + Math.imul(C, X)) | 0),
        (p = (p + Math.imul(C, Q)) | 0),
        (a = (a + Math.imul(k, j)) | 0),
        (e = (e + Math.imul(k, tt)) | 0),
        (e = (e + Math.imul(L, j)) | 0),
        (p = (p + Math.imul(L, tt)) | 0),
        (a = (a + Math.imul(U, rt)) | 0),
        (e = (e + Math.imul(U, it)) | 0),
        (e = (e + Math.imul(S, rt)) | 0),
        (p = (p + Math.imul(S, it)) | 0),
        (a = (a + Math.imul(I, et)) | 0),
        (e = (e + Math.imul(I, nt)) | 0),
        (e = (e + Math.imul(F, et)) | 0),
        (p = (p + Math.imul(F, nt)) | 0),
        (a = (a + Math.imul(M, ht)) | 0),
        (e = (e + Math.imul(M, ot)) | 0),
        (e = (e + Math.imul(x, ht)) | 0),
        (p = (p + Math.imul(x, ot)) | 0);
      var Pt = (((m + a) | 0) + ((e & 8191) << 13)) | 0;
      (m = (((p + (e >>> 13)) | 0) + (Pt >>> 26)) | 0),
        (Pt &= 67108863),
        (a = Math.imul(O, Y)),
        (e = Math.imul(O, H)),
        (e = (e + Math.imul(Z, Y)) | 0),
        (p = Math.imul(Z, H)),
        (a = (a + Math.imul(P, J)) | 0),
        (e = (e + Math.imul(P, V)) | 0),
        (e = (e + Math.imul($, J)) | 0),
        (p = (p + Math.imul($, V)) | 0),
        (a = (a + Math.imul(q, X)) | 0),
        (e = (e + Math.imul(q, Q)) | 0),
        (e = (e + Math.imul(D, X)) | 0),
        (p = (p + Math.imul(D, Q)) | 0),
        (a = (a + Math.imul(N, j)) | 0),
        (e = (e + Math.imul(N, tt)) | 0),
        (e = (e + Math.imul(C, j)) | 0),
        (p = (p + Math.imul(C, tt)) | 0),
        (a = (a + Math.imul(k, rt)) | 0),
        (e = (e + Math.imul(k, it)) | 0),
        (e = (e + Math.imul(L, rt)) | 0),
        (p = (p + Math.imul(L, it)) | 0),
        (a = (a + Math.imul(U, et)) | 0),
        (e = (e + Math.imul(U, nt)) | 0),
        (e = (e + Math.imul(S, et)) | 0),
        (p = (p + Math.imul(S, nt)) | 0),
        (a = (a + Math.imul(I, ht)) | 0),
        (e = (e + Math.imul(I, ot)) | 0),
        (e = (e + Math.imul(F, ht)) | 0),
        (p = (p + Math.imul(F, ot)) | 0),
        (a = (a + Math.imul(M, ft)) | 0),
        (e = (e + Math.imul(M, st)) | 0),
        (e = (e + Math.imul(x, ft)) | 0),
        (p = (p + Math.imul(x, st)) | 0);
      var $t = (((m + a) | 0) + ((e & 8191) << 13)) | 0;
      (m = (((p + (e >>> 13)) | 0) + ($t >>> 26)) | 0),
        ($t &= 67108863),
        (a = Math.imul(z, Y)),
        (e = Math.imul(z, H)),
        (e = (e + Math.imul(G, Y)) | 0),
        (p = Math.imul(G, H)),
        (a = (a + Math.imul(O, J)) | 0),
        (e = (e + Math.imul(O, V)) | 0),
        (e = (e + Math.imul(Z, J)) | 0),
        (p = (p + Math.imul(Z, V)) | 0),
        (a = (a + Math.imul(P, X)) | 0),
        (e = (e + Math.imul(P, Q)) | 0),
        (e = (e + Math.imul($, X)) | 0),
        (p = (p + Math.imul($, Q)) | 0),
        (a = (a + Math.imul(q, j)) | 0),
        (e = (e + Math.imul(q, tt)) | 0),
        (e = (e + Math.imul(D, j)) | 0),
        (p = (p + Math.imul(D, tt)) | 0),
        (a = (a + Math.imul(N, rt)) | 0),
        (e = (e + Math.imul(N, it)) | 0),
        (e = (e + Math.imul(C, rt)) | 0),
        (p = (p + Math.imul(C, it)) | 0),
        (a = (a + Math.imul(k, et)) | 0),
        (e = (e + Math.imul(k, nt)) | 0),
        (e = (e + Math.imul(L, et)) | 0),
        (p = (p + Math.imul(L, nt)) | 0),
        (a = (a + Math.imul(U, ht)) | 0),
        (e = (e + Math.imul(U, ot)) | 0),
        (e = (e + Math.imul(S, ht)) | 0),
        (p = (p + Math.imul(S, ot)) | 0),
        (a = (a + Math.imul(I, ft)) | 0),
        (e = (e + Math.imul(I, st)) | 0),
        (e = (e + Math.imul(F, ft)) | 0),
        (p = (p + Math.imul(F, st)) | 0),
        (a = (a + Math.imul(M, ut)) | 0),
        (e = (e + Math.imul(M, at)) | 0),
        (e = (e + Math.imul(x, ut)) | 0),
        (p = (p + Math.imul(x, at)) | 0);
      var Ot = (((m + a) | 0) + ((e & 8191) << 13)) | 0;
      (m = (((p + (e >>> 13)) | 0) + (Ot >>> 26)) | 0),
        (Ot &= 67108863),
        (a = Math.imul(K, Y)),
        (e = Math.imul(K, H)),
        (e = (e + Math.imul(W, Y)) | 0),
        (p = Math.imul(W, H)),
        (a = (a + Math.imul(z, J)) | 0),
        (e = (e + Math.imul(z, V)) | 0),
        (e = (e + Math.imul(G, J)) | 0),
        (p = (p + Math.imul(G, V)) | 0),
        (a = (a + Math.imul(O, X)) | 0),
        (e = (e + Math.imul(O, Q)) | 0),
        (e = (e + Math.imul(Z, X)) | 0),
        (p = (p + Math.imul(Z, Q)) | 0),
        (a = (a + Math.imul(P, j)) | 0),
        (e = (e + Math.imul(P, tt)) | 0),
        (e = (e + Math.imul($, j)) | 0),
        (p = (p + Math.imul($, tt)) | 0),
        (a = (a + Math.imul(q, rt)) | 0),
        (e = (e + Math.imul(q, it)) | 0),
        (e = (e + Math.imul(D, rt)) | 0),
        (p = (p + Math.imul(D, it)) | 0),
        (a = (a + Math.imul(N, et)) | 0),
        (e = (e + Math.imul(N, nt)) | 0),
        (e = (e + Math.imul(C, et)) | 0),
        (p = (p + Math.imul(C, nt)) | 0),
        (a = (a + Math.imul(k, ht)) | 0),
        (e = (e + Math.imul(k, ot)) | 0),
        (e = (e + Math.imul(L, ht)) | 0),
        (p = (p + Math.imul(L, ot)) | 0),
        (a = (a + Math.imul(U, ft)) | 0),
        (e = (e + Math.imul(U, st)) | 0),
        (e = (e + Math.imul(S, ft)) | 0),
        (p = (p + Math.imul(S, st)) | 0),
        (a = (a + Math.imul(I, ut)) | 0),
        (e = (e + Math.imul(I, at)) | 0),
        (e = (e + Math.imul(F, ut)) | 0),
        (p = (p + Math.imul(F, at)) | 0),
        (a = (a + Math.imul(M, lt)) | 0),
        (e = (e + Math.imul(M, pt)) | 0),
        (e = (e + Math.imul(x, lt)) | 0),
        (p = (p + Math.imul(x, pt)) | 0);
      var Zt = (((m + a) | 0) + ((e & 8191) << 13)) | 0;
      (m = (((p + (e >>> 13)) | 0) + (Zt >>> 26)) | 0),
        (Zt &= 67108863),
        (a = Math.imul(K, J)),
        (e = Math.imul(K, V)),
        (e = (e + Math.imul(W, J)) | 0),
        (p = Math.imul(W, V)),
        (a = (a + Math.imul(z, X)) | 0),
        (e = (e + Math.imul(z, Q)) | 0),
        (e = (e + Math.imul(G, X)) | 0),
        (p = (p + Math.imul(G, Q)) | 0),
        (a = (a + Math.imul(O, j)) | 0),
        (e = (e + Math.imul(O, tt)) | 0),
        (e = (e + Math.imul(Z, j)) | 0),
        (p = (p + Math.imul(Z, tt)) | 0),
        (a = (a + Math.imul(P, rt)) | 0),
        (e = (e + Math.imul(P, it)) | 0),
        (e = (e + Math.imul($, rt)) | 0),
        (p = (p + Math.imul($, it)) | 0),
        (a = (a + Math.imul(q, et)) | 0),
        (e = (e + Math.imul(q, nt)) | 0),
        (e = (e + Math.imul(D, et)) | 0),
        (p = (p + Math.imul(D, nt)) | 0),
        (a = (a + Math.imul(N, ht)) | 0),
        (e = (e + Math.imul(N, ot)) | 0),
        (e = (e + Math.imul(C, ht)) | 0),
        (p = (p + Math.imul(C, ot)) | 0),
        (a = (a + Math.imul(k, ft)) | 0),
        (e = (e + Math.imul(k, st)) | 0),
        (e = (e + Math.imul(L, ft)) | 0),
        (p = (p + Math.imul(L, st)) | 0),
        (a = (a + Math.imul(U, ut)) | 0),
        (e = (e + Math.imul(U, at)) | 0),
        (e = (e + Math.imul(S, ut)) | 0),
        (p = (p + Math.imul(S, at)) | 0),
        (a = (a + Math.imul(I, lt)) | 0),
        (e = (e + Math.imul(I, pt)) | 0),
        (e = (e + Math.imul(F, lt)) | 0),
        (p = (p + Math.imul(F, pt)) | 0);
      var zt = (((m + a) | 0) + ((e & 8191) << 13)) | 0;
      (m = (((p + (e >>> 13)) | 0) + (zt >>> 26)) | 0),
        (zt &= 67108863),
        (a = Math.imul(K, X)),
        (e = Math.imul(K, Q)),
        (e = (e + Math.imul(W, X)) | 0),
        (p = Math.imul(W, Q)),
        (a = (a + Math.imul(z, j)) | 0),
        (e = (e + Math.imul(z, tt)) | 0),
        (e = (e + Math.imul(G, j)) | 0),
        (p = (p + Math.imul(G, tt)) | 0),
        (a = (a + Math.imul(O, rt)) | 0),
        (e = (e + Math.imul(O, it)) | 0),
        (e = (e + Math.imul(Z, rt)) | 0),
        (p = (p + Math.imul(Z, it)) | 0),
        (a = (a + Math.imul(P, et)) | 0),
        (e = (e + Math.imul(P, nt)) | 0),
        (e = (e + Math.imul($, et)) | 0),
        (p = (p + Math.imul($, nt)) | 0),
        (a = (a + Math.imul(q, ht)) | 0),
        (e = (e + Math.imul(q, ot)) | 0),
        (e = (e + Math.imul(D, ht)) | 0),
        (p = (p + Math.imul(D, ot)) | 0),
        (a = (a + Math.imul(N, ft)) | 0),
        (e = (e + Math.imul(N, st)) | 0),
        (e = (e + Math.imul(C, ft)) | 0),
        (p = (p + Math.imul(C, st)) | 0),
        (a = (a + Math.imul(k, ut)) | 0),
        (e = (e + Math.imul(k, at)) | 0),
        (e = (e + Math.imul(L, ut)) | 0),
        (p = (p + Math.imul(L, at)) | 0),
        (a = (a + Math.imul(U, lt)) | 0),
        (e = (e + Math.imul(U, pt)) | 0),
        (e = (e + Math.imul(S, lt)) | 0),
        (p = (p + Math.imul(S, pt)) | 0);
      var Gt = (((m + a) | 0) + ((e & 8191) << 13)) | 0;
      (m = (((p + (e >>> 13)) | 0) + (Gt >>> 26)) | 0),
        (Gt &= 67108863),
        (a = Math.imul(K, j)),
        (e = Math.imul(K, tt)),
        (e = (e + Math.imul(W, j)) | 0),
        (p = Math.imul(W, tt)),
        (a = (a + Math.imul(z, rt)) | 0),
        (e = (e + Math.imul(z, it)) | 0),
        (e = (e + Math.imul(G, rt)) | 0),
        (p = (p + Math.imul(G, it)) | 0),
        (a = (a + Math.imul(O, et)) | 0),
        (e = (e + Math.imul(O, nt)) | 0),
        (e = (e + Math.imul(Z, et)) | 0),
        (p = (p + Math.imul(Z, nt)) | 0),
        (a = (a + Math.imul(P, ht)) | 0),
        (e = (e + Math.imul(P, ot)) | 0),
        (e = (e + Math.imul($, ht)) | 0),
        (p = (p + Math.imul($, ot)) | 0),
        (a = (a + Math.imul(q, ft)) | 0),
        (e = (e + Math.imul(q, st)) | 0),
        (e = (e + Math.imul(D, ft)) | 0),
        (p = (p + Math.imul(D, st)) | 0),
        (a = (a + Math.imul(N, ut)) | 0),
        (e = (e + Math.imul(N, at)) | 0),
        (e = (e + Math.imul(C, ut)) | 0),
        (p = (p + Math.imul(C, at)) | 0),
        (a = (a + Math.imul(k, lt)) | 0),
        (e = (e + Math.imul(k, pt)) | 0),
        (e = (e + Math.imul(L, lt)) | 0),
        (p = (p + Math.imul(L, pt)) | 0);
      var Kt = (((m + a) | 0) + ((e & 8191) << 13)) | 0;
      (m = (((p + (e >>> 13)) | 0) + (Kt >>> 26)) | 0),
        (Kt &= 67108863),
        (a = Math.imul(K, rt)),
        (e = Math.imul(K, it)),
        (e = (e + Math.imul(W, rt)) | 0),
        (p = Math.imul(W, it)),
        (a = (a + Math.imul(z, et)) | 0),
        (e = (e + Math.imul(z, nt)) | 0),
        (e = (e + Math.imul(G, et)) | 0),
        (p = (p + Math.imul(G, nt)) | 0),
        (a = (a + Math.imul(O, ht)) | 0),
        (e = (e + Math.imul(O, ot)) | 0),
        (e = (e + Math.imul(Z, ht)) | 0),
        (p = (p + Math.imul(Z, ot)) | 0),
        (a = (a + Math.imul(P, ft)) | 0),
        (e = (e + Math.imul(P, st)) | 0),
        (e = (e + Math.imul($, ft)) | 0),
        (p = (p + Math.imul($, st)) | 0),
        (a = (a + Math.imul(q, ut)) | 0),
        (e = (e + Math.imul(q, at)) | 0),
        (e = (e + Math.imul(D, ut)) | 0),
        (p = (p + Math.imul(D, at)) | 0),
        (a = (a + Math.imul(N, lt)) | 0),
        (e = (e + Math.imul(N, pt)) | 0),
        (e = (e + Math.imul(C, lt)) | 0),
        (p = (p + Math.imul(C, pt)) | 0);
      var Wt = (((m + a) | 0) + ((e & 8191) << 13)) | 0;
      (m = (((p + (e >>> 13)) | 0) + (Wt >>> 26)) | 0),
        (Wt &= 67108863),
        (a = Math.imul(K, et)),
        (e = Math.imul(K, nt)),
        (e = (e + Math.imul(W, et)) | 0),
        (p = Math.imul(W, nt)),
        (a = (a + Math.imul(z, ht)) | 0),
        (e = (e + Math.imul(z, ot)) | 0),
        (e = (e + Math.imul(G, ht)) | 0),
        (p = (p + Math.imul(G, ot)) | 0),
        (a = (a + Math.imul(O, ft)) | 0),
        (e = (e + Math.imul(O, st)) | 0),
        (e = (e + Math.imul(Z, ft)) | 0),
        (p = (p + Math.imul(Z, st)) | 0),
        (a = (a + Math.imul(P, ut)) | 0),
        (e = (e + Math.imul(P, at)) | 0),
        (e = (e + Math.imul($, ut)) | 0),
        (p = (p + Math.imul($, at)) | 0),
        (a = (a + Math.imul(q, lt)) | 0),
        (e = (e + Math.imul(q, pt)) | 0),
        (e = (e + Math.imul(D, lt)) | 0),
        (p = (p + Math.imul(D, pt)) | 0);
      var Yt = (((m + a) | 0) + ((e & 8191) << 13)) | 0;
      (m = (((p + (e >>> 13)) | 0) + (Yt >>> 26)) | 0),
        (Yt &= 67108863),
        (a = Math.imul(K, ht)),
        (e = Math.imul(K, ot)),
        (e = (e + Math.imul(W, ht)) | 0),
        (p = Math.imul(W, ot)),
        (a = (a + Math.imul(z, ft)) | 0),
        (e = (e + Math.imul(z, st)) | 0),
        (e = (e + Math.imul(G, ft)) | 0),
        (p = (p + Math.imul(G, st)) | 0),
        (a = (a + Math.imul(O, ut)) | 0),
        (e = (e + Math.imul(O, at)) | 0),
        (e = (e + Math.imul(Z, ut)) | 0),
        (p = (p + Math.imul(Z, at)) | 0),
        (a = (a + Math.imul(P, lt)) | 0),
        (e = (e + Math.imul(P, pt)) | 0),
        (e = (e + Math.imul($, lt)) | 0),
        (p = (p + Math.imul($, pt)) | 0);
      var Ht = (((m + a) | 0) + ((e & 8191) << 13)) | 0;
      (m = (((p + (e >>> 13)) | 0) + (Ht >>> 26)) | 0),
        (Ht &= 67108863),
        (a = Math.imul(K, ft)),
        (e = Math.imul(K, st)),
        (e = (e + Math.imul(W, ft)) | 0),
        (p = Math.imul(W, st)),
        (a = (a + Math.imul(z, ut)) | 0),
        (e = (e + Math.imul(z, at)) | 0),
        (e = (e + Math.imul(G, ut)) | 0),
        (p = (p + Math.imul(G, at)) | 0),
        (a = (a + Math.imul(O, lt)) | 0),
        (e = (e + Math.imul(O, pt)) | 0),
        (e = (e + Math.imul(Z, lt)) | 0),
        (p = (p + Math.imul(Z, pt)) | 0);
      var Jt = (((m + a) | 0) + ((e & 8191) << 13)) | 0;
      (m = (((p + (e >>> 13)) | 0) + (Jt >>> 26)) | 0),
        (Jt &= 67108863),
        (a = Math.imul(K, ut)),
        (e = Math.imul(K, at)),
        (e = (e + Math.imul(W, ut)) | 0),
        (p = Math.imul(W, at)),
        (a = (a + Math.imul(z, lt)) | 0),
        (e = (e + Math.imul(z, pt)) | 0),
        (e = (e + Math.imul(G, lt)) | 0),
        (p = (p + Math.imul(G, pt)) | 0);
      var Vt = (((m + a) | 0) + ((e & 8191) << 13)) | 0;
      (m = (((p + (e >>> 13)) | 0) + (Vt >>> 26)) | 0),
        (Vt &= 67108863),
        (a = Math.imul(K, lt)),
        (e = Math.imul(K, pt)),
        (e = (e + Math.imul(W, lt)) | 0),
        (p = Math.imul(W, pt));
      var Xt = (((m + a) | 0) + ((e & 8191) << 13)) | 0;
      return (
        (m = (((p + (e >>> 13)) | 0) + (Xt >>> 26)) | 0),
        (Xt &= 67108863),
        (d[0] = kt),
        (d[1] = Lt),
        (d[2] = Nt),
        (d[3] = Ct),
        (d[4] = qt),
        (d[5] = Dt),
        (d[6] = Pt),
        (d[7] = $t),
        (d[8] = Ot),
        (d[9] = Zt),
        (d[10] = zt),
        (d[11] = Gt),
        (d[12] = Kt),
        (d[13] = Wt),
        (d[14] = Yt),
        (d[15] = Ht),
        (d[16] = Jt),
        (d[17] = Vt),
        (d[18] = Xt),
        m !== 0 && ((d[19] = m), f.length++),
        f
      );
    };
    Math.imul || (sr = fr);
    function ur(c, t, n) {
      (n.negative = t.negative ^ c.negative), (n.length = c.length + t.length);
      for (var f = 0, s = 0, l = 0; l < n.length - 1; l++) {
        var d = s;
        s = 0;
        for (
          var m = f & 67108863,
            a = Math.min(l, t.length - 1),
            e = Math.max(0, l - c.length + 1);
          e <= a;
          e++
        ) {
          var p = l - e,
            y = c.words[p] | 0,
            M = t.words[e] | 0,
            x = y * M,
            E = x & 67108863;
          (d = (d + ((x / 67108864) | 0)) | 0),
            (E = (E + m) | 0),
            (m = E & 67108863),
            (d = (d + (E >>> 26)) | 0),
            (s += d >>> 26),
            (d &= 67108863);
        }
        (n.words[l] = m), (f = d), (d = s);
      }
      return f !== 0 ? (n.words[l] = f) : n.length--, n._strip();
    }
    function ar(c, t, n) {
      return ur(c, t, n);
    }
    h.prototype.mulTo = function (t, n) {
      var f,
        s = this.length + t.length;
      return (
        this.length === 10 && t.length === 10
          ? (f = sr(this, t, n))
          : s < 63
          ? (f = fr(this, t, n))
          : s < 1024
          ? (f = ur(this, t, n))
          : (f = ar(this, t, n)),
        f
      );
    };
    function gt(c, t) {
      (this.x = c), (this.y = t);
    }
    (gt.prototype.makeRBT = function (t) {
      for (
        var n = new Array(t), f = h.prototype._countBits(t) - 1, s = 0;
        s < t;
        s++
      )
        n[s] = this.revBin(s, f, t);
      return n;
    }),
      (gt.prototype.revBin = function (t, n, f) {
        if (t === 0 || t === f - 1) return t;
        for (var s = 0, l = 0; l < n; l++)
          (s |= (t & 1) << (n - l - 1)), (t >>= 1);
        return s;
      }),
      (gt.prototype.permute = function (t, n, f, s, l, d) {
        for (var m = 0; m < d; m++) (s[m] = n[t[m]]), (l[m] = f[t[m]]);
      }),
      (gt.prototype.transform = function (t, n, f, s, l, d) {
        this.permute(d, t, n, f, s, l);
        for (var m = 1; m < l; m <<= 1)
          for (
            var a = m << 1,
              e = Math.cos((2 * Math.PI) / a),
              p = Math.sin((2 * Math.PI) / a),
              y = 0;
            y < l;
            y += a
          )
            for (var M = e, x = p, E = 0; E < m; E++) {
              var I = f[y + E],
                F = s[y + E],
                yt = f[y + E + m],
                U = s[y + E + m],
                S = M * yt - x * U;
              (U = M * U + x * yt),
                (yt = S),
                (f[y + E] = I + yt),
                (s[y + E] = F + U),
                (f[y + E + m] = I - yt),
                (s[y + E + m] = F - U),
                E !== a && ((S = e * M - p * x), (x = e * x + p * M), (M = S));
            }
      }),
      (gt.prototype.guessLen13b = function (t, n) {
        var f = Math.max(n, t) | 1,
          s = f & 1,
          l = 0;
        for (f = (f / 2) | 0; f; f = f >>> 1) l++;
        return 1 << (l + 1 + s);
      }),
      (gt.prototype.conjugate = function (t, n, f) {
        if (!(f <= 1))
          for (var s = 0; s < f / 2; s++) {
            var l = t[s];
            (t[s] = t[f - s - 1]),
              (t[f - s - 1] = l),
              (l = n[s]),
              (n[s] = -n[f - s - 1]),
              (n[f - s - 1] = -l);
          }
      }),
      (gt.prototype.normalize13b = function (t, n) {
        for (var f = 0, s = 0; s < n / 2; s++) {
          var l =
            Math.round(t[2 * s + 1] / n) * 8192 + Math.round(t[2 * s] / n) + f;
          (t[s] = l & 67108863),
            l < 67108864 ? (f = 0) : (f = (l / 67108864) | 0);
        }
        return t;
      }),
      (gt.prototype.convert13b = function (t, n, f, s) {
        for (var l = 0, d = 0; d < n; d++)
          (l = l + (t[d] | 0)),
            (f[2 * d] = l & 8191),
            (l = l >>> 13),
            (f[2 * d + 1] = l & 8191),
            (l = l >>> 13);
        for (d = 2 * n; d < s; ++d) f[d] = 0;
        r(l === 0), r((l & -8192) === 0);
      }),
      (gt.prototype.stub = function (t) {
        for (var n = new Array(t), f = 0; f < t; f++) n[f] = 0;
        return n;
      }),
      (gt.prototype.mulp = function (t, n, f) {
        var s = 2 * this.guessLen13b(t.length, n.length),
          l = this.makeRBT(s),
          d = this.stub(s),
          m = new Array(s),
          a = new Array(s),
          e = new Array(s),
          p = new Array(s),
          y = new Array(s),
          M = new Array(s),
          x = f.words;
        (x.length = s),
          this.convert13b(t.words, t.length, m, s),
          this.convert13b(n.words, n.length, p, s),
          this.transform(m, d, a, e, s, l),
          this.transform(p, d, y, M, s, l);
        for (var E = 0; E < s; E++) {
          var I = a[E] * y[E] - e[E] * M[E];
          (e[E] = a[E] * M[E] + e[E] * y[E]), (a[E] = I);
        }
        return (
          this.conjugate(a, e, s),
          this.transform(a, e, x, d, s, l),
          this.conjugate(x, d, s),
          this.normalize13b(x, s),
          (f.negative = t.negative ^ n.negative),
          (f.length = t.length + n.length),
          f._strip()
        );
      }),
      (h.prototype.mul = function (t) {
        var n = new h(null);
        return (n.words = new Array(this.length + t.length)), this.mulTo(t, n);
      }),
      (h.prototype.mulf = function (t) {
        var n = new h(null);
        return (n.words = new Array(this.length + t.length)), ar(this, t, n);
      }),
      (h.prototype.imul = function (t) {
        return this.clone().mulTo(t, this);
      }),
      (h.prototype.imuln = function (t) {
        var n = t < 0;
        n && (t = -t), r(typeof t == "number"), r(t < 67108864);
        for (var f = 0, s = 0; s < this.length; s++) {
          var l = (this.words[s] | 0) * t,
            d = (l & 67108863) + (f & 67108863);
          (f >>= 26),
            (f += (l / 67108864) | 0),
            (f += d >>> 26),
            (this.words[s] = d & 67108863);
        }
        return (
          f !== 0 && ((this.words[s] = f), this.length++),
          (this.length = t === 0 ? 1 : this.length),
          n ? this.ineg() : this
        );
      }),
      (h.prototype.muln = function (t) {
        return this.clone().imuln(t);
      }),
      (h.prototype.sqr = function () {
        return this.mul(this);
      }),
      (h.prototype.isqr = function () {
        return this.imul(this.clone());
      }),
      (h.prototype.pow = function (t) {
        var n = Qr(t);
        if (n.length === 0) return new h(1);
        for (var f = this, s = 0; s < n.length && n[s] === 0; s++, f = f.sqr());
        if (++s < n.length)
          for (var l = f.sqr(); s < n.length; s++, l = l.sqr())
            n[s] !== 0 && (f = f.mul(l));
        return f;
      }),
      (h.prototype.iushln = function (t) {
        r(typeof t == "number" && t >= 0);
        var n = t % 26,
          f = (t - n) / 26,
          s = (67108863 >>> (26 - n)) << (26 - n),
          l;
        if (n !== 0) {
          var d = 0;
          for (l = 0; l < this.length; l++) {
            var m = this.words[l] & s,
              a = ((this.words[l] | 0) - m) << n;
            (this.words[l] = a | d), (d = m >>> (26 - n));
          }
          d && ((this.words[l] = d), this.length++);
        }
        if (f !== 0) {
          for (l = this.length - 1; l >= 0; l--)
            this.words[l + f] = this.words[l];
          for (l = 0; l < f; l++) this.words[l] = 0;
          this.length += f;
        }
        return this._strip();
      }),
      (h.prototype.ishln = function (t) {
        return r(this.negative === 0), this.iushln(t);
      }),
      (h.prototype.iushrn = function (t, n, f) {
        r(typeof t == "number" && t >= 0);
        var s;
        n ? (s = (n - (n % 26)) / 26) : (s = 0);
        var l = t % 26,
          d = Math.min((t - l) / 26, this.length),
          m = 67108863 ^ ((67108863 >>> l) << l),
          a = f;
        if (((s -= d), (s = Math.max(0, s)), a)) {
          for (var e = 0; e < d; e++) a.words[e] = this.words[e];
          a.length = d;
        }
        if (d !== 0)
          if (this.length > d)
            for (this.length -= d, e = 0; e < this.length; e++)
              this.words[e] = this.words[e + d];
          else (this.words[0] = 0), (this.length = 1);
        var p = 0;
        for (e = this.length - 1; e >= 0 && (p !== 0 || e >= s); e--) {
          var y = this.words[e] | 0;
          (this.words[e] = (p << (26 - l)) | (y >>> l)), (p = y & m);
        }
        return (
          a && p !== 0 && (a.words[a.length++] = p),
          this.length === 0 && ((this.words[0] = 0), (this.length = 1)),
          this._strip()
        );
      }),
      (h.prototype.ishrn = function (t, n, f) {
        return r(this.negative === 0), this.iushrn(t, n, f);
      }),
      (h.prototype.shln = function (t) {
        return this.clone().ishln(t);
      }),
      (h.prototype.ushln = function (t) {
        return this.clone().iushln(t);
      }),
      (h.prototype.shrn = function (t) {
        return this.clone().ishrn(t);
      }),
      (h.prototype.ushrn = function (t) {
        return this.clone().iushrn(t);
      }),
      (h.prototype.testn = function (t) {
        r(typeof t == "number" && t >= 0);
        var n = t % 26,
          f = (t - n) / 26,
          s = 1 << n;
        if (this.length <= f) return !1;
        var l = this.words[f];
        return !!(l & s);
      }),
      (h.prototype.imaskn = function (t) {
        r(typeof t == "number" && t >= 0);
        var n = t % 26,
          f = (t - n) / 26;
        if (
          (r(this.negative === 0, "imaskn works only with positive numbers"),
          this.length <= f)
        )
          return this;
        if (
          (n !== 0 && f++, (this.length = Math.min(f, this.length)), n !== 0)
        ) {
          var s = 67108863 ^ ((67108863 >>> n) << n);
          this.words[this.length - 1] &= s;
        }
        return this._strip();
      }),
      (h.prototype.maskn = function (t) {
        return this.clone().imaskn(t);
      }),
      (h.prototype.iaddn = function (t) {
        return (
          r(typeof t == "number"),
          r(t < 67108864),
          t < 0
            ? this.isubn(-t)
            : this.negative !== 0
            ? this.length === 1 && (this.words[0] | 0) <= t
              ? ((this.words[0] = t - (this.words[0] | 0)),
                (this.negative = 0),
                this)
              : ((this.negative = 0), this.isubn(t), (this.negative = 1), this)
            : this._iaddn(t)
        );
      }),
      (h.prototype._iaddn = function (t) {
        this.words[0] += t;
        for (var n = 0; n < this.length && this.words[n] >= 67108864; n++)
          (this.words[n] -= 67108864),
            n === this.length - 1
              ? (this.words[n + 1] = 1)
              : this.words[n + 1]++;
        return (this.length = Math.max(this.length, n + 1)), this;
      }),
      (h.prototype.isubn = function (t) {
        if ((r(typeof t == "number"), r(t < 67108864), t < 0))
          return this.iaddn(-t);
        if (this.negative !== 0)
          return (this.negative = 0), this.iaddn(t), (this.negative = 1), this;
        if (((this.words[0] -= t), this.length === 1 && this.words[0] < 0))
          (this.words[0] = -this.words[0]), (this.negative = 1);
        else
          for (var n = 0; n < this.length && this.words[n] < 0; n++)
            (this.words[n] += 67108864), (this.words[n + 1] -= 1);
        return this._strip();
      }),
      (h.prototype.addn = function (t) {
        return this.clone().iaddn(t);
      }),
      (h.prototype.subn = function (t) {
        return this.clone().isubn(t);
      }),
      (h.prototype.iabs = function () {
        return (this.negative = 0), this;
      }),
      (h.prototype.abs = function () {
        return this.clone().iabs();
      }),
      (h.prototype._ishlnsubmul = function (t, n, f) {
        var s = t.length + f,
          l;
        this._expand(s);
        var d,
          m = 0;
        for (l = 0; l < t.length; l++) {
          d = (this.words[l + f] | 0) + m;
          var a = (t.words[l] | 0) * n;
          (d -= a & 67108863),
            (m = (d >> 26) - ((a / 67108864) | 0)),
            (this.words[l + f] = d & 67108863);
        }
        for (; l < this.length - f; l++)
          (d = (this.words[l + f] | 0) + m),
            (m = d >> 26),
            (this.words[l + f] = d & 67108863);
        if (m === 0) return this._strip();
        for (r(m === -1), m = 0, l = 0; l < this.length; l++)
          (d = -(this.words[l] | 0) + m),
            (m = d >> 26),
            (this.words[l] = d & 67108863);
        return (this.negative = 1), this._strip();
      }),
      (h.prototype._wordDiv = function (t, n) {
        var f = this.length - t.length,
          s = this.clone(),
          l = t,
          d = l.words[l.length - 1] | 0,
          m = this._countBits(d);
        (f = 26 - m),
          f !== 0 &&
            ((l = l.ushln(f)), s.iushln(f), (d = l.words[l.length - 1] | 0));
        var a = s.length - l.length,
          e;
        if (n !== "mod") {
          (e = new h(null)),
            (e.length = a + 1),
            (e.words = new Array(e.length));
          for (var p = 0; p < e.length; p++) e.words[p] = 0;
        }
        var y = s.clone()._ishlnsubmul(l, 1, a);
        y.negative === 0 && ((s = y), e && (e.words[a] = 1));
        for (var M = a - 1; M >= 0; M--) {
          var x =
            (s.words[l.length + M] | 0) * 67108864 +
            (s.words[l.length + M - 1] | 0);
          for (
            x = Math.min((x / d) | 0, 67108863), s._ishlnsubmul(l, x, M);
            s.negative !== 0;

          )
            x--,
              (s.negative = 0),
              s._ishlnsubmul(l, 1, M),
              s.isZero() || (s.negative ^= 1);
          e && (e.words[M] = x);
        }
        return (
          e && e._strip(),
          s._strip(),
          n !== "div" && f !== 0 && s.iushrn(f),
          { div: e || null, mod: s }
        );
      }),
      (h.prototype.divmod = function (t, n, f) {
        if ((r(!t.isZero()), this.isZero()))
          return { div: new h(0), mod: new h(0) };
        var s, l, d;
        return this.negative !== 0 && t.negative === 0
          ? ((d = this.neg().divmod(t, n)),
            n !== "mod" && (s = d.div.neg()),
            n !== "div" &&
              ((l = d.mod.neg()), f && l.negative !== 0 && l.iadd(t)),
            { div: s, mod: l })
          : this.negative === 0 && t.negative !== 0
          ? ((d = this.divmod(t.neg(), n)),
            n !== "mod" && (s = d.div.neg()),
            { div: s, mod: d.mod })
          : this.negative & t.negative
          ? ((d = this.neg().divmod(t.neg(), n)),
            n !== "div" &&
              ((l = d.mod.neg()), f && l.negative !== 0 && l.isub(t)),
            { div: d.div, mod: l })
          : t.length > this.length || this.cmp(t) < 0
          ? { div: new h(0), mod: this }
          : t.length === 1
          ? n === "div"
            ? { div: this.divn(t.words[0]), mod: null }
            : n === "mod"
            ? { div: null, mod: new h(this.modrn(t.words[0])) }
            : { div: this.divn(t.words[0]), mod: new h(this.modrn(t.words[0])) }
          : this._wordDiv(t, n);
      }),
      (h.prototype.div = function (t) {
        return this.divmod(t, "div", !1).div;
      }),
      (h.prototype.mod = function (t) {
        return this.divmod(t, "mod", !1).mod;
      }),
      (h.prototype.umod = function (t) {
        return this.divmod(t, "mod", !0).mod;
      }),
      (h.prototype.divRound = function (t) {
        var n = this.divmod(t);
        if (n.mod.isZero()) return n.div;
        var f = n.div.negative !== 0 ? n.mod.isub(t) : n.mod,
          s = t.ushrn(1),
          l = t.andln(1),
          d = f.cmp(s);
        return d < 0 || (l === 1 && d === 0)
          ? n.div
          : n.div.negative !== 0
          ? n.div.isubn(1)
          : n.div.iaddn(1);
      }),
      (h.prototype.modrn = function (t) {
        var n = t < 0;
        n && (t = -t), r(t <= 67108863);
        for (var f = (1 << 26) % t, s = 0, l = this.length - 1; l >= 0; l--)
          s = (f * s + (this.words[l] | 0)) % t;
        return n ? -s : s;
      }),
      (h.prototype.modn = function (t) {
        return this.modrn(t);
      }),
      (h.prototype.idivn = function (t) {
        var n = t < 0;
        n && (t = -t), r(t <= 67108863);
        for (var f = 0, s = this.length - 1; s >= 0; s--) {
          var l = (this.words[s] | 0) + f * 67108864;
          (this.words[s] = (l / t) | 0), (f = l % t);
        }
        return this._strip(), n ? this.ineg() : this;
      }),
      (h.prototype.divn = function (t) {
        return this.clone().idivn(t);
      }),
      (h.prototype.egcd = function (t) {
        r(t.negative === 0), r(!t.isZero());
        var n = this,
          f = t.clone();
        n.negative !== 0 ? (n = n.umod(t)) : (n = n.clone());
        for (
          var s = new h(1), l = new h(0), d = new h(0), m = new h(1), a = 0;
          n.isEven() && f.isEven();

        )
          n.iushrn(1), f.iushrn(1), ++a;
        for (var e = f.clone(), p = n.clone(); !n.isZero(); ) {
          for (var y = 0, M = 1; !(n.words[0] & M) && y < 26; ++y, M <<= 1);
          if (y > 0)
            for (n.iushrn(y); y-- > 0; )
              (s.isOdd() || l.isOdd()) && (s.iadd(e), l.isub(p)),
                s.iushrn(1),
                l.iushrn(1);
          for (var x = 0, E = 1; !(f.words[0] & E) && x < 26; ++x, E <<= 1);
          if (x > 0)
            for (f.iushrn(x); x-- > 0; )
              (d.isOdd() || m.isOdd()) && (d.iadd(e), m.isub(p)),
                d.iushrn(1),
                m.iushrn(1);
          n.cmp(f) >= 0
            ? (n.isub(f), s.isub(d), l.isub(m))
            : (f.isub(n), d.isub(s), m.isub(l));
        }
        return { a: d, b: m, gcd: f.iushln(a) };
      }),
      (h.prototype._invmp = function (t) {
        r(t.negative === 0), r(!t.isZero());
        var n = this,
          f = t.clone();
        n.negative !== 0 ? (n = n.umod(t)) : (n = n.clone());
        for (
          var s = new h(1), l = new h(0), d = f.clone();
          n.cmpn(1) > 0 && f.cmpn(1) > 0;

        ) {
          for (var m = 0, a = 1; !(n.words[0] & a) && m < 26; ++m, a <<= 1);
          if (m > 0)
            for (n.iushrn(m); m-- > 0; ) s.isOdd() && s.iadd(d), s.iushrn(1);
          for (var e = 0, p = 1; !(f.words[0] & p) && e < 26; ++e, p <<= 1);
          if (e > 0)
            for (f.iushrn(e); e-- > 0; ) l.isOdd() && l.iadd(d), l.iushrn(1);
          n.cmp(f) >= 0 ? (n.isub(f), s.isub(l)) : (f.isub(n), l.isub(s));
        }
        var y;
        return (
          n.cmpn(1) === 0 ? (y = s) : (y = l), y.cmpn(0) < 0 && y.iadd(t), y
        );
      }),
      (h.prototype.gcd = function (t) {
        if (this.isZero()) return t.abs();
        if (t.isZero()) return this.abs();
        var n = this.clone(),
          f = t.clone();
        (n.negative = 0), (f.negative = 0);
        for (var s = 0; n.isEven() && f.isEven(); s++) n.iushrn(1), f.iushrn(1);
        do {
          for (; n.isEven(); ) n.iushrn(1);
          for (; f.isEven(); ) f.iushrn(1);
          var l = n.cmp(f);
          if (l < 0) {
            var d = n;
            (n = f), (f = d);
          } else if (l === 0 || f.cmpn(1) === 0) break;
          n.isub(f);
        } while (!0);
        return f.iushln(s);
      }),
      (h.prototype.invm = function (t) {
        return this.egcd(t).a.umod(t);
      }),
      (h.prototype.isEven = function () {
        return (this.words[0] & 1) === 0;
      }),
      (h.prototype.isOdd = function () {
        return (this.words[0] & 1) === 1;
      }),
      (h.prototype.andln = function (t) {
        return this.words[0] & t;
      }),
      (h.prototype.bincn = function (t) {
        r(typeof t == "number");
        var n = t % 26,
          f = (t - n) / 26,
          s = 1 << n;
        if (this.length <= f)
          return this._expand(f + 1), (this.words[f] |= s), this;
        for (var l = s, d = f; l !== 0 && d < this.length; d++) {
          var m = this.words[d] | 0;
          (m += l), (l = m >>> 26), (m &= 67108863), (this.words[d] = m);
        }
        return l !== 0 && ((this.words[d] = l), this.length++), this;
      }),
      (h.prototype.isZero = function () {
        return this.length === 1 && this.words[0] === 0;
      }),
      (h.prototype.cmpn = function (t) {
        var n = t < 0;
        if (this.negative !== 0 && !n) return -1;
        if (this.negative === 0 && n) return 1;
        this._strip();
        var f;
        if (this.length > 1) f = 1;
        else {
          n && (t = -t), r(t <= 67108863, "Number is too big");
          var s = this.words[0] | 0;
          f = s === t ? 0 : s < t ? -1 : 1;
        }
        return this.negative !== 0 ? -f | 0 : f;
      }),
      (h.prototype.cmp = function (t) {
        if (this.negative !== 0 && t.negative === 0) return -1;
        if (this.negative === 0 && t.negative !== 0) return 1;
        var n = this.ucmp(t);
        return this.negative !== 0 ? -n | 0 : n;
      }),
      (h.prototype.ucmp = function (t) {
        if (this.length > t.length) return 1;
        if (this.length < t.length) return -1;
        for (var n = 0, f = this.length - 1; f >= 0; f--) {
          var s = this.words[f] | 0,
            l = t.words[f] | 0;
          if (s !== l) {
            s < l ? (n = -1) : s > l && (n = 1);
            break;
          }
        }
        return n;
      }),
      (h.prototype.gtn = function (t) {
        return this.cmpn(t) === 1;
      }),
      (h.prototype.gt = function (t) {
        return this.cmp(t) === 1;
      }),
      (h.prototype.gten = function (t) {
        return this.cmpn(t) >= 0;
      }),
      (h.prototype.gte = function (t) {
        return this.cmp(t) >= 0;
      }),
      (h.prototype.ltn = function (t) {
        return this.cmpn(t) === -1;
      }),
      (h.prototype.lt = function (t) {
        return this.cmp(t) === -1;
      }),
      (h.prototype.lten = function (t) {
        return this.cmpn(t) <= 0;
      }),
      (h.prototype.lte = function (t) {
        return this.cmp(t) <= 0;
      }),
      (h.prototype.eqn = function (t) {
        return this.cmpn(t) === 0;
      }),
      (h.prototype.eq = function (t) {
        return this.cmp(t) === 0;
      }),
      (h.red = function (t) {
        return new T(t);
      }),
      (h.prototype.toRed = function (t) {
        return (
          r(!this.red, "Already a number in reduction context"),
          r(this.negative === 0, "red works only with positives"),
          t.convertTo(this)._forceRed(t)
        );
      }),
      (h.prototype.fromRed = function () {
        return (
          r(this.red, "fromRed works only with numbers in reduction context"),
          this.red.convertFrom(this)
        );
      }),
      (h.prototype._forceRed = function (t) {
        return (this.red = t), this;
      }),
      (h.prototype.forceRed = function (t) {
        return (
          r(!this.red, "Already a number in reduction context"),
          this._forceRed(t)
        );
      }),
      (h.prototype.redAdd = function (t) {
        return (
          r(this.red, "redAdd works only with red numbers"),
          this.red.add(this, t)
        );
      }),
      (h.prototype.redIAdd = function (t) {
        return (
          r(this.red, "redIAdd works only with red numbers"),
          this.red.iadd(this, t)
        );
      }),
      (h.prototype.redSub = function (t) {
        return (
          r(this.red, "redSub works only with red numbers"),
          this.red.sub(this, t)
        );
      }),
      (h.prototype.redISub = function (t) {
        return (
          r(this.red, "redISub works only with red numbers"),
          this.red.isub(this, t)
        );
      }),
      (h.prototype.redShl = function (t) {
        return (
          r(this.red, "redShl works only with red numbers"),
          this.red.shl(this, t)
        );
      }),
      (h.prototype.redMul = function (t) {
        return (
          r(this.red, "redMul works only with red numbers"),
          this.red._verify2(this, t),
          this.red.mul(this, t)
        );
      }),
      (h.prototype.redIMul = function (t) {
        return (
          r(this.red, "redMul works only with red numbers"),
          this.red._verify2(this, t),
          this.red.imul(this, t)
        );
      }),
      (h.prototype.redSqr = function () {
        return (
          r(this.red, "redSqr works only with red numbers"),
          this.red._verify1(this),
          this.red.sqr(this)
        );
      }),
      (h.prototype.redISqr = function () {
        return (
          r(this.red, "redISqr works only with red numbers"),
          this.red._verify1(this),
          this.red.isqr(this)
        );
      }),
      (h.prototype.redSqrt = function () {
        return (
          r(this.red, "redSqrt works only with red numbers"),
          this.red._verify1(this),
          this.red.sqrt(this)
        );
      }),
      (h.prototype.redInvm = function () {
        return (
          r(this.red, "redInvm works only with red numbers"),
          this.red._verify1(this),
          this.red.invm(this)
        );
      }),
      (h.prototype.redNeg = function () {
        return (
          r(this.red, "redNeg works only with red numbers"),
          this.red._verify1(this),
          this.red.neg(this)
        );
      }),
      (h.prototype.redPow = function (t) {
        return (
          r(this.red && !t.red, "redPow(normalNum)"),
          this.red._verify1(this),
          this.red.pow(this, t)
        );
      });
    var St = { k256: null, p224: null, p192: null, p25519: null };
    function mt(c, t) {
      (this.name = c),
        (this.p = new h(t, 16)),
        (this.n = this.p.bitLength()),
        (this.k = new h(1).iushln(this.n).isub(this.p)),
        (this.tmp = this._tmp());
    }
    (mt.prototype._tmp = function () {
      var t = new h(null);
      return (t.words = new Array(Math.ceil(this.n / 13))), t;
    }),
      (mt.prototype.ireduce = function (t) {
        var n = t,
          f;
        do
          this.split(n, this.tmp),
            (n = this.imulK(n)),
            (n = n.iadd(this.tmp)),
            (f = n.bitLength());
        while (f > this.n);
        var s = f < this.n ? -1 : n.ucmp(this.p);
        return (
          s === 0
            ? ((n.words[0] = 0), (n.length = 1))
            : s > 0
            ? n.isub(this.p)
            : n.strip !== void 0
            ? n.strip()
            : n._strip(),
          n
        );
      }),
      (mt.prototype.split = function (t, n) {
        t.iushrn(this.n, 0, n);
      }),
      (mt.prototype.imulK = function (t) {
        return t.imul(this.k);
      });
    function Ft() {
      mt.call(
        this,
        "k256",
        "ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff fffffffe fffffc2f"
      );
    }
    u(Ft, mt),
      (Ft.prototype.split = function (t, n) {
        for (var f = 4194303, s = Math.min(t.length, 9), l = 0; l < s; l++)
          n.words[l] = t.words[l];
        if (((n.length = s), t.length <= 9)) {
          (t.words[0] = 0), (t.length = 1);
          return;
        }
        var d = t.words[9];
        for (n.words[n.length++] = d & f, l = 10; l < t.length; l++) {
          var m = t.words[l] | 0;
          (t.words[l - 10] = ((m & f) << 4) | (d >>> 22)), (d = m);
        }
        (d >>>= 22),
          (t.words[l - 10] = d),
          d === 0 && t.length > 10 ? (t.length -= 10) : (t.length -= 9);
      }),
      (Ft.prototype.imulK = function (t) {
        (t.words[t.length] = 0), (t.words[t.length + 1] = 0), (t.length += 2);
        for (var n = 0, f = 0; f < t.length; f++) {
          var s = t.words[f] | 0;
          (n += s * 977),
            (t.words[f] = n & 67108863),
            (n = s * 64 + ((n / 67108864) | 0));
        }
        return (
          t.words[t.length - 1] === 0 &&
            (t.length--, t.words[t.length - 1] === 0 && t.length--),
          t
        );
      });
    function lr() {
      mt.call(
        this,
        "p224",
        "ffffffff ffffffff ffffffff ffffffff 00000000 00000000 00000001"
      );
    }
    u(lr, mt);
    function pr() {
      mt.call(
        this,
        "p192",
        "ffffffff ffffffff ffffffff fffffffe ffffffff ffffffff"
      );
    }
    u(pr, mt);
    function Tt() {
      mt.call(
        this,
        "25519",
        "7fffffffffffffff ffffffffffffffff ffffffffffffffff ffffffffffffffed"
      );
    }
    u(Tt, mt),
      (Tt.prototype.imulK = function (t) {
        for (var n = 0, f = 0; f < t.length; f++) {
          var s = (t.words[f] | 0) * 19 + n,
            l = s & 67108863;
          (s >>>= 26), (t.words[f] = l), (n = s);
        }
        return n !== 0 && (t.words[t.length++] = n), t;
      }),
      (h._prime = function (t) {
        if (St[t]) return St[t];
        var n;
        if (t === "k256") n = new Ft();
        else if (t === "p224") n = new lr();
        else if (t === "p192") n = new pr();
        else if (t === "p25519") n = new Tt();
        else throw new Error("Unknown prime " + t);
        return (St[t] = n), n;
      });
    function T(c) {
      if (typeof c == "string") {
        var t = h._prime(c);
        (this.m = t.p), (this.prime = t);
      } else
        r(c.gtn(1), "modulus must be greater than 1"),
          (this.m = c),
          (this.prime = null);
    }
    (T.prototype._verify1 = function (t) {
      r(t.negative === 0, "red works only with positives"),
        r(t.red, "red works only with red numbers");
    }),
      (T.prototype._verify2 = function (t, n) {
        r((t.negative | n.negative) === 0, "red works only with positives"),
          r(t.red && t.red === n.red, "red works only with red numbers");
      }),
      (T.prototype.imod = function (t) {
        return this.prime
          ? this.prime.ireduce(t)._forceRed(this)
          : (b(t, t.umod(this.m)._forceRed(this)), t);
      }),
      (T.prototype.neg = function (t) {
        return t.isZero() ? t.clone() : this.m.sub(t)._forceRed(this);
      }),
      (T.prototype.add = function (t, n) {
        this._verify2(t, n);
        var f = t.add(n);
        return f.cmp(this.m) >= 0 && f.isub(this.m), f._forceRed(this);
      }),
      (T.prototype.iadd = function (t, n) {
        this._verify2(t, n);
        var f = t.iadd(n);
        return f.cmp(this.m) >= 0 && f.isub(this.m), f;
      }),
      (T.prototype.sub = function (t, n) {
        this._verify2(t, n);
        var f = t.sub(n);
        return f.cmpn(0) < 0 && f.iadd(this.m), f._forceRed(this);
      }),
      (T.prototype.isub = function (t, n) {
        this._verify2(t, n);
        var f = t.isub(n);
        return f.cmpn(0) < 0 && f.iadd(this.m), f;
      }),
      (T.prototype.shl = function (t, n) {
        return this._verify1(t), this.imod(t.ushln(n));
      }),
      (T.prototype.imul = function (t, n) {
        return this._verify2(t, n), this.imod(t.imul(n));
      }),
      (T.prototype.mul = function (t, n) {
        return this._verify2(t, n), this.imod(t.mul(n));
      }),
      (T.prototype.isqr = function (t) {
        return this.imul(t, t.clone());
      }),
      (T.prototype.sqr = function (t) {
        return this.mul(t, t);
      }),
      (T.prototype.sqrt = function (t) {
        if (t.isZero()) return t.clone();
        var n = this.m.andln(3);
        if ((r(n % 2 === 1), n === 3)) {
          var f = this.m.add(new h(1)).iushrn(2);
          return this.pow(t, f);
        }
        for (var s = this.m.subn(1), l = 0; !s.isZero() && s.andln(1) === 0; )
          l++, s.iushrn(1);
        r(!s.isZero());
        var d = new h(1).toRed(this),
          m = d.redNeg(),
          a = this.m.subn(1).iushrn(1),
          e = this.m.bitLength();
        for (e = new h(2 * e * e).toRed(this); this.pow(e, a).cmp(m) !== 0; )
          e.redIAdd(m);
        for (
          var p = this.pow(e, s),
            y = this.pow(t, s.addn(1).iushrn(1)),
            M = this.pow(t, s),
            x = l;
          M.cmp(d) !== 0;

        ) {
          for (var E = M, I = 0; E.cmp(d) !== 0; I++) E = E.redSqr();
          r(I < x);
          var F = this.pow(p, new h(1).iushln(x - I - 1));
          (y = y.redMul(F)), (p = F.redSqr()), (M = M.redMul(p)), (x = I);
        }
        return y;
      }),
      (T.prototype.invm = function (t) {
        var n = t._invmp(this.m);
        return n.negative !== 0
          ? ((n.negative = 0), this.imod(n).redNeg())
          : this.imod(n);
      }),
      (T.prototype.pow = function (t, n) {
        if (n.isZero()) return new h(1).toRed(this);
        if (n.cmpn(1) === 0) return t.clone();
        var f = 4,
          s = new Array(1 << f);
        (s[0] = new h(1).toRed(this)), (s[1] = t);
        for (var l = 2; l < s.length; l++) s[l] = this.mul(s[l - 1], t);
        var d = s[0],
          m = 0,
          a = 0,
          e = n.bitLength() % 26;
        for (e === 0 && (e = 26), l = n.length - 1; l >= 0; l--) {
          for (var p = n.words[l], y = e - 1; y >= 0; y--) {
            var M = (p >> y) & 1;
            if ((d !== s[0] && (d = this.sqr(d)), M === 0 && m === 0)) {
              a = 0;
              continue;
            }
            (m <<= 1),
              (m |= M),
              a++,
              !(a !== f && (l !== 0 || y !== 0)) &&
                ((d = this.mul(d, s[m])), (a = 0), (m = 0));
          }
          e = 26;
        }
        return d;
      }),
      (T.prototype.convertTo = function (t) {
        var n = t.umod(this.m);
        return n === t ? n.clone() : n;
      }),
      (T.prototype.convertFrom = function (t) {
        var n = t.clone();
        return (n.red = null), n;
      }),
      (h.mont = function (t) {
        return new xt(t);
      });
    function xt(c) {
      T.call(this, c),
        (this.shift = this.m.bitLength()),
        this.shift % 26 !== 0 && (this.shift += 26 - (this.shift % 26)),
        (this.r = new h(1).iushln(this.shift)),
        (this.r2 = this.imod(this.r.sqr())),
        (this.rinv = this.r._invmp(this.m)),
        (this.minv = this.rinv.mul(this.r).isubn(1).div(this.m)),
        (this.minv = this.minv.umod(this.r)),
        (this.minv = this.r.sub(this.minv));
    }
    u(xt, T),
      (xt.prototype.convertTo = function (t) {
        return this.imod(t.ushln(this.shift));
      }),
      (xt.prototype.convertFrom = function (t) {
        var n = this.imod(t.mul(this.rinv));
        return (n.red = null), n;
      }),
      (xt.prototype.imul = function (t, n) {
        if (t.isZero() || n.isZero())
          return (t.words[0] = 0), (t.length = 1), t;
        var f = t.imul(n),
          s = f.maskn(this.shift).mul(this.minv).imaskn(this.shift).mul(this.m),
          l = f.isub(s).iushrn(this.shift),
          d = l;
        return (
          l.cmp(this.m) >= 0
            ? (d = l.isub(this.m))
            : l.cmpn(0) < 0 && (d = l.iadd(this.m)),
          d._forceRed(this)
        );
      }),
      (xt.prototype.mul = function (t, n) {
        if (t.isZero() || n.isZero()) return new h(0)._forceRed(this);
        var f = t.mul(n),
          s = f.maskn(this.shift).mul(this.minv).imaskn(this.shift).mul(this.m),
          l = f.isub(s).iushrn(this.shift),
          d = l;
        return (
          l.cmp(this.m) >= 0
            ? (d = l.isub(this.m))
            : l.cmpn(0) < 0 && (d = l.iadd(this.m)),
          d._forceRed(this)
        );
      }),
      (xt.prototype.invm = function (t) {
        var n = this.imod(t._invmp(this.m).mul(this.r2));
        return n._forceRed(this);
      });
  })(typeof or > "u" || or, Hr);
});
export { bi as a };
