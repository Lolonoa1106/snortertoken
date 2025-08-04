import { a as yi } from "./chunk-G7WS5QZ5.js";
import { c as Bs, d as Au } from "./chunk-I34GCY7M.js";
import {
  a as K,
  b as Y,
  d as et,
  e as ne,
  f as Gt,
  g as Ls,
  i as gt,
  j as vs,
  l as E,
} from "./chunk-UUTKIRVD.js";
var jt,
  _i = ne(() => {
    "use strict";
    jt =
      typeof globalThis == "object" && "crypto" in globalThis
        ? globalThis.crypto
        : void 0;
  });
function Yt(r) {
  return (
    r instanceof Uint8Array ||
    (ArrayBuffer.isView(r) && r.constructor.name === "Uint8Array")
  );
}
function Nt(r) {
  if (!Number.isSafeInteger(r) || r < 0)
    throw new Error("positive integer expected, got " + r);
}
function Ee(r, ...e) {
  if (!Yt(r)) throw new Error("Uint8Array expected");
  if (e.length > 0 && !e.includes(r.length))
    throw new Error(
      "Uint8Array expected of length " + e + ", got length=" + r.length
    );
}
function _r(r) {
  if (typeof r != "function" || typeof r.create != "function")
    throw new Error("Hash should be wrapped by utils.createHasher");
  Nt(r.outputLen), Nt(r.blockLen);
}
function _t(r, e = !0) {
  if (r.destroyed) throw new Error("Hash instance has been destroyed");
  if (e && r.finished) throw new Error("Hash#digest() has already been called");
}
function mr(r, e) {
  Ee(r);
  let t = e.outputLen;
  if (r.length < t)
    throw new Error(
      "digestInto() expects output buffer of length at least " + t
    );
}
function bi(r) {
  return new Uint32Array(r.buffer, r.byteOffset, Math.floor(r.byteLength / 4));
}
function Ze(...r) {
  for (let e = 0; e < r.length; e++) r[e].fill(0);
}
function br(r) {
  return new DataView(r.buffer, r.byteOffset, r.byteLength);
}
function tt(r, e) {
  return (r << (32 - e)) | (r >>> e);
}
function Iu(r) {
  return (
    ((r << 24) & 4278190080) |
    ((r << 8) & 16711680) |
    ((r >>> 8) & 65280) |
    ((r >>> 24) & 255)
  );
}
function Ou(r) {
  for (let e = 0; e < r.length; e++) r[e] = Iu(r[e]);
  return r;
}
function nt(r) {
  if ((Ee(r), Ri)) return r.toHex();
  let e = "";
  for (let t = 0; t < r.length; t++) e += ku[r[t]];
  return e;
}
function mi(r) {
  if (r >= yt._0 && r <= yt._9) return r - yt._0;
  if (r >= yt.A && r <= yt.F) return r - (yt.A - 10);
  if (r >= yt.a && r <= yt.f) return r - (yt.a - 10);
}
function Xt(r) {
  if (typeof r != "string")
    throw new Error("hex string expected, got " + typeof r);
  if (Ri) return Uint8Array.fromHex(r);
  let e = r.length,
    t = e / 2;
  if (e % 2)
    throw new Error("hex string expected, got unpadded hex of length " + e);
  let n = new Uint8Array(t);
  for (let s = 0, o = 0; s < t; s++, o += 2) {
    let i = mi(r.charCodeAt(o)),
      a = mi(r.charCodeAt(o + 1));
    if (i === void 0 || a === void 0) {
      let c = r[o] + r[o + 1];
      throw new Error(
        'hex string expected, got non-hex character "' + c + '" at index ' + o
      );
    }
    n[s] = i * 16 + a;
  }
  return n;
}
function Ei(r) {
  if (typeof r != "string") throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(r));
}
function Zt(r) {
  return typeof r == "string" && (r = Ei(r)), Ee(r), r;
}
function je(...r) {
  let e = 0;
  for (let n = 0; n < r.length; n++) {
    let s = r[n];
    Ee(s), (e += s.length);
  }
  let t = new Uint8Array(e);
  for (let n = 0, s = 0; n < r.length; n++) {
    let o = r[n];
    t.set(o, s), (s += o.length);
  }
  return t;
}
function zn(r) {
  let e = (n) => r().update(Zt(n)).digest(),
    t = r();
  return (
    (e.outputLen = t.outputLen),
    (e.blockLen = t.blockLen),
    (e.create = () => r()),
    e
  );
}
function Fn(r = 32) {
  if (jt && typeof jt.getRandomValues == "function")
    return jt.getRandomValues(new Uint8Array(r));
  if (jt && typeof jt.randomBytes == "function")
    return Uint8Array.from(jt.randomBytes(r));
  throw new Error("crypto.getRandomValues must be defined");
}
var wu,
  Cs,
  Ri,
  ku,
  yt,
  xt,
  Tt = ne(() => {
    "use strict";
    _i();
    wu = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
    (Cs = wu ? (r) => r : Ou),
      (Ri =
        typeof Uint8Array.from([]).toHex == "function" &&
        typeof Uint8Array.fromHex == "function"),
      (ku = Array.from({ length: 256 }, (r, e) =>
        e.toString(16).padStart(2, "0")
      ));
    yt = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
    xt = class {};
  });
function Nu(r, e, t, n) {
  if (typeof r.setBigUint64 == "function") return r.setBigUint64(e, t, n);
  let s = BigInt(32),
    o = BigInt(4294967295),
    i = Number((t >> s) & o),
    a = Number(t & o),
    c = n ? 4 : 0,
    u = n ? 0 : 4;
  r.setUint32(e + c, i, n), r.setUint32(e + u, a, n);
}
function Si(r, e, t) {
  return (r & e) ^ (~r & t);
}
function Ai(r, e, t) {
  return (r & e) ^ (r & t) ^ (e & t);
}
var Kn,
  mt,
  xe,
  wi = ne(() => {
    "use strict";
    Tt();
    (Kn = class extends xt {
      constructor(e, t, n, s) {
        super(),
          (this.finished = !1),
          (this.length = 0),
          (this.pos = 0),
          (this.destroyed = !1),
          (this.blockLen = e),
          (this.outputLen = t),
          (this.padOffset = n),
          (this.isLE = s),
          (this.buffer = new Uint8Array(e)),
          (this.view = br(this.buffer));
      }
      update(e) {
        _t(this), (e = Zt(e)), Ee(e);
        let { view: t, buffer: n, blockLen: s } = this,
          o = e.length;
        for (let i = 0; i < o; ) {
          let a = Math.min(s - this.pos, o - i);
          if (a === s) {
            let c = br(e);
            for (; s <= o - i; i += s) this.process(c, i);
            continue;
          }
          n.set(e.subarray(i, i + a), this.pos),
            (this.pos += a),
            (i += a),
            this.pos === s && (this.process(t, 0), (this.pos = 0));
        }
        return (this.length += e.length), this.roundClean(), this;
      }
      digestInto(e) {
        _t(this), mr(e, this), (this.finished = !0);
        let { buffer: t, view: n, blockLen: s, isLE: o } = this,
          { pos: i } = this;
        (t[i++] = 128),
          Ze(this.buffer.subarray(i)),
          this.padOffset > s - i && (this.process(n, 0), (i = 0));
        for (let p = i; p < s; p++) t[p] = 0;
        Nu(n, s - 8, BigInt(this.length * 8), o), this.process(n, 0);
        let a = br(e),
          c = this.outputLen;
        if (c % 4)
          throw new Error("_sha2: outputLen should be aligned to 32bit");
        let u = c / 4,
          l = this.get();
        if (u > l.length) throw new Error("_sha2: outputLen bigger than state");
        for (let p = 0; p < u; p++) a.setUint32(4 * p, l[p], o);
      }
      digest() {
        let { buffer: e, outputLen: t } = this;
        this.digestInto(e);
        let n = e.slice(0, t);
        return this.destroy(), n;
      }
      _cloneInto(e) {
        e || (e = new this.constructor()), e.set(...this.get());
        let {
          blockLen: t,
          buffer: n,
          length: s,
          finished: o,
          destroyed: i,
          pos: a,
        } = this;
        return (
          (e.destroyed = i),
          (e.finished = o),
          (e.length = s),
          (e.pos = a),
          s % t && e.buffer.set(n),
          e
        );
      }
      clone() {
        return this._cloneInto();
      }
    }),
      (mt = Uint32Array.from([
        1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924,
        528734635, 1541459225,
      ])),
      (xe = Uint32Array.from([
        1779033703, 4089235720, 3144134277, 2227873595, 1013904242, 4271175723,
        2773480762, 1595750129, 1359893119, 2917565137, 2600822924, 725511199,
        528734635, 4215389547, 1541459225, 327033209,
      ]));
  });
function xu(r, e = !1) {
  return e
    ? { h: Number(r & Rr), l: Number((r >> Ii) & Rr) }
    : { h: Number((r >> Ii) & Rr) | 0, l: Number(r & Rr) | 0 };
}
function Er(r, e = !1) {
  let t = r.length,
    n = new Uint32Array(t),
    s = new Uint32Array(t);
  for (let o = 0; o < t; o++) {
    let { h: i, l: a } = xu(r[o], e);
    [n[o], s[o]] = [i, a];
  }
  return [n, s];
}
function ot(r, e, t, n) {
  let s = (e >>> 0) + (n >>> 0);
  return { h: (r + t + ((s / 2 ** 32) | 0)) | 0, l: s | 0 };
}
var Rr,
  Ii,
  Ps,
  Ds,
  Jt,
  Qt,
  Hn,
  Vn,
  Oi,
  ki,
  Ni,
  xi,
  Ti,
  Li,
  vi,
  Bi,
  Ci,
  Pi,
  Us = ne(() => {
    "use strict";
    (Rr = BigInt(4294967295)), (Ii = BigInt(32));
    (Ps = (r, e, t) => r >>> t),
      (Ds = (r, e, t) => (r << (32 - t)) | (e >>> t)),
      (Jt = (r, e, t) => (r >>> t) | (e << (32 - t))),
      (Qt = (r, e, t) => (r << (32 - t)) | (e >>> t)),
      (Hn = (r, e, t) => (r << (64 - t)) | (e >>> (t - 32))),
      (Vn = (r, e, t) => (r >>> (t - 32)) | (e << (64 - t))),
      (Oi = (r, e, t) => (r << t) | (e >>> (32 - t))),
      (ki = (r, e, t) => (e << t) | (r >>> (32 - t))),
      (Ni = (r, e, t) => (e << (t - 32)) | (r >>> (64 - t))),
      (xi = (r, e, t) => (r << (t - 32)) | (e >>> (64 - t)));
    (Ti = (r, e, t) => (r >>> 0) + (e >>> 0) + (t >>> 0)),
      (Li = (r, e, t, n) => (e + t + n + ((r / 2 ** 32) | 0)) | 0),
      (vi = (r, e, t, n) => (r >>> 0) + (e >>> 0) + (t >>> 0) + (n >>> 0)),
      (Bi = (r, e, t, n, s) => (e + t + n + s + ((r / 2 ** 32) | 0)) | 0),
      (Ci = (r, e, t, n, s) =>
        (r >>> 0) + (e >>> 0) + (t >>> 0) + (n >>> 0) + (s >>> 0)),
      (Pi = (r, e, t, n, s, o) =>
        (e + t + n + s + o + ((r / 2 ** 32) | 0)) | 0);
  });
var Lu,
  Lt,
  Sr,
  Di,
  vu,
  Bu,
  vt,
  Bt,
  Ms,
  Ar,
  Ui,
  wr = ne(() => {
    "use strict";
    wi();
    Us();
    Tt();
    (Lu = Uint32Array.from([
      1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993,
      2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987,
      1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774,
      264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986,
      2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711,
      113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291,
      1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411,
      3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344,
      430227734, 506948616, 659060556, 883997877, 958139571, 1322822218,
      1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424,
      2428436474, 2756734187, 3204031479, 3329325298,
    ])),
      (Lt = new Uint32Array(64)),
      (Sr = class extends Kn {
        constructor(e = 32) {
          super(64, e, 8, !1),
            (this.A = mt[0] | 0),
            (this.B = mt[1] | 0),
            (this.C = mt[2] | 0),
            (this.D = mt[3] | 0),
            (this.E = mt[4] | 0),
            (this.F = mt[5] | 0),
            (this.G = mt[6] | 0),
            (this.H = mt[7] | 0);
        }
        get() {
          let { A: e, B: t, C: n, D: s, E: o, F: i, G: a, H: c } = this;
          return [e, t, n, s, o, i, a, c];
        }
        set(e, t, n, s, o, i, a, c) {
          (this.A = e | 0),
            (this.B = t | 0),
            (this.C = n | 0),
            (this.D = s | 0),
            (this.E = o | 0),
            (this.F = i | 0),
            (this.G = a | 0),
            (this.H = c | 0);
        }
        process(e, t) {
          for (let p = 0; p < 16; p++, t += 4) Lt[p] = e.getUint32(t, !1);
          for (let p = 16; p < 64; p++) {
            let h = Lt[p - 15],
              d = Lt[p - 2],
              g = tt(h, 7) ^ tt(h, 18) ^ (h >>> 3),
              y = tt(d, 17) ^ tt(d, 19) ^ (d >>> 10);
            Lt[p] = (y + Lt[p - 7] + g + Lt[p - 16]) | 0;
          }
          let { A: n, B: s, C: o, D: i, E: a, F: c, G: u, H: l } = this;
          for (let p = 0; p < 64; p++) {
            let h = tt(a, 6) ^ tt(a, 11) ^ tt(a, 25),
              d = (l + h + Si(a, c, u) + Lu[p] + Lt[p]) | 0,
              y = ((tt(n, 2) ^ tt(n, 13) ^ tt(n, 22)) + Ai(n, s, o)) | 0;
            (l = u),
              (u = c),
              (c = a),
              (a = (i + d) | 0),
              (i = o),
              (o = s),
              (s = n),
              (n = (d + y) | 0);
          }
          (n = (n + this.A) | 0),
            (s = (s + this.B) | 0),
            (o = (o + this.C) | 0),
            (i = (i + this.D) | 0),
            (a = (a + this.E) | 0),
            (c = (c + this.F) | 0),
            (u = (u + this.G) | 0),
            (l = (l + this.H) | 0),
            this.set(n, s, o, i, a, c, u, l);
        }
        roundClean() {
          Ze(Lt);
        }
        destroy() {
          this.set(0, 0, 0, 0, 0, 0, 0, 0), Ze(this.buffer);
        }
      }),
      (Di = Er(
        [
          "0x428a2f98d728ae22",
          "0x7137449123ef65cd",
          "0xb5c0fbcfec4d3b2f",
          "0xe9b5dba58189dbbc",
          "0x3956c25bf348b538",
          "0x59f111f1b605d019",
          "0x923f82a4af194f9b",
          "0xab1c5ed5da6d8118",
          "0xd807aa98a3030242",
          "0x12835b0145706fbe",
          "0x243185be4ee4b28c",
          "0x550c7dc3d5ffb4e2",
          "0x72be5d74f27b896f",
          "0x80deb1fe3b1696b1",
          "0x9bdc06a725c71235",
          "0xc19bf174cf692694",
          "0xe49b69c19ef14ad2",
          "0xefbe4786384f25e3",
          "0x0fc19dc68b8cd5b5",
          "0x240ca1cc77ac9c65",
          "0x2de92c6f592b0275",
          "0x4a7484aa6ea6e483",
          "0x5cb0a9dcbd41fbd4",
          "0x76f988da831153b5",
          "0x983e5152ee66dfab",
          "0xa831c66d2db43210",
          "0xb00327c898fb213f",
          "0xbf597fc7beef0ee4",
          "0xc6e00bf33da88fc2",
          "0xd5a79147930aa725",
          "0x06ca6351e003826f",
          "0x142929670a0e6e70",
          "0x27b70a8546d22ffc",
          "0x2e1b21385c26c926",
          "0x4d2c6dfc5ac42aed",
          "0x53380d139d95b3df",
          "0x650a73548baf63de",
          "0x766a0abb3c77b2a8",
          "0x81c2c92e47edaee6",
          "0x92722c851482353b",
          "0xa2bfe8a14cf10364",
          "0xa81a664bbc423001",
          "0xc24b8b70d0f89791",
          "0xc76c51a30654be30",
          "0xd192e819d6ef5218",
          "0xd69906245565a910",
          "0xf40e35855771202a",
          "0x106aa07032bbd1b8",
          "0x19a4c116b8d2d0c8",
          "0x1e376c085141ab53",
          "0x2748774cdf8eeb99",
          "0x34b0bcb5e19b48a8",
          "0x391c0cb3c5c95a63",
          "0x4ed8aa4ae3418acb",
          "0x5b9cca4f7763e373",
          "0x682e6ff3d6b2b8a3",
          "0x748f82ee5defb2fc",
          "0x78a5636f43172f60",
          "0x84c87814a1f0ab72",
          "0x8cc702081a6439ec",
          "0x90befffa23631e28",
          "0xa4506cebde82bde9",
          "0xbef9a3f7b2c67915",
          "0xc67178f2e372532b",
          "0xca273eceea26619c",
          "0xd186b8c721c0c207",
          "0xeada7dd6cde0eb1e",
          "0xf57d4f7fee6ed178",
          "0x06f067aa72176fba",
          "0x0a637dc5a2c898a6",
          "0x113f9804bef90dae",
          "0x1b710b35131c471b",
          "0x28db77f523047d84",
          "0x32caab7b40c72493",
          "0x3c9ebe0a15c9bebc",
          "0x431d67c49c100d4c",
          "0x4cc5d4becb3e42b6",
          "0x597f299cfc657e2a",
          "0x5fcb6fab3ad6faec",
          "0x6c44198c4a475817",
        ].map((r) => BigInt(r))
      )),
      (vu = Di[0]),
      (Bu = Di[1]),
      (vt = new Uint32Array(80)),
      (Bt = new Uint32Array(80)),
      (Ms = class extends Kn {
        constructor(e = 64) {
          super(128, e, 16, !1),
            (this.Ah = xe[0] | 0),
            (this.Al = xe[1] | 0),
            (this.Bh = xe[2] | 0),
            (this.Bl = xe[3] | 0),
            (this.Ch = xe[4] | 0),
            (this.Cl = xe[5] | 0),
            (this.Dh = xe[6] | 0),
            (this.Dl = xe[7] | 0),
            (this.Eh = xe[8] | 0),
            (this.El = xe[9] | 0),
            (this.Fh = xe[10] | 0),
            (this.Fl = xe[11] | 0),
            (this.Gh = xe[12] | 0),
            (this.Gl = xe[13] | 0),
            (this.Hh = xe[14] | 0),
            (this.Hl = xe[15] | 0);
        }
        get() {
          let {
            Ah: e,
            Al: t,
            Bh: n,
            Bl: s,
            Ch: o,
            Cl: i,
            Dh: a,
            Dl: c,
            Eh: u,
            El: l,
            Fh: p,
            Fl: h,
            Gh: d,
            Gl: g,
            Hh: y,
            Hl: _,
          } = this;
          return [e, t, n, s, o, i, a, c, u, l, p, h, d, g, y, _];
        }
        set(e, t, n, s, o, i, a, c, u, l, p, h, d, g, y, _) {
          (this.Ah = e | 0),
            (this.Al = t | 0),
            (this.Bh = n | 0),
            (this.Bl = s | 0),
            (this.Ch = o | 0),
            (this.Cl = i | 0),
            (this.Dh = a | 0),
            (this.Dl = c | 0),
            (this.Eh = u | 0),
            (this.El = l | 0),
            (this.Fh = p | 0),
            (this.Fl = h | 0),
            (this.Gh = d | 0),
            (this.Gl = g | 0),
            (this.Hh = y | 0),
            (this.Hl = _ | 0);
        }
        process(e, t) {
          for (let T = 0; T < 16; T++, t += 4)
            (vt[T] = e.getUint32(t)), (Bt[T] = e.getUint32((t += 4)));
          for (let T = 16; T < 80; T++) {
            let C = vt[T - 15] | 0,
              X = Bt[T - 15] | 0,
              M = Jt(C, X, 1) ^ Jt(C, X, 8) ^ Ps(C, X, 7),
              j = Qt(C, X, 1) ^ Qt(C, X, 8) ^ Ds(C, X, 7),
              J = vt[T - 2] | 0,
              V = Bt[T - 2] | 0,
              A = Jt(J, V, 19) ^ Hn(J, V, 61) ^ Ps(J, V, 6),
              S = Qt(J, V, 19) ^ Vn(J, V, 61) ^ Ds(J, V, 6),
              k = vi(j, S, Bt[T - 7], Bt[T - 16]),
              D = Bi(k, M, A, vt[T - 7], vt[T - 16]);
            (vt[T] = D | 0), (Bt[T] = k | 0);
          }
          let {
            Ah: n,
            Al: s,
            Bh: o,
            Bl: i,
            Ch: a,
            Cl: c,
            Dh: u,
            Dl: l,
            Eh: p,
            El: h,
            Fh: d,
            Fl: g,
            Gh: y,
            Gl: _,
            Hh: R,
            Hl: N,
          } = this;
          for (let T = 0; T < 80; T++) {
            let C = Jt(p, h, 14) ^ Jt(p, h, 18) ^ Hn(p, h, 41),
              X = Qt(p, h, 14) ^ Qt(p, h, 18) ^ Vn(p, h, 41),
              M = (p & d) ^ (~p & y),
              j = (h & g) ^ (~h & _),
              J = Ci(N, X, j, Bu[T], Bt[T]),
              V = Pi(J, R, C, M, vu[T], vt[T]),
              A = J | 0,
              S = Jt(n, s, 28) ^ Hn(n, s, 34) ^ Hn(n, s, 39),
              k = Qt(n, s, 28) ^ Vn(n, s, 34) ^ Vn(n, s, 39),
              D = (n & o) ^ (n & a) ^ (o & a),
              W = (s & i) ^ (s & c) ^ (i & c);
            (R = y | 0),
              (N = _ | 0),
              (y = d | 0),
              (_ = g | 0),
              (d = p | 0),
              (g = h | 0),
              ({ h: p, l: h } = ot(u | 0, l | 0, V | 0, A | 0)),
              (u = a | 0),
              (l = c | 0),
              (a = o | 0),
              (c = i | 0),
              (o = n | 0),
              (i = s | 0);
            let q = Ti(A, k, W);
            (n = Li(q, V, S, D)), (s = q | 0);
          }
          ({ h: n, l: s } = ot(this.Ah | 0, this.Al | 0, n | 0, s | 0)),
            ({ h: o, l: i } = ot(this.Bh | 0, this.Bl | 0, o | 0, i | 0)),
            ({ h: a, l: c } = ot(this.Ch | 0, this.Cl | 0, a | 0, c | 0)),
            ({ h: u, l } = ot(this.Dh | 0, this.Dl | 0, u | 0, l | 0)),
            ({ h: p, l: h } = ot(this.Eh | 0, this.El | 0, p | 0, h | 0)),
            ({ h: d, l: g } = ot(this.Fh | 0, this.Fl | 0, d | 0, g | 0)),
            ({ h: y, l: _ } = ot(this.Gh | 0, this.Gl | 0, y | 0, _ | 0)),
            ({ h: R, l: N } = ot(this.Hh | 0, this.Hl | 0, R | 0, N | 0)),
            this.set(n, s, o, i, a, c, u, l, p, h, d, g, y, _, R, N);
        }
        roundClean() {
          Ze(vt, Bt);
        }
        destroy() {
          Ze(this.buffer),
            this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        }
      }),
      (Ar = zn(() => new Sr())),
      (Ui = zn(() => new Ms()));
  });
function bt(r, e) {
  if (typeof e != "boolean") throw new Error(r + " boolean expected, got " + e);
}
function Wn(r) {
  let e = r.toString(16);
  return e.length & 1 ? "0" + e : e;
}
function Mi(r) {
  if (typeof r != "string")
    throw new Error("hex string expected, got " + typeof r);
  return r === "" ? Ks : BigInt("0x" + r);
}
function yn(r) {
  return Mi(nt(r));
}
function en(r) {
  return Ee(r), Mi(nt(Uint8Array.from(r).reverse()));
}
function Ir(r, e) {
  return Xt(r.toString(16).padStart(e * 2, "0"));
}
function _n(r, e) {
  return Ir(r, e).reverse();
}
function _e(r, e, t) {
  let n;
  if (typeof e == "string")
    try {
      n = Xt(e);
    } catch (o) {
      throw new Error(r + " must be hex string or Uint8Array, cause: " + o);
    }
  else if (Yt(e)) n = Uint8Array.from(e);
  else throw new Error(r + " must be hex string or Uint8Array");
  let s = n.length;
  if (typeof t == "number" && s !== t)
    throw new Error(r + " of length " + t + " expected, got " + s);
  return n;
}
function zi(r, e, t) {
  return zs(r) && zs(e) && zs(t) && e <= r && r < t;
}
function Ct(r, e, t, n) {
  if (!zi(e, t, n))
    throw new Error(
      "expected valid " + r + ": " + t + " <= n < " + n + ", got " + e
    );
}
function Or(r) {
  let e;
  for (e = 0; r > Ks; r >>= Fs, e += 1);
  return e;
}
function Fi(r, e, t) {
  if (typeof r != "number" || r < 2)
    throw new Error("hashLen must be a number");
  if (typeof e != "number" || e < 2)
    throw new Error("qByteLen must be a number");
  if (typeof t != "function") throw new Error("hmacFn must be a function");
  let n = (d) => new Uint8Array(d),
    s = (d) => Uint8Array.of(d),
    o = n(r),
    i = n(r),
    a = 0,
    c = () => {
      o.fill(1), i.fill(0), (a = 0);
    },
    u = (...d) => t(i, o, ...d),
    l = (d = n(0)) => {
      (i = u(s(0), d)),
        (o = u()),
        d.length !== 0 && ((i = u(s(1), d)), (o = u()));
    },
    p = () => {
      if (a++ >= 1e3) throw new Error("drbg: tried 1000 values");
      let d = 0,
        g = [];
      for (; d < e; ) {
        o = u();
        let y = o.slice();
        g.push(y), (d += o.length);
      }
      return je(...g);
    };
  return (d, g) => {
    c(), l(d);
    let y;
    for (; !(y = g(p())); ) l();
    return c(), y;
  };
}
function Dt(r, e, t = {}) {
  if (!r || typeof r != "object")
    throw new Error("expected valid options object");
  function n(s, o, i) {
    let a = r[s];
    if (i && a === void 0) return;
    let c = typeof a;
    if (c !== o || a === null)
      throw new Error(`param "${s}" is invalid: expected ${o}, got ${c}`);
  }
  Object.entries(e).forEach(([s, o]) => n(s, o, !1)),
    Object.entries(t).forEach(([s, o]) => n(s, o, !0));
}
function mn(r) {
  let e = new WeakMap();
  return (t, ...n) => {
    let s = e.get(t);
    if (s !== void 0) return s;
    let o = r(t, ...n);
    return e.set(t, o), o;
  };
}
var Ks,
  Fs,
  zs,
  Pt,
  $n = ne(() => {
    "use strict";
    Tt();
    Tt();
    (Ks = BigInt(0)), (Fs = BigInt(1));
    zs = (r) => typeof r == "bigint" && Ks <= r;
    Pt = (r) => (Fs << BigInt(r)) - Fs;
  });
function Se(r, e) {
  let t = r % e;
  return t >= Fe ? t : e + t;
}
function me(r, e, t) {
  let n = r;
  for (; e-- > Fe; ) (n *= n), (n %= t);
  return n;
}
function Ki(r, e) {
  if (r === Fe) throw new Error("invert: expected non-zero number");
  if (e <= Fe) throw new Error("invert: expected positive modulus, got " + e);
  let t = Se(r, e),
    n = e,
    s = Fe,
    o = Oe,
    i = Oe,
    a = Fe;
  for (; t !== Fe; ) {
    let u = n / t,
      l = n % t,
      p = s - i * u,
      h = o - a * u;
    (n = t), (t = l), (s = i), (o = a), (i = p), (a = h);
  }
  if (n !== Oe) throw new Error("invert: does not exist");
  return Se(s, e);
}
function Hs(r, e, t) {
  if (!r.eql(r.sqr(e), t)) throw new Error("Cannot find square root");
}
function ji(r, e) {
  let t = (r.ORDER + Oe) / Wi,
    n = r.pow(e, t);
  return Hs(r, n, e), n;
}
function Du(r, e) {
  let t = (r.ORDER - $i) / qi,
    n = r.mul(e, tn),
    s = r.pow(n, t),
    o = r.mul(e, s),
    i = r.mul(r.mul(o, tn), s),
    a = r.mul(o, r.sub(i, r.ONE));
  return Hs(r, a, e), a;
}
function Uu(r) {
  let e = Je(r),
    t = Yi(r),
    n = t(e, e.neg(e.ONE)),
    s = t(e, n),
    o = t(e, e.neg(n)),
    i = (r + Cu) / Gi;
  return (a, c) => {
    let u = a.pow(c, i),
      l = a.mul(u, n),
      p = a.mul(u, s),
      h = a.mul(u, o),
      d = a.eql(a.sqr(l), c),
      g = a.eql(a.sqr(p), c);
    (u = a.cmov(u, l, d)), (l = a.cmov(h, p, g));
    let y = a.eql(a.sqr(l), c),
      _ = a.cmov(u, l, y);
    return Hs(a, _, c), _;
  };
}
function Yi(r) {
  if (r < Vi) throw new Error("sqrt is not defined for small field");
  let e = r - Oe,
    t = 0;
  for (; e % tn === Fe; ) (e /= tn), t++;
  let n = tn,
    s = Je(r);
  for (; Hi(s, n) === 1; )
    if (n++ > 1e3)
      throw new Error("Cannot find square root: probably non-prime P");
  if (t === 1) return ji;
  let o = s.pow(n, e),
    i = (e + Oe) / tn;
  return function (c, u) {
    if (c.is0(u)) return u;
    if (Hi(c, u) !== 1) throw new Error("Cannot find square root");
    let l = t,
      p = c.mul(c.ONE, o),
      h = c.pow(u, e),
      d = c.pow(u, i);
    for (; !c.eql(h, c.ONE); ) {
      if (c.is0(h)) return c.ZERO;
      let g = 1,
        y = c.sqr(h);
      for (; !c.eql(y, c.ONE); )
        if ((g++, (y = c.sqr(y)), g === l))
          throw new Error("Cannot find square root");
      let _ = Oe << BigInt(l - g - 1),
        R = c.pow(p, _);
      (l = g), (p = c.sqr(R)), (h = c.mul(h, p)), (d = c.mul(d, R));
    }
    return d;
  };
}
function Mu(r) {
  return r % Wi === Vi
    ? ji
    : r % qi === $i
    ? Du
    : r % Gi === Pu
    ? Uu(r)
    : Yi(r);
}
function Vs(r) {
  let e = { ORDER: "bigint", MASK: "bigint", BYTES: "number", BITS: "number" },
    t = zu.reduce((n, s) => ((n[s] = "function"), n), e);
  return Dt(r, t), r;
}
function Fu(r, e, t) {
  if (t < Fe) throw new Error("invalid exponent, negatives unsupported");
  if (t === Fe) return r.ONE;
  if (t === Oe) return e;
  let n = r.ONE,
    s = e;
  for (; t > Fe; ) t & Oe && (n = r.mul(n, s)), (s = r.sqr(s)), (t >>= Oe);
  return n;
}
function qn(r, e, t = !1) {
  let n = new Array(e.length).fill(t ? r.ZERO : void 0),
    s = e.reduce(
      (i, a, c) => (r.is0(a) ? i : ((n[c] = i), r.mul(i, a))),
      r.ONE
    ),
    o = r.inv(s);
  return (
    e.reduceRight(
      (i, a, c) => (r.is0(a) ? i : ((n[c] = r.mul(i, n[c])), r.mul(i, a))),
      o
    ),
    n
  );
}
function Hi(r, e) {
  let t = (r.ORDER - Oe) / tn,
    n = r.pow(e, t),
    s = r.eql(n, r.ONE),
    o = r.eql(n, r.ZERO),
    i = r.eql(n, r.neg(r.ONE));
  if (!s && !o && !i) throw new Error("invalid Legendre symbol result");
  return s ? 1 : o ? 0 : -1;
}
function Zi(r, e) {
  e !== void 0 && Nt(e);
  let t = e !== void 0 ? e : r.toString(2).length,
    n = Math.ceil(t / 8);
  return { nBitLength: t, nByteLength: n };
}
function Je(r, e, t = !1, n = {}) {
  if (r <= Fe) throw new Error("invalid field: expected ORDER > 0, got " + r);
  let s,
    o,
    i = !1,
    a;
  if (typeof e == "object" && e != null) {
    if (n.sqrt || t) throw new Error("cannot specify opts in two arguments");
    let h = e;
    h.BITS && (s = h.BITS),
      h.sqrt && (o = h.sqrt),
      typeof h.isLE == "boolean" && (t = h.isLE),
      typeof h.modOnDecode == "boolean" && (i = h.modOnDecode),
      (a = h.allowedLengths);
  } else typeof e == "number" && (s = e), n.sqrt && (o = n.sqrt);
  let { nBitLength: c, nByteLength: u } = Zi(r, s);
  if (u > 2048)
    throw new Error("invalid field: expected ORDER of <= 2048 bytes");
  let l,
    p = Object.freeze({
      ORDER: r,
      isLE: t,
      BITS: c,
      BYTES: u,
      MASK: Pt(c),
      ZERO: Fe,
      ONE: Oe,
      allowedLengths: a,
      create: (h) => Se(h, r),
      isValid: (h) => {
        if (typeof h != "bigint")
          throw new Error(
            "invalid field element: expected bigint, got " + typeof h
          );
        return Fe <= h && h < r;
      },
      is0: (h) => h === Fe,
      isValidNot0: (h) => !p.is0(h) && p.isValid(h),
      isOdd: (h) => (h & Oe) === Oe,
      neg: (h) => Se(-h, r),
      eql: (h, d) => h === d,
      sqr: (h) => Se(h * h, r),
      add: (h, d) => Se(h + d, r),
      sub: (h, d) => Se(h - d, r),
      mul: (h, d) => Se(h * d, r),
      pow: (h, d) => Fu(p, h, d),
      div: (h, d) => Se(h * Ki(d, r), r),
      sqrN: (h) => h * h,
      addN: (h, d) => h + d,
      subN: (h, d) => h - d,
      mulN: (h, d) => h * d,
      inv: (h) => Ki(h, r),
      sqrt: o || ((h) => (l || (l = Mu(r)), l(p, h))),
      toBytes: (h) => (t ? _n(h, u) : Ir(h, u)),
      fromBytes: (h, d = !0) => {
        if (a) {
          if (!a.includes(h.length) || h.length > u)
            throw new Error(
              "Field.fromBytes: expected " + a + " bytes, got " + h.length
            );
          let y = new Uint8Array(u);
          y.set(h, t ? 0 : y.length - h.length), (h = y);
        }
        if (h.length !== u)
          throw new Error(
            "Field.fromBytes: expected " + u + " bytes, got " + h.length
          );
        let g = t ? en(h) : yn(h);
        if ((i && (g = Se(g, r)), !d && !p.isValid(g)))
          throw new Error("invalid field element: outside of range 0..ORDER");
        return g;
      },
      invertBatch: (h) => qn(p, h),
      cmov: (h, d, g) => (g ? d : h),
    });
  return Object.freeze(p);
}
function Ji(r) {
  if (typeof r != "bigint") throw new Error("field order must be bigint");
  let e = r.toString(2).length;
  return Math.ceil(e / 8);
}
function Ws(r) {
  let e = Ji(r);
  return e + Math.ceil(e / 2);
}
function $s(r, e, t = !1) {
  let n = r.length,
    s = Ji(e),
    o = Ws(e);
  if (n < 16 || n < o || n > 1024)
    throw new Error("expected " + o + "-1024 bytes of input, got " + n);
  let i = t ? en(r) : yn(r),
    a = Se(i, e - Oe) + Oe;
  return t ? _n(a, s) : Ir(a, s);
}
var Fe,
  Oe,
  tn,
  Vi,
  Wi,
  $i,
  Cu,
  qi,
  Pu,
  Gi,
  Xi,
  zu,
  bn = ne(() => {
    "use strict";
    $n();
    (Fe = BigInt(0)),
      (Oe = BigInt(1)),
      (tn = BigInt(2)),
      (Vi = BigInt(3)),
      (Wi = BigInt(4)),
      ($i = BigInt(5)),
      (Cu = BigInt(7)),
      (qi = BigInt(8)),
      (Pu = BigInt(9)),
      (Gi = BigInt(16));
    (Xi = (r, e) => (Se(r, e) & Oe) === Oe),
      (zu = [
        "create",
        "isValid",
        "is0",
        "neg",
        "inv",
        "sqrt",
        "sqr",
        "eql",
        "add",
        "sub",
        "mul",
        "pow",
        "div",
        "addN",
        "subN",
        "mulN",
        "sqrN",
      ]);
  });
function Gn(r, e) {
  let t = e.negate();
  return r ? t : e;
}
function Rt(r, e) {
  let t = qn(
    r.Fp,
    e.map((n) => n.Z)
  );
  return e.map((n, s) => r.fromAffine(n.toAffine(t[s])));
}
function na(r, e) {
  if (!Number.isSafeInteger(r) || r <= 0 || r > e)
    throw new Error("invalid window size, expected [1.." + e + "], got W=" + r);
}
function qs(r, e) {
  na(r, e);
  let t = Math.ceil(e / r) + 1,
    n = 2 ** (r - 1),
    s = 2 ** r,
    o = Pt(r),
    i = BigInt(r);
  return { windows: t, windowSize: n, mask: o, maxNumber: s, shiftBy: i };
}
function Qi(r, e, t) {
  let { windowSize: n, mask: s, maxNumber: o, shiftBy: i } = t,
    a = Number(r & s),
    c = r >> i;
  a > n && ((a -= o), (c += nn));
  let u = e * n,
    l = u + Math.abs(a) - 1,
    p = a === 0,
    h = a < 0,
    d = e % 2 !== 0;
  return { nextN: c, offset: l, isZero: p, isNeg: h, isNegF: d, offsetF: u };
}
function Ku(r, e) {
  if (!Array.isArray(r)) throw new Error("array expected");
  r.forEach((t, n) => {
    if (!(t instanceof e)) throw new Error("invalid point at index " + n);
  });
}
function Hu(r, e) {
  if (!Array.isArray(r)) throw new Error("array of scalars expected");
  r.forEach((t, n) => {
    if (!e.isValid(t)) throw new Error("invalid scalar at index " + n);
  });
}
function js(r) {
  return ra.get(r) || 1;
}
function ea(r) {
  if (r !== Rn) throw new Error("invalid wNAF");
}
function sa(r, e, t, n) {
  let s = e,
    o = r.ZERO,
    i = r.ZERO;
  for (; t > Rn || n > Rn; )
    t & nn && (o = o.add(s)),
      n & nn && (i = i.add(s)),
      (s = s.double()),
      (t >>= nn),
      (n >>= nn);
  return { p1: o, p2: i };
}
function kr(r, e, t, n) {
  Ku(t, r), Hu(n, e);
  let s = t.length,
    o = n.length;
  if (s !== o)
    throw new Error("arrays of points and scalars must have equal length");
  let i = r.ZERO,
    a = Or(BigInt(s)),
    c = 1;
  a > 12 ? (c = a - 3) : a > 4 ? (c = a - 2) : a > 0 && (c = 2);
  let u = Pt(c),
    l = new Array(Number(u) + 1).fill(i),
    p = Math.floor((e.BITS - 1) / c) * c,
    h = i;
  for (let d = p; d >= 0; d -= c) {
    l.fill(i);
    for (let y = 0; y < o; y++) {
      let _ = n[y],
        R = Number((_ >> BigInt(d)) & u);
      l[R] = l[R].add(t[y]);
    }
    let g = i;
    for (let y = l.length - 1, _ = i; y > 0; y--)
      (_ = _.add(l[y])), (g = g.add(_));
    if (((h = h.add(g)), d !== 0)) for (let y = 0; y < c; y++) h = h.double();
  }
  return h;
}
function ta(r, e) {
  if (e) {
    if (e.ORDER !== r)
      throw new Error("Field.ORDER must match order: Fp == p, Fn == n");
    return Vs(e), e;
  } else return Je(r);
}
function Nr(r, e, t = {}) {
  if (!e || typeof e != "object")
    throw new Error(`expected valid ${r} CURVE object`);
  for (let a of ["p", "n", "h"]) {
    let c = e[a];
    if (!(typeof c == "bigint" && c > Rn))
      throw new Error(`CURVE.${a} must be positive bigint`);
  }
  let n = ta(e.p, t.Fp),
    s = ta(e.n, t.Fn),
    i = ["Gx", "Gy", "a", r === "weierstrass" ? "b" : "d"];
  for (let a of i)
    if (!n.isValid(e[a]))
      throw new Error(`CURVE.${a} must be valid field element of CURVE.Fp`);
  return { Fp: n, Fn: s };
}
var Rn,
  nn,
  Gs,
  ra,
  En,
  Ys = ne(() => {
    "use strict";
    $n();
    bn();
    (Rn = BigInt(0)), (nn = BigInt(1));
    (Gs = new WeakMap()), (ra = new WeakMap());
    En = class {
      constructor(e, t) {
        (this.BASE = e.BASE),
          (this.ZERO = e.ZERO),
          (this.Fn = e.Fn),
          (this.bits = t);
      }
      _unsafeLadder(e, t, n = this.ZERO) {
        let s = e;
        for (; t > Rn; ) t & nn && (n = n.add(s)), (s = s.double()), (t >>= nn);
        return n;
      }
      precomputeWindow(e, t) {
        let { windows: n, windowSize: s } = qs(t, this.bits),
          o = [],
          i = e,
          a = i;
        for (let c = 0; c < n; c++) {
          (a = i), o.push(a);
          for (let u = 1; u < s; u++) (a = a.add(i)), o.push(a);
          i = a.double();
        }
        return o;
      }
      wNAF(e, t, n) {
        if (!this.Fn.isValid(n)) throw new Error("invalid scalar");
        let s = this.ZERO,
          o = this.BASE,
          i = qs(e, this.bits);
        for (let a = 0; a < i.windows; a++) {
          let {
            nextN: c,
            offset: u,
            isZero: l,
            isNeg: p,
            isNegF: h,
            offsetF: d,
          } = Qi(n, a, i);
          (n = c), l ? (o = o.add(Gn(h, t[d]))) : (s = s.add(Gn(p, t[u])));
        }
        return ea(n), { p: s, f: o };
      }
      wNAFUnsafe(e, t, n, s = this.ZERO) {
        let o = qs(e, this.bits);
        for (let i = 0; i < o.windows && n !== Rn; i++) {
          let { nextN: a, offset: c, isZero: u, isNeg: l } = Qi(n, i, o);
          if (((n = a), !u)) {
            let p = t[c];
            s = s.add(l ? p.negate() : p);
          }
        }
        return ea(n), s;
      }
      getPrecomputes(e, t, n) {
        let s = Gs.get(t);
        return (
          s ||
            ((s = this.precomputeWindow(t, e)),
            e !== 1 && (typeof n == "function" && (s = n(s)), Gs.set(t, s))),
          s
        );
      }
      cached(e, t, n) {
        let s = js(e);
        return this.wNAF(s, this.getPrecomputes(s, e, n), t);
      }
      unsafe(e, t, n, s) {
        let o = js(e);
        return o === 1
          ? this._unsafeLadder(e, t, s)
          : this.wNAFUnsafe(o, this.getPrecomputes(o, e, n), t, s);
      }
      createCache(e, t) {
        na(t, this.bits), ra.set(e, t), Gs.delete(e);
      }
      hasCache(e) {
        return js(e) !== 1;
      }
    };
  });
function Wu(r, e, t, n) {
  let s = r.sqr(t),
    o = r.sqr(n),
    i = r.add(r.mul(e.a, s), o),
    a = r.add(r.ONE, r.mul(e.d, r.mul(s, o)));
  return r.eql(i, a);
}
function $u(r, e = {}) {
  let { Fp: t, Fn: n } = Nr("edwards", r, e),
    { h: s, n: o } = r;
  Dt(e, {}, { uvRatio: "function" });
  let i = Xs << (BigInt(n.BYTES * 8) - Ie),
    a = (y) => t.create(y),
    c =
      e.uvRatio ||
      ((y, _) => {
        try {
          return { isValid: !0, value: t.sqrt(t.div(y, _)) };
        } catch {
          return { isValid: !1, value: it };
        }
      });
  if (!Wu(t, r, r.Gx, r.Gy))
    throw new Error("bad curve params: generator point");
  function u(y, _, R = !1) {
    let N = R ? Ie : it;
    return Ct("coordinate " + y, _, N, i), _;
  }
  function l(y) {
    if (!(y instanceof d)) throw new Error("ExtendedPoint expected");
  }
  let p = mn((y, _) => {
      let { X: R, Y: N, Z: T } = y,
        C = y.is0();
      _ == null && (_ = C ? Vu : t.inv(T));
      let X = a(R * _),
        M = a(N * _),
        j = t.mul(T, _);
      if (C) return { x: it, y: Ie };
      if (j !== Ie) throw new Error("invZ was invalid");
      return { x: X, y: M };
    }),
    h = mn((y) => {
      let { a: _, d: R } = r;
      if (y.is0()) throw new Error("bad point: ZERO");
      let { X: N, Y: T, Z: C, T: X } = y,
        M = a(N * N),
        j = a(T * T),
        J = a(C * C),
        V = a(J * J),
        A = a(M * _),
        S = a(J * a(A + j)),
        k = a(V + a(R * a(M * j)));
      if (S !== k) throw new Error("bad point: equation left != right (1)");
      let D = a(N * T),
        W = a(C * X);
      if (D !== W) throw new Error("bad point: equation left != right (2)");
      return !0;
    });
  class d {
    constructor(_, R, N, T) {
      (this.X = u("x", _)),
        (this.Y = u("y", R)),
        (this.Z = u("z", N, !0)),
        (this.T = u("t", T)),
        Object.freeze(this);
    }
    get x() {
      return this.toAffine().x;
    }
    get y() {
      return this.toAffine().y;
    }
    get ex() {
      return this.X;
    }
    get ey() {
      return this.Y;
    }
    get ez() {
      return this.Z;
    }
    get et() {
      return this.T;
    }
    static normalizeZ(_) {
      return Rt(d, _);
    }
    static msm(_, R) {
      return kr(d, n, _, R);
    }
    _setWindowSize(_) {
      this.precompute(_);
    }
    static fromAffine(_) {
      if (_ instanceof d) throw new Error("extended point not allowed");
      let { x: R, y: N } = _ || {};
      return u("x", R), u("y", N), new d(R, N, Ie, a(R * N));
    }
    precompute(_ = 8, R = !0) {
      return g.createCache(this, _), R || this.multiply(Xs), this;
    }
    assertValidity() {
      h(this);
    }
    equals(_) {
      l(_);
      let { X: R, Y: N, Z: T } = this,
        { X: C, Y: X, Z: M } = _,
        j = a(R * M),
        J = a(C * T),
        V = a(N * M),
        A = a(X * T);
      return j === J && V === A;
    }
    is0() {
      return this.equals(d.ZERO);
    }
    negate() {
      return new d(a(-this.X), this.Y, this.Z, a(-this.T));
    }
    double() {
      let { a: _ } = r,
        { X: R, Y: N, Z: T } = this,
        C = a(R * R),
        X = a(N * N),
        M = a(Xs * a(T * T)),
        j = a(_ * C),
        J = R + N,
        V = a(a(J * J) - C - X),
        A = j + X,
        S = A - M,
        k = j - X,
        D = a(V * S),
        W = a(A * k),
        q = a(V * k),
        O = a(S * A);
      return new d(D, W, O, q);
    }
    add(_) {
      l(_);
      let { a: R, d: N } = r,
        { X: T, Y: C, Z: X, T: M } = this,
        { X: j, Y: J, Z: V, T: A } = _,
        S = a(T * j),
        k = a(C * J),
        D = a(M * N * A),
        W = a(X * V),
        q = a((T + C) * (j + J) - S - k),
        O = W - D,
        w = W + D,
        U = a(k - R * S),
        z = a(q * O),
        G = a(w * U),
        Z = a(q * U),
        Q = a(O * w);
      return new d(z, G, Q, Z);
    }
    subtract(_) {
      return this.add(_.negate());
    }
    multiply(_) {
      let R = _;
      Ct("scalar", R, Ie, o);
      let { p: N, f: T } = g.cached(this, R, (C) => Rt(d, C));
      return Rt(d, [N, T])[0];
    }
    multiplyUnsafe(_, R = d.ZERO) {
      let N = _;
      return (
        Ct("scalar", N, it, o),
        N === it
          ? d.ZERO
          : this.is0() || N === Ie
          ? this
          : g.unsafe(this, N, (T) => Rt(d, T), R)
      );
    }
    isSmallOrder() {
      return this.multiplyUnsafe(s).is0();
    }
    isTorsionFree() {
      return g.unsafe(this, o).is0();
    }
    toAffine(_) {
      return p(this, _);
    }
    clearCofactor() {
      return s === Ie ? this : this.multiplyUnsafe(s);
    }
    static fromBytes(_, R = !1) {
      return Ee(_), d.fromHex(_, R);
    }
    static fromHex(_, R = !1) {
      let { d: N, a: T } = r,
        C = t.BYTES;
      (_ = _e("pointHex", _, C)), bt("zip215", R);
      let X = _.slice(),
        M = _[C - 1];
      X[C - 1] = M & -129;
      let j = en(X),
        J = R ? i : t.ORDER;
      Ct("pointHex.y", j, it, J);
      let V = a(j * j),
        A = a(V - Ie),
        S = a(N * V - T),
        { isValid: k, value: D } = c(A, S);
      if (!k) throw new Error("Point.fromHex: invalid y coordinate");
      let W = (D & Ie) === Ie,
        q = (M & 128) !== 0;
      if (!R && D === it && q) throw new Error("Point.fromHex: x=0 and x_0=1");
      return q !== W && (D = a(-D)), d.fromAffine({ x: D, y: j });
    }
    toBytes() {
      let { x: _, y: R } = this.toAffine(),
        N = _n(R, t.BYTES);
      return (N[N.length - 1] |= _ & Ie ? 128 : 0), N;
    }
    toRawBytes() {
      return this.toBytes();
    }
    toHex() {
      return nt(this.toBytes());
    }
    toString() {
      return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
    }
  }
  (d.BASE = new d(r.Gx, r.Gy, Ie, a(r.Gx * r.Gy))),
    (d.ZERO = new d(it, Ie, Ie, it)),
    (d.Fp = t),
    (d.Fn = n);
  let g = new En(d, n.BYTES * 8);
  return d;
}
function qu(r, e, t) {
  if (typeof e != "function")
    throw new Error('"hash" function param is required');
  Dt(
    t,
    {},
    {
      adjustScalarBytes: "function",
      randomBytes: "function",
      domain: "function",
      prehash: "function",
      mapToCurve: "function",
    }
  );
  let { prehash: n } = t,
    { BASE: s, Fp: o, Fn: i } = r,
    a = i.ORDER,
    c = t.randomBytes || Fn,
    u = t.adjustScalarBytes || ((S) => S),
    l =
      t.domain ||
      ((S, k, D) => {
        if ((bt("phflag", D), k.length || D))
          throw new Error("Contexts/pre-hash are not supported");
        return S;
      });
  function p(S) {
    return i.create(S);
  }
  function h(S) {
    return p(en(S));
  }
  function d(S) {
    let k = o.BYTES;
    S = _e("private key", S, k);
    let D = _e("hashed private key", e(S), 2 * k),
      W = u(D.slice(0, k)),
      q = D.slice(k, 2 * k),
      O = h(W);
    return { head: W, prefix: q, scalar: O };
  }
  function g(S) {
    let { head: k, prefix: D, scalar: W } = d(S),
      q = s.multiply(W),
      O = q.toBytes();
    return { head: k, prefix: D, scalar: W, point: q, pointBytes: O };
  }
  function y(S) {
    return g(S).pointBytes;
  }
  function _(S = Uint8Array.of(), ...k) {
    let D = je(...k);
    return h(e(l(D, _e("context", S), !!n)));
  }
  function R(S, k, D = {}) {
    (S = _e("message", S)), n && (S = n(S));
    let { prefix: W, scalar: q, pointBytes: O } = g(k),
      w = _(D.context, W, S),
      U = s.multiply(w).toBytes(),
      z = _(D.context, U, O, S),
      G = p(w + z * q);
    Ct("signature.s", G, it, a);
    let Z = o.BYTES,
      Q = je(U, _n(G, Z));
    return _e("result", Q, Z * 2);
  }
  let N = { zip215: !0 };
  function T(S, k, D, W = N) {
    let { context: q, zip215: O } = W,
      w = o.BYTES;
    (S = _e("signature", S, 2 * w)),
      (k = _e("message", k)),
      (D = _e("publicKey", D, w)),
      O !== void 0 && bt("zip215", O),
      n && (k = n(k));
    let U = en(S.slice(w, 2 * w)),
      z,
      G,
      Z;
    try {
      (z = r.fromHex(D, O)),
        (G = r.fromHex(S.slice(0, w), O)),
        (Z = s.multiplyUnsafe(U));
    } catch {
      return !1;
    }
    if (!O && z.isSmallOrder()) return !1;
    let Q = _(q, G.toBytes(), z.toBytes(), k);
    return G.add(z.multiplyUnsafe(Q)).subtract(Z).clearCofactor().is0();
  }
  s.precompute(8);
  let C = o.BYTES,
    X = { secret: C, public: C, signature: 2 * C, seed: C };
  function M(S = c(X.seed)) {
    return S;
  }
  let j = {
    getExtendedPublicKey: g,
    randomSecretKey: M,
    isValidSecretKey: V,
    isValidPublicKey: A,
    randomPrivateKey: M,
    toMontgomery(S) {
      let { y: k } = r.fromBytes(S),
        D = C === 32;
      if (!D && C !== 57) throw new Error("only defined for 25519 and 448");
      let W = D ? o.div(Ie + k, Ie - k) : o.div(k - Ie, k + Ie);
      return o.toBytes(W);
    },
    toMontgomeryPriv(S) {
      Ee(S, C);
      let k = e(S.subarray(0, C));
      return u(k).subarray(0, C);
    },
    precompute(S = 8, k = r.BASE) {
      return k.precompute(S, !1);
    },
  };
  function J(S) {
    let k = j.randomSecretKey(S);
    return { secretKey: k, publicKey: y(k) };
  }
  function V(S) {
    try {
      return !!i.fromBytes(S, !1);
    } catch {
      return !1;
    }
  }
  function A(S, k) {
    try {
      return !!r.fromBytes(S, k);
    } catch {
      return !1;
    }
  }
  return Object.freeze({
    keygen: J,
    getPublicKey: y,
    sign: R,
    verify: T,
    utils: j,
    Point: r,
    info: { type: "edwards", lengths: X },
  });
}
function Gu(r) {
  let e = { a: r.a, d: r.d, p: r.Fp.ORDER, n: r.n, h: r.h, Gx: r.Gx, Gy: r.Gy },
    t = r.Fp,
    n = Je(e.n, r.nBitLength, !0),
    s = { Fp: t, Fn: n, uvRatio: r.uvRatio },
    o = {
      randomBytes: r.randomBytes,
      adjustScalarBytes: r.adjustScalarBytes,
      domain: r.domain,
      prehash: r.prehash,
      mapToCurve: r.mapToCurve,
    };
  return { CURVE: e, curveOpts: s, hash: r.hash, eddsaOpts: o };
}
function ju(r, e) {
  return Object.assign({}, e, { ExtendedPoint: e.Point, CURVE: r });
}
function oa(r) {
  let { CURVE: e, curveOpts: t, hash: n, eddsaOpts: s } = Gu(r),
    o = $u(e, t),
    i = qu(o, n, s);
  return ju(r, i);
}
var it,
  Ie,
  Xs,
  Vu,
  ia = ne(() => {
    "use strict";
    $n();
    Ys();
    bn();
    (it = BigInt(0)), (Ie = BigInt(1)), (Xs = BigInt(2)), (Vu = BigInt(8));
  });
function Ju(r) {
  let e = BigInt(10),
    t = BigInt(20),
    n = BigInt(40),
    s = BigInt(80),
    o = xr.p,
    a = (((r * r) % o) * r) % o,
    c = (me(a, aa, o) * a) % o,
    u = (me(c, Yu, o) * r) % o,
    l = (me(u, Xu, o) * u) % o,
    p = (me(l, e, o) * l) % o,
    h = (me(p, t, o) * p) % o,
    d = (me(h, n, o) * h) % o,
    g = (me(d, s, o) * d) % o,
    y = (me(g, s, o) * d) % o,
    _ = (me(y, e, o) * l) % o;
  return { pow_p_5_8: (me(_, aa, o) * r) % o, b2: a };
}
function Qu(r) {
  return (r[0] &= 248), (r[31] &= 127), (r[31] |= 64), r;
}
function ef(r, e) {
  let t = xr.p,
    n = Se(e * e * e, t),
    s = Se(n * n * e, t),
    o = Ju(r * s).pow_p_5_8,
    i = Se(r * n * o, t),
    a = Se(e * i * i, t),
    c = i,
    u = Se(i * ca, t),
    l = a === r,
    p = a === Se(-r, t),
    h = a === Se(-r * ca, t);
  return (
    l && (i = c),
    (p || h) && (i = u),
    Xi(i, t) && (i = Se(-i, t)),
    { isValid: l || p, value: i }
  );
}
var p_,
  Yu,
  aa,
  g_,
  Xu,
  Zu,
  xr,
  ca,
  tf,
  nf,
  rn,
  ua = ne(() => {
    "use strict";
    wr();
    ia();
    bn();
    (p_ = BigInt(0)),
      (Yu = BigInt(1)),
      (aa = BigInt(2)),
      (g_ = BigInt(3)),
      (Xu = BigInt(5)),
      (Zu = BigInt(8)),
      (xr = {
        p: BigInt(
          "0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffed"
        ),
        n: BigInt(
          "0x1000000000000000000000000000000014def9dea2f79cd65812631a5cf5d3ed"
        ),
        h: Zu,
        a: BigInt(
          "0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffec"
        ),
        d: BigInt(
          "0x52036cee2b6ffe738cc740797779e89800700a4d4141d8ab75eb4dca135978a3"
        ),
        Gx: BigInt(
          "0x216936d3cd6e53fec0a4e231fdd6dc5c692cc7609525a7b2c9562d608f25d51a"
        ),
        Gy: BigInt(
          "0x6666666666666666666666666666666666666666666666666666666666666658"
        ),
      });
    ca = BigInt(
      "19681161376707505956807079304988542015446066515923890162744021073123829784752"
    );
    (tf = Je(xr.p, { isLE: !0 })),
      (nf = Y(K({}, xr), {
        Fp: tf,
        hash: Ui,
        adjustScalarBytes: Qu,
        uvRatio: ef,
      })),
      (rn = oa(nf));
  });
var da = Gt((m_, fa) => {
  "use strict";
  var Tr = Au().Buffer;
  function rf(r) {
    if (r.length >= 255) throw new TypeError("Alphabet too long");
    for (var e = new Uint8Array(256), t = 0; t < e.length; t++) e[t] = 255;
    for (var n = 0; n < r.length; n++) {
      var s = r.charAt(n),
        o = s.charCodeAt(0);
      if (e[o] !== 255) throw new TypeError(s + " is ambiguous");
      e[o] = n;
    }
    var i = r.length,
      a = r.charAt(0),
      c = Math.log(i) / Math.log(256),
      u = Math.log(256) / Math.log(i);
    function l(d) {
      if (
        ((Array.isArray(d) || d instanceof Uint8Array) && (d = Tr.from(d)),
        !Tr.isBuffer(d))
      )
        throw new TypeError("Expected Buffer");
      if (d.length === 0) return "";
      for (var g = 0, y = 0, _ = 0, R = d.length; _ !== R && d[_] === 0; )
        _++, g++;
      for (var N = ((R - _) * u + 1) >>> 0, T = new Uint8Array(N); _ !== R; ) {
        for (
          var C = d[_], X = 0, M = N - 1;
          (C !== 0 || X < y) && M !== -1;
          M--, X++
        )
          (C += (256 * T[M]) >>> 0), (T[M] = C % i >>> 0), (C = (C / i) >>> 0);
        if (C !== 0) throw new Error("Non-zero carry");
        (y = X), _++;
      }
      for (var j = N - y; j !== N && T[j] === 0; ) j++;
      for (var J = a.repeat(g); j < N; ++j) J += r.charAt(T[j]);
      return J;
    }
    function p(d) {
      if (typeof d != "string") throw new TypeError("Expected String");
      if (d.length === 0) return Tr.alloc(0);
      for (var g = 0, y = 0, _ = 0; d[g] === a; ) y++, g++;
      for (
        var R = ((d.length - g) * c + 1) >>> 0, N = new Uint8Array(R);
        g < d.length;

      ) {
        var T = d.charCodeAt(g);
        if (T > 255) return;
        var C = e[T];
        if (C === 255) return;
        for (var X = 0, M = R - 1; (C !== 0 || X < _) && M !== -1; M--, X++)
          (C += (i * N[M]) >>> 0),
            (N[M] = C % 256 >>> 0),
            (C = (C / 256) >>> 0);
        if (C !== 0) throw new Error("Non-zero carry");
        (_ = X), g++;
      }
      for (var j = R - _; j !== R && N[j] === 0; ) j++;
      var J = Tr.allocUnsafe(y + (R - j));
      J.fill(0, 0, y);
      for (var V = y; j !== R; ) J[V++] = N[j++];
      return J;
    }
    function h(d) {
      var g = p(d);
      if (g) return g;
      throw new Error("Non-base" + i + " character");
    }
    return { encode: l, decodeUnsafe: p, decode: h };
  }
  fa.exports = rf;
});
var Zs = Gt((b_, la) => {
  "use strict";
  var sf = da(),
    of = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
  la.exports = sf(of);
});
var Js,
  ha = ne(() => {
    "use strict";
    wr();
    Js = Ar;
  });
var pa = {};
Ls(pa, { TextDecoder: () => Br, TextEncoder: () => Cr });
function Et(r, e, t) {
  return e <= r && r <= t;
}
function Pr(r) {
  if (r === void 0) return {};
  if (r === Object(r)) return r;
  throw TypeError("Could not convert argument to dictionary");
}
function af(r) {
  for (var e = String(r), t = e.length, n = 0, s = []; n < t; ) {
    var o = e.charCodeAt(n);
    if (o < 55296 || o > 57343) s.push(o);
    else if (56320 <= o && o <= 57343) s.push(65533);
    else if (55296 <= o && o <= 56319)
      if (n === t - 1) s.push(65533);
      else {
        var i = r.charCodeAt(n + 1);
        if (56320 <= i && i <= 57343) {
          var a = o & 1023,
            c = i & 1023;
          s.push(65536 + (a << 10) + c), (n += 1);
        } else s.push(65533);
      }
    n += 1;
  }
  return s;
}
function cf(r) {
  for (var e = "", t = 0; t < r.length; ++t) {
    var n = r[t];
    n <= 65535
      ? (e += String.fromCharCode(n))
      : ((n -= 65536),
        (e += String.fromCharCode((n >> 10) + 55296, (n & 1023) + 56320)));
  }
  return e;
}
function eo(r) {
  this.tokens = [].slice.call(r);
}
function Qs(r, e) {
  if (r) throw TypeError("Decoder error");
  return e || 65533;
}
function uf() {}
function ff() {}
function Br(r, e) {
  if (!(this instanceof Br)) return new Br(r, e);
  if (((r = r !== void 0 ? String(r).toLowerCase() : vr), r !== vr))
    throw new Error("Encoding not supported. Only utf-8 is supported");
  (e = Pr(e)),
    (this._streaming = !1),
    (this._BOMseen = !1),
    (this._decoder = null),
    (this._fatal = !!e.fatal),
    (this._ignoreBOM = !!e.ignoreBOM),
    Object.defineProperty(this, "encoding", { value: "utf-8" }),
    Object.defineProperty(this, "fatal", { value: this._fatal }),
    Object.defineProperty(this, "ignoreBOM", { value: this._ignoreBOM });
}
function Cr(r, e) {
  if (!(this instanceof Cr)) return new Cr(r, e);
  if (((r = r !== void 0 ? String(r).toLowerCase() : vr), r !== vr))
    throw new Error("Encoding not supported. Only utf-8 is supported");
  (e = Pr(e)),
    (this._streaming = !1),
    (this._encoder = null),
    (this._options = { fatal: !!e.fatal }),
    Object.defineProperty(this, "encoding", { value: "utf-8" });
}
function df(r) {
  var e = r.fatal,
    t = 0,
    n = 0,
    s = 0,
    o = 128,
    i = 191;
  this.handler = function (a, c) {
    if (c === Lr && s !== 0) return (s = 0), Qs(e);
    if (c === Lr) return Sn;
    if (s === 0) {
      if (Et(c, 0, 127)) return c;
      if (Et(c, 194, 223)) (s = 1), (t = c - 192);
      else if (Et(c, 224, 239))
        c === 224 && (o = 160), c === 237 && (i = 159), (s = 2), (t = c - 224);
      else if (Et(c, 240, 244))
        c === 240 && (o = 144), c === 244 && (i = 143), (s = 3), (t = c - 240);
      else return Qs(e);
      return (t = t << (6 * s)), null;
    }
    if (!Et(c, o, i))
      return (t = s = n = 0), (o = 128), (i = 191), a.prepend(c), Qs(e);
    if (
      ((o = 128),
      (i = 191),
      (n += 1),
      (t += (c - 128) << (6 * (s - n))),
      n !== s)
    )
      return null;
    var u = t;
    return (t = s = n = 0), u;
  };
}
function lf(r) {
  var e = r.fatal;
  this.handler = function (t, n) {
    if (n === Lr) return Sn;
    if (Et(n, 0, 127)) return n;
    var s, o;
    Et(n, 128, 2047)
      ? ((s = 1), (o = 192))
      : Et(n, 2048, 65535)
      ? ((s = 2), (o = 224))
      : Et(n, 65536, 1114111) && ((s = 3), (o = 240));
    for (var i = [(n >> (6 * s)) + o]; s > 0; ) {
      var a = n >> (6 * (s - 1));
      i.push(128 | (a & 63)), (s -= 1);
    }
    return i;
  };
}
var Lr,
  Sn,
  vr,
  ga = ne(() => {
    "use strict";
    Lr = -1;
    eo.prototype = {
      endOfStream: function () {
        return !this.tokens.length;
      },
      read: function () {
        return this.tokens.length ? this.tokens.shift() : Lr;
      },
      prepend: function (r) {
        if (Array.isArray(r))
          for (var e = r; e.length; ) this.tokens.unshift(e.pop());
        else this.tokens.unshift(r);
      },
      push: function (r) {
        if (Array.isArray(r))
          for (var e = r; e.length; ) this.tokens.push(e.shift());
        else this.tokens.push(r);
      },
    };
    Sn = -1;
    uf.prototype = { handler: function (r, e) {} };
    ff.prototype = { handler: function (r, e) {} };
    vr = "utf-8";
    Br.prototype = {
      decode: function (e, t) {
        var n;
        typeof e == "object" && e instanceof ArrayBuffer
          ? (n = new Uint8Array(e))
          : typeof e == "object" &&
            "buffer" in e &&
            e.buffer instanceof ArrayBuffer
          ? (n = new Uint8Array(e.buffer, e.byteOffset, e.byteLength))
          : (n = new Uint8Array(0)),
          (t = Pr(t)),
          this._streaming ||
            ((this._decoder = new df({ fatal: this._fatal })),
            (this._BOMseen = !1)),
          (this._streaming = !!t.stream);
        for (
          var s = new eo(n), o = [], i;
          !s.endOfStream() &&
          ((i = this._decoder.handler(s, s.read())), i !== Sn);

        )
          i !== null && (Array.isArray(i) ? o.push.apply(o, i) : o.push(i));
        if (!this._streaming) {
          do {
            if (((i = this._decoder.handler(s, s.read())), i === Sn)) break;
            i !== null && (Array.isArray(i) ? o.push.apply(o, i) : o.push(i));
          } while (!s.endOfStream());
          this._decoder = null;
        }
        return (
          o.length &&
            ["utf-8"].indexOf(this.encoding) !== -1 &&
            !this._ignoreBOM &&
            !this._BOMseen &&
            (o[0] === 65279
              ? ((this._BOMseen = !0), o.shift())
              : (this._BOMseen = !0)),
          cf(o)
        );
      },
    };
    Cr.prototype = {
      encode: function (e, t) {
        (e = e ? String(e) : ""),
          (t = Pr(t)),
          this._streaming || (this._encoder = new lf(this._options)),
          (this._streaming = !!t.stream);
        for (
          var n = [], s = new eo(af(e)), o;
          !s.endOfStream() &&
          ((o = this._encoder.handler(s, s.read())), o !== Sn);

        )
          Array.isArray(o) ? n.push.apply(n, o) : n.push(o);
        if (!this._streaming) {
          for (; (o = this._encoder.handler(s, s.read())), o !== Sn; )
            Array.isArray(o) ? n.push.apply(n, o) : n.push(o);
          this._encoder = null;
        }
        return new Uint8Array(n);
      },
    };
  });
var Ra = Gt((le) => {
  "use strict";
  var hf =
      (le && le.__createBinding) ||
      (Object.create
        ? function (r, e, t, n) {
            n === void 0 && (n = t),
              Object.defineProperty(r, n, {
                enumerable: !0,
                get: function () {
                  return e[t];
                },
              });
          }
        : function (r, e, t, n) {
            n === void 0 && (n = t), (r[n] = e[t]);
          }),
    pf =
      (le && le.__setModuleDefault) ||
      (Object.create
        ? function (r, e) {
            Object.defineProperty(r, "default", { enumerable: !0, value: e });
          }
        : function (r, e) {
            r.default = e;
          }),
    at =
      (le && le.__decorate) ||
      function (r, e, t, n) {
        var s = arguments.length,
          o =
            s < 3
              ? e
              : n === null
              ? (n = Object.getOwnPropertyDescriptor(e, t))
              : n,
          i;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
          o = Reflect.decorate(r, e, t, n);
        else
          for (var a = r.length - 1; a >= 0; a--)
            (i = r[a]) &&
              (o = (s < 3 ? i(o) : s > 3 ? i(e, t, o) : i(e, t)) || o);
        return s > 3 && o && Object.defineProperty(e, t, o), o;
      },
    gf =
      (le && le.__importStar) ||
      function (r) {
        if (r && r.__esModule) return r;
        var e = {};
        if (r != null)
          for (var t in r)
            t !== "default" && Object.hasOwnProperty.call(r, t) && hf(e, r, t);
        return pf(e, r), e;
      },
    ya =
      (le && le.__importDefault) ||
      function (r) {
        return r && r.__esModule ? r : { default: r };
      };
  Object.defineProperty(le, "__esModule", { value: !0 });
  le.deserializeUnchecked =
    le.deserialize =
    le.serialize =
    le.BinaryReader =
    le.BinaryWriter =
    le.BorshError =
    le.baseDecode =
    le.baseEncode =
      void 0;
  var Ut = ya(yi()),
    _a = ya(Zs()),
    yf = gf((ga(), vs(pa))),
    _f = typeof TextDecoder != "function" ? yf.TextDecoder : TextDecoder,
    mf = new _f("utf-8", { fatal: !0 });
  function bf(r) {
    return (
      typeof r == "string" && (r = Buffer.from(r, "utf8")),
      _a.default.encode(Buffer.from(r))
    );
  }
  le.baseEncode = bf;
  function Rf(r) {
    return Buffer.from(_a.default.decode(r));
  }
  le.baseDecode = Rf;
  var to = 1024,
    Te = class extends Error {
      constructor(e) {
        super(e), (this.fieldPath = []), (this.originalMessage = e);
      }
      addToFieldPath(e) {
        this.fieldPath.splice(0, 0, e),
          (this.message =
            this.originalMessage + ": " + this.fieldPath.join("."));
      }
    };
  le.BorshError = Te;
  var Dr = class {
    constructor() {
      (this.buf = Buffer.alloc(to)), (this.length = 0);
    }
    maybeResize() {
      this.buf.length < 16 + this.length &&
        (this.buf = Buffer.concat([this.buf, Buffer.alloc(to)]));
    }
    writeU8(e) {
      this.maybeResize(),
        this.buf.writeUInt8(e, this.length),
        (this.length += 1);
    }
    writeU16(e) {
      this.maybeResize(),
        this.buf.writeUInt16LE(e, this.length),
        (this.length += 2);
    }
    writeU32(e) {
      this.maybeResize(),
        this.buf.writeUInt32LE(e, this.length),
        (this.length += 4);
    }
    writeU64(e) {
      this.maybeResize(),
        this.writeBuffer(Buffer.from(new Ut.default(e).toArray("le", 8)));
    }
    writeU128(e) {
      this.maybeResize(),
        this.writeBuffer(Buffer.from(new Ut.default(e).toArray("le", 16)));
    }
    writeU256(e) {
      this.maybeResize(),
        this.writeBuffer(Buffer.from(new Ut.default(e).toArray("le", 32)));
    }
    writeU512(e) {
      this.maybeResize(),
        this.writeBuffer(Buffer.from(new Ut.default(e).toArray("le", 64)));
    }
    writeBuffer(e) {
      (this.buf = Buffer.concat([
        Buffer.from(this.buf.subarray(0, this.length)),
        e,
        Buffer.alloc(to),
      ])),
        (this.length += e.length);
    }
    writeString(e) {
      this.maybeResize();
      let t = Buffer.from(e, "utf8");
      this.writeU32(t.length), this.writeBuffer(t);
    }
    writeFixedArray(e) {
      this.writeBuffer(Buffer.from(e));
    }
    writeArray(e, t) {
      this.maybeResize(), this.writeU32(e.length);
      for (let n of e) this.maybeResize(), t(n);
    }
    toArray() {
      return this.buf.subarray(0, this.length);
    }
  };
  le.BinaryWriter = Dr;
  function ct(r, e, t) {
    let n = t.value;
    t.value = function (...s) {
      try {
        return n.apply(this, s);
      } catch (o) {
        if (o instanceof RangeError) {
          let i = o.code;
          if (["ERR_BUFFER_OUT_OF_BOUNDS", "ERR_OUT_OF_RANGE"].indexOf(i) >= 0)
            throw new Te("Reached the end of buffer when deserializing");
        }
        throw o;
      }
    };
  }
  var Ke = class {
    constructor(e) {
      (this.buf = e), (this.offset = 0);
    }
    readU8() {
      let e = this.buf.readUInt8(this.offset);
      return (this.offset += 1), e;
    }
    readU16() {
      let e = this.buf.readUInt16LE(this.offset);
      return (this.offset += 2), e;
    }
    readU32() {
      let e = this.buf.readUInt32LE(this.offset);
      return (this.offset += 4), e;
    }
    readU64() {
      let e = this.readBuffer(8);
      return new Ut.default(e, "le");
    }
    readU128() {
      let e = this.readBuffer(16);
      return new Ut.default(e, "le");
    }
    readU256() {
      let e = this.readBuffer(32);
      return new Ut.default(e, "le");
    }
    readU512() {
      let e = this.readBuffer(64);
      return new Ut.default(e, "le");
    }
    readBuffer(e) {
      if (this.offset + e > this.buf.length)
        throw new Te(`Expected buffer length ${e} isn't within bounds`);
      let t = this.buf.slice(this.offset, this.offset + e);
      return (this.offset += e), t;
    }
    readString() {
      let e = this.readU32(),
        t = this.readBuffer(e);
      try {
        return mf.decode(t);
      } catch (n) {
        throw new Te(`Error decoding UTF-8 string: ${n}`);
      }
    }
    readFixedArray(e) {
      return new Uint8Array(this.readBuffer(e));
    }
    readArray(e) {
      let t = this.readU32(),
        n = Array();
      for (let s = 0; s < t; ++s) n.push(e());
      return n;
    }
  };
  at([ct], Ke.prototype, "readU8", null);
  at([ct], Ke.prototype, "readU16", null);
  at([ct], Ke.prototype, "readU32", null);
  at([ct], Ke.prototype, "readU64", null);
  at([ct], Ke.prototype, "readU128", null);
  at([ct], Ke.prototype, "readU256", null);
  at([ct], Ke.prototype, "readU512", null);
  at([ct], Ke.prototype, "readString", null);
  at([ct], Ke.prototype, "readFixedArray", null);
  at([ct], Ke.prototype, "readArray", null);
  le.BinaryReader = Ke;
  function ma(r) {
    return r.charAt(0).toUpperCase() + r.slice(1);
  }
  function sn(r, e, t, n, s) {
    try {
      if (typeof n == "string") s[`write${ma(n)}`](t);
      else if (n instanceof Array)
        if (typeof n[0] == "number") {
          if (t.length !== n[0])
            throw new Te(
              `Expecting byte array of length ${n[0]}, but got ${t.length} bytes`
            );
          s.writeFixedArray(t);
        } else if (n.length === 2 && typeof n[1] == "number") {
          if (t.length !== n[1])
            throw new Te(
              `Expecting byte array of length ${n[1]}, but got ${t.length} bytes`
            );
          for (let o = 0; o < n[1]; o++) sn(r, null, t[o], n[0], s);
        } else
          s.writeArray(t, (o) => {
            sn(r, e, o, n[0], s);
          });
      else if (n.kind !== void 0)
        switch (n.kind) {
          case "option": {
            t == null ? s.writeU8(0) : (s.writeU8(1), sn(r, e, t, n.type, s));
            break;
          }
          case "map": {
            s.writeU32(t.size),
              t.forEach((o, i) => {
                sn(r, e, i, n.key, s), sn(r, e, o, n.value, s);
              });
            break;
          }
          default:
            throw new Te(`FieldType ${n} unrecognized`);
        }
      else ba(r, t, s);
    } catch (o) {
      throw (o instanceof Te && o.addToFieldPath(e), o);
    }
  }
  function ba(r, e, t) {
    if (typeof e.borshSerialize == "function") {
      e.borshSerialize(t);
      return;
    }
    let n = r.get(e.constructor);
    if (!n) throw new Te(`Class ${e.constructor.name} is missing in schema`);
    if (n.kind === "struct")
      n.fields.map(([s, o]) => {
        sn(r, s, e[s], o, t);
      });
    else if (n.kind === "enum") {
      let s = e[n.field];
      for (let o = 0; o < n.values.length; ++o) {
        let [i, a] = n.values[o];
        if (i === s) {
          t.writeU8(o), sn(r, i, e[i], a, t);
          break;
        }
      }
    } else
      throw new Te(
        `Unexpected schema kind: ${n.kind} for ${e.constructor.name}`
      );
  }
  function Ef(r, e, t = Dr) {
    let n = new t();
    return ba(r, e, n), n.toArray();
  }
  le.serialize = Ef;
  function on(r, e, t, n) {
    try {
      if (typeof t == "string") return n[`read${ma(t)}`]();
      if (t instanceof Array) {
        if (typeof t[0] == "number") return n.readFixedArray(t[0]);
        if (typeof t[1] == "number") {
          let s = [];
          for (let o = 0; o < t[1]; o++) s.push(on(r, null, t[0], n));
          return s;
        } else return n.readArray(() => on(r, e, t[0], n));
      }
      if (t.kind === "option") return n.readU8() ? on(r, e, t.type, n) : void 0;
      if (t.kind === "map") {
        let s = new Map(),
          o = n.readU32();
        for (let i = 0; i < o; i++) {
          let a = on(r, e, t.key, n),
            c = on(r, e, t.value, n);
          s.set(a, c);
        }
        return s;
      }
      return no(r, t, n);
    } catch (s) {
      throw (s instanceof Te && s.addToFieldPath(e), s);
    }
  }
  function no(r, e, t) {
    if (typeof e.borshDeserialize == "function") return e.borshDeserialize(t);
    let n = r.get(e);
    if (!n) throw new Te(`Class ${e.name} is missing in schema`);
    if (n.kind === "struct") {
      let s = {};
      for (let [o, i] of r.get(e).fields) s[o] = on(r, o, i, t);
      return new e(s);
    }
    if (n.kind === "enum") {
      let s = t.readU8();
      if (s >= n.values.length)
        throw new Te(`Enum index: ${s} is out of range`);
      let [o, i] = n.values[s],
        a = on(r, o, i, t);
      return new e({ [o]: a });
    }
    throw new Te(`Unexpected schema kind: ${n.kind} for ${e.constructor.name}`);
  }
  function Sf(r, e, t, n = Ke) {
    let s = new n(t),
      o = no(r, e, s);
    if (s.offset < t.length)
      throw new Te(
        `Unexpected ${t.length - s.offset} bytes after deserialized data`
      );
    return o;
  }
  le.deserialize = Sf;
  function Af(r, e, t, n = Ke) {
    let s = new n(t);
    return no(r, e, s);
  }
  le.deserializeUnchecked = Af;
});
var io = Gt((b) => {
  "use strict";
  Object.defineProperty(b, "__esModule", { value: !0 });
  b.s16 =
    b.s8 =
    b.nu64be =
    b.u48be =
    b.u40be =
    b.u32be =
    b.u24be =
    b.u16be =
    b.nu64 =
    b.u48 =
    b.u40 =
    b.u32 =
    b.u24 =
    b.u16 =
    b.u8 =
    b.offset =
    b.greedy =
    b.Constant =
    b.UTF8 =
    b.CString =
    b.Blob =
    b.Boolean =
    b.BitField =
    b.BitStructure =
    b.VariantLayout =
    b.Union =
    b.UnionLayoutDiscriminator =
    b.UnionDiscriminator =
    b.Structure =
    b.Sequence =
    b.DoubleBE =
    b.Double =
    b.FloatBE =
    b.Float =
    b.NearInt64BE =
    b.NearInt64 =
    b.NearUInt64BE =
    b.NearUInt64 =
    b.IntBE =
    b.Int =
    b.UIntBE =
    b.UInt =
    b.OffsetLayout =
    b.GreedyCount =
    b.ExternalLayout =
    b.bindConstructorLayout =
    b.nameWithProperty =
    b.Layout =
    b.uint8ArrayToBuffer =
    b.checkUint8Array =
      void 0;
  b.constant =
    b.utf8 =
    b.cstr =
    b.blob =
    b.unionLayoutDiscriminator =
    b.union =
    b.seq =
    b.bits =
    b.struct =
    b.f64be =
    b.f64 =
    b.f32be =
    b.f32 =
    b.ns64be =
    b.s48be =
    b.s40be =
    b.s32be =
    b.s24be =
    b.s16be =
    b.ns64 =
    b.s48 =
    b.s40 =
    b.s32 =
    b.s24 =
      void 0;
  var so = Bs();
  function In(r) {
    if (!(r instanceof Uint8Array))
      throw new TypeError("b must be a Uint8Array");
  }
  b.checkUint8Array = In;
  function oe(r) {
    return In(r), so.Buffer.from(r.buffer, r.byteOffset, r.length);
  }
  b.uint8ArrayToBuffer = oe;
  var ae = class {
    constructor(e, t) {
      if (!Number.isInteger(e)) throw new TypeError("span must be an integer");
      (this.span = e), (this.property = t);
    }
    makeDestinationObject() {
      return {};
    }
    getSpan(e, t) {
      if (0 > this.span) throw new RangeError("indeterminate span");
      return this.span;
    }
    replicate(e) {
      let t = Object.create(this.constructor.prototype);
      return Object.assign(t, this), (t.property = e), t;
    }
    fromArray(e) {}
  };
  b.Layout = ae;
  function oo(r, e) {
    return e.property ? r + "[" + e.property + "]" : r;
  }
  b.nameWithProperty = oo;
  function wf(r, e) {
    if (typeof r != "function")
      throw new TypeError("Class must be constructor");
    if (Object.prototype.hasOwnProperty.call(r, "layout_"))
      throw new Error("Class is already bound to a layout");
    if (!(e && e instanceof ae)) throw new TypeError("layout must be a Layout");
    if (Object.prototype.hasOwnProperty.call(e, "boundConstructor_"))
      throw new Error("layout is already bound to a constructor");
    (r.layout_ = e),
      (e.boundConstructor_ = r),
      (e.makeDestinationObject = () => new r()),
      Object.defineProperty(r.prototype, "encode", {
        value(t, n) {
          return e.encode(this, t, n);
        },
        writable: !0,
      }),
      Object.defineProperty(r, "decode", {
        value(t, n) {
          return e.decode(t, n);
        },
        writable: !0,
      });
  }
  b.bindConstructorLayout = wf;
  var Be = class extends ae {
    isCount() {
      throw new Error("ExternalLayout is abstract");
    }
  };
  b.ExternalLayout = Be;
  var Ur = class extends Be {
    constructor(e = 1, t) {
      if (!Number.isInteger(e) || 0 >= e)
        throw new TypeError("elementSpan must be a (positive) integer");
      super(-1, t), (this.elementSpan = e);
    }
    isCount() {
      return !0;
    }
    decode(e, t = 0) {
      In(e);
      let n = e.length - t;
      return Math.floor(n / this.elementSpan);
    }
    encode(e, t, n) {
      return 0;
    }
  };
  b.GreedyCount = Ur;
  var jn = class extends Be {
    constructor(e, t = 0, n) {
      if (!(e instanceof ae)) throw new TypeError("layout must be a Layout");
      if (!Number.isInteger(t))
        throw new TypeError("offset must be integer or undefined");
      super(e.span, n || e.property), (this.layout = e), (this.offset = t);
    }
    isCount() {
      return this.layout instanceof Ve || this.layout instanceof Ye;
    }
    decode(e, t = 0) {
      return this.layout.decode(e, t + this.offset);
    }
    encode(e, t, n = 0) {
      return this.layout.encode(e, t, n + this.offset);
    }
  };
  b.OffsetLayout = jn;
  var Ve = class extends ae {
    constructor(e, t) {
      if ((super(e, t), 6 < this.span))
        throw new RangeError("span must not exceed 6 bytes");
    }
    decode(e, t = 0) {
      return oe(e).readUIntLE(t, this.span);
    }
    encode(e, t, n = 0) {
      return oe(t).writeUIntLE(e, n, this.span), this.span;
    }
  };
  b.UInt = Ve;
  var Ye = class extends ae {
    constructor(e, t) {
      if ((super(e, t), 6 < this.span))
        throw new RangeError("span must not exceed 6 bytes");
    }
    decode(e, t = 0) {
      return oe(e).readUIntBE(t, this.span);
    }
    encode(e, t, n = 0) {
      return oe(t).writeUIntBE(e, n, this.span), this.span;
    }
  };
  b.UIntBE = Ye;
  var St = class extends ae {
    constructor(e, t) {
      if ((super(e, t), 6 < this.span))
        throw new RangeError("span must not exceed 6 bytes");
    }
    decode(e, t = 0) {
      return oe(e).readIntLE(t, this.span);
    }
    encode(e, t, n = 0) {
      return oe(t).writeIntLE(e, n, this.span), this.span;
    }
  };
  b.Int = St;
  var Mt = class extends ae {
    constructor(e, t) {
      if ((super(e, t), 6 < this.span))
        throw new RangeError("span must not exceed 6 bytes");
    }
    decode(e, t = 0) {
      return oe(e).readIntBE(t, this.span);
    }
    encode(e, t, n = 0) {
      return oe(t).writeIntBE(e, n, this.span), this.span;
    }
  };
  b.IntBE = Mt;
  var ro = Math.pow(2, 32);
  function es(r) {
    let e = Math.floor(r / ro),
      t = r - e * ro;
    return { hi32: e, lo32: t };
  }
  function ts(r, e) {
    return r * ro + e;
  }
  var Mr = class extends ae {
    constructor(e) {
      super(8, e);
    }
    decode(e, t = 0) {
      let n = oe(e),
        s = n.readUInt32LE(t),
        o = n.readUInt32LE(t + 4);
      return ts(o, s);
    }
    encode(e, t, n = 0) {
      let s = es(e),
        o = oe(t);
      return o.writeUInt32LE(s.lo32, n), o.writeUInt32LE(s.hi32, n + 4), 8;
    }
  };
  b.NearUInt64 = Mr;
  var zr = class extends ae {
    constructor(e) {
      super(8, e);
    }
    decode(e, t = 0) {
      let n = oe(e),
        s = n.readUInt32BE(t),
        o = n.readUInt32BE(t + 4);
      return ts(s, o);
    }
    encode(e, t, n = 0) {
      let s = es(e),
        o = oe(t);
      return o.writeUInt32BE(s.hi32, n), o.writeUInt32BE(s.lo32, n + 4), 8;
    }
  };
  b.NearUInt64BE = zr;
  var Fr = class extends ae {
    constructor(e) {
      super(8, e);
    }
    decode(e, t = 0) {
      let n = oe(e),
        s = n.readUInt32LE(t),
        o = n.readInt32LE(t + 4);
      return ts(o, s);
    }
    encode(e, t, n = 0) {
      let s = es(e),
        o = oe(t);
      return o.writeUInt32LE(s.lo32, n), o.writeInt32LE(s.hi32, n + 4), 8;
    }
  };
  b.NearInt64 = Fr;
  var Kr = class extends ae {
    constructor(e) {
      super(8, e);
    }
    decode(e, t = 0) {
      let n = oe(e),
        s = n.readInt32BE(t),
        o = n.readUInt32BE(t + 4);
      return ts(s, o);
    }
    encode(e, t, n = 0) {
      let s = es(e),
        o = oe(t);
      return o.writeInt32BE(s.hi32, n), o.writeUInt32BE(s.lo32, n + 4), 8;
    }
  };
  b.NearInt64BE = Kr;
  var Hr = class extends ae {
    constructor(e) {
      super(4, e);
    }
    decode(e, t = 0) {
      return oe(e).readFloatLE(t);
    }
    encode(e, t, n = 0) {
      return oe(t).writeFloatLE(e, n), 4;
    }
  };
  b.Float = Hr;
  var Vr = class extends ae {
    constructor(e) {
      super(4, e);
    }
    decode(e, t = 0) {
      return oe(e).readFloatBE(t);
    }
    encode(e, t, n = 0) {
      return oe(t).writeFloatBE(e, n), 4;
    }
  };
  b.FloatBE = Vr;
  var Wr = class extends ae {
    constructor(e) {
      super(8, e);
    }
    decode(e, t = 0) {
      return oe(e).readDoubleLE(t);
    }
    encode(e, t, n = 0) {
      return oe(t).writeDoubleLE(e, n), 8;
    }
  };
  b.Double = Wr;
  var $r = class extends ae {
    constructor(e) {
      super(8, e);
    }
    decode(e, t = 0) {
      return oe(e).readDoubleBE(t);
    }
    encode(e, t, n = 0) {
      return oe(t).writeDoubleBE(e, n), 8;
    }
  };
  b.DoubleBE = $r;
  var qr = class extends ae {
    constructor(e, t, n) {
      if (!(e instanceof ae))
        throw new TypeError("elementLayout must be a Layout");
      if (
        !((t instanceof Be && t.isCount()) || (Number.isInteger(t) && 0 <= t))
      )
        throw new TypeError(
          "count must be non-negative integer or an unsigned integer ExternalLayout"
        );
      let s = -1;
      !(t instanceof Be) && 0 < e.span && (s = t * e.span),
        super(s, n),
        (this.elementLayout = e),
        (this.count = t);
    }
    getSpan(e, t = 0) {
      if (0 <= this.span) return this.span;
      let n = 0,
        s = this.count;
      if (
        (s instanceof Be && (s = s.decode(e, t)), 0 < this.elementLayout.span)
      )
        n = s * this.elementLayout.span;
      else {
        let o = 0;
        for (; o < s; ) (n += this.elementLayout.getSpan(e, t + n)), ++o;
      }
      return n;
    }
    decode(e, t = 0) {
      let n = [],
        s = 0,
        o = this.count;
      for (o instanceof Be && (o = o.decode(e, t)); s < o; )
        n.push(this.elementLayout.decode(e, t)),
          (t += this.elementLayout.getSpan(e, t)),
          (s += 1);
      return n;
    }
    encode(e, t, n = 0) {
      let s = this.elementLayout,
        o = e.reduce((i, a) => i + s.encode(a, t, n + i), 0);
      return this.count instanceof Be && this.count.encode(e.length, t, n), o;
    }
  };
  b.Sequence = qr;
  var Gr = class extends ae {
    constructor(e, t, n) {
      if (!(Array.isArray(e) && e.reduce((o, i) => o && i instanceof ae, !0)))
        throw new TypeError("fields must be array of Layout instances");
      typeof t == "boolean" && n === void 0 && ((n = t), (t = void 0));
      for (let o of e)
        if (0 > o.span && o.property === void 0)
          throw new Error(
            "fields cannot contain unnamed variable-length layout"
          );
      let s = -1;
      try {
        s = e.reduce((o, i) => o + i.getSpan(), 0);
      } catch {}
      super(s, t), (this.fields = e), (this.decodePrefixes = !!n);
    }
    getSpan(e, t = 0) {
      if (0 <= this.span) return this.span;
      let n = 0;
      try {
        n = this.fields.reduce((s, o) => {
          let i = o.getSpan(e, t);
          return (t += i), s + i;
        }, 0);
      } catch {
        throw new RangeError("indeterminate span");
      }
      return n;
    }
    decode(e, t = 0) {
      In(e);
      let n = this.makeDestinationObject();
      for (let s of this.fields)
        if (
          (s.property !== void 0 && (n[s.property] = s.decode(e, t)),
          (t += s.getSpan(e, t)),
          this.decodePrefixes && e.length === t)
        )
          break;
      return n;
    }
    encode(e, t, n = 0) {
      let s = n,
        o = 0,
        i = 0;
      for (let a of this.fields) {
        let c = a.span;
        if (((i = 0 < c ? c : 0), a.property !== void 0)) {
          let u = e[a.property];
          u !== void 0 &&
            ((i = a.encode(u, t, n)), 0 > c && (c = a.getSpan(t, n)));
        }
        (o = n), (n += c);
      }
      return o + i - s;
    }
    fromArray(e) {
      let t = this.makeDestinationObject();
      for (let n of this.fields)
        n.property !== void 0 && 0 < e.length && (t[n.property] = e.shift());
      return t;
    }
    layoutFor(e) {
      if (typeof e != "string") throw new TypeError("property must be string");
      for (let t of this.fields) if (t.property === e) return t;
    }
    offsetOf(e) {
      if (typeof e != "string") throw new TypeError("property must be string");
      let t = 0;
      for (let n of this.fields) {
        if (n.property === e) return t;
        0 > n.span ? (t = -1) : 0 <= t && (t += n.span);
      }
    }
  };
  b.Structure = Gr;
  var Yn = class {
    constructor(e) {
      this.property = e;
    }
    decode(e, t) {
      throw new Error("UnionDiscriminator is abstract");
    }
    encode(e, t, n) {
      throw new Error("UnionDiscriminator is abstract");
    }
  };
  b.UnionDiscriminator = Yn;
  var wn = class extends Yn {
    constructor(e, t) {
      if (!(e instanceof Be && e.isCount()))
        throw new TypeError(
          "layout must be an unsigned integer ExternalLayout"
        );
      super(t || e.property || "variant"), (this.layout = e);
    }
    decode(e, t) {
      return this.layout.decode(e, t);
    }
    encode(e, t, n) {
      return this.layout.encode(e, t, n);
    }
  };
  b.UnionLayoutDiscriminator = wn;
  var Xn = class extends ae {
    constructor(e, t, n) {
      let s;
      if (e instanceof Ve || e instanceof Ye) s = new wn(new jn(e));
      else if (e instanceof Be && e.isCount()) s = new wn(e);
      else if (e instanceof Yn) s = e;
      else
        throw new TypeError(
          "discr must be a UnionDiscriminator or an unsigned integer layout"
        );
      if ((t === void 0 && (t = null), !(t === null || t instanceof ae)))
        throw new TypeError("defaultLayout must be null or a Layout");
      if (t !== null) {
        if (0 > t.span)
          throw new Error("defaultLayout must have constant span");
        t.property === void 0 && (t = t.replicate("content"));
      }
      let o = -1;
      t &&
        ((o = t.span),
        0 <= o && (e instanceof Ve || e instanceof Ye) && (o += s.layout.span)),
        super(o, n),
        (this.discriminator = s),
        (this.usesPrefixDiscriminator = e instanceof Ve || e instanceof Ye),
        (this.defaultLayout = t),
        (this.registry = {});
      let i = this.defaultGetSourceVariant.bind(this);
      (this.getSourceVariant = function (a) {
        return i(a);
      }),
        (this.configGetSourceVariant = function (a) {
          i = a.bind(this);
        });
    }
    getSpan(e, t = 0) {
      if (0 <= this.span) return this.span;
      let n = this.getVariant(e, t);
      if (!n)
        throw new Error("unable to determine span for unrecognized variant");
      return n.getSpan(e, t);
    }
    defaultGetSourceVariant(e) {
      if (
        Object.prototype.hasOwnProperty.call(e, this.discriminator.property)
      ) {
        if (
          this.defaultLayout &&
          this.defaultLayout.property &&
          Object.prototype.hasOwnProperty.call(e, this.defaultLayout.property)
        )
          return;
        let t = this.registry[e[this.discriminator.property]];
        if (
          t &&
          (!t.layout ||
            (t.property && Object.prototype.hasOwnProperty.call(e, t.property)))
        )
          return t;
      } else
        for (let t in this.registry) {
          let n = this.registry[t];
          if (n.property && Object.prototype.hasOwnProperty.call(e, n.property))
            return n;
        }
      throw new Error("unable to infer src variant");
    }
    decode(e, t = 0) {
      let n,
        s = this.discriminator,
        o = s.decode(e, t),
        i = this.registry[o];
      if (i === void 0) {
        let a = this.defaultLayout,
          c = 0;
        this.usesPrefixDiscriminator && (c = s.layout.span),
          (n = this.makeDestinationObject()),
          (n[s.property] = o),
          (n[a.property] = a.decode(e, t + c));
      } else n = i.decode(e, t);
      return n;
    }
    encode(e, t, n = 0) {
      let s = this.getSourceVariant(e);
      if (s === void 0) {
        let o = this.discriminator,
          i = this.defaultLayout,
          a = 0;
        return (
          this.usesPrefixDiscriminator && (a = o.layout.span),
          o.encode(e[o.property], t, n),
          a + i.encode(e[i.property], t, n + a)
        );
      }
      return s.encode(e, t, n);
    }
    addVariant(e, t, n) {
      let s = new jr(this, e, t, n);
      return (this.registry[e] = s), s;
    }
    getVariant(e, t = 0) {
      let n;
      return (
        e instanceof Uint8Array
          ? (n = this.discriminator.decode(e, t))
          : (n = e),
        this.registry[n]
      );
    }
  };
  b.Union = Xn;
  var jr = class extends ae {
    constructor(e, t, n, s) {
      if (!(e instanceof Xn)) throw new TypeError("union must be a Union");
      if (!Number.isInteger(t) || 0 > t)
        throw new TypeError("variant must be a (non-negative) integer");
      if ((typeof n == "string" && s === void 0 && ((s = n), (n = null)), n)) {
        if (!(n instanceof ae)) throw new TypeError("layout must be a Layout");
        if (
          e.defaultLayout !== null &&
          0 <= n.span &&
          n.span > e.defaultLayout.span
        )
          throw new Error("variant span exceeds span of containing union");
        if (typeof s != "string")
          throw new TypeError("variant must have a String property");
      }
      let o = e.span;
      0 > e.span &&
        ((o = n ? n.span : 0),
        0 <= o &&
          e.usesPrefixDiscriminator &&
          (o += e.discriminator.layout.span)),
        super(o, s),
        (this.union = e),
        (this.variant = t),
        (this.layout = n || null);
    }
    getSpan(e, t = 0) {
      if (0 <= this.span) return this.span;
      let n = 0;
      this.union.usesPrefixDiscriminator &&
        (n = this.union.discriminator.layout.span);
      let s = 0;
      return this.layout && (s = this.layout.getSpan(e, t + n)), n + s;
    }
    decode(e, t = 0) {
      let n = this.makeDestinationObject();
      if (this !== this.union.getVariant(e, t))
        throw new Error("variant mismatch");
      let s = 0;
      return (
        this.union.usesPrefixDiscriminator &&
          (s = this.union.discriminator.layout.span),
        this.layout
          ? (n[this.property] = this.layout.decode(e, t + s))
          : this.property
          ? (n[this.property] = !0)
          : this.union.usesPrefixDiscriminator &&
            (n[this.union.discriminator.property] = this.variant),
        n
      );
    }
    encode(e, t, n = 0) {
      let s = 0;
      if (
        (this.union.usesPrefixDiscriminator &&
          (s = this.union.discriminator.layout.span),
        this.layout && !Object.prototype.hasOwnProperty.call(e, this.property))
      )
        throw new TypeError("variant lacks property " + this.property);
      this.union.discriminator.encode(this.variant, t, n);
      let o = s;
      if (
        this.layout &&
        (this.layout.encode(e[this.property], t, n + s),
        (o += this.layout.getSpan(t, n + s)),
        0 <= this.union.span && o > this.union.span)
      )
        throw new Error("encoded variant overruns containing union");
      return o;
    }
    fromArray(e) {
      if (this.layout) return this.layout.fromArray(e);
    }
  };
  b.VariantLayout = jr;
  function An(r) {
    return 0 > r && (r += 4294967296), r;
  }
  var Zn = class extends ae {
    constructor(e, t, n) {
      if (!(e instanceof Ve || e instanceof Ye))
        throw new TypeError("word must be a UInt or UIntBE layout");
      if (
        (typeof t == "string" && n === void 0 && ((n = t), (t = !1)),
        4 < e.span)
      )
        throw new RangeError("word cannot exceed 32 bits");
      super(e.span, n), (this.word = e), (this.msb = !!t), (this.fields = []);
      let s = 0;
      (this._packedSetValue = function (o) {
        return (s = An(o)), this;
      }),
        (this._packedGetValue = function () {
          return s;
        });
    }
    decode(e, t = 0) {
      let n = this.makeDestinationObject(),
        s = this.word.decode(e, t);
      this._packedSetValue(s);
      for (let o of this.fields)
        o.property !== void 0 && (n[o.property] = o.decode(e));
      return n;
    }
    encode(e, t, n = 0) {
      let s = this.word.decode(t, n);
      this._packedSetValue(s);
      for (let o of this.fields)
        if (o.property !== void 0) {
          let i = e[o.property];
          i !== void 0 && o.encode(i);
        }
      return this.word.encode(this._packedGetValue(), t, n);
    }
    addField(e, t) {
      let n = new Jn(this, e, t);
      return this.fields.push(n), n;
    }
    addBoolean(e) {
      let t = new Yr(this, e);
      return this.fields.push(t), t;
    }
    fieldFor(e) {
      if (typeof e != "string") throw new TypeError("property must be string");
      for (let t of this.fields) if (t.property === e) return t;
    }
  };
  b.BitStructure = Zn;
  var Jn = class {
    constructor(e, t, n) {
      if (!(e instanceof Zn))
        throw new TypeError("container must be a BitStructure");
      if (!Number.isInteger(t) || 0 >= t)
        throw new TypeError("bits must be positive integer");
      let s = 8 * e.span,
        o = e.fields.reduce((i, a) => i + a.bits, 0);
      if (t + o > s)
        throw new Error(
          "bits too long for span remainder (" +
            (s - o) +
            " of " +
            s +
            " remain)"
        );
      (this.container = e),
        (this.bits = t),
        (this.valueMask = (1 << t) - 1),
        t === 32 && (this.valueMask = 4294967295),
        (this.start = o),
        this.container.msb && (this.start = s - o - t),
        (this.wordMask = An(this.valueMask << this.start)),
        (this.property = n);
    }
    decode(e, t) {
      let n = this.container._packedGetValue();
      return An(n & this.wordMask) >>> this.start;
    }
    encode(e) {
      if (
        typeof e != "number" ||
        !Number.isInteger(e) ||
        e !== An(e & this.valueMask)
      )
        throw new TypeError(
          oo("BitField.encode", this) +
            " value must be integer not exceeding " +
            this.valueMask
        );
      let t = this.container._packedGetValue(),
        n = An(e << this.start);
      this.container._packedSetValue(An(t & ~this.wordMask) | n);
    }
  };
  b.BitField = Jn;
  var Yr = class extends Jn {
    constructor(e, t) {
      super(e, 1, t);
    }
    decode(e, t) {
      return !!super.decode(e, t);
    }
    encode(e) {
      typeof e == "boolean" && (e = +e), super.encode(e);
    }
  };
  b.Boolean = Yr;
  var Xr = class extends ae {
    constructor(e, t) {
      if (
        !((e instanceof Be && e.isCount()) || (Number.isInteger(e) && 0 <= e))
      )
        throw new TypeError(
          "length must be positive integer or an unsigned integer ExternalLayout"
        );
      let n = -1;
      e instanceof Be || (n = e), super(n, t), (this.length = e);
    }
    getSpan(e, t) {
      let n = this.span;
      return 0 > n && (n = this.length.decode(e, t)), n;
    }
    decode(e, t = 0) {
      let n = this.span;
      return 0 > n && (n = this.length.decode(e, t)), oe(e).slice(t, t + n);
    }
    encode(e, t, n) {
      let s = this.length;
      if (
        (this.length instanceof Be && (s = e.length),
        !(e instanceof Uint8Array && s === e.length))
      )
        throw new TypeError(
          oo("Blob.encode", this) +
            " requires (length " +
            s +
            ") Uint8Array as src"
        );
      if (n + s > t.length)
        throw new RangeError("encoding overruns Uint8Array");
      let o = oe(e);
      return (
        oe(t).write(o.toString("hex"), n, s, "hex"),
        this.length instanceof Be && this.length.encode(s, t, n),
        s
      );
    }
  };
  b.Blob = Xr;
  var Zr = class extends ae {
    constructor(e) {
      super(-1, e);
    }
    getSpan(e, t = 0) {
      In(e);
      let n = t;
      for (; n < e.length && e[n] !== 0; ) n += 1;
      return 1 + n - t;
    }
    decode(e, t = 0) {
      let n = this.getSpan(e, t);
      return oe(e)
        .slice(t, t + n - 1)
        .toString("utf-8");
    }
    encode(e, t, n = 0) {
      typeof e != "string" && (e = String(e));
      let s = so.Buffer.from(e, "utf8"),
        o = s.length;
      if (n + o > t.length) throw new RangeError("encoding overruns Buffer");
      let i = oe(t);
      return s.copy(i, n), (i[n + o] = 0), o + 1;
    }
  };
  b.CString = Zr;
  var Jr = class extends ae {
    constructor(e, t) {
      if (
        (typeof e == "string" && t === void 0 && ((t = e), (e = void 0)),
        e === void 0)
      )
        e = -1;
      else if (!Number.isInteger(e))
        throw new TypeError("maxSpan must be an integer");
      super(-1, t), (this.maxSpan = e);
    }
    getSpan(e, t = 0) {
      return In(e), e.length - t;
    }
    decode(e, t = 0) {
      let n = this.getSpan(e, t);
      if (0 <= this.maxSpan && this.maxSpan < n)
        throw new RangeError("text length exceeds maxSpan");
      return oe(e)
        .slice(t, t + n)
        .toString("utf-8");
    }
    encode(e, t, n = 0) {
      typeof e != "string" && (e = String(e));
      let s = so.Buffer.from(e, "utf8"),
        o = s.length;
      if (0 <= this.maxSpan && this.maxSpan < o)
        throw new RangeError("text length exceeds maxSpan");
      if (n + o > t.length) throw new RangeError("encoding overruns Buffer");
      return s.copy(oe(t), n), o;
    }
  };
  b.UTF8 = Jr;
  var Qr = class extends ae {
    constructor(e, t) {
      super(0, t), (this.value = e);
    }
    decode(e, t) {
      return this.value;
    }
    encode(e, t, n) {
      return 0;
    }
  };
  b.Constant = Qr;
  b.greedy = (r, e) => new Ur(r, e);
  b.offset = (r, e, t) => new jn(r, e, t);
  b.u8 = (r) => new Ve(1, r);
  b.u16 = (r) => new Ve(2, r);
  b.u24 = (r) => new Ve(3, r);
  b.u32 = (r) => new Ve(4, r);
  b.u40 = (r) => new Ve(5, r);
  b.u48 = (r) => new Ve(6, r);
  b.nu64 = (r) => new Mr(r);
  b.u16be = (r) => new Ye(2, r);
  b.u24be = (r) => new Ye(3, r);
  b.u32be = (r) => new Ye(4, r);
  b.u40be = (r) => new Ye(5, r);
  b.u48be = (r) => new Ye(6, r);
  b.nu64be = (r) => new zr(r);
  b.s8 = (r) => new St(1, r);
  b.s16 = (r) => new St(2, r);
  b.s24 = (r) => new St(3, r);
  b.s32 = (r) => new St(4, r);
  b.s40 = (r) => new St(5, r);
  b.s48 = (r) => new St(6, r);
  b.ns64 = (r) => new Fr(r);
  b.s16be = (r) => new Mt(2, r);
  b.s24be = (r) => new Mt(3, r);
  b.s32be = (r) => new Mt(4, r);
  b.s40be = (r) => new Mt(5, r);
  b.s48be = (r) => new Mt(6, r);
  b.ns64be = (r) => new Kr(r);
  b.f32 = (r) => new Hr(r);
  b.f32be = (r) => new Vr(r);
  b.f64 = (r) => new Wr(r);
  b.f64be = (r) => new $r(r);
  b.struct = (r, e, t) => new Gr(r, e, t);
  b.bits = (r, e, t) => new Zn(r, e, t);
  b.seq = (r, e, t) => new qr(r, e, t);
  b.union = (r, e, t) => new Xn(r, e, t);
  b.unionLayoutDiscriminator = (r, e) => new wn(r, e);
  b.blob = (r, e) => new Xr(r, e);
  b.cstr = (r) => new Zr(r);
  b.utf8 = (r, e) => new Jr(r, e);
  b.constant = (r, e) => new Qr(r, e);
});
function ka(r) {
  return Array.isArray(r)
    ? "%5B" + r.map(ka).join("%2C%20") + "%5D"
    : typeof r == "bigint"
    ? `${r}n`
    : encodeURIComponent(
        String(r != null && Object.getPrototypeOf(r) === null ? K({}, r) : r)
      );
}
function wp([r, e]) {
  return `${r}=${ka(e)}`;
}
function Ip(r) {
  let e = Object.entries(r).map(wp).join("&");
  return btoa(e);
}
function Op(r, e = {}) {
  {
    let t = `Solana error #${r}; Decode this error by running \`npx @solana/errors decode -- ${r}`;
    return Object.keys(e).length && (t += ` '${Ip(e)}'`), `${t}\``;
  }
}
var If,
  Of,
  kf,
  Nf,
  xf,
  Tf,
  Lf,
  vf,
  Bf,
  Cf,
  Pf,
  Df,
  Uf,
  Mf,
  zf,
  Ff,
  Kf,
  Hf,
  Vf,
  Wf,
  $f,
  qf,
  Gf,
  jf,
  Yf,
  Xf,
  Zf,
  Jf,
  Qf,
  ed,
  td,
  nd,
  rd,
  sd,
  od,
  id,
  ad,
  cd,
  ud,
  fd,
  dd,
  ld,
  hd,
  pd,
  gd,
  yd,
  _d,
  md,
  bd,
  Rd,
  Ed,
  Sd,
  Ad,
  wd,
  Id,
  Od,
  kd,
  Nd,
  xd,
  Td,
  Ld,
  vd,
  Bd,
  Cd,
  Pd,
  Dd,
  Ud,
  Md,
  zd,
  Fd,
  Kd,
  Hd,
  Vd,
  Wd,
  $d,
  qd,
  Gd,
  jd,
  Yd,
  Xd,
  Zd,
  Jd,
  Qd,
  el,
  tl,
  nl,
  rl,
  sl,
  ol,
  il,
  al,
  cl,
  ul,
  fl,
  dl,
  ll,
  hl,
  pl,
  gl,
  yl,
  _l,
  ml,
  bl,
  Rl,
  El,
  Sl,
  Al,
  wl,
  Il,
  Ol,
  kl,
  Nl,
  xl,
  Tl,
  Ll,
  vl,
  Bl,
  Cl,
  Pl,
  Dl,
  Ul,
  Ml,
  zl,
  Fl,
  Kl,
  Hl,
  Vl,
  Wl,
  $l,
  ql,
  Gl,
  jl,
  Yl,
  Xl,
  Zl,
  Jl,
  Ql,
  eh,
  th,
  nh,
  rh,
  sh,
  oh,
  ih,
  ah,
  ch,
  uh,
  fh,
  dh,
  lh,
  hh,
  ph,
  gh,
  yh,
  _h,
  mh,
  bh,
  Rh,
  Eh,
  Sh,
  Ah,
  wh,
  Ih,
  Oh,
  kh,
  Nh,
  xh,
  Th,
  Lh,
  vh,
  Bh,
  Ch,
  Ph,
  Dh,
  Uh,
  Mh,
  zh,
  Fh,
  Kh,
  Hh,
  Vh,
  Wh,
  $h,
  qh,
  Gh,
  jh,
  Yh,
  Xh,
  Zh,
  Jh,
  ao,
  co,
  Ea,
  Sa,
  uo,
  fo,
  lo,
  Qh,
  ep,
  tp,
  np,
  ho,
  rp,
  Aa,
  wa,
  sp,
  op,
  ip,
  ap,
  cp,
  Ia,
  Oa,
  up,
  fp,
  dp,
  lp,
  hp,
  pp,
  gp,
  yp,
  _p,
  mp,
  bp,
  Rp,
  Ep,
  Sp,
  Ap,
  O_,
  zt,
  po = ne(() => {
    "use strict";
    (If = 1),
      (Of = 2),
      (kf = 3),
      (Nf = 4),
      (xf = 5),
      (Tf = 6),
      (Lf = 7),
      (vf = 8),
      (Bf = 9),
      (Cf = 10),
      (Pf = -32700),
      (Df = -32603),
      (Uf = -32602),
      (Mf = -32601),
      (zf = -32600),
      (Ff = -32016),
      (Kf = -32015),
      (Hf = -32014),
      (Vf = -32013),
      (Wf = -32012),
      ($f = -32011),
      (qf = -32010),
      (Gf = -32009),
      (jf = -32008),
      (Yf = -32007),
      (Xf = -32006),
      (Zf = -32005),
      (Jf = -32004),
      (Qf = -32003),
      (ed = -32002),
      (td = -32001),
      (nd = 28e5),
      (rd = 2800001),
      (sd = 2800002),
      (od = 2800003),
      (id = 2800004),
      (ad = 2800005),
      (cd = 2800006),
      (ud = 2800007),
      (fd = 2800008),
      (dd = 2800009),
      (ld = 2800010),
      (hd = 2800011),
      (pd = 323e4),
      (gd = 32300001),
      (yd = 3230002),
      (_d = 3230003),
      (md = 3230004),
      (bd = 361e4),
      (Rd = 3610001),
      (Ed = 3610002),
      (Sd = 3610003),
      (Ad = 3610004),
      (wd = 3610005),
      (Id = 3610006),
      (Od = 3610007),
      (kd = 3611e3),
      (Nd = 3704e3),
      (xd = 3704001),
      (Td = 3704002),
      (Ld = 3704003),
      (vd = 3704004),
      (Bd = 4128e3),
      (Cd = 4128001),
      (Pd = 4128002),
      (Dd = 4615e3),
      (Ud = 4615001),
      (Md = 4615002),
      (zd = 4615003),
      (Fd = 4615004),
      (Kd = 4615005),
      (Hd = 4615006),
      (Vd = 4615007),
      (Wd = 4615008),
      ($d = 4615009),
      (qd = 4615010),
      (Gd = 4615011),
      (jd = 4615012),
      (Yd = 4615013),
      (Xd = 4615014),
      (Zd = 4615015),
      (Jd = 4615016),
      (Qd = 4615017),
      (el = 4615018),
      (tl = 4615019),
      (nl = 4615020),
      (rl = 4615021),
      (sl = 4615022),
      (ol = 4615023),
      (il = 4615024),
      (al = 4615025),
      (cl = 4615026),
      (ul = 4615027),
      (fl = 4615028),
      (dl = 4615029),
      (ll = 4615030),
      (hl = 4615031),
      (pl = 4615032),
      (gl = 4615033),
      (yl = 4615034),
      (_l = 4615035),
      (ml = 4615036),
      (bl = 4615037),
      (Rl = 4615038),
      (El = 4615039),
      (Sl = 4615040),
      (Al = 4615041),
      (wl = 4615042),
      (Il = 4615043),
      (Ol = 4615044),
      (kl = 4615045),
      (Nl = 4615046),
      (xl = 4615047),
      (Tl = 4615048),
      (Ll = 4615049),
      (vl = 4615050),
      (Bl = 4615051),
      (Cl = 4615052),
      (Pl = 4615053),
      (Dl = 4615054),
      (Ul = 5508e3),
      (Ml = 5508001),
      (zl = 5508002),
      (Fl = 5508003),
      (Kl = 5508004),
      (Hl = 5508005),
      (Vl = 5508006),
      (Wl = 5508007),
      ($l = 5508008),
      (ql = 5508009),
      (Gl = 5508010),
      (jl = 5508011),
      (Yl = 5663e3),
      (Xl = 5663001),
      (Zl = 5663002),
      (Jl = 5663003),
      (Ql = 5663004),
      (eh = 5663005),
      (th = 5663006),
      (nh = 5663007),
      (rh = 5663008),
      (sh = 5663009),
      (oh = 5663010),
      (ih = 5663011),
      (ah = 5663012),
      (ch = 5663013),
      (uh = 5663014),
      (fh = 5663015),
      (dh = 5663016),
      (lh = 5663017),
      (hh = 5663018),
      (ph = 5663019),
      (gh = 5663020),
      (yh = 705e4),
      (_h = 7050001),
      (mh = 7050002),
      (bh = 7050003),
      (Rh = 7050004),
      (Eh = 7050005),
      (Sh = 7050006),
      (Ah = 7050007),
      (wh = 7050008),
      (Ih = 7050009),
      (Oh = 7050010),
      (kh = 7050011),
      (Nh = 7050012),
      (xh = 7050013),
      (Th = 7050014),
      (Lh = 7050015),
      (vh = 7050016),
      (Bh = 7050017),
      (Ch = 7050018),
      (Ph = 7050019),
      (Dh = 7050020),
      (Uh = 7050021),
      (Mh = 7050022),
      (zh = 7050023),
      (Fh = 7050024),
      (Kh = 7050025),
      (Hh = 7050026),
      (Vh = 7050027),
      (Wh = 7050028),
      ($h = 7050029),
      (qh = 7050030),
      (Gh = 7050031),
      (jh = 7050032),
      (Yh = 7050033),
      (Xh = 7050034),
      (Zh = 7050035),
      (Jh = 7050036),
      (ao = 8078e3),
      (co = 8078001),
      (Ea = 8078002),
      (Sa = 8078003),
      (uo = 8078004),
      (fo = 8078005),
      (lo = 8078006),
      (Qh = 8078007),
      (ep = 8078008),
      (tp = 8078009),
      (np = 8078010),
      (ho = 8078011),
      (rp = 8078012),
      (Aa = 8078013),
      (wa = 8078014),
      (sp = 8078015),
      (op = 8078016),
      (ip = 8078017),
      (ap = 8078018),
      (cp = 8078019),
      (Ia = 8078020),
      (Oa = 8078021),
      (up = 8078022),
      (fp = 81e5),
      (dp = 8100001),
      (lp = 8100002),
      (hp = 8100003),
      (pp = 819e4),
      (gp = 8190001),
      (yp = 8190002),
      (_p = 8190003),
      (mp = 8190004),
      (bp = 99e5),
      (Rp = 9900001),
      (Ep = 9900002),
      (Sp = 9900003),
      (Ap = 9900004);
    O_ = {
      [pd]: "Account not found at address: $address",
      [md]: "Not all accounts were decoded. Encoded accounts found at addresses: $addresses.",
      [_d]: "Expected decoded account at address: $address",
      [yd]: "Failed to decode account data at address: $address",
      [gd]: "Accounts not found at addresses: $addresses",
      [dd]: "Unable to find a viable program address bump seed.",
      [sd]: "$putativeAddress is not a base58-encoded address.",
      [nd]: "Expected base58 encoded address to decode to a byte array of length 32. Actual length: $actualLength.",
      [od]: "The `CryptoKey` must be an `Ed25519` public key.",
      [hd]: "$putativeOffCurveAddress is not a base58-encoded off-curve address.",
      [fd]: "Invalid seeds; point must fall off the Ed25519 curve.",
      [id]: "Expected given program derived address to have the following format: [Address, ProgramDerivedAddressBump].",
      [cd]: "A maximum of $maxSeeds seeds, including the bump seed, may be supplied when creating an address. Received: $actual.",
      [ud]: "The seed at index $index with length $actual exceeds the maximum length of $maxSeedLength bytes.",
      [ad]: "Expected program derived address bump to be in the range [0, 255], got: $bump.",
      [ld]: "Program address cannot end with PDA marker.",
      [rd]: "Expected base58-encoded address string of length in the range [32, 44]. Actual length: $actualLength.",
      [Nf]: "Expected base58-encoded blockash string of length in the range [32, 44]. Actual length: $actualLength.",
      [If]: "The network has progressed past the last block for which this transaction could have been committed.",
      [ao]: "Codec [$codecDescription] cannot decode empty byte arrays.",
      [up]: "Enum codec cannot use lexical values [$stringValues] as discriminators. Either remove all lexical values or set `useValuesAsDiscriminators` to `false`.",
      [Ia]: "Sentinel [$hexSentinel] must not be present in encoded bytes [$hexEncodedBytes].",
      [fo]: "Encoder and decoder must have the same fixed size, got [$encoderFixedSize] and [$decoderFixedSize].",
      [lo]: "Encoder and decoder must have the same max size, got [$encoderMaxSize] and [$decoderMaxSize].",
      [uo]: "Encoder and decoder must either both be fixed-size or variable-size.",
      [ep]: "Enum discriminator out of range. Expected a number in [$formattedValidDiscriminators], got $discriminator.",
      [Ea]: "Expected a fixed-size codec, got a variable-size one.",
      [Aa]: "Codec [$codecDescription] expected a positive byte length, got $bytesLength.",
      [Sa]: "Expected a variable-size codec, got a fixed-size one.",
      [cp]: "Codec [$codecDescription] expected zero-value [$hexZeroValue] to have the same size as the provided fixed-size item [$expectedSize bytes].",
      [co]: "Codec [$codecDescription] expected $expected bytes, got $bytesLength.",
      [ap]: "Expected byte array constant [$hexConstant] to be present in data [$hexData] at offset [$offset].",
      [tp]: "Invalid discriminated union variant. Expected one of [$variants], got $value.",
      [np]: "Invalid enum variant. Expected one of [$stringValues] or a number in [$formattedNumericalValues], got $variant.",
      [sp]: "Invalid literal union variant. Expected one of [$variants], got $value.",
      [Qh]: "Expected [$codecDescription] to have $expected items, got $actual.",
      [rp]: "Invalid value $value for base $base with alphabet $alphabet.",
      [op]: "Literal union discriminator out of range. Expected a number between $minRange and $maxRange, got $discriminator.",
      [ho]: "Codec [$codecDescription] expected number to be in the range [$min, $max], got $value.",
      [wa]: "Codec [$codecDescription] expected offset to be in the range [0, $bytesLength], got $offset.",
      [Oa]: "Expected sentinel [$hexSentinel] to be present in decoded bytes [$hexDecodedBytes].",
      [ip]: "Union variant out of range. Expected an index between $minRange and $maxRange, got $variant.",
      [kd]: "No random values implementation could be found.",
      [$d]: "instruction requires an uninitialized account",
      [ol]: "instruction tries to borrow reference for an account which is already borrowed",
      [il]: "instruction left account with an outstanding borrowed reference",
      [rl]: "program other than the account's owner changed the size of the account data",
      [Kd]: "account data too small for instruction",
      [sl]: "instruction expected an executable account",
      [Nl]: "An account does not have enough lamports to be rent-exempt",
      [Tl]: "Program arithmetic overflowed",
      [kl]: "Failed to serialize or deserialize account data: $encodedData",
      [Dl]: "Builtin programs must consume compute units",
      [pl]: "Cross-program invocation call depth too deep",
      [Rl]: "Computational budget exceeded",
      [cl]: "custom program error: #$code",
      [Qd]: "instruction contains duplicate accounts",
      [al]: "instruction modifications of multiply-passed account differ",
      [ll]: "executable accounts must be rent exempt",
      [fl]: "instruction changed executable accounts data",
      [dl]: "instruction changed the balance of an executable account",
      [el]: "instruction changed executable bit of an account",
      [Xd]: "instruction modified data of an account it does not own",
      [Yd]: "instruction spent from the balance of an account it does not own",
      [Ud]: "generic instruction error",
      [vl]: "Provided owner is not allowed",
      [Il]: "Account is immutable",
      [Ol]: "Incorrect authority provided",
      [Vd]: "incorrect program id for instruction",
      [Hd]: "insufficient funds for instruction",
      [Fd]: "invalid account data for instruction",
      [xl]: "Invalid account owner",
      [Md]: "invalid program argument",
      [ul]: "program returned invalid error code",
      [zd]: "invalid instruction data",
      [bl]: "Failed to reallocate account data",
      [ml]: "Provided seeds do not result in a valid address",
      [Bl]: "Accounts data allocations exceeded the maximum allowed per transaction",
      [Cl]: "Max accounts exceeded",
      [Pl]: "Max instruction trace length exceeded",
      [_l]: "Length of the seed is too long for address generation",
      [gl]: "An account required by the instruction is missing",
      [Wd]: "missing required signature for instruction",
      [jd]: "instruction illegally modified the program id of an account",
      [nl]: "insufficient account keys for instruction",
      [El]: "Cross-program invocation with unauthorized signer or writable account",
      [Sl]: "Failed to create program execution environment",
      [wl]: "Program failed to compile",
      [Al]: "Program failed to complete",
      [Jd]: "instruction modified data of a read-only account",
      [Zd]: "instruction changed the balance of a read-only account",
      [yl]: "Cross-program invocation reentrancy not allowed for this instruction",
      [tl]: "instruction modified rent epoch of an account",
      [Gd]: "sum of account balances before and after instruction do not match",
      [qd]: "instruction requires an initialized account",
      [Dd]: "",
      [hl]: "Unsupported program id",
      [Ll]: "Unsupported sysvar",
      [Bd]: "The instruction does not have any accounts.",
      [Cd]: "The instruction does not have any data.",
      [Pd]: "Expected instruction to have progress address $expectedProgramAddress, got $actualProgramAddress.",
      [xf]: "Expected base58 encoded blockhash to decode to a byte array of length 32. Actual length: $actualLength.",
      [Of]: "The nonce `$expectedNonceValue` is no longer valid. It has advanced to `$actualNonceValue`",
      [Ep]: "Invariant violation: Found no abortable iterable cache entry for key `$cacheKey`. It should be impossible to hit this error; please file an issue at https://sola.na/web3invariant",
      [Ap]: "Invariant violation: This data publisher does not publish to the channel named `$channelName`. Supported channels include $supportedChannelNames.",
      [Rp]: "Invariant violation: WebSocket message iterator state is corrupt; iterated without first resolving existing message promise. It should be impossible to hit this error; please file an issue at https://sola.na/web3invariant",
      [bp]: "Invariant violation: WebSocket message iterator is missing state storage. It should be impossible to hit this error; please file an issue at https://sola.na/web3invariant",
      [Sp]: "Invariant violation: Switch statement non-exhaustive. Received unexpected value `$unexpectedValue`. It should be impossible to hit this error; please file an issue at https://sola.na/web3invariant",
      [Df]: "JSON-RPC error: Internal JSON-RPC error ($__serverMessage)",
      [Uf]: "JSON-RPC error: Invalid method parameter(s) ($__serverMessage)",
      [zf]: "JSON-RPC error: The JSON sent is not a valid `Request` object ($__serverMessage)",
      [Mf]: "JSON-RPC error: The method does not exist / is not available ($__serverMessage)",
      [Pf]: "JSON-RPC error: An error occurred on the server while parsing the JSON text ($__serverMessage)",
      [Wf]: "$__serverMessage",
      [td]: "$__serverMessage",
      [Jf]: "$__serverMessage",
      [Hf]: "$__serverMessage",
      [qf]: "$__serverMessage",
      [Gf]: "$__serverMessage",
      [Ff]: "Minimum context slot has not been reached",
      [Zf]: "Node is unhealthy; behind by $numSlotsBehind slots",
      [jf]: "No snapshot",
      [ed]: "Transaction simulation failed",
      [Yf]: "$__serverMessage",
      [$f]: "Transaction history is not available from this node",
      [Xf]: "$__serverMessage",
      [Vf]: "Transaction signature length mismatch",
      [Qf]: "Transaction signature verification failure",
      [Kf]: "$__serverMessage",
      [Nd]: "Key pair bytes must be of length 64, got $byteLength.",
      [xd]: "Expected private key bytes with length 32. Actual length: $actualLength.",
      [Td]: "Expected base58-encoded signature to decode to a byte array of length 64. Actual length: $actualLength.",
      [vd]: "The provided private key does not match the provided public key.",
      [Ld]: "Expected base58-encoded signature string of length in the range [64, 88]. Actual length: $actualLength.",
      [Tf]: "Lamports value must be in the range [0, 2e64-1]",
      [Lf]: "`$value` cannot be parsed as a `BigInt`",
      [Cf]: "$message",
      [vf]: "`$value` cannot be parsed as a `Number`",
      [kf]: "No nonce account could be found at address `$nonceAccountAddress`",
      [pp]: "The notification name must end in 'Notifications' and the API must supply a subscription plan creator function for the notification '$notificationName'.",
      [yp]: "WebSocket was closed before payload could be added to the send buffer",
      [_p]: "WebSocket connection closed",
      [mp]: "WebSocket failed to connect",
      [gp]: "Failed to obtain a subscription id from the server",
      [hp]: "Could not find an API plan for RPC method: `$method`",
      [fp]: "The $argumentLabel argument to the `$methodName` RPC method$optionalPathLabel was `$value`. This number is unsafe for use with the Solana JSON-RPC because it exceeds `Number.MAX_SAFE_INTEGER`.",
      [lp]: "HTTP error ($statusCode): $message",
      [dp]: "HTTP header(s) forbidden: $headers. Learn more at https://developer.mozilla.org/en-US/docs/Glossary/Forbidden_header_name.",
      [Ul]: "Multiple distinct signers were identified for address `$address`. Please ensure that you are using the same signer instance for each address.",
      [Ml]: "The provided value does not implement the `KeyPairSigner` interface",
      [Fl]: "The provided value does not implement the `MessageModifyingSigner` interface",
      [Kl]: "The provided value does not implement the `MessagePartialSigner` interface",
      [zl]: "The provided value does not implement any of the `MessageSigner` interfaces",
      [Vl]: "The provided value does not implement the `TransactionModifyingSigner` interface",
      [Wl]: "The provided value does not implement the `TransactionPartialSigner` interface",
      [$l]: "The provided value does not implement the `TransactionSendingSigner` interface",
      [Hl]: "The provided value does not implement any of the `TransactionSigner` interfaces",
      [ql]: "More than one `TransactionSendingSigner` was identified.",
      [Gl]: "No `TransactionSendingSigner` was identified. Please provide a valid `TransactionWithSingleSendingSigner` transaction.",
      [jl]: "Wallet account signers do not support signing multiple messages/transactions in a single operation",
      [Od]: "Cannot export a non-extractable key.",
      [Rd]: "No digest implementation could be found.",
      [bd]: "Cryptographic operations are only allowed in secure browser contexts. Read more here: https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts.",
      [Ed]: `This runtime does not support the generation of Ed25519 key pairs.

Install @solana/webcrypto-ed25519-polyfill and call its \`install\` function before generating keys in environments that do not support Ed25519.

For a list of runtimes that currently support Ed25519 operations, visit https://github.com/WICG/webcrypto-secure-curves/issues/20.`,
      [Sd]: "No signature verification implementation could be found.",
      [Ad]: "No key generation implementation could be found.",
      [wd]: "No signing implementation could be found.",
      [Id]: "No key export implementation could be found.",
      [Bf]: "Timestamp value must be in the range [-(2n ** 63n), (2n ** 63n) - 1]. `$value` given",
      [vh]: "Transaction processing left an account with an outstanding borrowed reference",
      [_h]: "Account in use",
      [mh]: "Account loaded twice",
      [bh]: "Attempt to debit an account but found no record of a prior credit.",
      [zh]: "Transaction loads an address table account that doesn't exist",
      [Ah]: "This transaction has already been processed",
      [wh]: "Blockhash not found",
      [Ih]: "Loader call chain is too deep",
      [Lh]: "Transactions are currently disabled due to cluster maintenance",
      [qh]: "Transaction contains a duplicate instruction ($index) that is not allowed",
      [Eh]: "Insufficient funds for fee",
      [Gh]: "Transaction results in an account ($accountIndex) with insufficient funds for rent",
      [Sh]: "This account may not be used to pay transaction fees",
      [kh]: "Transaction contains an invalid account reference",
      [Kh]: "Transaction loads an address table account with invalid data",
      [Hh]: "Transaction address table lookup uses an invalid index",
      [Fh]: "Transaction loads an address table account with an invalid owner",
      [Yh]: "LoadedAccountsDataSizeLimit set for transaction must be greater than 0.",
      [xh]: "This program may not be used for executing instructions",
      [Vh]: "Transaction leaves an account with a lower balance than rent-exempt minimum",
      [Ph]: "Transaction loads a writable account that cannot be written",
      [jh]: "Transaction exceeded max loaded accounts data size cap",
      [Oh]: "Transaction requires a fee but has no signature present",
      [Rh]: "Attempt to load a program that does not exist",
      [Zh]: "Execution of the program referenced by account at index $accountIndex is temporarily restricted.",
      [Xh]: "ResanitizationNeeded",
      [Th]: "Transaction failed to sanitize accounts offsets correctly",
      [Nh]: "Transaction did not pass signature verification",
      [Mh]: "Transaction locked too many accounts",
      [Jh]: "Sum of account balances before and after transaction do not match",
      [yh]: "The transaction failed with the error `$errorName`",
      [Ch]: "Transaction version is unsupported",
      [Uh]: "Transaction would exceed account data limit within the block",
      [$h]: "Transaction would exceed total account data limit",
      [Dh]: "Transaction would exceed max account limit within the block",
      [Bh]: "Transaction would exceed max Block Cost Limit",
      [Wh]: "Transaction would exceed max Vote Cost Limit",
      [fh]: "Attempted to sign a transaction with an address that is not a signer for it",
      [oh]: "Transaction is missing an address at index: $index.",
      [dh]: "Transaction has no expected signers therefore it cannot be encoded",
      [gh]: "Transaction size $transactionSize exceeds limit of $transactionSizeLimit bytes",
      [Zl]: "Transaction does not have a blockhash lifetime",
      [Jl]: "Transaction is not a durable nonce transaction",
      [eh]: "Contents of these address lookup tables unknown: $lookupTableAddresses",
      [th]: "Lookup of address at index $highestRequestedIndex failed for lookup table `$lookupTableAddress`. Highest known index is $highestKnownIndex. The lookup table may have been extended since its contents were retrieved",
      [rh]: "No fee payer set in CompiledTransaction",
      [nh]: "Could not find program address at index $index",
      [hh]: "Failed to estimate the compute unit consumption for this transaction message. This is likely because simulating the transaction failed. Inspect the `cause` property of this error to learn more",
      [ph]: "Transaction failed when it was simulated in order to estimate the compute unit consumption. The compute unit estimate provided is for a transaction that failed when simulated and may not be representative of the compute units this transaction would consume if successful. Inspect the `cause` property of this error to learn more",
      [ih]: "Transaction is missing a fee payer.",
      [ah]: "Could not determine this transaction's signature. Make sure that the transaction has been signed by its fee payer.",
      [uh]: "Transaction first instruction is not advance nonce account instruction.",
      [ch]: "Transaction with no instructions cannot be durable nonce transaction.",
      [Yl]: "This transaction includes an address (`$programAddress`) which is both invoked and set as the fee payer. Program addresses may not pay fees",
      [Xl]: "This transaction includes an address (`$programAddress`) which is both invoked and marked writable. Program addresses may not be writable",
      [lh]: "The transaction message expected the transaction to have $signerAddressesLength signatures, got $signaturesLength.",
      [sh]: "Transaction is missing signatures for addresses: $addresses.",
      [Ql]: "Transaction version must be in the range [0, 127]. `$actualVersion` given",
    };
    zt = class extends Error {
      cause = this.cause;
      context;
      constructor(...[r, e]) {
        let t, n;
        if (e) {
          let o = e,
            { cause: i } = o,
            a = et(o, ["cause"]);
          i && (n = { cause: i }), Object.keys(a).length > 0 && (t = a);
        }
        let s = Op(r, t);
        super(s, n),
          (this.context = K({ __code: r }, t)),
          (this.name = "SolanaError");
      }
    };
  });
function kp(r, e) {
  return "fixedSize" in e ? e.fixedSize : e.getSizeFromValue(r);
}
function Na(r) {
  return Object.freeze(
    Y(K({}, r), {
      encode: (e) => {
        let t = new Uint8Array(kp(e, r));
        return r.write(e, t, 0), t;
      },
    })
  );
}
function xa(r) {
  return Object.freeze(Y(K({}, r), { decode: (e, t = 0) => r.read(e, t)[0] }));
}
function On(r) {
  return "fixedSize" in r && typeof r.fixedSize == "number";
}
function Ta(r, e) {
  if (On(r) !== On(e)) throw new zt(uo);
  if (On(r) && On(e) && r.fixedSize !== e.fixedSize)
    throw new zt(fo, {
      decoderFixedSize: e.fixedSize,
      encoderFixedSize: r.fixedSize,
    });
  if (!On(r) && !On(e) && r.maxSize !== e.maxSize)
    throw new zt(lo, { decoderMaxSize: e.maxSize, encoderMaxSize: r.maxSize });
  return Y(K(K({}, e), r), {
    decode: e.decode,
    encode: r.encode,
    read: e.read,
    write: r.write,
  });
}
function La(r, e, t = 0) {
  if (e.length - t <= 0) throw new zt(ao, { codecDescription: r });
}
function va(r, e, t, n = 0) {
  let s = t.length - n;
  if (s < e)
    throw new zt(co, { bytesLength: s, codecDescription: r, expected: e });
}
var Ba = ne(() => {
  "use strict";
  po();
});
function Np(r, e, t, n) {
  if (n < e || n > t)
    throw new zt(ho, { codecDescription: r, max: t, min: e, value: n });
}
function Ca(r) {
  return r?.endian !== 1;
}
function xp(r) {
  return Na({
    fixedSize: r.size,
    write(e, t, n) {
      r.range && Np(r.name, r.range[0], r.range[1], e);
      let s = new ArrayBuffer(r.size);
      return (
        r.set(new DataView(s), e, Ca(r.config)),
        t.set(new Uint8Array(s), n),
        n + r.size
      );
    },
  });
}
function Tp(r) {
  return xa({
    fixedSize: r.size,
    read(e, t = 0) {
      La(r.name, e, t), va(r.name, r.size, e, t);
      let n = new DataView(Lp(e, t, r.size));
      return [r.get(n, Ca(r.config)), t + r.size];
    },
  });
}
function Lp(r, e, t) {
  let n = r.byteOffset + (e ?? 0),
    s = t ?? r.byteLength;
  return r.buffer.slice(n, n + s);
}
var go,
  vp,
  Pa,
  Da = ne(() => {
    "use strict";
    po();
    Ba();
    (go = (r = {}) =>
      xp({
        config: r,
        name: "u64",
        range: [0n, BigInt("0xffffffffffffffff")],
        set: (e, t, n) => e.setBigUint64(0, BigInt(t), n),
        size: 8,
      })),
      (vp = (r = {}) =>
        Tp({
          config: r,
          get: (e, t) => e.getBigUint64(0, t),
          name: "u64",
          size: 8,
        })),
      (Pa = (r = {}) => Ta(go(r), vp(r)));
  });
function Bp(r) {
  return Qn(r) && typeof r[Symbol.iterator] == "function";
}
function Qn(r) {
  return typeof r == "object" && r != null;
}
function ns(r) {
  return Qn(r) && !Array.isArray(r);
}
function rt(r) {
  return typeof r == "symbol"
    ? r.toString()
    : typeof r == "string"
    ? JSON.stringify(r)
    : `${r}`;
}
function Cp(r) {
  let { done: e, value: t } = r.next();
  return e ? void 0 : t;
}
function Pp(r, e, t, n) {
  if (r === !0) return;
  r === !1 ? (r = {}) : typeof r == "string" && (r = { message: r });
  let { path: s, branch: o } = e,
    { type: i } = t,
    {
      refinement: a,
      message: c = `Expected a value of type \`${i}\`${
        a ? ` with refinement \`${a}\`` : ""
      }, but received: \`${rt(n)}\``,
    } = r;
  return Y(
    K(
      {
        value: n,
        type: i,
        refinement: a,
        key: s[s.length - 1],
        path: s,
        branch: o,
      },
      r
    ),
    { message: c }
  );
}
function* Ua(r, e, t, n) {
  Bp(r) || (r = [r]);
  for (let s of r) {
    let o = Pp(s, e, t, n);
    o && (yield o);
  }
}
function* _o(r, e, t = {}) {
  let { path: n = [], branch: s = [r], coerce: o = !1, mask: i = !1 } = t,
    a = { path: n, branch: s, mask: i };
  o && (r = e.coercer(r, a));
  let c = "valid";
  for (let u of e.validator(r, a))
    (u.explanation = t.message), (c = "not_valid"), yield [u, void 0];
  for (let [u, l, p] of e.entries(r, a)) {
    let h = _o(l, p, {
      path: u === void 0 ? n : [...n, u],
      branch: u === void 0 ? s : [...s, l],
      coerce: o,
      mask: i,
      message: t.message,
    });
    for (let d of h)
      d[0]
        ? ((c = d[0].refinement != null ? "not_refined" : "not_valid"),
          yield [d[0], void 0])
        : o &&
          ((l = d[1]),
          u === void 0
            ? (r = l)
            : r instanceof Map
            ? r.set(u, l)
            : r instanceof Set
            ? r.add(l)
            : Qn(r) && (l !== void 0 || u in r) && (r[u] = l));
  }
  if (c !== "not_valid")
    for (let u of e.refiner(r, a))
      (u.explanation = t.message), (c = "not_refined"), yield [u, void 0];
  c === "valid" && (yield [void 0, r]);
}
function mo(r, e, t) {
  let n = er(r, e, { message: t });
  if (n[0]) throw n[0];
}
function L(r, e, t) {
  let n = er(r, e, { coerce: !0, message: t });
  if (n[0]) throw n[0];
  return n[1];
}
function Dp(r, e, t) {
  let n = er(r, e, { coerce: !0, mask: !0, message: t });
  if (n[0]) throw n[0];
  return n[1];
}
function Ma(r, e) {
  return !er(r, e)[0];
}
function er(r, e, t = {}) {
  let n = _o(r, e, t),
    s = Cp(n);
  return s[0]
    ? [
        new yo(s[0], function* () {
          for (let i of n) i[0] && (yield i[0]);
        }),
        void 0,
      ]
    : [void 0, s[1]];
}
function an(r, e) {
  return new Qe({ type: r, schema: null, validator: e });
}
function za() {
  return an("any", () => !0);
}
function B(r) {
  return new Qe({
    type: "array",
    schema: r,
    *entries(e) {
      if (r && Array.isArray(e))
        for (let [t, n] of e.entries()) yield [t, n, r];
    },
    coercer(e) {
      return Array.isArray(e) ? e.slice() : e;
    },
    validator(e) {
      return (
        Array.isArray(e) || `Expected an array value, but received: ${rt(e)}`
      );
    },
  });
}
function st() {
  return an("boolean", (r) => typeof r == "boolean");
}
function rs(r) {
  return an(
    "instance",
    (e) =>
      e instanceof r ||
      `Expected a \`${r.name}\` instance, but received: ${rt(e)}`
  );
}
function be(r) {
  let e = rt(r),
    t = typeof r;
  return new Qe({
    type: "literal",
    schema: t === "string" || t === "number" || t === "boolean" ? r : null,
    validator(n) {
      return n === r || `Expected the literal \`${e}\`, but received: ${rt(n)}`;
    },
  });
}
function Up() {
  return an("never", () => !1);
}
function P(r) {
  return new Qe(
    Y(K({}, r), {
      validator: (e, t) => e === null || r.validator(e, t),
      refiner: (e, t) => e === null || r.refiner(e, t),
    })
  );
}
function m() {
  return an(
    "number",
    (r) =>
      (typeof r == "number" && !isNaN(r)) ||
      `Expected a number, but received: ${rt(r)}`
  );
}
function H(r) {
  return new Qe(
    Y(K({}, r), {
      validator: (e, t) => e === void 0 || r.validator(e, t),
      refiner: (e, t) => e === void 0 || r.refiner(e, t),
    })
  );
}
function bo(r, e) {
  return new Qe({
    type: "record",
    schema: null,
    *entries(t) {
      if (Qn(t))
        for (let n in t) {
          let s = t[n];
          yield [n, n, r], yield [n, s, e];
        }
    },
    validator(t) {
      return ns(t) || `Expected an object, but received: ${rt(t)}`;
    },
    coercer(t) {
      return ns(t) ? K({}, t) : t;
    },
  });
}
function x() {
  return an(
    "string",
    (r) => typeof r == "string" || `Expected a string, but received: ${rt(r)}`
  );
}
function ss(r) {
  let e = Up();
  return new Qe({
    type: "tuple",
    schema: null,
    *entries(t) {
      if (Array.isArray(t)) {
        let n = Math.max(r.length, t.length);
        for (let s = 0; s < n; s++) yield [s, t[s], r[s] || e];
      }
    },
    validator(t) {
      return Array.isArray(t) || `Expected an array, but received: ${rt(t)}`;
    },
    coercer(t) {
      return Array.isArray(t) ? t.slice() : t;
    },
  });
}
function I(r) {
  let e = Object.keys(r);
  return new Qe({
    type: "type",
    schema: r,
    *entries(t) {
      if (Qn(t)) for (let n of e) yield [n, t[n], r[n]];
    },
    validator(t) {
      return ns(t) || `Expected an object, but received: ${rt(t)}`;
    },
    coercer(t) {
      return ns(t) ? K({}, t) : t;
    },
  });
}
function Ce(r) {
  let e = r.map((t) => t.type).join(" | ");
  return new Qe({
    type: "union",
    schema: null,
    coercer(t, n) {
      for (let s of r) {
        let [o, i] = s.validate(t, { coerce: !0, mask: n.mask });
        if (!o) return i;
      }
      return t;
    },
    validator(t, n) {
      let s = [];
      for (let o of r) {
        let [...i] = _o(t, o, n),
          [a] = i;
        if (a[0]) for (let [c] of i) c && s.push(c);
        else return [];
      }
      return [
        `Expected the value to satisfy a union of \`${e}\`, but received: ${rt(
          t
        )}`,
        ...s,
      ];
    },
  });
}
function cn() {
  return an("unknown", () => !0);
}
function kn(r, e, t) {
  return new Qe(
    Y(K({}, r), {
      coercer: (n, s) => (Ma(n, e) ? r.coercer(t(n, s), s) : r.coercer(n, s)),
    })
  );
}
var yo,
  Qe,
  Fa = ne(() => {
    "use strict";
    yo = class extends TypeError {
      constructor(e, t) {
        let n,
          u = e,
          { message: s, explanation: o } = u,
          i = et(u, ["message", "explanation"]),
          { path: a } = e,
          c = a.length === 0 ? s : `At path: ${a.join(".")} -- ${s}`;
        super(o ?? c),
          o != null && (this.cause = c),
          Object.assign(this, i),
          (this.name = this.constructor.name),
          (this.failures = () => n ?? (n = [e, ...t()]));
      }
    };
    Qe = class {
      constructor(e) {
        let {
          type: t,
          schema: n,
          validator: s,
          refiner: o,
          coercer: i = (c) => c,
          entries: a = function* () {},
        } = e;
        (this.type = t),
          (this.schema = n),
          (this.entries = a),
          (this.coercer = i),
          s
            ? (this.validator = (c, u) => {
                let l = s(c, u);
                return Ua(l, u, this, c);
              })
            : (this.validator = () => []),
          o
            ? (this.refiner = (c, u) => {
                let l = o(c, u);
                return Ua(l, u, this, c);
              })
            : (this.refiner = () => []);
      }
      assert(e, t) {
        return mo(e, this, t);
      }
      create(e, t) {
        return L(e, this, t);
      }
      is(e) {
        return Ma(e, this);
      }
      mask(e, t) {
        return Dp(e, this, t);
      }
      validate(e, t = {}) {
        return er(e, this, t);
      }
    };
  });
function tr() {
  if (
    !os &&
    ((os =
      (typeof crypto < "u" &&
        crypto.getRandomValues &&
        crypto.getRandomValues.bind(crypto)) ||
      (typeof msCrypto < "u" &&
        typeof msCrypto.getRandomValues == "function" &&
        msCrypto.getRandomValues.bind(msCrypto))),
    !os)
  )
    throw new Error(
      "crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported"
    );
  return os(Mp);
}
var os,
  Mp,
  Ro = ne(() => {
    "use strict";
    Mp = new Uint8Array(16);
  });
var Ka,
  Ha = ne(() => {
    "use strict";
    Ka =
      /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000)$/i;
  });
function zp(r) {
  return typeof r == "string" && Ka.test(r);
}
var Ft,
  nr = ne(() => {
    "use strict";
    Ha();
    Ft = zp;
  });
function Fp(r) {
  var e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0,
    t = (
      Le[r[e + 0]] +
      Le[r[e + 1]] +
      Le[r[e + 2]] +
      Le[r[e + 3]] +
      "-" +
      Le[r[e + 4]] +
      Le[r[e + 5]] +
      "-" +
      Le[r[e + 6]] +
      Le[r[e + 7]] +
      "-" +
      Le[r[e + 8]] +
      Le[r[e + 9]] +
      "-" +
      Le[r[e + 10]] +
      Le[r[e + 11]] +
      Le[r[e + 12]] +
      Le[r[e + 13]] +
      Le[r[e + 14]] +
      Le[r[e + 15]]
    ).toLowerCase();
  if (!Ft(t)) throw TypeError("Stringified UUID is invalid");
  return t;
}
var Le,
  is,
  Kt,
  rr = ne(() => {
    "use strict";
    nr();
    Le = [];
    for (is = 0; is < 256; ++is) Le.push((is + 256).toString(16).substr(1));
    Kt = Fp;
  });
function Kp(r, e, t) {
  var n = (e && t) || 0,
    s = e || new Array(16);
  r = r || {};
  var o = r.node || Va,
    i = r.clockseq !== void 0 ? r.clockseq : Eo;
  if (o == null || i == null) {
    var a = r.random || (r.rng || tr)();
    o == null && (o = Va = [a[0] | 1, a[1], a[2], a[3], a[4], a[5]]),
      i == null && (i = Eo = ((a[6] << 8) | a[7]) & 16383);
  }
  var c = r.msecs !== void 0 ? r.msecs : Date.now(),
    u = r.nsecs !== void 0 ? r.nsecs : Ao + 1,
    l = c - So + (u - Ao) / 1e4;
  if (
    (l < 0 && r.clockseq === void 0 && (i = (i + 1) & 16383),
    (l < 0 || c > So) && r.nsecs === void 0 && (u = 0),
    u >= 1e4)
  )
    throw new Error("uuid.v1(): Can't create more than 10M uuids/sec");
  (So = c), (Ao = u), (Eo = i), (c += 122192928e5);
  var p = ((c & 268435455) * 1e4 + u) % 4294967296;
  (s[n++] = (p >>> 24) & 255),
    (s[n++] = (p >>> 16) & 255),
    (s[n++] = (p >>> 8) & 255),
    (s[n++] = p & 255);
  var h = ((c / 4294967296) * 1e4) & 268435455;
  (s[n++] = (h >>> 8) & 255),
    (s[n++] = h & 255),
    (s[n++] = ((h >>> 24) & 15) | 16),
    (s[n++] = (h >>> 16) & 255),
    (s[n++] = (i >>> 8) | 128),
    (s[n++] = i & 255);
  for (var d = 0; d < 6; ++d) s[n + d] = o[d];
  return e || Kt(s);
}
var Va,
  Eo,
  So,
  Ao,
  Wa,
  $a = ne(() => {
    "use strict";
    Ro();
    rr();
    (So = 0), (Ao = 0);
    Wa = Kp;
  });
function Hp(r) {
  if (!Ft(r)) throw TypeError("Invalid UUID");
  var e,
    t = new Uint8Array(16);
  return (
    (t[0] = (e = parseInt(r.slice(0, 8), 16)) >>> 24),
    (t[1] = (e >>> 16) & 255),
    (t[2] = (e >>> 8) & 255),
    (t[3] = e & 255),
    (t[4] = (e = parseInt(r.slice(9, 13), 16)) >>> 8),
    (t[5] = e & 255),
    (t[6] = (e = parseInt(r.slice(14, 18), 16)) >>> 8),
    (t[7] = e & 255),
    (t[8] = (e = parseInt(r.slice(19, 23), 16)) >>> 8),
    (t[9] = e & 255),
    (t[10] = ((e = parseInt(r.slice(24, 36), 16)) / 1099511627776) & 255),
    (t[11] = (e / 4294967296) & 255),
    (t[12] = (e >>> 24) & 255),
    (t[13] = (e >>> 16) & 255),
    (t[14] = (e >>> 8) & 255),
    (t[15] = e & 255),
    t
  );
}
var as,
  wo = ne(() => {
    "use strict";
    nr();
    as = Hp;
  });
function Vp(r) {
  r = unescape(encodeURIComponent(r));
  for (var e = [], t = 0; t < r.length; ++t) e.push(r.charCodeAt(t));
  return e;
}
function cs(r, e, t) {
  function n(s, o, i, a) {
    if (
      (typeof s == "string" && (s = Vp(s)),
      typeof o == "string" && (o = as(o)),
      o.length !== 16)
    )
      throw TypeError(
        "Namespace must be array-like (16 iterable integer values, 0-255)"
      );
    var c = new Uint8Array(16 + s.length);
    if (
      (c.set(o),
      c.set(s, o.length),
      (c = t(c)),
      (c[6] = (c[6] & 15) | e),
      (c[8] = (c[8] & 63) | 128),
      i)
    ) {
      a = a || 0;
      for (var u = 0; u < 16; ++u) i[a + u] = c[u];
      return i;
    }
    return Kt(c);
  }
  try {
    n.name = r;
  } catch {}
  return (n.DNS = Wp), (n.URL = $p), n;
}
var Wp,
  $p,
  Io = ne(() => {
    "use strict";
    rr();
    wo();
    (Wp = "6ba7b810-9dad-11d1-80b4-00c04fd430c8"),
      ($p = "6ba7b811-9dad-11d1-80b4-00c04fd430c8");
  });
function qp(r) {
  if (typeof r == "string") {
    var e = unescape(encodeURIComponent(r));
    r = new Uint8Array(e.length);
    for (var t = 0; t < e.length; ++t) r[t] = e.charCodeAt(t);
  }
  return Gp(jp(Yp(r), r.length * 8));
}
function Gp(r) {
  for (
    var e = [], t = r.length * 32, n = "0123456789abcdef", s = 0;
    s < t;
    s += 8
  ) {
    var o = (r[s >> 5] >>> s % 32) & 255,
      i = parseInt(n.charAt((o >>> 4) & 15) + n.charAt(o & 15), 16);
    e.push(i);
  }
  return e;
}
function qa(r) {
  return (((r + 64) >>> 9) << 4) + 14 + 1;
}
function jp(r, e) {
  (r[e >> 5] |= 128 << e % 32), (r[qa(e) - 1] = e);
  for (
    var t = 1732584193, n = -271733879, s = -1732584194, o = 271733878, i = 0;
    i < r.length;
    i += 16
  ) {
    var a = t,
      c = n,
      u = s,
      l = o;
    (t = Pe(t, n, s, o, r[i], 7, -680876936)),
      (o = Pe(o, t, n, s, r[i + 1], 12, -389564586)),
      (s = Pe(s, o, t, n, r[i + 2], 17, 606105819)),
      (n = Pe(n, s, o, t, r[i + 3], 22, -1044525330)),
      (t = Pe(t, n, s, o, r[i + 4], 7, -176418897)),
      (o = Pe(o, t, n, s, r[i + 5], 12, 1200080426)),
      (s = Pe(s, o, t, n, r[i + 6], 17, -1473231341)),
      (n = Pe(n, s, o, t, r[i + 7], 22, -45705983)),
      (t = Pe(t, n, s, o, r[i + 8], 7, 1770035416)),
      (o = Pe(o, t, n, s, r[i + 9], 12, -1958414417)),
      (s = Pe(s, o, t, n, r[i + 10], 17, -42063)),
      (n = Pe(n, s, o, t, r[i + 11], 22, -1990404162)),
      (t = Pe(t, n, s, o, r[i + 12], 7, 1804603682)),
      (o = Pe(o, t, n, s, r[i + 13], 12, -40341101)),
      (s = Pe(s, o, t, n, r[i + 14], 17, -1502002290)),
      (n = Pe(n, s, o, t, r[i + 15], 22, 1236535329)),
      (t = De(t, n, s, o, r[i + 1], 5, -165796510)),
      (o = De(o, t, n, s, r[i + 6], 9, -1069501632)),
      (s = De(s, o, t, n, r[i + 11], 14, 643717713)),
      (n = De(n, s, o, t, r[i], 20, -373897302)),
      (t = De(t, n, s, o, r[i + 5], 5, -701558691)),
      (o = De(o, t, n, s, r[i + 10], 9, 38016083)),
      (s = De(s, o, t, n, r[i + 15], 14, -660478335)),
      (n = De(n, s, o, t, r[i + 4], 20, -405537848)),
      (t = De(t, n, s, o, r[i + 9], 5, 568446438)),
      (o = De(o, t, n, s, r[i + 14], 9, -1019803690)),
      (s = De(s, o, t, n, r[i + 3], 14, -187363961)),
      (n = De(n, s, o, t, r[i + 8], 20, 1163531501)),
      (t = De(t, n, s, o, r[i + 13], 5, -1444681467)),
      (o = De(o, t, n, s, r[i + 2], 9, -51403784)),
      (s = De(s, o, t, n, r[i + 7], 14, 1735328473)),
      (n = De(n, s, o, t, r[i + 12], 20, -1926607734)),
      (t = Ue(t, n, s, o, r[i + 5], 4, -378558)),
      (o = Ue(o, t, n, s, r[i + 8], 11, -2022574463)),
      (s = Ue(s, o, t, n, r[i + 11], 16, 1839030562)),
      (n = Ue(n, s, o, t, r[i + 14], 23, -35309556)),
      (t = Ue(t, n, s, o, r[i + 1], 4, -1530992060)),
      (o = Ue(o, t, n, s, r[i + 4], 11, 1272893353)),
      (s = Ue(s, o, t, n, r[i + 7], 16, -155497632)),
      (n = Ue(n, s, o, t, r[i + 10], 23, -1094730640)),
      (t = Ue(t, n, s, o, r[i + 13], 4, 681279174)),
      (o = Ue(o, t, n, s, r[i], 11, -358537222)),
      (s = Ue(s, o, t, n, r[i + 3], 16, -722521979)),
      (n = Ue(n, s, o, t, r[i + 6], 23, 76029189)),
      (t = Ue(t, n, s, o, r[i + 9], 4, -640364487)),
      (o = Ue(o, t, n, s, r[i + 12], 11, -421815835)),
      (s = Ue(s, o, t, n, r[i + 15], 16, 530742520)),
      (n = Ue(n, s, o, t, r[i + 2], 23, -995338651)),
      (t = Me(t, n, s, o, r[i], 6, -198630844)),
      (o = Me(o, t, n, s, r[i + 7], 10, 1126891415)),
      (s = Me(s, o, t, n, r[i + 14], 15, -1416354905)),
      (n = Me(n, s, o, t, r[i + 5], 21, -57434055)),
      (t = Me(t, n, s, o, r[i + 12], 6, 1700485571)),
      (o = Me(o, t, n, s, r[i + 3], 10, -1894986606)),
      (s = Me(s, o, t, n, r[i + 10], 15, -1051523)),
      (n = Me(n, s, o, t, r[i + 1], 21, -2054922799)),
      (t = Me(t, n, s, o, r[i + 8], 6, 1873313359)),
      (o = Me(o, t, n, s, r[i + 15], 10, -30611744)),
      (s = Me(s, o, t, n, r[i + 6], 15, -1560198380)),
      (n = Me(n, s, o, t, r[i + 13], 21, 1309151649)),
      (t = Me(t, n, s, o, r[i + 4], 6, -145523070)),
      (o = Me(o, t, n, s, r[i + 11], 10, -1120210379)),
      (s = Me(s, o, t, n, r[i + 2], 15, 718787259)),
      (n = Me(n, s, o, t, r[i + 9], 21, -343485551)),
      (t = Ht(t, a)),
      (n = Ht(n, c)),
      (s = Ht(s, u)),
      (o = Ht(o, l));
  }
  return [t, n, s, o];
}
function Yp(r) {
  if (r.length === 0) return [];
  for (var e = r.length * 8, t = new Uint32Array(qa(e)), n = 0; n < e; n += 8)
    t[n >> 5] |= (r[n / 8] & 255) << n % 32;
  return t;
}
function Ht(r, e) {
  var t = (r & 65535) + (e & 65535),
    n = (r >> 16) + (e >> 16) + (t >> 16);
  return (n << 16) | (t & 65535);
}
function Xp(r, e) {
  return (r << e) | (r >>> (32 - e));
}
function us(r, e, t, n, s, o) {
  return Ht(Xp(Ht(Ht(e, r), Ht(n, o)), s), t);
}
function Pe(r, e, t, n, s, o, i) {
  return us((e & t) | (~e & n), r, e, s, o, i);
}
function De(r, e, t, n, s, o, i) {
  return us((e & n) | (t & ~n), r, e, s, o, i);
}
function Ue(r, e, t, n, s, o, i) {
  return us(e ^ t ^ n, r, e, s, o, i);
}
function Me(r, e, t, n, s, o, i) {
  return us(t ^ (e | ~n), r, e, s, o, i);
}
var Ga,
  ja = ne(() => {
    "use strict";
    Ga = qp;
  });
var Zp,
  Ya,
  Xa = ne(() => {
    "use strict";
    Io();
    ja();
    (Zp = cs("v3", 48, Ga)), (Ya = Zp);
  });
function Jp(r, e, t) {
  r = r || {};
  var n = r.random || (r.rng || tr)();
  if (((n[6] = (n[6] & 15) | 64), (n[8] = (n[8] & 63) | 128), e)) {
    t = t || 0;
    for (var s = 0; s < 16; ++s) e[t + s] = n[s];
    return e;
  }
  return Kt(n);
}
var Za,
  Ja = ne(() => {
    "use strict";
    Ro();
    rr();
    Za = Jp;
  });
function Qp(r, e, t, n) {
  switch (r) {
    case 0:
      return (e & t) ^ (~e & n);
    case 1:
      return e ^ t ^ n;
    case 2:
      return (e & t) ^ (e & n) ^ (t & n);
    case 3:
      return e ^ t ^ n;
  }
}
function Oo(r, e) {
  return (r << e) | (r >>> (32 - e));
}
function e0(r) {
  var e = [1518500249, 1859775393, 2400959708, 3395469782],
    t = [1732584193, 4023233417, 2562383102, 271733878, 3285377520];
  if (typeof r == "string") {
    var n = unescape(encodeURIComponent(r));
    r = [];
    for (var s = 0; s < n.length; ++s) r.push(n.charCodeAt(s));
  } else Array.isArray(r) || (r = Array.prototype.slice.call(r));
  r.push(128);
  for (
    var o = r.length / 4 + 2, i = Math.ceil(o / 16), a = new Array(i), c = 0;
    c < i;
    ++c
  ) {
    for (var u = new Uint32Array(16), l = 0; l < 16; ++l)
      u[l] =
        (r[c * 64 + l * 4] << 24) |
        (r[c * 64 + l * 4 + 1] << 16) |
        (r[c * 64 + l * 4 + 2] << 8) |
        r[c * 64 + l * 4 + 3];
    a[c] = u;
  }
  (a[i - 1][14] = ((r.length - 1) * 8) / Math.pow(2, 32)),
    (a[i - 1][14] = Math.floor(a[i - 1][14])),
    (a[i - 1][15] = ((r.length - 1) * 8) & 4294967295);
  for (var p = 0; p < i; ++p) {
    for (var h = new Uint32Array(80), d = 0; d < 16; ++d) h[d] = a[p][d];
    for (var g = 16; g < 80; ++g)
      h[g] = Oo(h[g - 3] ^ h[g - 8] ^ h[g - 14] ^ h[g - 16], 1);
    for (
      var y = t[0], _ = t[1], R = t[2], N = t[3], T = t[4], C = 0;
      C < 80;
      ++C
    ) {
      var X = Math.floor(C / 20),
        M = (Oo(y, 5) + Qp(X, _, R, N) + T + e[X] + h[C]) >>> 0;
      (T = N), (N = R), (R = Oo(_, 30) >>> 0), (_ = y), (y = M);
    }
    (t[0] = (t[0] + y) >>> 0),
      (t[1] = (t[1] + _) >>> 0),
      (t[2] = (t[2] + R) >>> 0),
      (t[3] = (t[3] + N) >>> 0),
      (t[4] = (t[4] + T) >>> 0);
  }
  return [
    (t[0] >> 24) & 255,
    (t[0] >> 16) & 255,
    (t[0] >> 8) & 255,
    t[0] & 255,
    (t[1] >> 24) & 255,
    (t[1] >> 16) & 255,
    (t[1] >> 8) & 255,
    t[1] & 255,
    (t[2] >> 24) & 255,
    (t[2] >> 16) & 255,
    (t[2] >> 8) & 255,
    t[2] & 255,
    (t[3] >> 24) & 255,
    (t[3] >> 16) & 255,
    (t[3] >> 8) & 255,
    t[3] & 255,
    (t[4] >> 24) & 255,
    (t[4] >> 16) & 255,
    (t[4] >> 8) & 255,
    t[4] & 255,
  ];
}
var Qa,
  ec = ne(() => {
    "use strict";
    Qa = e0;
  });
var t0,
  tc,
  nc = ne(() => {
    "use strict";
    Io();
    ec();
    (t0 = cs("v5", 80, Qa)), (tc = t0);
  });
var rc,
  sc = ne(() => {
    "use strict";
    rc = "00000000-0000-0000-0000-000000000000";
  });
function n0(r) {
  if (!Ft(r)) throw TypeError("Invalid UUID");
  return parseInt(r.substr(14, 1), 16);
}
var oc,
  ic = ne(() => {
    "use strict";
    nr();
    oc = n0;
  });
var ko = {};
Ls(ko, {
  NIL: () => rc,
  parse: () => as,
  stringify: () => Kt,
  v1: () => Wa,
  v3: () => Ya,
  v4: () => Za,
  v5: () => tc,
  validate: () => Ft,
  version: () => oc,
});
var No = ne(() => {
  "use strict";
  $a();
  Xa();
  Ja();
  nc();
  sc();
  ic();
  nr();
  rr();
  wo();
});
var cc = Gt((Sm, ac) => {
  "use strict";
  var r0 = (No(), vs(ko)).v4,
    s0 = function (r, e, t, n) {
      if (typeof r != "string") throw new TypeError(r + " must be a string");
      n = n || {};
      let s = typeof n.version == "number" ? n.version : 2;
      if (s !== 1 && s !== 2) throw new TypeError(s + " must be 1 or 2");
      let o = { method: r };
      if ((s === 2 && (o.jsonrpc = "2.0"), e)) {
        if (typeof e != "object" && !Array.isArray(e))
          throw new TypeError(e + " must be an object, array or omitted");
        o.params = e;
      }
      if (typeof t > "u") {
        let i =
          typeof n.generator == "function"
            ? n.generator
            : function () {
                return r0();
              };
        o.id = i(o, n);
      } else
        s === 2 && t === null
          ? n.notificationIdNull && (o.id = null)
          : (o.id = t);
      return o;
    };
  ac.exports = s0;
});
var fc = Gt((Am, uc) => {
  "use strict";
  var o0 = (No(), vs(ko)).v4,
    i0 = cc(),
    sr = function (r, e) {
      if (!(this instanceof sr)) return new sr(r, e);
      e || (e = {}),
        (this.options = {
          reviver: typeof e.reviver < "u" ? e.reviver : null,
          replacer: typeof e.replacer < "u" ? e.replacer : null,
          generator:
            typeof e.generator < "u"
              ? e.generator
              : function () {
                  return o0();
                },
          version: typeof e.version < "u" ? e.version : 2,
          notificationIdNull:
            typeof e.notificationIdNull == "boolean"
              ? e.notificationIdNull
              : !1,
        }),
        (this.callServer = r);
    };
  uc.exports = sr;
  sr.prototype.request = function (r, e, t, n) {
    let s = this,
      o = null,
      i = Array.isArray(r) && typeof e == "function";
    if (this.options.version === 1 && i)
      throw new TypeError("JSON-RPC 1.0 does not support batching");
    if (i || (!i && r && typeof r == "object" && typeof e == "function"))
      (n = e), (o = r);
    else {
      typeof t == "function" && ((n = t), (t = void 0));
      let u = typeof n == "function";
      try {
        o = i0(r, e, t, {
          generator: this.options.generator,
          version: this.options.version,
          notificationIdNull: this.options.notificationIdNull,
        });
      } catch (l) {
        if (u) return n(l);
        throw l;
      }
      if (!u) return o;
    }
    let c;
    try {
      c = JSON.stringify(o, this.options.replacer);
    } catch (u) {
      return n(u);
    }
    return (
      this.callServer(c, function (u, l) {
        s._parseResponse(u, l, n);
      }),
      o
    );
  };
  sr.prototype._parseResponse = function (r, e, t) {
    if (r) {
      t(r);
      return;
    }
    if (!e) return t();
    let n;
    try {
      n = JSON.parse(e, this.options.reviver);
    } catch (s) {
      return t(s);
    }
    if (t.length === 3)
      if (Array.isArray(n)) {
        let s = function (i) {
            return typeof i.error < "u";
          },
          o = function (i) {
            return !s(i);
          };
        return t(null, n.filter(s), n.filter(o));
      } else return t(null, n.error, n.result);
    t(null, n);
  };
});
var lc = Gt((wm, xo) => {
  "use strict";
  var a0 = Object.prototype.hasOwnProperty,
    He = "~";
  function or() {}
  Object.create &&
    ((or.prototype = Object.create(null)), new or().__proto__ || (He = !1));
  function c0(r, e, t) {
    (this.fn = r), (this.context = e), (this.once = t || !1);
  }
  function dc(r, e, t, n, s) {
    if (typeof t != "function")
      throw new TypeError("The listener must be a function");
    var o = new c0(t, n || r, s),
      i = He ? He + e : e;
    return (
      r._events[i]
        ? r._events[i].fn
          ? (r._events[i] = [r._events[i], o])
          : r._events[i].push(o)
        : ((r._events[i] = o), r._eventsCount++),
      r
    );
  }
  function fs(r, e) {
    --r._eventsCount === 0 ? (r._events = new or()) : delete r._events[e];
  }
  function ze() {
    (this._events = new or()), (this._eventsCount = 0);
  }
  ze.prototype.eventNames = function () {
    var e = [],
      t,
      n;
    if (this._eventsCount === 0) return e;
    for (n in (t = this._events)) a0.call(t, n) && e.push(He ? n.slice(1) : n);
    return Object.getOwnPropertySymbols
      ? e.concat(Object.getOwnPropertySymbols(t))
      : e;
  };
  ze.prototype.listeners = function (e) {
    var t = He ? He + e : e,
      n = this._events[t];
    if (!n) return [];
    if (n.fn) return [n.fn];
    for (var s = 0, o = n.length, i = new Array(o); s < o; s++) i[s] = n[s].fn;
    return i;
  };
  ze.prototype.listenerCount = function (e) {
    var t = He ? He + e : e,
      n = this._events[t];
    return n ? (n.fn ? 1 : n.length) : 0;
  };
  ze.prototype.emit = function (e, t, n, s, o, i) {
    var a = He ? He + e : e;
    if (!this._events[a]) return !1;
    var c = this._events[a],
      u = arguments.length,
      l,
      p;
    if (c.fn) {
      switch ((c.once && this.removeListener(e, c.fn, void 0, !0), u)) {
        case 1:
          return c.fn.call(c.context), !0;
        case 2:
          return c.fn.call(c.context, t), !0;
        case 3:
          return c.fn.call(c.context, t, n), !0;
        case 4:
          return c.fn.call(c.context, t, n, s), !0;
        case 5:
          return c.fn.call(c.context, t, n, s, o), !0;
        case 6:
          return c.fn.call(c.context, t, n, s, o, i), !0;
      }
      for (p = 1, l = new Array(u - 1); p < u; p++) l[p - 1] = arguments[p];
      c.fn.apply(c.context, l);
    } else {
      var h = c.length,
        d;
      for (p = 0; p < h; p++)
        switch ((c[p].once && this.removeListener(e, c[p].fn, void 0, !0), u)) {
          case 1:
            c[p].fn.call(c[p].context);
            break;
          case 2:
            c[p].fn.call(c[p].context, t);
            break;
          case 3:
            c[p].fn.call(c[p].context, t, n);
            break;
          case 4:
            c[p].fn.call(c[p].context, t, n, s);
            break;
          default:
            if (!l)
              for (d = 1, l = new Array(u - 1); d < u; d++)
                l[d - 1] = arguments[d];
            c[p].fn.apply(c[p].context, l);
        }
    }
    return !0;
  };
  ze.prototype.on = function (e, t, n) {
    return dc(this, e, t, n, !1);
  };
  ze.prototype.once = function (e, t, n) {
    return dc(this, e, t, n, !0);
  };
  ze.prototype.removeListener = function (e, t, n, s) {
    var o = He ? He + e : e;
    if (!this._events[o]) return this;
    if (!t) return fs(this, o), this;
    var i = this._events[o];
    if (i.fn)
      i.fn === t && (!s || i.once) && (!n || i.context === n) && fs(this, o);
    else {
      for (var a = 0, c = [], u = i.length; a < u; a++)
        (i[a].fn !== t || (s && !i[a].once) || (n && i[a].context !== n)) &&
          c.push(i[a]);
      c.length ? (this._events[o] = c.length === 1 ? c[0] : c) : fs(this, o);
    }
    return this;
  };
  ze.prototype.removeAllListeners = function (e) {
    var t;
    return (
      e
        ? ((t = He ? He + e : e), this._events[t] && fs(this, t))
        : ((this._events = new or()), (this._eventsCount = 0)),
      this
    );
  };
  ze.prototype.off = ze.prototype.removeListener;
  ze.prototype.addListener = ze.prototype.on;
  ze.prefixed = He;
  ze.EventEmitter = ze;
  typeof xo < "u" && (xo.exports = ze);
});
var ds,
  hc = ne(() => {
    "use strict";
    ds = gt(lc(), 1);
  });
function gc(r, e) {
  return new u0(r, e);
}
var pc,
  u0,
  f0,
  yc,
  _c = ne(() => {
    "use strict";
    pc = gt(Bs(), 1);
    hc();
    u0 = class extends ds.default {
      socket;
      constructor(r, e, t) {
        super(),
          (this.socket = new window.WebSocket(r, t)),
          (this.socket.onopen = () => this.emit("open")),
          (this.socket.onmessage = (n) => this.emit("message", n.data)),
          (this.socket.onerror = (n) => this.emit("error", n)),
          (this.socket.onclose = (n) => {
            this.emit("close", n.code, n.reason);
          });
      }
      send(r, e, t) {
        let n = t || e;
        try {
          this.socket.send(r), n();
        } catch (s) {
          n(s);
        }
      }
      close(r, e) {
        this.socket.close(r, e);
      }
      addEventListener(r, e, t) {
        this.socket.addEventListener(r, e, t);
      }
    };
    (f0 = class {
      encode(r) {
        return JSON.stringify(r);
      }
      decode(r) {
        return JSON.parse(r);
      }
    }),
      (yc = class extends ds.default {
        address;
        rpc_id;
        queue;
        options;
        autoconnect;
        ready;
        reconnect;
        reconnect_timer_id;
        reconnect_interval;
        max_reconnects;
        rest_options;
        current_reconnects;
        generate_request_id;
        socket;
        webSocketFactory;
        dataPack;
        constructor(r, e = "ws://localhost:8080", u = {}, a, c) {
          var l = u,
            {
              autoconnect: t = !0,
              reconnect: n = !0,
              reconnect_interval: s = 1e3,
              max_reconnects: o = 5,
            } = l,
            i = et(l, [
              "autoconnect",
              "reconnect",
              "reconnect_interval",
              "max_reconnects",
            ]);
          super(),
            (this.webSocketFactory = r),
            (this.queue = {}),
            (this.rpc_id = 0),
            (this.address = e),
            (this.autoconnect = t),
            (this.ready = !1),
            (this.reconnect = n),
            (this.reconnect_timer_id = void 0),
            (this.reconnect_interval = s),
            (this.max_reconnects = o),
            (this.rest_options = i),
            (this.current_reconnects = 0),
            (this.generate_request_id =
              a ||
              (() =>
                typeof this.rpc_id == "number"
                  ? ++this.rpc_id
                  : Number(this.rpc_id) + 1)),
            c ? (this.dataPack = c) : (this.dataPack = new f0()),
            this.autoconnect &&
              this._connect(
                this.address,
                K(
                  {
                    autoconnect: this.autoconnect,
                    reconnect: this.reconnect,
                    reconnect_interval: this.reconnect_interval,
                    max_reconnects: this.max_reconnects,
                  },
                  this.rest_options
                )
              );
        }
        connect() {
          this.socket ||
            this._connect(
              this.address,
              K(
                {
                  autoconnect: this.autoconnect,
                  reconnect: this.reconnect,
                  reconnect_interval: this.reconnect_interval,
                  max_reconnects: this.max_reconnects,
                },
                this.rest_options
              )
            );
        }
        call(r, e, t, n) {
          return (
            !n && typeof t == "object" && ((n = t), (t = null)),
            new Promise((s, o) => {
              if (!this.ready) return o(new Error("socket not ready"));
              let i = this.generate_request_id(r, e),
                a = { jsonrpc: "2.0", method: r, params: e || void 0, id: i };
              this.socket.send(this.dataPack.encode(a), n, (c) => {
                if (c) return o(c);
                (this.queue[i] = { promise: [s, o] }),
                  t &&
                    (this.queue[i].timeout = setTimeout(() => {
                      delete this.queue[i], o(new Error("reply timeout"));
                    }, t));
              });
            })
          );
        }
        login(r) {
          return E(this, null, function* () {
            let e = yield this.call("rpc.login", r);
            if (!e) throw new Error("authentication failed");
            return e;
          });
        }
        listMethods() {
          return E(this, null, function* () {
            return yield this.call("__listMethods");
          });
        }
        notify(r, e) {
          return new Promise((t, n) => {
            if (!this.ready) return n(new Error("socket not ready"));
            let s = { jsonrpc: "2.0", method: r, params: e };
            this.socket.send(this.dataPack.encode(s), (o) => {
              if (o) return n(o);
              t();
            });
          });
        }
        subscribe(r) {
          return E(this, null, function* () {
            typeof r == "string" && (r = [r]);
            let e = yield this.call("rpc.on", r);
            if (typeof r == "string" && e[r] !== "ok")
              throw new Error(
                "Failed subscribing to an event '" + r + "' with: " + e[r]
              );
            return e;
          });
        }
        unsubscribe(r) {
          return E(this, null, function* () {
            typeof r == "string" && (r = [r]);
            let e = yield this.call("rpc.off", r);
            if (typeof r == "string" && e[r] !== "ok")
              throw new Error("Failed unsubscribing from an event with: " + e);
            return e;
          });
        }
        close(r, e) {
          this.socket.close(r || 1e3, e);
        }
        setAutoReconnect(r) {
          this.reconnect = r;
        }
        setReconnectInterval(r) {
          this.reconnect_interval = r;
        }
        setMaxReconnects(r) {
          this.max_reconnects = r;
        }
        _connect(r, e) {
          clearTimeout(this.reconnect_timer_id),
            (this.socket = this.webSocketFactory(r, e)),
            this.socket.addEventListener("open", () => {
              (this.ready = !0),
                this.emit("open"),
                (this.current_reconnects = 0);
            }),
            this.socket.addEventListener("message", ({ data: t }) => {
              t instanceof ArrayBuffer && (t = pc.Buffer.from(t).toString());
              try {
                t = this.dataPack.decode(t);
              } catch {
                return;
              }
              if (t.notification && this.listeners(t.notification).length) {
                if (!Object.keys(t.params).length)
                  return this.emit(t.notification);
                let n = [t.notification];
                if (t.params.constructor === Object) n.push(t.params);
                else
                  for (let s = 0; s < t.params.length; s++) n.push(t.params[s]);
                return Promise.resolve().then(() => {
                  this.emit.apply(this, n);
                });
              }
              if (!this.queue[t.id])
                return t.method
                  ? Promise.resolve().then(() => {
                      this.emit(t.method, t?.params);
                    })
                  : void 0;
              "error" in t == "result" in t &&
                this.queue[t.id].promise[1](
                  new Error(
                    'Server response malformed. Response must include either "result" or "error", but not both.'
                  )
                ),
                this.queue[t.id].timeout &&
                  clearTimeout(this.queue[t.id].timeout),
                t.error
                  ? this.queue[t.id].promise[1](t.error)
                  : this.queue[t.id].promise[0](t.result),
                delete this.queue[t.id];
            }),
            this.socket.addEventListener("error", (t) => this.emit("error", t)),
            this.socket.addEventListener("close", ({ code: t, reason: n }) => {
              this.ready && setTimeout(() => this.emit("close", t, n), 0),
                (this.ready = !1),
                (this.socket = void 0),
                t !== 1e3 &&
                  (this.current_reconnects++,
                  this.reconnect &&
                    (this.max_reconnects > this.current_reconnects ||
                      this.max_reconnects === 0) &&
                    (this.reconnect_timer_id = setTimeout(
                      () => this._connect(r, e),
                      this.reconnect_interval
                    )));
            });
        }
      });
  });
function m0(r, e = 24) {
  let t = new Uint32Array(10);
  for (let n = 24 - e; n < 24; n++) {
    for (let i = 0; i < 10; i++)
      t[i] = r[i] ^ r[i + 10] ^ r[i + 20] ^ r[i + 30] ^ r[i + 40];
    for (let i = 0; i < 10; i += 2) {
      let a = (i + 8) % 10,
        c = (i + 2) % 10,
        u = t[c],
        l = t[c + 1],
        p = mc(u, l, 1) ^ t[a],
        h = bc(u, l, 1) ^ t[a + 1];
      for (let d = 0; d < 50; d += 10) (r[i + d] ^= p), (r[i + d + 1] ^= h);
    }
    let s = r[2],
      o = r[3];
    for (let i = 0; i < 24; i++) {
      let a = Ec[i],
        c = mc(s, o, a),
        u = bc(s, o, a),
        l = Rc[i];
      (s = r[l]), (o = r[l + 1]), (r[l] = c), (r[l + 1] = u);
    }
    for (let i = 0; i < 50; i += 10) {
      for (let a = 0; a < 10; a++) t[a] = r[i + a];
      for (let a = 0; a < 10; a++)
        r[i + a] ^= ~t[(a + 2) % 10] & t[(a + 4) % 10];
    }
    (r[0] ^= y0[n]), (r[1] ^= _0[n]);
  }
  Ze(t);
}
var d0,
  ir,
  l0,
  h0,
  p0,
  g0,
  Rc,
  Ec,
  Sc,
  Ac,
  y0,
  _0,
  mc,
  bc,
  To,
  b0,
  Lo,
  wc = ne(() => {
    "use strict";
    Us();
    Tt();
    (d0 = BigInt(0)),
      (ir = BigInt(1)),
      (l0 = BigInt(2)),
      (h0 = BigInt(7)),
      (p0 = BigInt(256)),
      (g0 = BigInt(113)),
      (Rc = []),
      (Ec = []),
      (Sc = []);
    for (let r = 0, e = ir, t = 1, n = 0; r < 24; r++) {
      ([t, n] = [n, (2 * t + 3 * n) % 5]),
        Rc.push(2 * (5 * n + t)),
        Ec.push((((r + 1) * (r + 2)) / 2) % 64);
      let s = d0;
      for (let o = 0; o < 7; o++)
        (e = ((e << ir) ^ ((e >> h0) * g0)) % p0),
          e & l0 && (s ^= ir << ((ir << BigInt(o)) - ir));
      Sc.push(s);
    }
    (Ac = Er(Sc, !0)),
      (y0 = Ac[0]),
      (_0 = Ac[1]),
      (mc = (r, e, t) => (t > 32 ? Ni(r, e, t) : Oi(r, e, t))),
      (bc = (r, e, t) => (t > 32 ? xi(r, e, t) : ki(r, e, t)));
    (To = class r extends xt {
      constructor(e, t, n, s = !1, o = 24) {
        if (
          (super(),
          (this.pos = 0),
          (this.posOut = 0),
          (this.finished = !1),
          (this.destroyed = !1),
          (this.enableXOF = !1),
          (this.blockLen = e),
          (this.suffix = t),
          (this.outputLen = n),
          (this.enableXOF = s),
          (this.rounds = o),
          Nt(n),
          !(0 < e && e < 200))
        )
          throw new Error("only keccak-f1600 function is supported");
        (this.state = new Uint8Array(200)), (this.state32 = bi(this.state));
      }
      clone() {
        return this._cloneInto();
      }
      keccak() {
        Cs(this.state32),
          m0(this.state32, this.rounds),
          Cs(this.state32),
          (this.posOut = 0),
          (this.pos = 0);
      }
      update(e) {
        _t(this), (e = Zt(e)), Ee(e);
        let { blockLen: t, state: n } = this,
          s = e.length;
        for (let o = 0; o < s; ) {
          let i = Math.min(t - this.pos, s - o);
          for (let a = 0; a < i; a++) n[this.pos++] ^= e[o++];
          this.pos === t && this.keccak();
        }
        return this;
      }
      finish() {
        if (this.finished) return;
        this.finished = !0;
        let { state: e, suffix: t, pos: n, blockLen: s } = this;
        (e[n] ^= t),
          t & 128 && n === s - 1 && this.keccak(),
          (e[s - 1] ^= 128),
          this.keccak();
      }
      writeInto(e) {
        _t(this, !1), Ee(e), this.finish();
        let t = this.state,
          { blockLen: n } = this;
        for (let s = 0, o = e.length; s < o; ) {
          this.posOut >= n && this.keccak();
          let i = Math.min(n - this.posOut, o - s);
          e.set(t.subarray(this.posOut, this.posOut + i), s),
            (this.posOut += i),
            (s += i);
        }
        return e;
      }
      xofInto(e) {
        if (!this.enableXOF)
          throw new Error("XOF is not possible for this instance");
        return this.writeInto(e);
      }
      xof(e) {
        return Nt(e), this.xofInto(new Uint8Array(e));
      }
      digestInto(e) {
        if ((mr(e, this), this.finished))
          throw new Error("digest() was already called");
        return this.writeInto(e), this.destroy(), e;
      }
      digest() {
        return this.digestInto(new Uint8Array(this.outputLen));
      }
      destroy() {
        (this.destroyed = !0), Ze(this.state);
      }
      _cloneInto(e) {
        let {
          blockLen: t,
          suffix: n,
          outputLen: s,
          rounds: o,
          enableXOF: i,
        } = this;
        return (
          e || (e = new r(t, n, s, i, o)),
          e.state32.set(this.state32),
          (e.pos = this.pos),
          (e.posOut = this.posOut),
          (e.finished = this.finished),
          (e.rounds = o),
          (e.suffix = n),
          (e.outputLen = s),
          (e.enableXOF = i),
          (e.destroyed = this.destroyed),
          e
        );
      }
    }),
      (b0 = (r, e, t) => zn(() => new To(e, r, t))),
      (Lo = b0(1, 136, 256 / 8));
  });
var ls,
  vo,
  Ic = ne(() => {
    "use strict";
    Tt();
    (ls = class extends xt {
      constructor(e, t) {
        super(), (this.finished = !1), (this.destroyed = !1), _r(e);
        let n = Zt(t);
        if (((this.iHash = e.create()), typeof this.iHash.update != "function"))
          throw new Error(
            "Expected instance of class which extends utils.Hash"
          );
        (this.blockLen = this.iHash.blockLen),
          (this.outputLen = this.iHash.outputLen);
        let s = this.blockLen,
          o = new Uint8Array(s);
        o.set(n.length > s ? e.create().update(n).digest() : n);
        for (let i = 0; i < o.length; i++) o[i] ^= 54;
        this.iHash.update(o), (this.oHash = e.create());
        for (let i = 0; i < o.length; i++) o[i] ^= 106;
        this.oHash.update(o), Ze(o);
      }
      update(e) {
        return _t(this), this.iHash.update(e), this;
      }
      digestInto(e) {
        _t(this),
          Ee(e, this.outputLen),
          (this.finished = !0),
          this.iHash.digestInto(e),
          this.oHash.update(e),
          this.oHash.digestInto(e),
          this.destroy();
      }
      digest() {
        let e = new Uint8Array(this.oHash.outputLen);
        return this.digestInto(e), e;
      }
      _cloneInto(e) {
        e || (e = Object.create(Object.getPrototypeOf(this), {}));
        let {
          oHash: t,
          iHash: n,
          finished: s,
          destroyed: o,
          blockLen: i,
          outputLen: a,
        } = this;
        return (
          (e = e),
          (e.finished = s),
          (e.destroyed = o),
          (e.blockLen = i),
          (e.outputLen = a),
          (e.oHash = t._cloneInto(e.oHash)),
          (e.iHash = n._cloneInto(e.iHash)),
          e
        );
      }
      clone() {
        return this._cloneInto();
      }
      destroy() {
        (this.destroyed = !0), this.oHash.destroy(), this.iHash.destroy();
      }
    }),
      (vo = (r, e, t) => new ls(r, e).update(t).digest());
    vo.create = (r, e) => new ls(r, e);
  });
function R0(r, e, t) {
  let [[n, s], [o, i]] = e,
    a = Oc(i * r, t),
    c = Oc(-s * r, t),
    u = r - a * n - c * o,
    l = -a * s - c * i,
    p = u < wt,
    h = l < wt;
  p && (u = -u), h && (l = -l);
  let d = Pt(Math.ceil(Or(t) / 2)) + xn;
  if (u < wt || u >= d || l < wt || l >= d)
    throw new Error("splitScalar (endomorphism): failed, k=" + r);
  return { k1neg: p, k1: u, k2neg: h, k2: l };
}
function kc(r) {
  r.lowS !== void 0 && bt("lowS", r.lowS),
    r.prehash !== void 0 && bt("prehash", r.prehash);
}
function S0(r, e, t) {
  function n(s) {
    let o = r.sqr(s),
      i = r.mul(o, s);
    return r.add(r.add(i, r.mul(s, e)), t);
  }
  return n;
}
function Nn(r, e) {
  let { BYTES: t } = r,
    n;
  if (typeof e == "bigint") n = e;
  else {
    let s = _e("private key", e);
    try {
      n = r.fromBytes(s);
    } catch {
      throw new Error(
        `invalid private key: expected ui8a of size ${t}, got ${typeof e}`
      );
    }
  }
  if (!r.isValidNot0(n))
    throw new Error("invalid private key: out of range [1..N-1]");
  return n;
}
function A0(r, e = {}) {
  let { Fp: t, Fn: n } = Nr("weierstrass", r, e),
    { h: s, n: o } = r;
  Dt(
    e,
    {},
    {
      allowInfinityPoint: "boolean",
      clearCofactor: "function",
      isTorsionFree: "function",
      fromBytes: "function",
      toBytes: "function",
      endo: "object",
      wrapPrivateKey: "boolean",
    }
  );
  let { endo: i } = e;
  if (
    i &&
    (!t.is0(r.a) || typeof i.beta != "bigint" || !Array.isArray(i.basises))
  )
    throw new Error(
      'invalid endo: expected "beta": bigint and "basises": array'
    );
  function a() {
    if (!t.isOdd)
      throw new Error(
        "compression is not supported: Field does not have .isOdd()"
      );
  }
  function c(V, A, S) {
    let { x: k, y: D } = A.toAffine(),
      W = t.toBytes(k);
    if ((bt("isCompressed", S), S)) {
      a();
      let q = !t.isOdd(D);
      return je(xc(q), W);
    } else return je(Uint8Array.of(4), W, t.toBytes(D));
  }
  function u(V) {
    Ee(V);
    let A = t.BYTES,
      S = A + 1,
      k = 2 * A + 1,
      D = V.length,
      W = V[0],
      q = V.subarray(1);
    if (D === S && (W === 2 || W === 3)) {
      let O = t.fromBytes(q);
      if (!t.isValid(O)) throw new Error("bad point: is not on curve, wrong x");
      let w = h(O),
        U;
      try {
        U = t.sqrt(w);
      } catch (Z) {
        let Q = Z instanceof Error ? ": " + Z.message : "";
        throw new Error("bad point: is not on curve, sqrt error" + Q);
      }
      a();
      let z = t.isOdd(U);
      return ((W & 1) === 1) !== z && (U = t.neg(U)), { x: O, y: U };
    } else if (D === k && W === 4) {
      let O = t.fromBytes(q.subarray(A * 0, A * 1)),
        w = t.fromBytes(q.subarray(A * 1, A * 2));
      if (!d(O, w)) throw new Error("bad point: is not on curve");
      return { x: O, y: w };
    } else
      throw new Error(
        `bad point: got length ${D}, expected compressed=${S} or uncompressed=${k}`
      );
  }
  let l = e.toBytes || c,
    p = e.fromBytes || u,
    h = S0(t, r.a, r.b);
  function d(V, A) {
    let S = t.sqr(A),
      k = h(V);
    return t.eql(S, k);
  }
  if (!d(r.Gx, r.Gy)) throw new Error("bad curve params: generator point");
  let g = t.mul(t.pow(r.a, hs), E0),
    y = t.mul(t.sqr(r.b), BigInt(27));
  if (t.is0(t.add(g, y))) throw new Error("bad curve params: a or b");
  function _(V, A, S = !1) {
    if (!t.isValid(A) || (S && t.is0(A)))
      throw new Error(`bad point coordinate ${V}`);
    return A;
  }
  function R(V) {
    if (!(V instanceof M)) throw new Error("ProjectivePoint expected");
  }
  function N(V) {
    if (!i || !i.basises) throw new Error("no endo");
    return R0(V, i.basises, n.ORDER);
  }
  let T = mn((V, A) => {
      let { X: S, Y: k, Z: D } = V;
      if (t.eql(D, t.ONE)) return { x: S, y: k };
      let W = V.is0();
      A == null && (A = W ? t.ONE : t.inv(D));
      let q = t.mul(S, A),
        O = t.mul(k, A),
        w = t.mul(D, A);
      if (W) return { x: t.ZERO, y: t.ZERO };
      if (!t.eql(w, t.ONE)) throw new Error("invZ was invalid");
      return { x: q, y: O };
    }),
    C = mn((V) => {
      if (V.is0()) {
        if (e.allowInfinityPoint && !t.is0(V.Y)) return;
        throw new Error("bad point: ZERO");
      }
      let { x: A, y: S } = V.toAffine();
      if (!t.isValid(A) || !t.isValid(S))
        throw new Error("bad point: x or y not field elements");
      if (!d(A, S)) throw new Error("bad point: equation left != right");
      if (!V.isTorsionFree())
        throw new Error("bad point: not in prime-order subgroup");
      return !0;
    });
  function X(V, A, S, k, D) {
    return (
      (S = new M(t.mul(S.X, V), S.Y, S.Z)),
      (A = Gn(k, A)),
      (S = Gn(D, S)),
      A.add(S)
    );
  }
  class M {
    constructor(A, S, k) {
      (this.X = _("x", A)),
        (this.Y = _("y", S, !0)),
        (this.Z = _("z", k)),
        Object.freeze(this);
    }
    static fromAffine(A) {
      let { x: S, y: k } = A || {};
      if (!A || !t.isValid(S) || !t.isValid(k))
        throw new Error("invalid affine point");
      if (A instanceof M) throw new Error("projective point not allowed");
      return t.is0(S) && t.is0(k) ? M.ZERO : new M(S, k, t.ONE);
    }
    get x() {
      return this.toAffine().x;
    }
    get y() {
      return this.toAffine().y;
    }
    get px() {
      return this.X;
    }
    get py() {
      return this.X;
    }
    get pz() {
      return this.Z;
    }
    static normalizeZ(A) {
      return Rt(M, A);
    }
    static fromBytes(A) {
      return Ee(A), M.fromHex(A);
    }
    static fromHex(A) {
      let S = M.fromAffine(p(_e("pointHex", A)));
      return S.assertValidity(), S;
    }
    static fromPrivateKey(A) {
      return M.BASE.multiply(Nn(n, A));
    }
    static msm(A, S) {
      return kr(M, n, A, S);
    }
    _setWindowSize(A) {
      this.precompute(A);
    }
    precompute(A = 8, S = !0) {
      return J.createCache(this, A), S || this.multiply(hs), this;
    }
    assertValidity() {
      C(this);
    }
    hasEvenY() {
      let { y: A } = this.toAffine();
      if (!t.isOdd) throw new Error("Field doesn't support isOdd");
      return !t.isOdd(A);
    }
    equals(A) {
      R(A);
      let { X: S, Y: k, Z: D } = this,
        { X: W, Y: q, Z: O } = A,
        w = t.eql(t.mul(S, O), t.mul(W, D)),
        U = t.eql(t.mul(k, O), t.mul(q, D));
      return w && U;
    }
    negate() {
      return new M(this.X, t.neg(this.Y), this.Z);
    }
    double() {
      let { a: A, b: S } = r,
        k = t.mul(S, hs),
        { X: D, Y: W, Z: q } = this,
        O = t.ZERO,
        w = t.ZERO,
        U = t.ZERO,
        z = t.mul(D, D),
        G = t.mul(W, W),
        Z = t.mul(q, q),
        Q = t.mul(D, W);
      return (
        (Q = t.add(Q, Q)),
        (U = t.mul(D, q)),
        (U = t.add(U, U)),
        (O = t.mul(A, U)),
        (w = t.mul(k, Z)),
        (w = t.add(O, w)),
        (O = t.sub(G, w)),
        (w = t.add(G, w)),
        (w = t.mul(O, w)),
        (O = t.mul(Q, O)),
        (U = t.mul(k, U)),
        (Z = t.mul(A, Z)),
        (Q = t.sub(z, Z)),
        (Q = t.mul(A, Q)),
        (Q = t.add(Q, U)),
        (U = t.add(z, z)),
        (z = t.add(U, z)),
        (z = t.add(z, Z)),
        (z = t.mul(z, Q)),
        (w = t.add(w, z)),
        (Z = t.mul(W, q)),
        (Z = t.add(Z, Z)),
        (z = t.mul(Z, Q)),
        (O = t.sub(O, z)),
        (U = t.mul(Z, G)),
        (U = t.add(U, U)),
        (U = t.add(U, U)),
        new M(O, w, U)
      );
    }
    add(A) {
      R(A);
      let { X: S, Y: k, Z: D } = this,
        { X: W, Y: q, Z: O } = A,
        w = t.ZERO,
        U = t.ZERO,
        z = t.ZERO,
        G = r.a,
        Z = t.mul(r.b, hs),
        Q = t.mul(S, W),
        ye = t.mul(k, q),
        he = t.mul(D, O),
        qe = t.add(S, k),
        de = t.add(W, q);
      (qe = t.mul(qe, de)),
        (de = t.add(Q, ye)),
        (qe = t.sub(qe, de)),
        (de = t.add(S, D));
      let we = t.add(W, O);
      return (
        (de = t.mul(de, we)),
        (we = t.add(Q, he)),
        (de = t.sub(de, we)),
        (we = t.add(k, D)),
        (w = t.add(q, O)),
        (we = t.mul(we, w)),
        (w = t.add(ye, he)),
        (we = t.sub(we, w)),
        (z = t.mul(G, de)),
        (w = t.mul(Z, he)),
        (z = t.add(w, z)),
        (w = t.sub(ye, z)),
        (z = t.add(ye, z)),
        (U = t.mul(w, z)),
        (ye = t.add(Q, Q)),
        (ye = t.add(ye, Q)),
        (he = t.mul(G, he)),
        (de = t.mul(Z, de)),
        (ye = t.add(ye, he)),
        (he = t.sub(Q, he)),
        (he = t.mul(G, he)),
        (de = t.add(de, he)),
        (Q = t.mul(ye, de)),
        (U = t.add(U, Q)),
        (Q = t.mul(we, de)),
        (w = t.mul(qe, w)),
        (w = t.sub(w, Q)),
        (Q = t.mul(qe, ye)),
        (z = t.mul(we, z)),
        (z = t.add(z, Q)),
        new M(w, U, z)
      );
    }
    subtract(A) {
      return this.add(A.negate());
    }
    is0() {
      return this.equals(M.ZERO);
    }
    multiply(A) {
      let { endo: S } = e;
      if (!n.isValidNot0(A)) throw new Error("invalid scalar: out of range");
      let k,
        D,
        W = (q) => J.cached(this, q, (O) => Rt(M, O));
      if (S) {
        let { k1neg: q, k1: O, k2neg: w, k2: U } = N(A),
          { p: z, f: G } = W(O),
          { p: Z, f: Q } = W(U);
        (D = G.add(Q)), (k = X(S.beta, z, Z, q, w));
      } else {
        let { p: q, f: O } = W(A);
        (k = q), (D = O);
      }
      return Rt(M, [k, D])[0];
    }
    multiplyUnsafe(A) {
      let { endo: S } = e,
        k = this;
      if (!n.isValid(A)) throw new Error("invalid scalar: out of range");
      if (A === wt || k.is0()) return M.ZERO;
      if (A === xn) return k;
      if (J.hasCache(this)) return this.multiply(A);
      if (S) {
        let { k1neg: D, k1: W, k2neg: q, k2: O } = N(A),
          { p1: w, p2: U } = sa(M, k, W, O);
        return X(S.beta, w, U, D, q);
      } else return J.unsafe(k, A);
    }
    multiplyAndAddUnsafe(A, S, k) {
      let D = this.multiplyUnsafe(S).add(A.multiplyUnsafe(k));
      return D.is0() ? void 0 : D;
    }
    toAffine(A) {
      return T(this, A);
    }
    isTorsionFree() {
      let { isTorsionFree: A } = e;
      return s === xn ? !0 : A ? A(M, this) : J.unsafe(this, o).is0();
    }
    clearCofactor() {
      let { clearCofactor: A } = e;
      return s === xn ? this : A ? A(M, this) : this.multiplyUnsafe(s);
    }
    isSmallOrder() {
      return this.multiplyUnsafe(s).is0();
    }
    toBytes(A = !0) {
      return bt("isCompressed", A), this.assertValidity(), l(M, this, A);
    }
    toRawBytes(A = !0) {
      return this.toBytes(A);
    }
    toHex(A = !0) {
      return nt(this.toBytes(A));
    }
    toString() {
      return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
    }
  }
  (M.BASE = new M(r.Gx, r.Gy, t.ONE)),
    (M.ZERO = new M(t.ZERO, t.ONE, t.ZERO)),
    (M.Fp = t),
    (M.Fn = n);
  let j = n.BITS,
    J = new En(M, e.endo ? Math.ceil(j / 2) : j);
  return M;
}
function xc(r) {
  return Uint8Array.of(r ? 2 : 3);
}
function w0(r, e, t = {}) {
  _r(e),
    Dt(
      t,
      {},
      {
        hmac: "function",
        lowS: "boolean",
        randomBytes: "function",
        bits2int: "function",
        bits2int_modN: "function",
      }
    );
  let n = t.randomBytes || Fn,
    s = t.hmac || ((O, ...w) => vo(e, O, je(...w))),
    { Fp: o, Fn: i } = r,
    { ORDER: a, BITS: c } = i,
    u = Ws(a),
    l = {
      secret: i.BYTES,
      public: 1 + o.BYTES,
      publicUncompressed: 1 + 2 * o.BYTES,
      signature: 2 * i.BYTES,
      seed: u,
    };
  function p(O) {
    let w = a >> xn;
    return O > w;
  }
  function h(O) {
    return p(O) ? i.neg(O) : O;
  }
  function d(O, w) {
    if (!i.isValidNot0(w))
      throw new Error(`invalid signature ${O}: out of range 1..CURVE.n`);
  }
  class g {
    constructor(w, U, z) {
      d("r", w),
        d("s", U),
        (this.r = w),
        (this.s = U),
        z != null && (this.recovery = z),
        Object.freeze(this);
    }
    static fromBytes(w, U = "compact") {
      if (U === "compact") {
        let z = i.BYTES;
        Ee(w, z * 2);
        let G = w.subarray(0, z),
          Z = w.subarray(z, z * 2);
        return new g(i.fromBytes(G), i.fromBytes(Z));
      }
      if (U === "der") {
        Ee(w);
        let { r: z, s: G } = At.toSig(w);
        return new g(z, G);
      }
      throw new Error("invalid format");
    }
    static fromHex(w, U) {
      return this.fromBytes(Xt(w), U);
    }
    addRecoveryBit(w) {
      return new g(this.r, this.s, w);
    }
    recoverPublicKey(w) {
      let U = o.ORDER,
        { r: z, s: G, recovery: Z } = this;
      if (Z == null || ![0, 1, 2, 3].includes(Z))
        throw new Error("recovery id invalid");
      if (a * Nc < U && Z > 1)
        throw new Error("recovery id is ambiguous for h>1 curve");
      let ye = Z === 2 || Z === 3 ? z + a : z;
      if (!o.isValid(ye)) throw new Error("recovery id 2 or 3 invalid");
      let he = o.toBytes(ye),
        qe = r.fromHex(je(xc((Z & 1) === 0), he)),
        de = i.inv(ye),
        we = j(_e("msgHash", w)),
        Ge = i.create(-we * de),
        kt = i.create(G * de),
        $t = r.BASE.multiplyUnsafe(Ge).add(qe.multiplyUnsafe(kt));
      if ($t.is0()) throw new Error("point at infinify");
      return $t.assertValidity(), $t;
    }
    hasHighS() {
      return p(this.s);
    }
    normalizeS() {
      return this.hasHighS()
        ? new g(this.r, i.neg(this.s), this.recovery)
        : this;
    }
    toBytes(w = "compact") {
      if (w === "compact") return je(i.toBytes(this.r), i.toBytes(this.s));
      if (w === "der") return Xt(At.hexFromSig(this));
      throw new Error("invalid format");
    }
    toHex(w) {
      return nt(this.toBytes(w));
    }
    assertValidity() {}
    static fromCompact(w) {
      return g.fromBytes(_e("sig", w), "compact");
    }
    static fromDER(w) {
      return g.fromBytes(_e("sig", w), "der");
    }
    toDERRawBytes() {
      return this.toBytes("der");
    }
    toDERHex() {
      return nt(this.toBytes("der"));
    }
    toCompactRawBytes() {
      return this.toBytes("compact");
    }
    toCompactHex() {
      return nt(this.toBytes("compact"));
    }
  }
  function y(O) {
    try {
      return !!Nn(i, O);
    } catch {
      return !1;
    }
  }
  function _(O, w) {
    try {
      let U = O.length;
      return (w === !0 && U !== l.public) ||
        (w === !1 && U !== l.publicUncompressed)
        ? !1
        : !!r.fromBytes(O);
    } catch {
      return !1;
    }
  }
  function R(O = n(u)) {
    return $s(O, a);
  }
  let N = {
    isValidSecretKey: y,
    isValidPublicKey: _,
    randomSecretKey: R,
    isValidPrivateKey: y,
    randomPrivateKey: R,
    normPrivateKeyToScalar: (O) => Nn(i, O),
    precompute(O = 8, w = r.BASE) {
      return w.precompute(O, !1);
    },
  };
  function T(O, w = !0) {
    return r.BASE.multiply(Nn(i, O)).toBytes(w);
  }
  function C(O) {
    if (typeof O == "bigint") return !1;
    if (O instanceof r) return !0;
    if (i.allowedLengths || l.secret === l.public) return;
    let w = _e("key", O).length;
    return w === l.public || w === l.publicUncompressed;
  }
  function X(O, w, U = !0) {
    if (C(O) === !0) throw new Error("first arg must be private key");
    if (C(w) === !1) throw new Error("second arg must be public key");
    let z = Nn(i, O);
    return r.fromHex(w).multiply(z).toBytes(U);
  }
  let M =
      t.bits2int ||
      function (O) {
        if (O.length > 8192) throw new Error("input is too large");
        let w = yn(O),
          U = O.length * 8 - c;
        return U > 0 ? w >> BigInt(U) : w;
      },
    j =
      t.bits2int_modN ||
      function (O) {
        return i.create(M(O));
      },
    J = Pt(c);
  function V(O) {
    return Ct("num < 2^" + c, O, wt, J), i.toBytes(O);
  }
  function A(O, w, U = S) {
    if (["recovered", "canonical"].some((Ge) => Ge in U))
      throw new Error("sign() legacy options not supported");
    let { lowS: z, prehash: G, extraEntropy: Z } = U;
    z == null && (z = !0),
      (O = _e("msgHash", O)),
      kc(U),
      G && (O = _e("prehashed msgHash", e(O)));
    let Q = j(O),
      ye = Nn(i, w),
      he = [V(ye), V(Q)];
    if (Z != null && Z !== !1) {
      let Ge = Z === !0 ? n(l.secret) : Z;
      he.push(_e("extraEntropy", Ge));
    }
    let qe = je(...he),
      de = Q;
    function we(Ge) {
      let kt = M(Ge);
      if (!i.isValidNot0(kt)) return;
      let $t = i.inv(kt),
        Un = r.BASE.multiply(kt).toAffine(),
        qt = i.create(Un.x);
      if (qt === wt) return;
      let Mn = i.create($t * i.create(de + qt * ye));
      if (Mn === wt) return;
      let pi = (Un.x === qt ? 0 : 2) | Number(Un.y & xn),
        gi = Mn;
      return z && p(Mn) && ((gi = h(Mn)), (pi ^= 1)), new g(qt, gi, pi);
    }
    return { seed: qe, k2sig: we };
  }
  let S = { lowS: t.lowS, prehash: !1 },
    k = { lowS: t.lowS, prehash: !1 };
  function D(O, w, U = S) {
    let { seed: z, k2sig: G } = A(O, w, U);
    return Fi(e.outputLen, i.BYTES, s)(z, G);
  }
  r.BASE.precompute(8);
  function W(O, w, U, z = k) {
    let G = O;
    (w = _e("msgHash", w)), (U = _e("publicKey", U)), kc(z);
    let { lowS: Z, prehash: Q, format: ye } = z;
    if ("strict" in z) throw new Error("options.strict was renamed to lowS");
    let he, qe;
    if (ye === void 0) {
      let de = typeof G == "string" || Yt(G),
        we =
          !de &&
          G !== null &&
          typeof G == "object" &&
          typeof G.r == "bigint" &&
          typeof G.s == "bigint";
      if (!de && !we)
        throw new Error(
          "invalid signature, expected Uint8Array, hex string or Signature instance"
        );
      if (we) he = new g(G.r, G.s);
      else if (de) {
        try {
          he = g.fromDER(G);
        } catch (Ge) {
          if (!(Ge instanceof At.Err)) throw Ge;
        }
        if (!he)
          try {
            he = g.fromCompact(G);
          } catch {
            return !1;
          }
      }
    } else if (ye === "compact" || ye === "der") {
      if (typeof G != "string" && !Yt(G))
        throw new Error(
          '"der" / "compact" format expects Uint8Array signature'
        );
      he = g.fromBytes(_e("sig", G), ye);
    } else if (ye === "js") {
      if (!(G instanceof g))
        throw new Error('"js" format expects Signature instance');
      he = G;
    } else throw new Error('format must be "compact", "der" or "js"');
    if (!he) return !1;
    try {
      if (((qe = r.fromHex(U)), Z && he.hasHighS())) return !1;
      Q && (w = e(w));
      let { r: de, s: we } = he,
        Ge = j(w),
        kt = i.inv(we),
        $t = i.create(Ge * kt),
        Un = i.create(de * kt),
        qt = r.BASE.multiplyUnsafe($t).add(qe.multiplyUnsafe(Un));
      return qt.is0() ? !1 : i.create(qt.x) === de;
    } catch {
      return !1;
    }
  }
  function q(O) {
    let w = N.randomSecretKey(O);
    return { secretKey: w, publicKey: T(w) };
  }
  return Object.freeze({
    keygen: q,
    getPublicKey: T,
    sign: D,
    verify: W,
    getSharedSecret: X,
    utils: N,
    Point: r,
    Signature: g,
    info: { type: "weierstrass", lengths: l, publicKeyHasPrefix: !0 },
  });
}
function I0(r) {
  let e = { a: r.a, b: r.b, p: r.Fp.ORDER, n: r.n, h: r.h, Gx: r.Gx, Gy: r.Gy },
    t = r.Fp,
    n = r.allowedPrivateKeyLengths
      ? Array.from(
          new Set(r.allowedPrivateKeyLengths.map((i) => Math.ceil(i / 2)))
        )
      : void 0,
    s = Je(e.n, {
      BITS: r.nBitLength,
      allowedLengths: n,
      modOnDecode: r.wrapPrivateKey,
    }),
    o = {
      Fp: t,
      Fn: s,
      allowInfinityPoint: r.allowInfinityPoint,
      endo: r.endo,
      isTorsionFree: r.isTorsionFree,
      clearCofactor: r.clearCofactor,
      fromBytes: r.fromBytes,
      toBytes: r.toBytes,
    };
  return { CURVE: e, curveOpts: o };
}
function O0(r) {
  let { CURVE: e, curveOpts: t } = I0(r),
    n = {
      hmac: r.hmac,
      randomBytes: r.randomBytes,
      lowS: r.lowS,
      bits2int: r.bits2int,
      bits2int_modN: r.bits2int_modN,
    };
  return { CURVE: e, curveOpts: t, hash: r.hash, ecdsaOpts: n };
}
function k0(r, e) {
  return Object.assign({}, e, { ProjectivePoint: e.Point, CURVE: r });
}
function Tc(r) {
  let { CURVE: e, curveOpts: t, hash: n, ecdsaOpts: s } = O0(r),
    o = A0(e, t),
    i = w0(o, n, s);
  return k0(r, i);
}
var Oc,
  Bo,
  At,
  wt,
  xn,
  Nc,
  hs,
  E0,
  Lc = ne(() => {
    "use strict";
    Ic();
    Tt();
    $n();
    Ys();
    bn();
    Oc = (r, e) => (r + (r >= 0 ? e : -e) / Nc) / e;
    (Bo = class extends Error {
      constructor(e = "") {
        super(e);
      }
    }),
      (At = {
        Err: Bo,
        _tlv: {
          encode: (r, e) => {
            let { Err: t } = At;
            if (r < 0 || r > 256) throw new t("tlv.encode: wrong tag");
            if (e.length & 1) throw new t("tlv.encode: unpadded data");
            let n = e.length / 2,
              s = Wn(n);
            if ((s.length / 2) & 128)
              throw new t("tlv.encode: long form length too big");
            let o = n > 127 ? Wn((s.length / 2) | 128) : "";
            return Wn(r) + o + s + e;
          },
          decode(r, e) {
            let { Err: t } = At,
              n = 0;
            if (r < 0 || r > 256) throw new t("tlv.encode: wrong tag");
            if (e.length < 2 || e[n++] !== r)
              throw new t("tlv.decode: wrong tlv");
            let s = e[n++],
              o = !!(s & 128),
              i = 0;
            if (!o) i = s;
            else {
              let c = s & 127;
              if (!c)
                throw new t(
                  "tlv.decode(long): indefinite length not supported"
                );
              if (c > 4)
                throw new t("tlv.decode(long): byte length is too big");
              let u = e.subarray(n, n + c);
              if (u.length !== c)
                throw new t("tlv.decode: length bytes not complete");
              if (u[0] === 0)
                throw new t("tlv.decode(long): zero leftmost byte");
              for (let l of u) i = (i << 8) | l;
              if (((n += c), i < 128))
                throw new t("tlv.decode(long): not minimal encoding");
            }
            let a = e.subarray(n, n + i);
            if (a.length !== i) throw new t("tlv.decode: wrong value length");
            return { v: a, l: e.subarray(n + i) };
          },
        },
        _int: {
          encode(r) {
            let { Err: e } = At;
            if (r < wt)
              throw new e("integer: negative integers are not allowed");
            let t = Wn(r);
            if ((Number.parseInt(t[0], 16) & 8 && (t = "00" + t), t.length & 1))
              throw new e("unexpected DER parsing assertion: unpadded hex");
            return t;
          },
          decode(r) {
            let { Err: e } = At;
            if (r[0] & 128) throw new e("invalid signature integer: negative");
            if (r[0] === 0 && !(r[1] & 128))
              throw new e(
                "invalid signature integer: unnecessary leading zero"
              );
            return yn(r);
          },
        },
        toSig(r) {
          let { Err: e, _int: t, _tlv: n } = At,
            s = _e("signature", r),
            { v: o, l: i } = n.decode(48, s);
          if (i.length)
            throw new e("invalid signature: left bytes after parsing");
          let { v: a, l: c } = n.decode(2, o),
            { v: u, l } = n.decode(2, c);
          if (l.length)
            throw new e("invalid signature: left bytes after parsing");
          return { r: t.decode(a), s: t.decode(u) };
        },
        hexFromSig(r) {
          let { _tlv: e, _int: t } = At,
            n = e.encode(2, t.encode(r.r)),
            s = e.encode(2, t.encode(r.s)),
            o = n + s;
          return e.encode(48, o);
        },
      }),
      (wt = BigInt(0)),
      (xn = BigInt(1)),
      (Nc = BigInt(2)),
      (hs = BigInt(3)),
      (E0 = BigInt(4));
  });
function vc(r, e) {
  let t = (n) => Tc(Y(K({}, r), { hash: n }));
  return Y(K({}, t(e)), { create: t });
}
var Bc = ne(() => {
  "use strict";
  Lc();
});
function x0(r) {
  let e = Po.p,
    t = BigInt(3),
    n = BigInt(6),
    s = BigInt(11),
    o = BigInt(22),
    i = BigInt(23),
    a = BigInt(44),
    c = BigInt(88),
    u = (r * r * r) % e,
    l = (u * u * r) % e,
    p = (me(l, t, e) * l) % e,
    h = (me(p, t, e) * l) % e,
    d = (me(h, Cc, e) * u) % e,
    g = (me(d, s, e) * d) % e,
    y = (me(g, o, e) * g) % e,
    _ = (me(y, a, e) * y) % e,
    R = (me(_, c, e) * _) % e,
    N = (me(R, a, e) * y) % e,
    T = (me(N, t, e) * l) % e,
    C = (me(T, i, e) * g) % e,
    X = (me(C, n, e) * u) % e,
    M = me(X, Cc, e);
  if (!Co.eql(Co.sqr(M), r)) throw new Error("Cannot find square root");
  return M;
}
var Po,
  N0,
  Cc,
  Co,
  ps,
  Pc = ne(() => {
    "use strict";
    wr();
    Bc();
    bn();
    (Po = {
      p: BigInt(
        "0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"
      ),
      n: BigInt(
        "0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"
      ),
      h: BigInt(1),
      a: BigInt(0),
      b: BigInt(7),
      Gx: BigInt(
        "0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"
      ),
      Gy: BigInt(
        "0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8"
      ),
    }),
      (N0 = {
        beta: BigInt(
          "0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"
        ),
        basises: [
          [
            BigInt("0x3086d221a7d46bcde86c90e49284eb15"),
            -BigInt("0xe4437ed6010e88286f547fa90abfe4c3"),
          ],
          [
            BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),
            BigInt("0x3086d221a7d46bcde86c90e49284eb15"),
          ],
        ],
      }),
      (Cc = BigInt(2));
    (Co = Je(Po.p, void 0, void 0, { sqrt: x0 })),
      (ps = vc(Y(K({}, Po), { Fp: Co, lowS: !0, endo: N0 }), Ar));
  });
var Py = {};
Ls(Py, {
  Account: () => Wo,
  AddressLookupTableAccount: () => hr,
  AddressLookupTableInstruction: () => ri,
  AddressLookupTableProgram: () => gr,
  Authorized: () => Os,
  BLOCKHASH_CACHE_TIMEOUT_MS: () => fu,
  BPF_LOADER_DEPRECATED_PROGRAM_ID: () => B0,
  BPF_LOADER_PROGRAM_ID: () => X0,
  BpfLoader: () => Zo,
  COMPUTE_BUDGET_INSTRUCTION_LAYOUTS: () => dt,
  ComputeBudgetInstruction: () => si,
  ComputeBudgetProgram: () => yr,
  Connection: () => ni,
  Ed25519Program: () => ws,
  Enum: () => Vo,
  EpochSchedule: () => Es,
  FeeCalculatorLayout: () => au,
  Keypair: () => As,
  LAMPORTS_PER_SOL: () => Cy,
  LOOKUP_TABLE_INSTRUCTION_LAYOUTS: () => Ot,
  Loader: () => Xo,
  Lockup: () => hn,
  MAX_SEED_LENGTH: () => ru,
  Message: () => pt,
  MessageAccountKeys: () => dn,
  MessageV0: () => Tn,
  NONCE_ACCOUNT_LENGTH: () => jo,
  NonceAccount: () => Rs,
  PACKET_DATA_SIZE: () => Wt,
  PUBLIC_KEY_LENGTH: () => ht,
  PublicKey: () => v,
  SIGNATURE_LENGTH_IN_BYTES: () => fr,
  SOLANA_SCHEMA: () => cr,
  STAKE_CONFIG_ID: () => Eu,
  STAKE_INSTRUCTION_LAYOUTS: () => ke,
  SYSTEM_INSTRUCTION_LAYOUTS: () => ge,
  SYSVAR_CLOCK_PUBKEY: () => ut,
  SYSVAR_EPOCH_SCHEDULE_PUBKEY: () => V0,
  SYSVAR_INSTRUCTIONS_PUBKEY: () => W0,
  SYSVAR_RECENT_BLOCKHASHES_PUBKEY: () => ys,
  SYSVAR_RENT_PUBKEY: () => Ln,
  SYSVAR_REWARDS_PUBKEY: () => $0,
  SYSVAR_SLOT_HASHES_PUBKEY: () => q0,
  SYSVAR_SLOT_HISTORY_PUBKEY: () => G0,
  SYSVAR_STAKE_HISTORY_PUBKEY: () => _s,
  Secp256k1Program: () => Is,
  SendTransactionError: () => ln,
  SolanaJSONRPCError: () => F,
  SolanaJSONRPCErrorCode: () => j0,
  StakeAuthorizationLayout: () => Iy,
  StakeInstruction: () => oi,
  StakeProgram: () => Bn,
  Struct: () => ur,
  SystemInstruction: () => Yo,
  SystemProgram: () => ve,
  Transaction: () => ue,
  TransactionExpiredBlockheightExceededError: () => dr,
  TransactionExpiredNonceInvalidError: () => Vt,
  TransactionExpiredTimeoutError: () => lr,
  TransactionInstruction: () => fe,
  TransactionMessage: () => $o,
  TransactionStatus: () => It,
  VALIDATOR_INFO_KEY: () => Su,
  VERSION_PREFIX_MASK: () => Ns,
  VOTE_PROGRAM_ID: () => Ny,
  ValidatorInfo: () => ai,
  VersionedMessage: () => fi,
  VersionedTransaction: () => qo,
  VoteAccount: () => ci,
  VoteAuthorizationLayout: () => Oy,
  VoteInit: () => ks,
  VoteInstruction: () => ii,
  VoteProgram: () => Cn,
  clusterApiUrl: () => vy,
  sendAndConfirmRawTransaction: () => By,
  sendAndConfirmTransaction: () => Go,
});
function Uc(r) {
  try {
    return rn.ExtendedPoint.fromHex(r), !0;
  } catch {
    return !1;
  }
}
function v0(r) {
  return r._bn !== void 0;
}
function su(r, e) {
  let t = (s) => {
      if (s.span >= 0) return s.span;
      if (typeof s.alloc == "function") return s.alloc(e[s.property]);
      if ("count" in s && "elementLayout" in s) {
        let o = e[s.property];
        if (Array.isArray(o)) return o.length * t(s.elementLayout);
      } else if ("fields" in s) return su({ layout: s }, e[s.property]);
      return 0;
    },
    n = 0;
  return (
    r.layout.fields.forEach((s) => {
      n += t(s);
    }),
    n
  );
}
function We(r) {
  let e = 0,
    t = 0;
  for (;;) {
    let n = r.shift();
    if (((e |= (n & 127) << (t * 7)), (t += 1), !(n & 128))) break;
  }
  return e;
}
function Xe(r, e) {
  let t = e;
  for (;;) {
    let n = t & 127;
    if (((t >>= 7), t == 0)) {
      r.push(n);
      break;
    } else (n |= 128), r.push(n);
  }
}
function ie(r, e) {
  if (!r) throw new Error(e || "Assertion failed");
}
function ft(r) {
  if (r.length === 0) throw new Error(ou);
  return r.shift();
}
function $e(r, ...e) {
  let [t] = e;
  if (e.length === 2 ? t + (e[1] ?? 0) > r.length : t >= r.length)
    throw new Error(ou);
  return r.splice(...e);
}
function Go(r, e, t, n) {
  return E(this, null, function* () {
    let s = n && {
        skipPreflight: n.skipPreflight,
        preflightCommitment: n.preflightCommitment || n.commitment,
        maxRetries: n.maxRetries,
        minContextSlot: n.minContextSlot,
      },
      o = yield r.sendTransaction(e, t, s),
      i;
    if (e.recentBlockhash != null && e.lastValidBlockHeight != null)
      i = (yield r.confirmTransaction(
        {
          abortSignal: n?.abortSignal,
          signature: o,
          blockhash: e.recentBlockhash,
          lastValidBlockHeight: e.lastValidBlockHeight,
        },
        n && n.commitment
      )).value;
    else if (e.minNonceContextSlot != null && e.nonceInfo != null) {
      let { nonceInstruction: a } = e.nonceInfo,
        c = a.keys[0].pubkey;
      i = (yield r.confirmTransaction(
        {
          abortSignal: n?.abortSignal,
          minContextSlot: e.minNonceContextSlot,
          nonceAccountPubkey: c,
          nonceValue: e.nonceInfo.nonce,
          signature: o,
        },
        n && n.commitment
      )).value;
    } else
      n?.abortSignal != null &&
        console.warn(
          "sendAndConfirmTransaction(): A transaction with a deprecated confirmation strategy was supplied along with an `abortSignal`. Only transactions having `lastValidBlockHeight` or a combination of `nonceInfo` and `minNonceContextSlot` are abortable."
        ),
        (i = (yield r.confirmTransaction(o, n && n.commitment)).value);
    if (i.err)
      throw o != null
        ? new ln({
            action: "send",
            signature: o,
            transactionMessage: `Status: (${JSON.stringify(i)})`,
          })
        : new Error(`Transaction ${o} failed (${JSON.stringify(i)})`);
    return o;
  });
}
function un(r) {
  return new Promise((e) => setTimeout(e, r));
}
function se(r, e) {
  let t = r.layout.span >= 0 ? r.layout.span : su(r, e),
    n = $.Buffer.alloc(t),
    s = Object.assign({ instruction: r.index }, e);
  return r.layout.encode(s, n), n;
}
function ce(r, e) {
  let t;
  try {
    t = r.layout.decode(e);
  } catch (n) {
    throw new Error("invalid instruction; " + n);
  }
  if (t.instruction !== r.index)
    throw new Error(
      `invalid instruction; instruction index mismatch ${t.instruction} != ${r.index}`
    );
  return t;
}
function vn(r) {
  let e = (0, eu.blob)(8, r),
    t = e.decode.bind(e),
    n = e.encode.bind(e),
    s = e,
    o = Pa();
  return (
    (s.decode = (i, a) => {
      let c = t(i, a);
      return o.decode(c);
    }),
    (s.encode = (i, a, c) => {
      let u = o.encode(i);
      return n(u, a, c);
    }),
    s
  );
}
function Z0(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default")
    ? r.default
    : r;
}
function J0() {
  if (zc) return Do;
  zc = 1;
  var r = Object.prototype.toString,
    e =
      Object.keys ||
      function (n) {
        var s = [];
        for (var o in n) s.push(o);
        return s;
      };
  function t(n, s) {
    var o, i, a, c, u, l, p;
    if (n === !0) return "true";
    if (n === !1) return "false";
    switch (typeof n) {
      case "object":
        if (n === null) return null;
        if (n.toJSON && typeof n.toJSON == "function") return t(n.toJSON(), s);
        if (((p = r.call(n)), p === "[object Array]")) {
          for (a = "[", i = n.length - 1, o = 0; o < i; o++)
            a += t(n[o], !0) + ",";
          return i > -1 && (a += t(n[o], !0)), a + "]";
        } else if (p === "[object Object]") {
          for (c = e(n).sort(), i = c.length, a = "", o = 0; o < i; )
            (u = c[o]),
              (l = t(n[u], !1)),
              l !== void 0 &&
                (a && (a += ","), (a += JSON.stringify(u) + ":" + l)),
              o++;
          return "{" + a + "}";
        } else return JSON.stringify(n);
      case "function":
      case "undefined":
        return s ? null : void 0;
      case "string":
        return JSON.stringify(n);
      default:
        return isFinite(n) ? n : null;
    }
  }
  return (
    (Do = function (n) {
      var s = t(n, !1);
      if (s !== void 0) return "" + s;
    }),
    Do
  );
}
function Uo(r) {
  let e = 0;
  for (; r > 1; ) (r /= 2), e++;
  return e;
}
function eg(r) {
  return r === 0
    ? 1
    : (r--,
      (r |= r >> 1),
      (r |= r >> 2),
      (r |= r >> 4),
      (r |= r >> 8),
      (r |= r >> 16),
      (r |= r >> 32),
      r + 1);
}
function ng(r, e) {
  let t;
  try {
    t = r.layout.decode(e);
  } catch (n) {
    throw new Error("invalid instruction; " + n);
  }
  if (t.typeIndex !== r.index)
    throw new Error(
      `invalid account data; account type mismatch ${t.typeIndex} != ${r.index}`
    );
  return t;
}
function og(r) {
  let e = r.match(sg);
  if (e == null) throw TypeError(`Failed to validate endpoint URL \`${r}\``);
  let [t, n, s, o] = e,
    i = r.startsWith("https:") ? "wss:" : "ws:",
    a = s == null ? null : parseInt(s.slice(1), 10),
    c = a == null ? "" : `:${a + 1}`;
  return `${i}//${n}${c}${o}`;
}
function ig(r) {
  if (/^https?:/.test(r) === !1)
    throw new TypeError("Endpoint URL must start with `http:` or `https:`.");
  return r;
}
function pe(r) {
  let e, t;
  if (typeof r == "string") e = r;
  else if (r) {
    let n = r,
      { commitment: s } = n,
      o = et(n, ["commitment"]);
    (e = s), (t = o);
  }
  return { commitment: e, config: t };
}
function Hc(r) {
  return r.map((e) =>
    "memcmp" in e
      ? Y(K({}, e), {
          memcmp: Y(K({}, e.memcmp), {
            encoding: e.memcmp.encoding ?? "base58",
          }),
        })
      : e
  );
}
function du(r) {
  return Ce([
    I({ jsonrpc: be("2.0"), id: x(), result: r }),
    I({
      jsonrpc: be("2.0"),
      id: x(),
      error: I({ code: cn(), message: x(), data: H(za()) }),
    }),
  ]);
}
function ee(r) {
  return kn(du(r), ag, (e) =>
    "error" in e ? e : Y(K({}, e), { result: L(e.result, r) })
  );
}
function Ae(r) {
  return ee(I({ context: I({ slot: m() }), value: r }));
}
function xs(r) {
  return I({ context: I({ slot: m() }), value: r });
}
function Mo(r, e) {
  return r === 0
    ? new Tn({
        header: e.header,
        staticAccountKeys: e.accountKeys.map((t) => new v(t)),
        recentBlockhash: e.recentBlockhash,
        compiledInstructions: e.instructions.map((t) => ({
          programIdIndex: t.programIdIndex,
          accountKeyIndexes: t.accounts,
          data: Ne.default.decode(t.data),
        })),
        addressTableLookups: e.addressTableLookups,
      })
    : new pt(e);
}
function Eg(r, e, t, n, s, o) {
  let i = t || tg,
    a;
  o != null &&
    console.warn(
      "You have supplied an `httpAgent` when creating a `Connection` in a browser environment.It has been ignored; `httpAgent` is only used in Node environments."
    );
  let c;
  return (
    n &&
      (c = (l, p) =>
        E(this, null, function* () {
          let h = yield new Promise((d, g) => {
            try {
              n(l, p, (y, _) => d([y, _]));
            } catch (y) {
              g(y);
            }
          });
          return yield i(...h);
        })),
    new tu.default(
      (l, p) =>
        E(this, null, function* () {
          let h = {
            method: "POST",
            body: l,
            agent: a,
            headers: Object.assign(
              { "Content-Type": "application/json" },
              e || {},
              Ey
            ),
          };
          try {
            let d = 5,
              g,
              y = 500;
            for (
              ;
              c ? (g = yield c(r, h)) : (g = yield i(r, h)),
                !(g.status !== 429 || s === !0 || ((d -= 1), d === 0));

            )
              console.error(
                `Server responded with ${g.status} ${g.statusText}.  Retrying after ${y}ms delay...`
              ),
                yield un(y),
                (y *= 2);
            let _ = yield g.text();
            g.ok
              ? p(null, _)
              : p(new Error(`${g.status} ${g.statusText}: ${_}`));
          } catch (d) {
            d instanceof Error && p(d);
          }
        }),
      {}
    )
  );
}
function Sg(r) {
  return (e, t) =>
    new Promise((n, s) => {
      r.request(e, t, (o, i) => {
        if (o) {
          s(o);
          return;
        }
        n(i);
      });
    });
}
function Ag(r) {
  return (e) =>
    new Promise((t, n) => {
      e.length === 0 && t([]);
      let s = e.map((o) => r.request(o.methodName, o.args));
      r.request(s, (o, i) => {
        if (o) {
          n(o);
          return;
        }
        t(i);
      });
    });
}
function Ty({ authorizedVoter: r, epoch: e }) {
  return { epoch: e, authorizedVoter: new v(r) };
}
function Jc({
  authorizedPubkey: r,
  epochOfLastAuthorizedSwitch: e,
  targetEpoch: t,
}) {
  return {
    authorizedPubkey: new v(r),
    epochOfLastAuthorizedSwitch: e,
    targetEpoch: t,
  };
}
function Ly({ buf: r, idx: e, isEmpty: t }) {
  return t ? [] : [...r.slice(e + 1).map(Jc), ...r.slice(0, e).map(Jc)];
}
function vy(r, e) {
  let t = e === !1 ? "http" : "https";
  if (!r) return Qc[t].devnet;
  let n = Qc[t][r];
  if (!n) throw new Error(`Unknown ${t} cluster: ${r}`);
  return n;
}
function By(r, e, t, n) {
  return E(this, null, function* () {
    let s, o;
    (t && Object.prototype.hasOwnProperty.call(t, "lastValidBlockHeight")) ||
    (t && Object.prototype.hasOwnProperty.call(t, "nonceValue"))
      ? ((s = t), (o = n))
      : (o = t);
    let i = o && {
        skipPreflight: o.skipPreflight,
        preflightCommitment: o.preflightCommitment || o.commitment,
        minContextSlot: o.minContextSlot,
      },
      a = yield r.sendRawTransaction(e, i),
      c = o && o.commitment,
      l = (yield s ? r.confirmTransaction(s, c) : r.confirmTransaction(a, c))
        .value;
    if (l.err)
      throw a != null
        ? new ln({
            action: i?.skipPreflight ? "send" : "simulate",
            signature: a,
            transactionMessage: `Status: (${JSON.stringify(l)})`,
          })
        : new Error(`Raw transaction ${a} failed (${JSON.stringify(l)})`);
    return a;
  });
}
var $,
  Ho,
  Ne,
  Pn,
  f,
  eu,
  tu,
  T0,
  Dc,
  ms,
  ui,
  L0,
  te,
  ur,
  Vo,
  cr,
  nu,
  ru,
  ht,
  Mc,
  v,
  Wo,
  B0,
  Wt,
  Ns,
  fr,
  dr,
  lr,
  Vt,
  dn,
  re,
  C0,
  fn,
  P0,
  D0,
  U0,
  M0,
  bs,
  ou,
  pt,
  Tn,
  fi,
  It,
  z0,
  fe,
  ue,
  $o,
  qo,
  F0,
  K0,
  H0,
  iu,
  ut,
  V0,
  W0,
  ys,
  Ln,
  $0,
  q0,
  G0,
  _s,
  ln,
  j0,
  F,
  au,
  cu,
  jo,
  Rs,
  Yo,
  ge,
  ve,
  Y0,
  Xo,
  X0,
  Zo,
  Do,
  zc,
  Q0,
  Fc,
  ar,
  Es,
  tg,
  Jo,
  Kc,
  hr,
  rg,
  sg,
  Re,
  uu,
  di,
  fu,
  ag,
  cg,
  ug,
  fg,
  dg,
  lg,
  hg,
  pg,
  pn,
  gg,
  yg,
  _g,
  mg,
  bg,
  Vc,
  Rg,
  wg,
  Ig,
  Og,
  kg,
  Ng,
  xg,
  Tg,
  Lg,
  Qo,
  vg,
  Bg,
  ei,
  Cg,
  Pg,
  pr,
  Dg,
  Ug,
  ti,
  Mg,
  zg,
  Fg,
  Kg,
  Hg,
  Vg,
  Wg,
  $g,
  qg,
  Gg,
  jg,
  Yg,
  Xg,
  Zg,
  Wc,
  Jg,
  Qg,
  ey,
  ty,
  ny,
  lu,
  li,
  hu,
  pu,
  gu,
  yu,
  ry,
  sy,
  _u,
  mu,
  Ss,
  bu,
  Ts,
  hi,
  Dn,
  gn,
  oy,
  iy,
  ay,
  cy,
  uy,
  fy,
  dy,
  $c,
  zo,
  gs,
  ly,
  hy,
  py,
  gy,
  yy,
  _y,
  my,
  by,
  Ry,
  Ey,
  ni,
  As,
  Ot,
  ri,
  gr,
  si,
  dt,
  yr,
  qc,
  Gc,
  jc,
  Yc,
  ws,
  Sy,
  Ay,
  Xc,
  Fo,
  Zc,
  wy,
  Ko,
  Is,
  Ru,
  Eu,
  Os,
  hn,
  oi,
  ke,
  Iy,
  Bn,
  ks,
  ii,
  lt,
  Oy,
  Cn,
  Su,
  ky,
  ai,
  Ny,
  xy,
  ci,
  Qc,
  Cy,
  Dy = ne(() => {
    $ = gt(Bs());
    ua();
    (Ho = gt(yi())), (Ne = gt(Zs()));
    ha();
    (Pn = gt(Ra())), (f = gt(io())), (eu = gt(io()));
    Da();
    Fa();
    tu = gt(fc());
    _c();
    wc();
    Pc();
    (T0 = rn.utils.randomPrivateKey),
      (Dc = () => {
        let r = rn.utils.randomPrivateKey(),
          e = ms(r),
          t = new Uint8Array(64);
        return t.set(r), t.set(e, 32), { publicKey: e, secretKey: t };
      }),
      (ms = rn.getPublicKey);
    (ui = (r, e) => rn.sign(r, e.slice(0, 32))),
      (L0 = rn.verify),
      (te = (r) =>
        $.Buffer.isBuffer(r)
          ? r
          : r instanceof Uint8Array
          ? $.Buffer.from(r.buffer, r.byteOffset, r.byteLength)
          : $.Buffer.from(r)),
      (ur = class {
        constructor(e) {
          Object.assign(this, e);
        }
        encode() {
          return $.Buffer.from((0, Pn.serialize)(cr, this));
        }
        static decode(e) {
          return (0, Pn.deserialize)(cr, this, e);
        }
        static decodeUnchecked(e) {
          return (0, Pn.deserializeUnchecked)(cr, this, e);
        }
      }),
      (Vo = class extends ur {
        constructor(e) {
          if ((super(e), (this.enum = ""), Object.keys(e).length !== 1))
            throw new Error("Enum can only take single value");
          Object.keys(e).map((t) => {
            this.enum = t;
          });
        }
      }),
      (cr = new Map()),
      (ru = 32),
      (ht = 32);
    (Mc = 1),
      (v = class r extends ur {
        constructor(e) {
          if ((super({}), (this._bn = void 0), v0(e))) this._bn = e._bn;
          else {
            if (typeof e == "string") {
              let t = Ne.default.decode(e);
              if (t.length != ht) throw new Error("Invalid public key input");
              this._bn = new Ho.default(t);
            } else this._bn = new Ho.default(e);
            if (this._bn.byteLength() > ht)
              throw new Error("Invalid public key input");
          }
        }
        static unique() {
          let e = new r(Mc);
          return (Mc += 1), new r(e.toBuffer());
        }
        equals(e) {
          return this._bn.eq(e._bn);
        }
        toBase58() {
          return Ne.default.encode(this.toBytes());
        }
        toJSON() {
          return this.toBase58();
        }
        toBytes() {
          let e = this.toBuffer();
          return new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
        }
        toBuffer() {
          let e = this._bn.toArrayLike($.Buffer);
          if (e.length === ht) return e;
          let t = $.Buffer.alloc(32);
          return e.copy(t, 32 - e.length), t;
        }
        get [Symbol.toStringTag]() {
          return `PublicKey(${this.toString()})`;
        }
        toString() {
          return this.toBase58();
        }
        static createWithSeed(e, t, n) {
          return E(this, null, function* () {
            let s = $.Buffer.concat([
                e.toBuffer(),
                $.Buffer.from(t),
                n.toBuffer(),
              ]),
              o = Js(s);
            return new r(o);
          });
        }
        static createProgramAddressSync(e, t) {
          let n = $.Buffer.alloc(0);
          e.forEach(function (o) {
            if (o.length > ru) throw new TypeError("Max seed length exceeded");
            n = $.Buffer.concat([n, te(o)]);
          }),
            (n = $.Buffer.concat([
              n,
              t.toBuffer(),
              $.Buffer.from("ProgramDerivedAddress"),
            ]));
          let s = Js(n);
          if (Uc(s))
            throw new Error("Invalid seeds, address must fall off the curve");
          return new r(s);
        }
        static createProgramAddress(e, t) {
          return E(this, null, function* () {
            return this.createProgramAddressSync(e, t);
          });
        }
        static findProgramAddressSync(e, t) {
          let n = 255,
            s;
          for (; n != 0; ) {
            try {
              let o = e.concat($.Buffer.from([n]));
              s = this.createProgramAddressSync(o, t);
            } catch (o) {
              if (o instanceof TypeError) throw o;
              n--;
              continue;
            }
            return [s, n];
          }
          throw new Error("Unable to find a viable program address nonce");
        }
        static findProgramAddress(e, t) {
          return E(this, null, function* () {
            return this.findProgramAddressSync(e, t);
          });
        }
        static isOnCurve(e) {
          let t = new r(e);
          return Uc(t.toBytes());
        }
      });
    nu = v;
    v.default = new nu("11111111111111111111111111111111");
    cr.set(v, { kind: "struct", fields: [["_bn", "u256"]] });
    (Wo = class {
      constructor(e) {
        if (((this._publicKey = void 0), (this._secretKey = void 0), e)) {
          let t = te(e);
          if (e.length !== 64) throw new Error("bad secret key size");
          (this._publicKey = t.slice(32, 64)),
            (this._secretKey = t.slice(0, 32));
        } else
          (this._secretKey = te(T0())),
            (this._publicKey = te(ms(this._secretKey)));
      }
      get publicKey() {
        return new v(this._publicKey);
      }
      get secretKey() {
        return $.Buffer.concat([this._secretKey, this._publicKey], 64);
      }
    }),
      (B0 = new v("BPFLoader1111111111111111111111111111111111")),
      (Wt = 1232),
      (Ns = 127),
      (fr = 64),
      (dr = class extends Error {
        constructor(e) {
          super(`Signature ${e} has expired: block height exceeded.`),
            (this.signature = void 0),
            (this.signature = e);
        }
      });
    Object.defineProperty(dr.prototype, "name", {
      value: "TransactionExpiredBlockheightExceededError",
    });
    lr = class extends Error {
      constructor(e, t) {
        super(
          `Transaction was not confirmed in ${t.toFixed(
            2
          )} seconds. It is unknown if it succeeded or failed. Check signature ${e} using the Solana Explorer or CLI tools.`
        ),
          (this.signature = void 0),
          (this.signature = e);
      }
    };
    Object.defineProperty(lr.prototype, "name", {
      value: "TransactionExpiredTimeoutError",
    });
    Vt = class extends Error {
      constructor(e) {
        super(`Signature ${e} has expired: the nonce is no longer valid.`),
          (this.signature = void 0),
          (this.signature = e);
      }
    };
    Object.defineProperty(Vt.prototype, "name", {
      value: "TransactionExpiredNonceInvalidError",
    });
    (dn = class {
      constructor(e, t) {
        (this.staticAccountKeys = void 0),
          (this.accountKeysFromLookups = void 0),
          (this.staticAccountKeys = e),
          (this.accountKeysFromLookups = t);
      }
      keySegments() {
        let e = [this.staticAccountKeys];
        return (
          this.accountKeysFromLookups &&
            (e.push(this.accountKeysFromLookups.writable),
            e.push(this.accountKeysFromLookups.readonly)),
          e
        );
      }
      get(e) {
        for (let t of this.keySegments()) {
          if (e < t.length) return t[e];
          e -= t.length;
        }
      }
      get length() {
        return this.keySegments().flat().length;
      }
      compileInstructions(e) {
        if (this.length > 256)
          throw new Error(
            "Account index overflow encountered during compilation"
          );
        let n = new Map();
        this.keySegments()
          .flat()
          .forEach((o, i) => {
            n.set(o.toBase58(), i);
          });
        let s = (o) => {
          let i = n.get(o.toBase58());
          if (i === void 0)
            throw new Error(
              "Encountered an unknown instruction account key during compilation"
            );
          return i;
        };
        return e.map((o) => ({
          programIdIndex: s(o.programId),
          accountKeyIndexes: o.keys.map((i) => s(i.pubkey)),
          data: o.data,
        }));
      }
    }),
      (re = (r = "publicKey") => f.blob(32, r)),
      (C0 = (r = "signature") => f.blob(64, r)),
      (fn = (r = "string") => {
        let e = f.struct(
            [
              f.u32("length"),
              f.u32("lengthPadding"),
              f.blob(f.offset(f.u32(), -8), "chars"),
            ],
            r
          ),
          t = e.decode.bind(e),
          n = e.encode.bind(e),
          s = e;
        return (
          (s.decode = (o, i) => t(o, i).chars.toString()),
          (s.encode = (o, i, a) => {
            let c = { chars: $.Buffer.from(o, "utf8") };
            return n(c, i, a);
          }),
          (s.alloc = (o) =>
            f.u32().span + f.u32().span + $.Buffer.from(o, "utf8").length),
          s
        );
      }),
      (P0 = (r = "authorized") =>
        f.struct([re("staker"), re("withdrawer")], r)),
      (D0 = (r = "lockup") =>
        f.struct(
          [f.ns64("unixTimestamp"), f.ns64("epoch"), re("custodian")],
          r
        )),
      (U0 = (r = "voteInit") =>
        f.struct(
          [
            re("nodePubkey"),
            re("authorizedVoter"),
            re("authorizedWithdrawer"),
            f.u8("commission"),
          ],
          r
        )),
      (M0 = (r = "voteAuthorizeWithSeedArgs") =>
        f.struct(
          [
            f.u32("voteAuthorizationType"),
            re("currentAuthorityDerivedKeyOwnerPubkey"),
            fn("currentAuthorityDerivedKeySeed"),
            re("newAuthorized"),
          ],
          r
        ));
    (bs = class r {
      constructor(e, t) {
        (this.payer = void 0),
          (this.keyMetaMap = void 0),
          (this.payer = e),
          (this.keyMetaMap = t);
      }
      static compile(e, t) {
        let n = new Map(),
          s = (i) => {
            let a = i.toBase58(),
              c = n.get(a);
            return (
              c === void 0 &&
                ((c = { isSigner: !1, isWritable: !1, isInvoked: !1 }),
                n.set(a, c)),
              c
            );
          },
          o = s(t);
        (o.isSigner = !0), (o.isWritable = !0);
        for (let i of e) {
          s(i.programId).isInvoked = !0;
          for (let a of i.keys) {
            let c = s(a.pubkey);
            (c.isSigner ||= a.isSigner), (c.isWritable ||= a.isWritable);
          }
        }
        return new r(t, n);
      }
      getMessageComponents() {
        let e = [...this.keyMetaMap.entries()];
        ie(e.length <= 256, "Max static account keys length exceeded");
        let t = e.filter(([, c]) => c.isSigner && c.isWritable),
          n = e.filter(([, c]) => c.isSigner && !c.isWritable),
          s = e.filter(([, c]) => !c.isSigner && c.isWritable),
          o = e.filter(([, c]) => !c.isSigner && !c.isWritable),
          i = {
            numRequiredSignatures: t.length + n.length,
            numReadonlySignedAccounts: n.length,
            numReadonlyUnsignedAccounts: o.length,
          };
        {
          ie(t.length > 0, "Expected at least one writable signer key");
          let [c] = t[0];
          ie(
            c === this.payer.toBase58(),
            "Expected first writable signer key to be the fee payer"
          );
        }
        let a = [
          ...t.map(([c]) => new v(c)),
          ...n.map(([c]) => new v(c)),
          ...s.map(([c]) => new v(c)),
          ...o.map(([c]) => new v(c)),
        ];
        return [i, a];
      }
      extractTableLookup(e) {
        let [t, n] = this.drainKeysFoundInLookupTable(
            e.state.addresses,
            (i) => !i.isSigner && !i.isInvoked && i.isWritable
          ),
          [s, o] = this.drainKeysFoundInLookupTable(
            e.state.addresses,
            (i) => !i.isSigner && !i.isInvoked && !i.isWritable
          );
        if (!(t.length === 0 && s.length === 0))
          return [
            { accountKey: e.key, writableIndexes: t, readonlyIndexes: s },
            { writable: n, readonly: o },
          ];
      }
      drainKeysFoundInLookupTable(e, t) {
        let n = new Array(),
          s = new Array();
        for (let [o, i] of this.keyMetaMap.entries())
          if (t(i)) {
            let a = new v(o),
              c = e.findIndex((u) => u.equals(a));
            c >= 0 &&
              (ie(c < 256, "Max lookup table index exceeded"),
              n.push(c),
              s.push(a),
              this.keyMetaMap.delete(o));
          }
        return [n, s];
      }
    }),
      (ou = "Reached end of buffer unexpectedly");
    (pt = class r {
      constructor(e) {
        (this.header = void 0),
          (this.accountKeys = void 0),
          (this.recentBlockhash = void 0),
          (this.instructions = void 0),
          (this.indexToProgramIds = new Map()),
          (this.header = e.header),
          (this.accountKeys = e.accountKeys.map((t) => new v(t))),
          (this.recentBlockhash = e.recentBlockhash),
          (this.instructions = e.instructions),
          this.instructions.forEach((t) =>
            this.indexToProgramIds.set(
              t.programIdIndex,
              this.accountKeys[t.programIdIndex]
            )
          );
      }
      get version() {
        return "legacy";
      }
      get staticAccountKeys() {
        return this.accountKeys;
      }
      get compiledInstructions() {
        return this.instructions.map((e) => ({
          programIdIndex: e.programIdIndex,
          accountKeyIndexes: e.accounts,
          data: Ne.default.decode(e.data),
        }));
      }
      get addressTableLookups() {
        return [];
      }
      getAccountKeys() {
        return new dn(this.staticAccountKeys);
      }
      static compile(e) {
        let t = bs.compile(e.instructions, e.payerKey),
          [n, s] = t.getMessageComponents(),
          i = new dn(s)
            .compileInstructions(e.instructions)
            .map((a) => ({
              programIdIndex: a.programIdIndex,
              accounts: a.accountKeyIndexes,
              data: Ne.default.encode(a.data),
            }));
        return new r({
          header: n,
          accountKeys: s,
          recentBlockhash: e.recentBlockhash,
          instructions: i,
        });
      }
      isAccountSigner(e) {
        return e < this.header.numRequiredSignatures;
      }
      isAccountWritable(e) {
        let t = this.header.numRequiredSignatures;
        if (e >= this.header.numRequiredSignatures) {
          let n = e - t,
            o =
              this.accountKeys.length -
              t -
              this.header.numReadonlyUnsignedAccounts;
          return n < o;
        } else {
          let n = t - this.header.numReadonlySignedAccounts;
          return e < n;
        }
      }
      isProgramId(e) {
        return this.indexToProgramIds.has(e);
      }
      programIds() {
        return [...this.indexToProgramIds.values()];
      }
      nonProgramIds() {
        return this.accountKeys.filter((e, t) => !this.isProgramId(t));
      }
      serialize() {
        let e = this.accountKeys.length,
          t = [];
        Xe(t, e);
        let n = this.instructions.map((p) => {
            let { accounts: h, programIdIndex: d } = p,
              g = Array.from(Ne.default.decode(p.data)),
              y = [];
            Xe(y, h.length);
            let _ = [];
            return (
              Xe(_, g.length),
              {
                programIdIndex: d,
                keyIndicesCount: $.Buffer.from(y),
                keyIndices: h,
                dataLength: $.Buffer.from(_),
                data: g,
              }
            );
          }),
          s = [];
        Xe(s, n.length);
        let o = $.Buffer.alloc(Wt);
        $.Buffer.from(s).copy(o);
        let i = s.length;
        n.forEach((p) => {
          let d = f
            .struct([
              f.u8("programIdIndex"),
              f.blob(p.keyIndicesCount.length, "keyIndicesCount"),
              f.seq(f.u8("keyIndex"), p.keyIndices.length, "keyIndices"),
              f.blob(p.dataLength.length, "dataLength"),
              f.seq(f.u8("userdatum"), p.data.length, "data"),
            ])
            .encode(p, o, i);
          i += d;
        }),
          (o = o.slice(0, i));
        let a = f.struct([
            f.blob(1, "numRequiredSignatures"),
            f.blob(1, "numReadonlySignedAccounts"),
            f.blob(1, "numReadonlyUnsignedAccounts"),
            f.blob(t.length, "keyCount"),
            f.seq(re("key"), e, "keys"),
            re("recentBlockhash"),
          ]),
          c = {
            numRequiredSignatures: $.Buffer.from([
              this.header.numRequiredSignatures,
            ]),
            numReadonlySignedAccounts: $.Buffer.from([
              this.header.numReadonlySignedAccounts,
            ]),
            numReadonlyUnsignedAccounts: $.Buffer.from([
              this.header.numReadonlyUnsignedAccounts,
            ]),
            keyCount: $.Buffer.from(t),
            keys: this.accountKeys.map((p) => te(p.toBytes())),
            recentBlockhash: Ne.default.decode(this.recentBlockhash),
          },
          u = $.Buffer.alloc(2048),
          l = a.encode(c, u);
        return o.copy(u, l), u.slice(0, l + o.length);
      }
      static from(e) {
        let t = [...e],
          n = ft(t);
        if (n !== (n & Ns))
          throw new Error(
            "Versioned messages must be deserialized with VersionedMessage.deserialize()"
          );
        let s = ft(t),
          o = ft(t),
          i = We(t),
          a = [];
        for (let h = 0; h < i; h++) {
          let d = $e(t, 0, ht);
          a.push(new v($.Buffer.from(d)));
        }
        let c = $e(t, 0, ht),
          u = We(t),
          l = [];
        for (let h = 0; h < u; h++) {
          let d = ft(t),
            g = We(t),
            y = $e(t, 0, g),
            _ = We(t),
            R = $e(t, 0, _),
            N = Ne.default.encode($.Buffer.from(R));
          l.push({ programIdIndex: d, accounts: y, data: N });
        }
        let p = {
          header: {
            numRequiredSignatures: n,
            numReadonlySignedAccounts: s,
            numReadonlyUnsignedAccounts: o,
          },
          recentBlockhash: Ne.default.encode($.Buffer.from(c)),
          accountKeys: a,
          instructions: l,
        };
        return new r(p);
      }
    }),
      (Tn = class r {
        constructor(e) {
          (this.header = void 0),
            (this.staticAccountKeys = void 0),
            (this.recentBlockhash = void 0),
            (this.compiledInstructions = void 0),
            (this.addressTableLookups = void 0),
            (this.header = e.header),
            (this.staticAccountKeys = e.staticAccountKeys),
            (this.recentBlockhash = e.recentBlockhash),
            (this.compiledInstructions = e.compiledInstructions),
            (this.addressTableLookups = e.addressTableLookups);
        }
        get version() {
          return 0;
        }
        get numAccountKeysFromLookups() {
          let e = 0;
          for (let t of this.addressTableLookups)
            e += t.readonlyIndexes.length + t.writableIndexes.length;
          return e;
        }
        getAccountKeys(e) {
          let t;
          if (e && "accountKeysFromLookups" in e && e.accountKeysFromLookups) {
            if (
              this.numAccountKeysFromLookups !=
              e.accountKeysFromLookups.writable.length +
                e.accountKeysFromLookups.readonly.length
            )
              throw new Error(
                "Failed to get account keys because of a mismatch in the number of account keys from lookups"
              );
            t = e.accountKeysFromLookups;
          } else if (
            e &&
            "addressLookupTableAccounts" in e &&
            e.addressLookupTableAccounts
          )
            t = this.resolveAddressTableLookups(e.addressLookupTableAccounts);
          else if (this.addressTableLookups.length > 0)
            throw new Error(
              "Failed to get account keys because address table lookups were not resolved"
            );
          return new dn(this.staticAccountKeys, t);
        }
        isAccountSigner(e) {
          return e < this.header.numRequiredSignatures;
        }
        isAccountWritable(e) {
          let t = this.header.numRequiredSignatures,
            n = this.staticAccountKeys.length;
          if (e >= n) {
            let s = e - n,
              o = this.addressTableLookups.reduce(
                (i, a) => i + a.writableIndexes.length,
                0
              );
            return s < o;
          } else if (e >= this.header.numRequiredSignatures) {
            let s = e - t,
              i = n - t - this.header.numReadonlyUnsignedAccounts;
            return s < i;
          } else {
            let s = t - this.header.numReadonlySignedAccounts;
            return e < s;
          }
        }
        resolveAddressTableLookups(e) {
          let t = { writable: [], readonly: [] };
          for (let n of this.addressTableLookups) {
            let s = e.find((o) => o.key.equals(n.accountKey));
            if (!s)
              throw new Error(
                `Failed to find address lookup table account for table key ${n.accountKey.toBase58()}`
              );
            for (let o of n.writableIndexes)
              if (o < s.state.addresses.length)
                t.writable.push(s.state.addresses[o]);
              else
                throw new Error(
                  `Failed to find address for index ${o} in address lookup table ${n.accountKey.toBase58()}`
                );
            for (let o of n.readonlyIndexes)
              if (o < s.state.addresses.length)
                t.readonly.push(s.state.addresses[o]);
              else
                throw new Error(
                  `Failed to find address for index ${o} in address lookup table ${n.accountKey.toBase58()}`
                );
          }
          return t;
        }
        static compile(e) {
          let t = bs.compile(e.instructions, e.payerKey),
            n = new Array(),
            s = { writable: new Array(), readonly: new Array() },
            o = e.addressLookupTableAccounts || [];
          for (let l of o) {
            let p = t.extractTableLookup(l);
            if (p !== void 0) {
              let [h, { writable: d, readonly: g }] = p;
              n.push(h), s.writable.push(...d), s.readonly.push(...g);
            }
          }
          let [i, a] = t.getMessageComponents(),
            u = new dn(a, s).compileInstructions(e.instructions);
          return new r({
            header: i,
            staticAccountKeys: a,
            recentBlockhash: e.recentBlockhash,
            compiledInstructions: u,
            addressTableLookups: n,
          });
        }
        serialize() {
          let e = Array();
          Xe(e, this.staticAccountKeys.length);
          let t = this.serializeInstructions(),
            n = Array();
          Xe(n, this.compiledInstructions.length);
          let s = this.serializeAddressTableLookups(),
            o = Array();
          Xe(o, this.addressTableLookups.length);
          let i = f.struct([
              f.u8("prefix"),
              f.struct(
                [
                  f.u8("numRequiredSignatures"),
                  f.u8("numReadonlySignedAccounts"),
                  f.u8("numReadonlyUnsignedAccounts"),
                ],
                "header"
              ),
              f.blob(e.length, "staticAccountKeysLength"),
              f.seq(re(), this.staticAccountKeys.length, "staticAccountKeys"),
              re("recentBlockhash"),
              f.blob(n.length, "instructionsLength"),
              f.blob(t.length, "serializedInstructions"),
              f.blob(o.length, "addressTableLookupsLength"),
              f.blob(s.length, "serializedAddressTableLookups"),
            ]),
            a = new Uint8Array(Wt),
            u = i.encode(
              {
                prefix: 128,
                header: this.header,
                staticAccountKeysLength: new Uint8Array(e),
                staticAccountKeys: this.staticAccountKeys.map((l) =>
                  l.toBytes()
                ),
                recentBlockhash: Ne.default.decode(this.recentBlockhash),
                instructionsLength: new Uint8Array(n),
                serializedInstructions: t,
                addressTableLookupsLength: new Uint8Array(o),
                serializedAddressTableLookups: s,
              },
              a
            );
          return a.slice(0, u);
        }
        serializeInstructions() {
          let e = 0,
            t = new Uint8Array(Wt);
          for (let n of this.compiledInstructions) {
            let s = Array();
            Xe(s, n.accountKeyIndexes.length);
            let o = Array();
            Xe(o, n.data.length);
            let i = f.struct([
              f.u8("programIdIndex"),
              f.blob(s.length, "encodedAccountKeyIndexesLength"),
              f.seq(f.u8(), n.accountKeyIndexes.length, "accountKeyIndexes"),
              f.blob(o.length, "encodedDataLength"),
              f.blob(n.data.length, "data"),
            ]);
            e += i.encode(
              {
                programIdIndex: n.programIdIndex,
                encodedAccountKeyIndexesLength: new Uint8Array(s),
                accountKeyIndexes: n.accountKeyIndexes,
                encodedDataLength: new Uint8Array(o),
                data: n.data,
              },
              t,
              e
            );
          }
          return t.slice(0, e);
        }
        serializeAddressTableLookups() {
          let e = 0,
            t = new Uint8Array(Wt);
          for (let n of this.addressTableLookups) {
            let s = Array();
            Xe(s, n.writableIndexes.length);
            let o = Array();
            Xe(o, n.readonlyIndexes.length);
            let i = f.struct([
              re("accountKey"),
              f.blob(s.length, "encodedWritableIndexesLength"),
              f.seq(f.u8(), n.writableIndexes.length, "writableIndexes"),
              f.blob(o.length, "encodedReadonlyIndexesLength"),
              f.seq(f.u8(), n.readonlyIndexes.length, "readonlyIndexes"),
            ]);
            e += i.encode(
              {
                accountKey: n.accountKey.toBytes(),
                encodedWritableIndexesLength: new Uint8Array(s),
                writableIndexes: n.writableIndexes,
                encodedReadonlyIndexesLength: new Uint8Array(o),
                readonlyIndexes: n.readonlyIndexes,
              },
              t,
              e
            );
          }
          return t.slice(0, e);
        }
        static deserialize(e) {
          let t = [...e],
            n = ft(t),
            s = n & Ns;
          ie(n !== s, "Expected versioned message but received legacy message");
          let o = s;
          ie(
            o === 0,
            `Expected versioned message with version 0 but found version ${o}`
          );
          let i = {
              numRequiredSignatures: ft(t),
              numReadonlySignedAccounts: ft(t),
              numReadonlyUnsignedAccounts: ft(t),
            },
            a = [],
            c = We(t);
          for (let g = 0; g < c; g++) a.push(new v($e(t, 0, ht)));
          let u = Ne.default.encode($e(t, 0, ht)),
            l = We(t),
            p = [];
          for (let g = 0; g < l; g++) {
            let y = ft(t),
              _ = We(t),
              R = $e(t, 0, _),
              N = We(t),
              T = new Uint8Array($e(t, 0, N));
            p.push({ programIdIndex: y, accountKeyIndexes: R, data: T });
          }
          let h = We(t),
            d = [];
          for (let g = 0; g < h; g++) {
            let y = new v($e(t, 0, ht)),
              _ = We(t),
              R = $e(t, 0, _),
              N = We(t),
              T = $e(t, 0, N);
            d.push({ accountKey: y, writableIndexes: R, readonlyIndexes: T });
          }
          return new r({
            header: i,
            staticAccountKeys: a,
            recentBlockhash: u,
            compiledInstructions: p,
            addressTableLookups: d,
          });
        }
      }),
      (fi = {
        deserializeMessageVersion(r) {
          let e = r[0],
            t = e & Ns;
          return t === e ? "legacy" : t;
        },
        deserialize: (r) => {
          let e = fi.deserializeMessageVersion(r);
          if (e === "legacy") return pt.from(r);
          if (e === 0) return Tn.deserialize(r);
          throw new Error(
            `Transaction message version ${e} deserialization is not supported`
          );
        },
      }),
      (It = (function (r) {
        return (
          (r[(r.BLOCKHEIGHT_EXCEEDED = 0)] = "BLOCKHEIGHT_EXCEEDED"),
          (r[(r.PROCESSED = 1)] = "PROCESSED"),
          (r[(r.TIMED_OUT = 2)] = "TIMED_OUT"),
          (r[(r.NONCE_INVALID = 3)] = "NONCE_INVALID"),
          r
        );
      })({})),
      (z0 = $.Buffer.alloc(fr).fill(0)),
      (fe = class {
        constructor(e) {
          (this.keys = void 0),
            (this.programId = void 0),
            (this.data = $.Buffer.alloc(0)),
            (this.programId = e.programId),
            (this.keys = e.keys),
            e.data && (this.data = e.data);
        }
        toJSON() {
          return {
            keys: this.keys.map(
              ({ pubkey: e, isSigner: t, isWritable: n }) => ({
                pubkey: e.toJSON(),
                isSigner: t,
                isWritable: n,
              })
            ),
            programId: this.programId.toJSON(),
            data: [...this.data],
          };
        }
      }),
      (ue = class r {
        get signature() {
          return this.signatures.length > 0
            ? this.signatures[0].signature
            : null;
        }
        constructor(e) {
          if (
            ((this.signatures = []),
            (this.feePayer = void 0),
            (this.instructions = []),
            (this.recentBlockhash = void 0),
            (this.lastValidBlockHeight = void 0),
            (this.nonceInfo = void 0),
            (this.minNonceContextSlot = void 0),
            (this._message = void 0),
            (this._json = void 0),
            !!e)
          )
            if (
              (e.feePayer && (this.feePayer = e.feePayer),
              e.signatures && (this.signatures = e.signatures),
              Object.prototype.hasOwnProperty.call(e, "nonceInfo"))
            ) {
              let { minContextSlot: t, nonceInfo: n } = e;
              (this.minNonceContextSlot = t), (this.nonceInfo = n);
            } else if (
              Object.prototype.hasOwnProperty.call(e, "lastValidBlockHeight")
            ) {
              let { blockhash: t, lastValidBlockHeight: n } = e;
              (this.recentBlockhash = t), (this.lastValidBlockHeight = n);
            } else {
              let { recentBlockhash: t, nonceInfo: n } = e;
              n && (this.nonceInfo = n), (this.recentBlockhash = t);
            }
        }
        toJSON() {
          return {
            recentBlockhash: this.recentBlockhash || null,
            feePayer: this.feePayer ? this.feePayer.toJSON() : null,
            nonceInfo: this.nonceInfo
              ? {
                  nonce: this.nonceInfo.nonce,
                  nonceInstruction: this.nonceInfo.nonceInstruction.toJSON(),
                }
              : null,
            instructions: this.instructions.map((e) => e.toJSON()),
            signers: this.signatures.map(({ publicKey: e }) => e.toJSON()),
          };
        }
        add(...e) {
          if (e.length === 0) throw new Error("No instructions");
          return (
            e.forEach((t) => {
              "instructions" in t
                ? (this.instructions = this.instructions.concat(t.instructions))
                : "data" in t && "programId" in t && "keys" in t
                ? this.instructions.push(t)
                : this.instructions.push(new fe(t));
            }),
            this
          );
        }
        compileMessage() {
          if (
            this._message &&
            JSON.stringify(this.toJSON()) === JSON.stringify(this._json)
          )
            return this._message;
          let e, t;
          if (
            (this.nonceInfo
              ? ((e = this.nonceInfo.nonce),
                this.instructions[0] != this.nonceInfo.nonceInstruction
                  ? (t = [
                      this.nonceInfo.nonceInstruction,
                      ...this.instructions,
                    ])
                  : (t = this.instructions))
              : ((e = this.recentBlockhash), (t = this.instructions)),
            !e)
          )
            throw new Error("Transaction recentBlockhash required");
          t.length < 1 && console.warn("No instructions provided");
          let n;
          if (this.feePayer) n = this.feePayer;
          else if (this.signatures.length > 0 && this.signatures[0].publicKey)
            n = this.signatures[0].publicKey;
          else throw new Error("Transaction fee payer required");
          for (let y = 0; y < t.length; y++)
            if (t[y].programId === void 0)
              throw new Error(
                `Transaction instruction index ${y} has undefined program id`
              );
          let s = [],
            o = [];
          t.forEach((y) => {
            y.keys.forEach((R) => {
              o.push(K({}, R));
            });
            let _ = y.programId.toString();
            s.includes(_) || s.push(_);
          }),
            s.forEach((y) => {
              o.push({ pubkey: new v(y), isSigner: !1, isWritable: !1 });
            });
          let i = [];
          o.forEach((y) => {
            let _ = y.pubkey.toString(),
              R = i.findIndex((N) => N.pubkey.toString() === _);
            R > -1
              ? ((i[R].isWritable = i[R].isWritable || y.isWritable),
                (i[R].isSigner = i[R].isSigner || y.isSigner))
              : i.push(y);
          }),
            i.sort(function (y, _) {
              if (y.isSigner !== _.isSigner) return y.isSigner ? -1 : 1;
              if (y.isWritable !== _.isWritable) return y.isWritable ? -1 : 1;
              let R = {
                localeMatcher: "best fit",
                usage: "sort",
                sensitivity: "variant",
                ignorePunctuation: !1,
                numeric: !1,
                caseFirst: "lower",
              };
              return y.pubkey
                .toBase58()
                .localeCompare(_.pubkey.toBase58(), "en", R);
            });
          let a = i.findIndex((y) => y.pubkey.equals(n));
          if (a > -1) {
            let [y] = i.splice(a, 1);
            (y.isSigner = !0), (y.isWritable = !0), i.unshift(y);
          } else i.unshift({ pubkey: n, isSigner: !0, isWritable: !0 });
          for (let y of this.signatures) {
            let _ = i.findIndex((R) => R.pubkey.equals(y.publicKey));
            if (_ > -1)
              i[_].isSigner ||
                ((i[_].isSigner = !0),
                console.warn(
                  "Transaction references a signature that is unnecessary, only the fee payer and instruction signer accounts should sign a transaction. This behavior is deprecated and will throw an error in the next major version release."
                ));
            else throw new Error(`unknown signer: ${y.publicKey.toString()}`);
          }
          let c = 0,
            u = 0,
            l = 0,
            p = [],
            h = [];
          i.forEach(({ pubkey: y, isSigner: _, isWritable: R }) => {
            _
              ? (p.push(y.toString()), (c += 1), R || (u += 1))
              : (h.push(y.toString()), R || (l += 1));
          });
          let d = p.concat(h),
            g = t.map((y) => {
              let { data: _, programId: R } = y;
              return {
                programIdIndex: d.indexOf(R.toString()),
                accounts: y.keys.map((N) => d.indexOf(N.pubkey.toString())),
                data: Ne.default.encode(_),
              };
            });
          return (
            g.forEach((y) => {
              ie(y.programIdIndex >= 0), y.accounts.forEach((_) => ie(_ >= 0));
            }),
            new pt({
              header: {
                numRequiredSignatures: c,
                numReadonlySignedAccounts: u,
                numReadonlyUnsignedAccounts: l,
              },
              accountKeys: d,
              recentBlockhash: e,
              instructions: g,
            })
          );
        }
        _compile() {
          let e = this.compileMessage(),
            t = e.accountKeys.slice(0, e.header.numRequiredSignatures);
          return (
            (this.signatures.length === t.length &&
              this.signatures.every((s, o) => t[o].equals(s.publicKey))) ||
              (this.signatures = t.map((n) => ({
                signature: null,
                publicKey: n,
              }))),
            e
          );
        }
        serializeMessage() {
          return this._compile().serialize();
        }
        getEstimatedFee(e) {
          return E(this, null, function* () {
            return (yield e.getFeeForMessage(this.compileMessage())).value;
          });
        }
        setSigners(...e) {
          if (e.length === 0) throw new Error("No signers");
          let t = new Set();
          this.signatures = e
            .filter((n) => {
              let s = n.toString();
              return t.has(s) ? !1 : (t.add(s), !0);
            })
            .map((n) => ({ signature: null, publicKey: n }));
        }
        sign(...e) {
          if (e.length === 0) throw new Error("No signers");
          let t = new Set(),
            n = [];
          for (let o of e) {
            let i = o.publicKey.toString();
            t.has(i) || (t.add(i), n.push(o));
          }
          this.signatures = n.map((o) => ({
            signature: null,
            publicKey: o.publicKey,
          }));
          let s = this._compile();
          this._partialSign(s, ...n);
        }
        partialSign(...e) {
          if (e.length === 0) throw new Error("No signers");
          let t = new Set(),
            n = [];
          for (let o of e) {
            let i = o.publicKey.toString();
            t.has(i) || (t.add(i), n.push(o));
          }
          let s = this._compile();
          this._partialSign(s, ...n);
        }
        _partialSign(e, ...t) {
          let n = e.serialize();
          t.forEach((s) => {
            let o = ui(n, s.secretKey);
            this._addSignature(s.publicKey, te(o));
          });
        }
        addSignature(e, t) {
          this._compile(), this._addSignature(e, t);
        }
        _addSignature(e, t) {
          ie(t.length === 64);
          let n = this.signatures.findIndex((s) => e.equals(s.publicKey));
          if (n < 0) throw new Error(`unknown signer: ${e.toString()}`);
          this.signatures[n].signature = $.Buffer.from(t);
        }
        verifySignatures(e = !0) {
          return !this._getMessageSignednessErrors(this.serializeMessage(), e);
        }
        _getMessageSignednessErrors(e, t) {
          let n = {};
          for (let { signature: s, publicKey: o } of this.signatures)
            s === null
              ? t && (n.missing ||= []).push(o)
              : L0(s, e, o.toBytes()) || (n.invalid ||= []).push(o);
          return n.invalid || n.missing ? n : void 0;
        }
        serialize(e) {
          let { requireAllSignatures: t, verifySignatures: n } = Object.assign(
              { requireAllSignatures: !0, verifySignatures: !0 },
              e
            ),
            s = this.serializeMessage();
          if (n) {
            let o = this._getMessageSignednessErrors(s, t);
            if (o) {
              let i = "Signature verification failed.";
              throw (
                (o.invalid &&
                  (i += `
Invalid signature for public key${
                    o.invalid.length === 1 ? "" : "(s)"
                  } [\`${o.invalid.map((a) => a.toBase58()).join("`, `")}\`].`),
                o.missing &&
                  (i += `
Missing signature for public key${
                    o.missing.length === 1 ? "" : "(s)"
                  } [\`${o.missing.map((a) => a.toBase58()).join("`, `")}\`].`),
                new Error(i))
              );
            }
          }
          return this._serialize(s);
        }
        _serialize(e) {
          let { signatures: t } = this,
            n = [];
          Xe(n, t.length);
          let s = n.length + t.length * 64 + e.length,
            o = $.Buffer.alloc(s);
          return (
            ie(t.length < 256),
            $.Buffer.from(n).copy(o, 0),
            t.forEach(({ signature: i }, a) => {
              i !== null &&
                (ie(i.length === 64, "signature has invalid length"),
                $.Buffer.from(i).copy(o, n.length + a * 64));
            }),
            e.copy(o, n.length + t.length * 64),
            ie(o.length <= Wt, `Transaction too large: ${o.length} > ${Wt}`),
            o
          );
        }
        get keys() {
          return (
            ie(this.instructions.length === 1),
            this.instructions[0].keys.map((e) => e.pubkey)
          );
        }
        get programId() {
          return (
            ie(this.instructions.length === 1), this.instructions[0].programId
          );
        }
        get data() {
          return ie(this.instructions.length === 1), this.instructions[0].data;
        }
        static from(e) {
          let t = [...e],
            n = We(t),
            s = [];
          for (let o = 0; o < n; o++) {
            let i = $e(t, 0, fr);
            s.push(Ne.default.encode($.Buffer.from(i)));
          }
          return r.populate(pt.from(t), s);
        }
        static populate(e, t = []) {
          let n = new r();
          return (
            (n.recentBlockhash = e.recentBlockhash),
            e.header.numRequiredSignatures > 0 &&
              (n.feePayer = e.accountKeys[0]),
            t.forEach((s, o) => {
              let i = {
                signature:
                  s == Ne.default.encode(z0) ? null : Ne.default.decode(s),
                publicKey: e.accountKeys[o],
              };
              n.signatures.push(i);
            }),
            e.instructions.forEach((s) => {
              let o = s.accounts.map((i) => {
                let a = e.accountKeys[i];
                return {
                  pubkey: a,
                  isSigner:
                    n.signatures.some(
                      (c) => c.publicKey.toString() === a.toString()
                    ) || e.isAccountSigner(i),
                  isWritable: e.isAccountWritable(i),
                };
              });
              n.instructions.push(
                new fe({
                  keys: o,
                  programId: e.accountKeys[s.programIdIndex],
                  data: Ne.default.decode(s.data),
                })
              );
            }),
            (n._message = e),
            (n._json = n.toJSON()),
            n
          );
        }
      }),
      ($o = class r {
        constructor(e) {
          (this.payerKey = void 0),
            (this.instructions = void 0),
            (this.recentBlockhash = void 0),
            (this.payerKey = e.payerKey),
            (this.instructions = e.instructions),
            (this.recentBlockhash = e.recentBlockhash);
        }
        static decompile(e, t) {
          let { header: n, compiledInstructions: s, recentBlockhash: o } = e,
            {
              numRequiredSignatures: i,
              numReadonlySignedAccounts: a,
              numReadonlyUnsignedAccounts: c,
            } = n,
            u = i - a;
          ie(u > 0, "Message header is invalid");
          let l = e.staticAccountKeys.length - i - c;
          ie(l >= 0, "Message header is invalid");
          let p = e.getAccountKeys(t),
            h = p.get(0);
          if (h === void 0)
            throw new Error(
              "Failed to decompile message because no account keys were found"
            );
          let d = [];
          for (let g of s) {
            let y = [];
            for (let R of g.accountKeyIndexes) {
              let N = p.get(R);
              if (N === void 0)
                throw new Error(
                  `Failed to find key for account key index ${R}`
                );
              let T = R < i,
                C;
              T
                ? (C = R < u)
                : R < p.staticAccountKeys.length
                ? (C = R - i < l)
                : (C =
                    R - p.staticAccountKeys.length <
                    p.accountKeysFromLookups.writable.length),
                y.push({
                  pubkey: N,
                  isSigner: R < n.numRequiredSignatures,
                  isWritable: C,
                });
            }
            let _ = p.get(g.programIdIndex);
            if (_ === void 0)
              throw new Error(
                `Failed to find program id for program id index ${g.programIdIndex}`
              );
            d.push(new fe({ programId: _, data: te(g.data), keys: y }));
          }
          return new r({ payerKey: h, instructions: d, recentBlockhash: o });
        }
        compileToLegacyMessage() {
          return pt.compile({
            payerKey: this.payerKey,
            recentBlockhash: this.recentBlockhash,
            instructions: this.instructions,
          });
        }
        compileToV0Message(e) {
          return Tn.compile({
            payerKey: this.payerKey,
            recentBlockhash: this.recentBlockhash,
            instructions: this.instructions,
            addressLookupTableAccounts: e,
          });
        }
      }),
      (qo = class r {
        get version() {
          return this.message.version;
        }
        constructor(e, t) {
          if (
            ((this.signatures = void 0), (this.message = void 0), t !== void 0)
          )
            ie(
              t.length === e.header.numRequiredSignatures,
              "Expected signatures length to be equal to the number of required signatures"
            ),
              (this.signatures = t);
          else {
            let n = [];
            for (let s = 0; s < e.header.numRequiredSignatures; s++)
              n.push(new Uint8Array(fr));
            this.signatures = n;
          }
          this.message = e;
        }
        serialize() {
          let e = this.message.serialize(),
            t = Array();
          Xe(t, this.signatures.length);
          let n = f.struct([
              f.blob(t.length, "encodedSignaturesLength"),
              f.seq(C0(), this.signatures.length, "signatures"),
              f.blob(e.length, "serializedMessage"),
            ]),
            s = new Uint8Array(2048),
            o = n.encode(
              {
                encodedSignaturesLength: new Uint8Array(t),
                signatures: this.signatures,
                serializedMessage: e,
              },
              s
            );
          return s.slice(0, o);
        }
        static deserialize(e) {
          let t = [...e],
            n = [],
            s = We(t);
          for (let i = 0; i < s; i++) n.push(new Uint8Array($e(t, 0, fr)));
          let o = fi.deserialize(new Uint8Array(t));
          return new r(o, n);
        }
        sign(e) {
          let t = this.message.serialize(),
            n = this.message.staticAccountKeys.slice(
              0,
              this.message.header.numRequiredSignatures
            );
          for (let s of e) {
            let o = n.findIndex((i) => i.equals(s.publicKey));
            ie(
              o >= 0,
              `Cannot sign with non signer key ${s.publicKey.toBase58()}`
            ),
              (this.signatures[o] = ui(t, s.secretKey));
          }
        }
        addSignature(e, t) {
          ie(t.byteLength === 64, "Signature must be 64 bytes long");
          let s = this.message.staticAccountKeys
            .slice(0, this.message.header.numRequiredSignatures)
            .findIndex((o) => o.equals(e));
          ie(
            s >= 0,
            `Can not add signature; \`${e.toBase58()}\` is not required to sign this transaction`
          ),
            (this.signatures[s] = t);
        }
      }),
      (F0 = 160),
      (K0 = 64),
      (H0 = F0 / K0),
      (iu = 1e3 / H0),
      (ut = new v("SysvarC1ock11111111111111111111111111111111")),
      (V0 = new v("SysvarEpochSchedu1e111111111111111111111111")),
      (W0 = new v("Sysvar1nstructions1111111111111111111111111")),
      (ys = new v("SysvarRecentB1ockHashes11111111111111111111")),
      (Ln = new v("SysvarRent111111111111111111111111111111111")),
      ($0 = new v("SysvarRewards111111111111111111111111111111")),
      (q0 = new v("SysvarS1otHashes111111111111111111111111111")),
      (G0 = new v("SysvarS1otHistory11111111111111111111111111")),
      (_s = new v("SysvarStakeHistory1111111111111111111111111")),
      (ln = class extends Error {
        constructor({
          action: e,
          signature: t,
          transactionMessage: n,
          logs: s,
        }) {
          let o = s
              ? `Logs: 
${JSON.stringify(s.slice(-10), null, 2)}. `
              : "",
            i =
              "\nCatch the `SendTransactionError` and call `getLogs()` on it for full details.",
            a;
          switch (e) {
            case "send":
              a =
                `Transaction ${t} resulted in an error. 
${n}. ` +
                o +
                i;
              break;
            case "simulate":
              a =
                `Simulation failed. 
Message: ${n}. 
` +
                o +
                i;
              break;
            default:
              a = `Unknown action '${((c) => c)(e)}'`;
          }
          super(a),
            (this.signature = void 0),
            (this.transactionMessage = void 0),
            (this.transactionLogs = void 0),
            (this.signature = t),
            (this.transactionMessage = n),
            (this.transactionLogs = s || void 0);
        }
        get transactionError() {
          return {
            message: this.transactionMessage,
            logs: Array.isArray(this.transactionLogs)
              ? this.transactionLogs
              : void 0,
          };
        }
        get logs() {
          let e = this.transactionLogs;
          if (!(e != null && typeof e == "object" && "then" in e)) return e;
        }
        getLogs(e) {
          return E(this, null, function* () {
            return (
              Array.isArray(this.transactionLogs) ||
                (this.transactionLogs = new Promise((t, n) => {
                  e.getTransaction(this.signature)
                    .then((s) => {
                      if (s && s.meta && s.meta.logMessages) {
                        let o = s.meta.logMessages;
                        (this.transactionLogs = o), t(o);
                      } else n(new Error("Log messages not found"));
                    })
                    .catch(n);
                })),
              yield this.transactionLogs
            );
          });
        }
      }),
      (j0 = {
        JSON_RPC_SERVER_ERROR_BLOCK_CLEANED_UP: -32001,
        JSON_RPC_SERVER_ERROR_SEND_TRANSACTION_PREFLIGHT_FAILURE: -32002,
        JSON_RPC_SERVER_ERROR_TRANSACTION_SIGNATURE_VERIFICATION_FAILURE:
          -32003,
        JSON_RPC_SERVER_ERROR_BLOCK_NOT_AVAILABLE: -32004,
        JSON_RPC_SERVER_ERROR_NODE_UNHEALTHY: -32005,
        JSON_RPC_SERVER_ERROR_TRANSACTION_PRECOMPILE_VERIFICATION_FAILURE:
          -32006,
        JSON_RPC_SERVER_ERROR_SLOT_SKIPPED: -32007,
        JSON_RPC_SERVER_ERROR_NO_SNAPSHOT: -32008,
        JSON_RPC_SERVER_ERROR_LONG_TERM_STORAGE_SLOT_SKIPPED: -32009,
        JSON_RPC_SERVER_ERROR_KEY_EXCLUDED_FROM_SECONDARY_INDEX: -32010,
        JSON_RPC_SERVER_ERROR_TRANSACTION_HISTORY_NOT_AVAILABLE: -32011,
        JSON_RPC_SCAN_ERROR: -32012,
        JSON_RPC_SERVER_ERROR_TRANSACTION_SIGNATURE_LEN_MISMATCH: -32013,
        JSON_RPC_SERVER_ERROR_BLOCK_STATUS_NOT_AVAILABLE_YET: -32014,
        JSON_RPC_SERVER_ERROR_UNSUPPORTED_TRANSACTION_VERSION: -32015,
        JSON_RPC_SERVER_ERROR_MIN_CONTEXT_SLOT_NOT_REACHED: -32016,
      }),
      (F = class extends Error {
        constructor({ code: e, message: t, data: n }, s) {
          super(s != null ? `${s}: ${t}` : t),
            (this.code = void 0),
            (this.data = void 0),
            (this.code = e),
            (this.data = n),
            (this.name = "SolanaJSONRPCError");
        }
      });
    (au = f.nu64("lamportsPerSignature")),
      (cu = f.struct([
        f.u32("version"),
        f.u32("state"),
        re("authorizedPubkey"),
        re("nonce"),
        f.struct([au], "feeCalculator"),
      ])),
      (jo = cu.span),
      (Rs = class r {
        constructor(e) {
          (this.authorizedPubkey = void 0),
            (this.nonce = void 0),
            (this.feeCalculator = void 0),
            (this.authorizedPubkey = e.authorizedPubkey),
            (this.nonce = e.nonce),
            (this.feeCalculator = e.feeCalculator);
        }
        static fromAccountData(e) {
          let t = cu.decode(te(e), 0);
          return new r({
            authorizedPubkey: new v(t.authorizedPubkey),
            nonce: new v(t.nonce).toString(),
            feeCalculator: t.feeCalculator,
          });
        }
      });
    (Yo = class {
      constructor() {}
      static decodeInstructionType(e) {
        this.checkProgramId(e.programId);
        let n = f.u32("instruction").decode(e.data),
          s;
        for (let [o, i] of Object.entries(ge))
          if (i.index == n) {
            s = o;
            break;
          }
        if (!s)
          throw new Error(
            "Instruction type incorrect; not a SystemInstruction"
          );
        return s;
      }
      static decodeCreateAccount(e) {
        this.checkProgramId(e.programId), this.checkKeyLength(e.keys, 2);
        let { lamports: t, space: n, programId: s } = ce(ge.Create, e.data);
        return {
          fromPubkey: e.keys[0].pubkey,
          newAccountPubkey: e.keys[1].pubkey,
          lamports: t,
          space: n,
          programId: new v(s),
        };
      }
      static decodeTransfer(e) {
        this.checkProgramId(e.programId), this.checkKeyLength(e.keys, 2);
        let { lamports: t } = ce(ge.Transfer, e.data);
        return {
          fromPubkey: e.keys[0].pubkey,
          toPubkey: e.keys[1].pubkey,
          lamports: t,
        };
      }
      static decodeTransferWithSeed(e) {
        this.checkProgramId(e.programId), this.checkKeyLength(e.keys, 3);
        let {
          lamports: t,
          seed: n,
          programId: s,
        } = ce(ge.TransferWithSeed, e.data);
        return {
          fromPubkey: e.keys[0].pubkey,
          basePubkey: e.keys[1].pubkey,
          toPubkey: e.keys[2].pubkey,
          lamports: t,
          seed: n,
          programId: new v(s),
        };
      }
      static decodeAllocate(e) {
        this.checkProgramId(e.programId), this.checkKeyLength(e.keys, 1);
        let { space: t } = ce(ge.Allocate, e.data);
        return { accountPubkey: e.keys[0].pubkey, space: t };
      }
      static decodeAllocateWithSeed(e) {
        this.checkProgramId(e.programId), this.checkKeyLength(e.keys, 1);
        let {
          base: t,
          seed: n,
          space: s,
          programId: o,
        } = ce(ge.AllocateWithSeed, e.data);
        return {
          accountPubkey: e.keys[0].pubkey,
          basePubkey: new v(t),
          seed: n,
          space: s,
          programId: new v(o),
        };
      }
      static decodeAssign(e) {
        this.checkProgramId(e.programId), this.checkKeyLength(e.keys, 1);
        let { programId: t } = ce(ge.Assign, e.data);
        return { accountPubkey: e.keys[0].pubkey, programId: new v(t) };
      }
      static decodeAssignWithSeed(e) {
        this.checkProgramId(e.programId), this.checkKeyLength(e.keys, 1);
        let { base: t, seed: n, programId: s } = ce(ge.AssignWithSeed, e.data);
        return {
          accountPubkey: e.keys[0].pubkey,
          basePubkey: new v(t),
          seed: n,
          programId: new v(s),
        };
      }
      static decodeCreateWithSeed(e) {
        this.checkProgramId(e.programId), this.checkKeyLength(e.keys, 2);
        let {
          base: t,
          seed: n,
          lamports: s,
          space: o,
          programId: i,
        } = ce(ge.CreateWithSeed, e.data);
        return {
          fromPubkey: e.keys[0].pubkey,
          newAccountPubkey: e.keys[1].pubkey,
          basePubkey: new v(t),
          seed: n,
          lamports: s,
          space: o,
          programId: new v(i),
        };
      }
      static decodeNonceInitialize(e) {
        this.checkProgramId(e.programId), this.checkKeyLength(e.keys, 3);
        let { authorized: t } = ce(ge.InitializeNonceAccount, e.data);
        return { noncePubkey: e.keys[0].pubkey, authorizedPubkey: new v(t) };
      }
      static decodeNonceAdvance(e) {
        return (
          this.checkProgramId(e.programId),
          this.checkKeyLength(e.keys, 3),
          ce(ge.AdvanceNonceAccount, e.data),
          { noncePubkey: e.keys[0].pubkey, authorizedPubkey: e.keys[2].pubkey }
        );
      }
      static decodeNonceWithdraw(e) {
        this.checkProgramId(e.programId), this.checkKeyLength(e.keys, 5);
        let { lamports: t } = ce(ge.WithdrawNonceAccount, e.data);
        return {
          noncePubkey: e.keys[0].pubkey,
          toPubkey: e.keys[1].pubkey,
          authorizedPubkey: e.keys[4].pubkey,
          lamports: t,
        };
      }
      static decodeNonceAuthorize(e) {
        this.checkProgramId(e.programId), this.checkKeyLength(e.keys, 2);
        let { authorized: t } = ce(ge.AuthorizeNonceAccount, e.data);
        return {
          noncePubkey: e.keys[0].pubkey,
          authorizedPubkey: e.keys[1].pubkey,
          newAuthorizedPubkey: new v(t),
        };
      }
      static checkProgramId(e) {
        if (!e.equals(ve.programId))
          throw new Error(
            "invalid instruction; programId is not SystemProgram"
          );
      }
      static checkKeyLength(e, t) {
        if (e.length < t)
          throw new Error(
            `invalid instruction; found ${e.length} keys, expected at least ${t}`
          );
      }
    }),
      (ge = Object.freeze({
        Create: {
          index: 0,
          layout: f.struct([
            f.u32("instruction"),
            f.ns64("lamports"),
            f.ns64("space"),
            re("programId"),
          ]),
        },
        Assign: {
          index: 1,
          layout: f.struct([f.u32("instruction"), re("programId")]),
        },
        Transfer: {
          index: 2,
          layout: f.struct([f.u32("instruction"), vn("lamports")]),
        },
        CreateWithSeed: {
          index: 3,
          layout: f.struct([
            f.u32("instruction"),
            re("base"),
            fn("seed"),
            f.ns64("lamports"),
            f.ns64("space"),
            re("programId"),
          ]),
        },
        AdvanceNonceAccount: {
          index: 4,
          layout: f.struct([f.u32("instruction")]),
        },
        WithdrawNonceAccount: {
          index: 5,
          layout: f.struct([f.u32("instruction"), f.ns64("lamports")]),
        },
        InitializeNonceAccount: {
          index: 6,
          layout: f.struct([f.u32("instruction"), re("authorized")]),
        },
        AuthorizeNonceAccount: {
          index: 7,
          layout: f.struct([f.u32("instruction"), re("authorized")]),
        },
        Allocate: {
          index: 8,
          layout: f.struct([f.u32("instruction"), f.ns64("space")]),
        },
        AllocateWithSeed: {
          index: 9,
          layout: f.struct([
            f.u32("instruction"),
            re("base"),
            fn("seed"),
            f.ns64("space"),
            re("programId"),
          ]),
        },
        AssignWithSeed: {
          index: 10,
          layout: f.struct([
            f.u32("instruction"),
            re("base"),
            fn("seed"),
            re("programId"),
          ]),
        },
        TransferWithSeed: {
          index: 11,
          layout: f.struct([
            f.u32("instruction"),
            vn("lamports"),
            fn("seed"),
            re("programId"),
          ]),
        },
        UpgradeNonceAccount: {
          index: 12,
          layout: f.struct([f.u32("instruction")]),
        },
      })),
      (ve = class r {
        constructor() {}
        static createAccount(e) {
          let t = ge.Create,
            n = se(t, {
              lamports: e.lamports,
              space: e.space,
              programId: te(e.programId.toBuffer()),
            });
          return new fe({
            keys: [
              { pubkey: e.fromPubkey, isSigner: !0, isWritable: !0 },
              { pubkey: e.newAccountPubkey, isSigner: !0, isWritable: !0 },
            ],
            programId: this.programId,
            data: n,
          });
        }
        static transfer(e) {
          let t, n;
          if ("basePubkey" in e) {
            let s = ge.TransferWithSeed;
            (t = se(s, {
              lamports: BigInt(e.lamports),
              seed: e.seed,
              programId: te(e.programId.toBuffer()),
            })),
              (n = [
                { pubkey: e.fromPubkey, isSigner: !1, isWritable: !0 },
                { pubkey: e.basePubkey, isSigner: !0, isWritable: !1 },
                { pubkey: e.toPubkey, isSigner: !1, isWritable: !0 },
              ]);
          } else {
            let s = ge.Transfer;
            (t = se(s, { lamports: BigInt(e.lamports) })),
              (n = [
                { pubkey: e.fromPubkey, isSigner: !0, isWritable: !0 },
                { pubkey: e.toPubkey, isSigner: !1, isWritable: !0 },
              ]);
          }
          return new fe({ keys: n, programId: this.programId, data: t });
        }
        static assign(e) {
          let t, n;
          if ("basePubkey" in e) {
            let s = ge.AssignWithSeed;
            (t = se(s, {
              base: te(e.basePubkey.toBuffer()),
              seed: e.seed,
              programId: te(e.programId.toBuffer()),
            })),
              (n = [
                { pubkey: e.accountPubkey, isSigner: !1, isWritable: !0 },
                { pubkey: e.basePubkey, isSigner: !0, isWritable: !1 },
              ]);
          } else {
            let s = ge.Assign;
            (t = se(s, { programId: te(e.programId.toBuffer()) })),
              (n = [{ pubkey: e.accountPubkey, isSigner: !0, isWritable: !0 }]);
          }
          return new fe({ keys: n, programId: this.programId, data: t });
        }
        static createAccountWithSeed(e) {
          let t = ge.CreateWithSeed,
            n = se(t, {
              base: te(e.basePubkey.toBuffer()),
              seed: e.seed,
              lamports: e.lamports,
              space: e.space,
              programId: te(e.programId.toBuffer()),
            }),
            s = [
              { pubkey: e.fromPubkey, isSigner: !0, isWritable: !0 },
              { pubkey: e.newAccountPubkey, isSigner: !1, isWritable: !0 },
            ];
          return (
            e.basePubkey.equals(e.fromPubkey) ||
              s.push({ pubkey: e.basePubkey, isSigner: !0, isWritable: !1 }),
            new fe({ keys: s, programId: this.programId, data: n })
          );
        }
        static createNonceAccount(e) {
          let t = new ue();
          "basePubkey" in e && "seed" in e
            ? t.add(
                r.createAccountWithSeed({
                  fromPubkey: e.fromPubkey,
                  newAccountPubkey: e.noncePubkey,
                  basePubkey: e.basePubkey,
                  seed: e.seed,
                  lamports: e.lamports,
                  space: jo,
                  programId: this.programId,
                })
              )
            : t.add(
                r.createAccount({
                  fromPubkey: e.fromPubkey,
                  newAccountPubkey: e.noncePubkey,
                  lamports: e.lamports,
                  space: jo,
                  programId: this.programId,
                })
              );
          let n = {
            noncePubkey: e.noncePubkey,
            authorizedPubkey: e.authorizedPubkey,
          };
          return t.add(this.nonceInitialize(n)), t;
        }
        static nonceInitialize(e) {
          let t = ge.InitializeNonceAccount,
            n = se(t, { authorized: te(e.authorizedPubkey.toBuffer()) }),
            s = {
              keys: [
                { pubkey: e.noncePubkey, isSigner: !1, isWritable: !0 },
                { pubkey: ys, isSigner: !1, isWritable: !1 },
                { pubkey: Ln, isSigner: !1, isWritable: !1 },
              ],
              programId: this.programId,
              data: n,
            };
          return new fe(s);
        }
        static nonceAdvance(e) {
          let t = ge.AdvanceNonceAccount,
            n = se(t),
            s = {
              keys: [
                { pubkey: e.noncePubkey, isSigner: !1, isWritable: !0 },
                { pubkey: ys, isSigner: !1, isWritable: !1 },
                { pubkey: e.authorizedPubkey, isSigner: !0, isWritable: !1 },
              ],
              programId: this.programId,
              data: n,
            };
          return new fe(s);
        }
        static nonceWithdraw(e) {
          let t = ge.WithdrawNonceAccount,
            n = se(t, { lamports: e.lamports });
          return new fe({
            keys: [
              { pubkey: e.noncePubkey, isSigner: !1, isWritable: !0 },
              { pubkey: e.toPubkey, isSigner: !1, isWritable: !0 },
              { pubkey: ys, isSigner: !1, isWritable: !1 },
              { pubkey: Ln, isSigner: !1, isWritable: !1 },
              { pubkey: e.authorizedPubkey, isSigner: !0, isWritable: !1 },
            ],
            programId: this.programId,
            data: n,
          });
        }
        static nonceAuthorize(e) {
          let t = ge.AuthorizeNonceAccount,
            n = se(t, { authorized: te(e.newAuthorizedPubkey.toBuffer()) });
          return new fe({
            keys: [
              { pubkey: e.noncePubkey, isSigner: !1, isWritable: !0 },
              { pubkey: e.authorizedPubkey, isSigner: !0, isWritable: !1 },
            ],
            programId: this.programId,
            data: n,
          });
        }
        static allocate(e) {
          let t, n;
          if ("basePubkey" in e) {
            let s = ge.AllocateWithSeed;
            (t = se(s, {
              base: te(e.basePubkey.toBuffer()),
              seed: e.seed,
              space: e.space,
              programId: te(e.programId.toBuffer()),
            })),
              (n = [
                { pubkey: e.accountPubkey, isSigner: !1, isWritable: !0 },
                { pubkey: e.basePubkey, isSigner: !0, isWritable: !1 },
              ]);
          } else {
            let s = ge.Allocate;
            (t = se(s, { space: e.space })),
              (n = [{ pubkey: e.accountPubkey, isSigner: !0, isWritable: !0 }]);
          }
          return new fe({ keys: n, programId: this.programId, data: t });
        }
      });
    ve.programId = new v("11111111111111111111111111111111");
    (Y0 = Wt - 300),
      (Xo = (() => {
        class r {
          constructor() {}
          static getMinNumSignatures(t) {
            return 2 * (Math.ceil(t / r.chunkSize) + 1 + 1);
          }
          static load(t, n, s, o, i) {
            return E(this, null, function* () {
              {
                let h = yield t.getMinimumBalanceForRentExemption(i.length),
                  d = yield t.getAccountInfo(s.publicKey, "confirmed"),
                  g = null;
                if (d !== null) {
                  if (d.executable)
                    return (
                      console.error(
                        "Program load failed, account is already executable"
                      ),
                      !1
                    );
                  d.data.length !== i.length &&
                    ((g = g || new ue()),
                    g.add(
                      ve.allocate({
                        accountPubkey: s.publicKey,
                        space: i.length,
                      })
                    )),
                    d.owner.equals(o) ||
                      ((g = g || new ue()),
                      g.add(
                        ve.assign({ accountPubkey: s.publicKey, programId: o })
                      )),
                    d.lamports < h &&
                      ((g = g || new ue()),
                      g.add(
                        ve.transfer({
                          fromPubkey: n.publicKey,
                          toPubkey: s.publicKey,
                          lamports: h - d.lamports,
                        })
                      ));
                } else g = new ue().add(ve.createAccount({ fromPubkey: n.publicKey, newAccountPubkey: s.publicKey, lamports: h > 0 ? h : 1, space: i.length, programId: o }));
                g !== null &&
                  (yield Go(t, g, [n, s], { commitment: "confirmed" }));
              }
              let a = f.struct([
                  f.u32("instruction"),
                  f.u32("offset"),
                  f.u32("bytesLength"),
                  f.u32("bytesLengthPadding"),
                  f.seq(f.u8("byte"), f.offset(f.u32(), -8), "bytes"),
                ]),
                c = r.chunkSize,
                u = 0,
                l = i,
                p = [];
              for (; l.length > 0; ) {
                let h = l.slice(0, c),
                  d = $.Buffer.alloc(c + 16);
                a.encode(
                  {
                    instruction: 0,
                    offset: u,
                    bytes: h,
                    bytesLength: 0,
                    bytesLengthPadding: 0,
                  },
                  d
                );
                let g = new ue().add({
                  keys: [{ pubkey: s.publicKey, isSigner: !0, isWritable: !0 }],
                  programId: o,
                  data: d,
                });
                p.push(Go(t, g, [n, s], { commitment: "confirmed" })),
                  t._rpcEndpoint.includes("solana.com") && (yield un(1e3 / 4)),
                  (u += c),
                  (l = l.slice(c));
              }
              yield Promise.all(p);
              {
                let h = f.struct([f.u32("instruction")]),
                  d = $.Buffer.alloc(h.span);
                h.encode({ instruction: 1 }, d);
                let g = new ue().add({
                    keys: [
                      { pubkey: s.publicKey, isSigner: !0, isWritable: !0 },
                      { pubkey: Ln, isSigner: !1, isWritable: !1 },
                    ],
                    programId: o,
                    data: d,
                  }),
                  y = "processed",
                  _ = yield t.sendTransaction(g, [n, s], {
                    preflightCommitment: y,
                  }),
                  { context: R, value: N } = yield t.confirmTransaction(
                    {
                      signature: _,
                      lastValidBlockHeight: g.lastValidBlockHeight,
                      blockhash: g.recentBlockhash,
                    },
                    y
                  );
                if (N.err)
                  throw new Error(
                    `Transaction ${_} failed (${JSON.stringify(N)})`
                  );
                for (;;) {
                  try {
                    if ((yield t.getSlot({ commitment: y })) > R.slot) break;
                  } catch {}
                  yield new Promise((T) => setTimeout(T, Math.round(iu / 2)));
                }
              }
              return !0;
            });
          }
        }
        return (r.chunkSize = Y0), r;
      })()),
      (X0 = new v("BPFLoader2111111111111111111111111111111111")),
      (Zo = class {
        static getMinNumSignatures(e) {
          return Xo.getMinNumSignatures(e);
        }
        static load(e, t, n, s, o) {
          return Xo.load(e, t, n, o, s);
        }
      });
    (Q0 = J0()), (Fc = Z0(Q0)), (ar = 32);
    (Es = class {
      constructor(e, t, n, s, o) {
        (this.slotsPerEpoch = void 0),
          (this.leaderScheduleSlotOffset = void 0),
          (this.warmup = void 0),
          (this.firstNormalEpoch = void 0),
          (this.firstNormalSlot = void 0),
          (this.slotsPerEpoch = e),
          (this.leaderScheduleSlotOffset = t),
          (this.warmup = n),
          (this.firstNormalEpoch = s),
          (this.firstNormalSlot = o);
      }
      getEpoch(e) {
        return this.getEpochAndSlotIndex(e)[0];
      }
      getEpochAndSlotIndex(e) {
        if (e < this.firstNormalSlot) {
          let t = Uo(eg(e + ar + 1)) - Uo(ar) - 1,
            n = this.getSlotsInEpoch(t),
            s = e - (n - ar);
          return [t, s];
        } else {
          let t = e - this.firstNormalSlot,
            n = Math.floor(t / this.slotsPerEpoch),
            s = this.firstNormalEpoch + n,
            o = t % this.slotsPerEpoch;
          return [s, o];
        }
      }
      getFirstSlotInEpoch(e) {
        return e <= this.firstNormalEpoch
          ? (Math.pow(2, e) - 1) * ar
          : (e - this.firstNormalEpoch) * this.slotsPerEpoch +
              this.firstNormalSlot;
      }
      getLastSlotInEpoch(e) {
        return this.getFirstSlotInEpoch(e) + this.getSlotsInEpoch(e) - 1;
      }
      getSlotsInEpoch(e) {
        return e < this.firstNormalEpoch
          ? Math.pow(2, e + Uo(ar))
          : this.slotsPerEpoch;
      }
    }),
      (tg = globalThis.fetch),
      (Jo = class extends yc {
        constructor(e, t, n) {
          let s = (o) => {
            let i = gc(
              o,
              K(
                {
                  autoconnect: !0,
                  max_reconnects: 5,
                  reconnect: !0,
                  reconnect_interval: 1e3,
                },
                t
              )
            );
            return (
              "socket" in i
                ? (this.underlyingSocket = i.socket)
                : (this.underlyingSocket = i),
              i
            );
          };
          super(s, e, t, n), (this.underlyingSocket = void 0);
        }
        call(...e) {
          let t = this.underlyingSocket?.readyState;
          return t === 1
            ? super.call(...e)
            : Promise.reject(
                new Error(
                  "Tried to call a JSON-RPC method `" +
                    e[0] +
                    "` but the socket was not `CONNECTING` or `OPEN` (`readyState` was " +
                    t +
                    ")"
                )
              );
        }
        notify(...e) {
          let t = this.underlyingSocket?.readyState;
          return t === 1
            ? super.notify(...e)
            : Promise.reject(
                new Error(
                  "Tried to send a JSON-RPC notification `" +
                    e[0] +
                    "` but the socket was not `CONNECTING` or `OPEN` (`readyState` was " +
                    t +
                    ")"
                )
              );
        }
      });
    (Kc = 56),
      (hr = class {
        constructor(e) {
          (this.key = void 0),
            (this.state = void 0),
            (this.key = e.key),
            (this.state = e.state);
        }
        isActive() {
          let e = BigInt("0xffffffffffffffff");
          return this.state.deactivationSlot === e;
        }
        static deserialize(e) {
          let t = ng(rg, e),
            n = e.length - Kc;
          ie(n >= 0, "lookup table is invalid"),
            ie(n % 32 === 0, "lookup table is invalid");
          let s = n / 32,
            { addresses: o } = f
              .struct([f.seq(re(), s, "addresses")])
              .decode(e.slice(Kc));
          return {
            deactivationSlot: t.deactivationSlot,
            lastExtendedSlot: t.lastExtendedSlot,
            lastExtendedSlotStartIndex: t.lastExtendedStartIndex,
            authority:
              t.authority.length !== 0 ? new v(t.authority[0]) : void 0,
            addresses: o.map((i) => new v(i)),
          };
        }
      }),
      (rg = {
        index: 1,
        layout: f.struct([
          f.u32("typeIndex"),
          vn("deactivationSlot"),
          f.nu64("lastExtendedSlot"),
          f.u8("lastExtendedStartIndex"),
          f.u8(),
          f.seq(re(), f.offset(f.u8(), -1), "authority"),
        ]),
      }),
      (sg = /^[^:]+:\/\/([^:[]+|\[[^\]]+\])(:\d+)?(.*)/i);
    (Re = kn(rs(v), x(), (r) => new v(r))),
      (uu = ss([x(), be("base64")])),
      (di = kn(rs($.Buffer), uu, (r) => $.Buffer.from(r[0], "base64"))),
      (fu = 30 * 1e3);
    ag = du(cn());
    (cg = I({
      foundation: m(),
      foundationTerm: m(),
      initial: m(),
      taper: m(),
      terminal: m(),
    })),
      (ug = ee(
        B(
          P(
            I({
              epoch: m(),
              effectiveSlot: m(),
              amount: m(),
              postBalance: m(),
              commission: H(P(m())),
            })
          )
        )
      )),
      (fg = B(I({ slot: m(), prioritizationFee: m() }))),
      (dg = I({ total: m(), validator: m(), foundation: m(), epoch: m() })),
      (lg = I({
        epoch: m(),
        slotIndex: m(),
        slotsInEpoch: m(),
        absoluteSlot: m(),
        blockHeight: H(m()),
        transactionCount: H(m()),
      })),
      (hg = I({
        slotsPerEpoch: m(),
        leaderScheduleSlotOffset: m(),
        warmup: st(),
        firstNormalEpoch: m(),
        firstNormalSlot: m(),
      })),
      (pg = bo(x(), B(m()))),
      (pn = P(Ce([I({}), x()]))),
      (gg = I({ err: pn })),
      (yg = be("receivedSignature")),
      (_g = I({ "solana-core": x(), "feature-set": H(m()) })),
      (mg = I({ program: x(), programId: Re, parsed: cn() })),
      (bg = I({ programId: Re, accounts: B(Re), data: x() })),
      (Vc = Ae(
        I({
          err: P(Ce([I({}), x()])),
          logs: P(B(x())),
          accounts: H(
            P(
              B(
                P(
                  I({
                    executable: st(),
                    owner: x(),
                    lamports: m(),
                    data: B(x()),
                    rentEpoch: H(m()),
                  })
                )
              )
            )
          ),
          unitsConsumed: H(m()),
          returnData: H(
            P(I({ programId: x(), data: ss([x(), be("base64")]) }))
          ),
          innerInstructions: H(
            P(B(I({ index: m(), instructions: B(Ce([mg, bg])) })))
          ),
        })
      )),
      (Rg = Ae(
        I({
          byIdentity: bo(x(), B(m())),
          range: I({ firstSlot: m(), lastSlot: m() }),
        })
      ));
    (wg = ee(cg)),
      (Ig = ee(dg)),
      (Og = ee(fg)),
      (kg = ee(lg)),
      (Ng = ee(hg)),
      (xg = ee(pg)),
      (Tg = ee(m())),
      (Lg = Ae(
        I({
          total: m(),
          circulating: m(),
          nonCirculating: m(),
          nonCirculatingAccounts: B(Re),
        })
      )),
      (Qo = I({
        amount: x(),
        uiAmount: P(m()),
        decimals: m(),
        uiAmountString: H(x()),
      })),
      (vg = Ae(
        B(
          I({
            address: Re,
            amount: x(),
            uiAmount: P(m()),
            decimals: m(),
            uiAmountString: H(x()),
          })
        )
      )),
      (Bg = Ae(
        B(
          I({
            pubkey: Re,
            account: I({
              executable: st(),
              owner: Re,
              lamports: m(),
              data: di,
              rentEpoch: m(),
            }),
          })
        )
      )),
      (ei = I({ program: x(), parsed: cn(), space: m() })),
      (Cg = Ae(
        B(
          I({
            pubkey: Re,
            account: I({
              executable: st(),
              owner: Re,
              lamports: m(),
              data: ei,
              rentEpoch: m(),
            }),
          })
        )
      )),
      (Pg = Ae(B(I({ lamports: m(), address: Re })))),
      (pr = I({
        executable: st(),
        owner: Re,
        lamports: m(),
        data: di,
        rentEpoch: m(),
      })),
      (Dg = I({ pubkey: Re, account: pr })),
      (Ug = kn(Ce([rs($.Buffer), ei]), Ce([uu, ei]), (r) =>
        Array.isArray(r) ? L(r, di) : r
      )),
      (ti = I({
        executable: st(),
        owner: Re,
        lamports: m(),
        data: Ug,
        rentEpoch: m(),
      })),
      (Mg = I({ pubkey: Re, account: ti })),
      (zg = I({
        state: Ce([
          be("active"),
          be("inactive"),
          be("activating"),
          be("deactivating"),
        ]),
        active: m(),
        inactive: m(),
      })),
      (Fg = ee(
        B(
          I({
            signature: x(),
            slot: m(),
            err: pn,
            memo: P(x()),
            blockTime: H(P(m())),
          })
        )
      )),
      (Kg = ee(
        B(
          I({
            signature: x(),
            slot: m(),
            err: pn,
            memo: P(x()),
            blockTime: H(P(m())),
          })
        )
      )),
      (Hg = I({ subscription: m(), result: xs(pr) })),
      (Vg = I({ pubkey: Re, account: pr })),
      (Wg = I({ subscription: m(), result: xs(Vg) })),
      ($g = I({ parent: m(), slot: m(), root: m() })),
      (qg = I({ subscription: m(), result: $g })),
      (Gg = Ce([
        I({
          type: Ce([
            be("firstShredReceived"),
            be("completed"),
            be("optimisticConfirmation"),
            be("root"),
          ]),
          slot: m(),
          timestamp: m(),
        }),
        I({ type: be("createdBank"), parent: m(), slot: m(), timestamp: m() }),
        I({
          type: be("frozen"),
          slot: m(),
          timestamp: m(),
          stats: I({
            numTransactionEntries: m(),
            numSuccessfulTransactions: m(),
            numFailedTransactions: m(),
            maxTransactionsPerEntry: m(),
          }),
        }),
        I({ type: be("dead"), slot: m(), timestamp: m(), err: x() }),
      ])),
      (jg = I({ subscription: m(), result: Gg })),
      (Yg = I({ subscription: m(), result: xs(Ce([gg, yg])) })),
      (Xg = I({ subscription: m(), result: m() })),
      (Zg = I({
        pubkey: x(),
        gossip: P(x()),
        tpu: P(x()),
        rpc: P(x()),
        version: P(x()),
      })),
      (Wc = I({
        votePubkey: x(),
        nodePubkey: x(),
        activatedStake: m(),
        epochVoteAccount: st(),
        epochCredits: B(ss([m(), m(), m()])),
        commission: m(),
        lastVote: m(),
        rootSlot: P(m()),
      })),
      (Jg = ee(I({ current: B(Wc), delinquent: B(Wc) }))),
      (Qg = Ce([be("processed"), be("confirmed"), be("finalized")])),
      (ey = I({
        slot: m(),
        confirmations: P(m()),
        err: pn,
        confirmationStatus: H(Qg),
      })),
      (ty = Ae(B(P(ey)))),
      (ny = ee(m())),
      (lu = I({
        accountKey: Re,
        writableIndexes: B(m()),
        readonlyIndexes: B(m()),
      })),
      (li = I({
        signatures: B(x()),
        message: I({
          accountKeys: B(x()),
          header: I({
            numRequiredSignatures: m(),
            numReadonlySignedAccounts: m(),
            numReadonlyUnsignedAccounts: m(),
          }),
          instructions: B(
            I({ accounts: B(m()), data: x(), programIdIndex: m() })
          ),
          recentBlockhash: x(),
          addressTableLookups: H(B(lu)),
        }),
      })),
      (hu = I({
        pubkey: Re,
        signer: st(),
        writable: st(),
        source: H(Ce([be("transaction"), be("lookupTable")])),
      })),
      (pu = I({ accountKeys: B(hu), signatures: B(x()) })),
      (gu = I({ parsed: cn(), program: x(), programId: Re })),
      (yu = I({ accounts: B(Re), data: x(), programId: Re })),
      (ry = Ce([yu, gu])),
      (sy = Ce([
        I({ parsed: cn(), program: x(), programId: x() }),
        I({ accounts: B(x()), data: x(), programId: x() }),
      ])),
      (_u = kn(ry, sy, (r) => ("accounts" in r ? L(r, yu) : L(r, gu)))),
      (mu = I({
        signatures: B(x()),
        message: I({
          accountKeys: B(hu),
          instructions: B(_u),
          recentBlockhash: x(),
          addressTableLookups: H(P(B(lu))),
        }),
      })),
      (Ss = I({
        accountIndex: m(),
        mint: x(),
        owner: H(x()),
        programId: H(x()),
        uiTokenAmount: Qo,
      })),
      (bu = I({ writable: B(Re), readonly: B(Re) })),
      (Ts = I({
        err: pn,
        fee: m(),
        innerInstructions: H(
          P(
            B(
              I({
                index: m(),
                instructions: B(
                  I({ accounts: B(m()), data: x(), programIdIndex: m() })
                ),
              })
            )
          )
        ),
        preBalances: B(m()),
        postBalances: B(m()),
        logMessages: H(P(B(x()))),
        preTokenBalances: H(P(B(Ss))),
        postTokenBalances: H(P(B(Ss))),
        loadedAddresses: H(bu),
        computeUnitsConsumed: H(m()),
      })),
      (hi = I({
        err: pn,
        fee: m(),
        innerInstructions: H(P(B(I({ index: m(), instructions: B(_u) })))),
        preBalances: B(m()),
        postBalances: B(m()),
        logMessages: H(P(B(x()))),
        preTokenBalances: H(P(B(Ss))),
        postTokenBalances: H(P(B(Ss))),
        loadedAddresses: H(bu),
        computeUnitsConsumed: H(m()),
      })),
      (Dn = Ce([be(0), be("legacy")])),
      (gn = I({
        pubkey: x(),
        lamports: m(),
        postBalance: P(m()),
        rewardType: P(x()),
        commission: H(P(m())),
      })),
      (oy = ee(
        P(
          I({
            blockhash: x(),
            previousBlockhash: x(),
            parentSlot: m(),
            transactions: B(
              I({ transaction: li, meta: P(Ts), version: H(Dn) })
            ),
            rewards: H(B(gn)),
            blockTime: P(m()),
            blockHeight: P(m()),
          })
        )
      )),
      (iy = ee(
        P(
          I({
            blockhash: x(),
            previousBlockhash: x(),
            parentSlot: m(),
            rewards: H(B(gn)),
            blockTime: P(m()),
            blockHeight: P(m()),
          })
        )
      )),
      (ay = ee(
        P(
          I({
            blockhash: x(),
            previousBlockhash: x(),
            parentSlot: m(),
            transactions: B(
              I({ transaction: pu, meta: P(Ts), version: H(Dn) })
            ),
            rewards: H(B(gn)),
            blockTime: P(m()),
            blockHeight: P(m()),
          })
        )
      )),
      (cy = ee(
        P(
          I({
            blockhash: x(),
            previousBlockhash: x(),
            parentSlot: m(),
            transactions: B(
              I({ transaction: mu, meta: P(hi), version: H(Dn) })
            ),
            rewards: H(B(gn)),
            blockTime: P(m()),
            blockHeight: P(m()),
          })
        )
      )),
      (uy = ee(
        P(
          I({
            blockhash: x(),
            previousBlockhash: x(),
            parentSlot: m(),
            transactions: B(
              I({ transaction: pu, meta: P(hi), version: H(Dn) })
            ),
            rewards: H(B(gn)),
            blockTime: P(m()),
            blockHeight: P(m()),
          })
        )
      )),
      (fy = ee(
        P(
          I({
            blockhash: x(),
            previousBlockhash: x(),
            parentSlot: m(),
            rewards: H(B(gn)),
            blockTime: P(m()),
            blockHeight: P(m()),
          })
        )
      )),
      (dy = ee(
        P(
          I({
            blockhash: x(),
            previousBlockhash: x(),
            parentSlot: m(),
            transactions: B(I({ transaction: li, meta: P(Ts) })),
            rewards: H(B(gn)),
            blockTime: P(m()),
          })
        )
      )),
      ($c = ee(
        P(
          I({
            blockhash: x(),
            previousBlockhash: x(),
            parentSlot: m(),
            signatures: B(x()),
            blockTime: P(m()),
          })
        )
      )),
      (zo = ee(
        P(
          I({
            slot: m(),
            meta: P(Ts),
            blockTime: H(P(m())),
            transaction: li,
            version: H(Dn),
          })
        )
      )),
      (gs = ee(
        P(
          I({
            slot: m(),
            transaction: mu,
            meta: P(hi),
            blockTime: H(P(m())),
            version: H(Dn),
          })
        )
      )),
      (ly = Ae(I({ blockhash: x(), lastValidBlockHeight: m() }))),
      (hy = Ae(st())),
      (py = I({
        slot: m(),
        numTransactions: m(),
        numSlots: m(),
        samplePeriodSecs: m(),
      })),
      (gy = ee(B(py))),
      (yy = Ae(P(I({ feeCalculator: I({ lamportsPerSignature: m() }) })))),
      (_y = ee(x())),
      (my = ee(x())),
      (by = I({ err: pn, logs: B(x()), signature: x() })),
      (Ry = I({ result: xs(by), subscription: m() })),
      (Ey = { "solana-client": "js/1.0.0-maintenance" }),
      (ni = class {
        constructor(e, t) {
          (this._commitment = void 0),
            (this._confirmTransactionInitialTimeout = void 0),
            (this._rpcEndpoint = void 0),
            (this._rpcWsEndpoint = void 0),
            (this._rpcClient = void 0),
            (this._rpcRequest = void 0),
            (this._rpcBatchRequest = void 0),
            (this._rpcWebSocket = void 0),
            (this._rpcWebSocketConnected = !1),
            (this._rpcWebSocketHeartbeat = null),
            (this._rpcWebSocketIdleTimeout = null),
            (this._rpcWebSocketGeneration = 0),
            (this._disableBlockhashCaching = !1),
            (this._pollingBlockhash = !1),
            (this._blockhashInfo = {
              latestBlockhash: null,
              lastFetch: 0,
              transactionSignatures: [],
              simulatedSignatures: [],
            }),
            (this._nextClientSubscriptionId = 0),
            (this._subscriptionDisposeFunctionsByClientSubscriptionId = {}),
            (this._subscriptionHashByClientSubscriptionId = {}),
            (this._subscriptionStateChangeCallbacksByHash = {}),
            (this._subscriptionCallbacksByServerSubscriptionId = {}),
            (this._subscriptionsByHash = {}),
            (this._subscriptionsAutoDisposedByRpc = new Set()),
            (this.getBlockHeight = (() => {
              let u = {};
              return (l) =>
                E(this, null, function* () {
                  let { commitment: p, config: h } = pe(l),
                    d = this._buildArgs([], p, void 0, h),
                    g = Fc(d);
                  return (
                    (u[g] =
                      u[g] ??
                      E(this, null, function* () {
                        try {
                          let y = yield this._rpcRequest("getBlockHeight", d),
                            _ = L(y, ee(m()));
                          if ("error" in _)
                            throw new F(
                              _.error,
                              "failed to get block height information"
                            );
                          return _.result;
                        } finally {
                          delete u[g];
                        }
                      })),
                    yield u[g]
                  );
                });
            })());
          let n, s, o, i, a, c;
          t && typeof t == "string"
            ? (this._commitment = t)
            : t &&
              ((this._commitment = t.commitment),
              (this._confirmTransactionInitialTimeout =
                t.confirmTransactionInitialTimeout),
              (n = t.wsEndpoint),
              (s = t.httpHeaders),
              (o = t.fetch),
              (i = t.fetchMiddleware),
              (a = t.disableRetryOnRateLimit),
              (c = t.httpAgent)),
            (this._rpcEndpoint = ig(e)),
            (this._rpcWsEndpoint = n || og(e)),
            (this._rpcClient = Eg(e, s, o, i, a, c)),
            (this._rpcRequest = Sg(this._rpcClient)),
            (this._rpcBatchRequest = Ag(this._rpcClient)),
            (this._rpcWebSocket = new Jo(this._rpcWsEndpoint, {
              autoconnect: !1,
              max_reconnects: 1 / 0,
            })),
            this._rpcWebSocket.on("open", this._wsOnOpen.bind(this)),
            this._rpcWebSocket.on("error", this._wsOnError.bind(this)),
            this._rpcWebSocket.on("close", this._wsOnClose.bind(this)),
            this._rpcWebSocket.on(
              "accountNotification",
              this._wsOnAccountNotification.bind(this)
            ),
            this._rpcWebSocket.on(
              "programNotification",
              this._wsOnProgramAccountNotification.bind(this)
            ),
            this._rpcWebSocket.on(
              "slotNotification",
              this._wsOnSlotNotification.bind(this)
            ),
            this._rpcWebSocket.on(
              "slotsUpdatesNotification",
              this._wsOnSlotUpdatesNotification.bind(this)
            ),
            this._rpcWebSocket.on(
              "signatureNotification",
              this._wsOnSignatureNotification.bind(this)
            ),
            this._rpcWebSocket.on(
              "rootNotification",
              this._wsOnRootNotification.bind(this)
            ),
            this._rpcWebSocket.on(
              "logsNotification",
              this._wsOnLogsNotification.bind(this)
            );
        }
        get commitment() {
          return this._commitment;
        }
        get rpcEndpoint() {
          return this._rpcEndpoint;
        }
        getBalanceAndContext(e, t) {
          return E(this, null, function* () {
            let { commitment: n, config: s } = pe(t),
              o = this._buildArgs([e.toBase58()], n, void 0, s),
              i = yield this._rpcRequest("getBalance", o),
              a = L(i, Ae(m()));
            if ("error" in a)
              throw new F(a.error, `failed to get balance for ${e.toBase58()}`);
            return a.result;
          });
        }
        getBalance(e, t) {
          return E(this, null, function* () {
            return yield this.getBalanceAndContext(e, t)
              .then((n) => n.value)
              .catch((n) => {
                throw new Error(
                  "failed to get balance of account " + e.toBase58() + ": " + n
                );
              });
          });
        }
        getBlockTime(e) {
          return E(this, null, function* () {
            let t = yield this._rpcRequest("getBlockTime", [e]),
              n = L(t, ee(P(m())));
            if ("error" in n)
              throw new F(n.error, `failed to get block time for slot ${e}`);
            return n.result;
          });
        }
        getMinimumLedgerSlot() {
          return E(this, null, function* () {
            let e = yield this._rpcRequest("minimumLedgerSlot", []),
              t = L(e, ee(m()));
            if ("error" in t)
              throw new F(t.error, "failed to get minimum ledger slot");
            return t.result;
          });
        }
        getFirstAvailableBlock() {
          return E(this, null, function* () {
            let e = yield this._rpcRequest("getFirstAvailableBlock", []),
              t = L(e, Tg);
            if ("error" in t)
              throw new F(t.error, "failed to get first available block");
            return t.result;
          });
        }
        getSupply(e) {
          return E(this, null, function* () {
            let t = {};
            typeof e == "string"
              ? (t = { commitment: e })
              : e
              ? (t = Y(K({}, e), {
                  commitment: (e && e.commitment) || this.commitment,
                }))
              : (t = { commitment: this.commitment });
            let n = yield this._rpcRequest("getSupply", [t]),
              s = L(n, Lg);
            if ("error" in s) throw new F(s.error, "failed to get supply");
            return s.result;
          });
        }
        getTokenSupply(e, t) {
          return E(this, null, function* () {
            let n = this._buildArgs([e.toBase58()], t),
              s = yield this._rpcRequest("getTokenSupply", n),
              o = L(s, Ae(Qo));
            if ("error" in o)
              throw new F(o.error, "failed to get token supply");
            return o.result;
          });
        }
        getTokenAccountBalance(e, t) {
          return E(this, null, function* () {
            let n = this._buildArgs([e.toBase58()], t),
              s = yield this._rpcRequest("getTokenAccountBalance", n),
              o = L(s, Ae(Qo));
            if ("error" in o)
              throw new F(o.error, "failed to get token account balance");
            return o.result;
          });
        }
        getTokenAccountsByOwner(e, t, n) {
          return E(this, null, function* () {
            let { commitment: s, config: o } = pe(n),
              i = [e.toBase58()];
            "mint" in t
              ? i.push({ mint: t.mint.toBase58() })
              : i.push({ programId: t.programId.toBase58() });
            let a = this._buildArgs(i, s, "base64", o),
              c = yield this._rpcRequest("getTokenAccountsByOwner", a),
              u = L(c, Bg);
            if ("error" in u)
              throw new F(
                u.error,
                `failed to get token accounts owned by account ${e.toBase58()}`
              );
            return u.result;
          });
        }
        getParsedTokenAccountsByOwner(e, t, n) {
          return E(this, null, function* () {
            let s = [e.toBase58()];
            "mint" in t
              ? s.push({ mint: t.mint.toBase58() })
              : s.push({ programId: t.programId.toBase58() });
            let o = this._buildArgs(s, n, "jsonParsed"),
              i = yield this._rpcRequest("getTokenAccountsByOwner", o),
              a = L(i, Cg);
            if ("error" in a)
              throw new F(
                a.error,
                `failed to get token accounts owned by account ${e.toBase58()}`
              );
            return a.result;
          });
        }
        getLargestAccounts(e) {
          return E(this, null, function* () {
            let t = Y(K({}, e), {
                commitment: (e && e.commitment) || this.commitment,
              }),
              n = t.filter || t.commitment ? [t] : [],
              s = yield this._rpcRequest("getLargestAccounts", n),
              o = L(s, Pg);
            if ("error" in o)
              throw new F(o.error, "failed to get largest accounts");
            return o.result;
          });
        }
        getTokenLargestAccounts(e, t) {
          return E(this, null, function* () {
            let n = this._buildArgs([e.toBase58()], t),
              s = yield this._rpcRequest("getTokenLargestAccounts", n),
              o = L(s, vg);
            if ("error" in o)
              throw new F(o.error, "failed to get token largest accounts");
            return o.result;
          });
        }
        getAccountInfoAndContext(e, t) {
          return E(this, null, function* () {
            let { commitment: n, config: s } = pe(t),
              o = this._buildArgs([e.toBase58()], n, "base64", s),
              i = yield this._rpcRequest("getAccountInfo", o),
              a = L(i, Ae(P(pr)));
            if ("error" in a)
              throw new F(
                a.error,
                `failed to get info about account ${e.toBase58()}`
              );
            return a.result;
          });
        }
        getParsedAccountInfo(e, t) {
          return E(this, null, function* () {
            let { commitment: n, config: s } = pe(t),
              o = this._buildArgs([e.toBase58()], n, "jsonParsed", s),
              i = yield this._rpcRequest("getAccountInfo", o),
              a = L(i, Ae(P(ti)));
            if ("error" in a)
              throw new F(
                a.error,
                `failed to get info about account ${e.toBase58()}`
              );
            return a.result;
          });
        }
        getAccountInfo(e, t) {
          return E(this, null, function* () {
            try {
              return (yield this.getAccountInfoAndContext(e, t)).value;
            } catch (n) {
              throw new Error(
                "failed to get info about account " + e.toBase58() + ": " + n
              );
            }
          });
        }
        getMultipleParsedAccounts(e, t) {
          return E(this, null, function* () {
            let { commitment: n, config: s } = pe(t),
              o = e.map((u) => u.toBase58()),
              i = this._buildArgs([o], n, "jsonParsed", s),
              a = yield this._rpcRequest("getMultipleAccounts", i),
              c = L(a, Ae(B(P(ti))));
            if ("error" in c)
              throw new F(c.error, `failed to get info for accounts ${o}`);
            return c.result;
          });
        }
        getMultipleAccountsInfoAndContext(e, t) {
          return E(this, null, function* () {
            let { commitment: n, config: s } = pe(t),
              o = e.map((u) => u.toBase58()),
              i = this._buildArgs([o], n, "base64", s),
              a = yield this._rpcRequest("getMultipleAccounts", i),
              c = L(a, Ae(B(P(pr))));
            if ("error" in c)
              throw new F(c.error, `failed to get info for accounts ${o}`);
            return c.result;
          });
        }
        getMultipleAccountsInfo(e, t) {
          return E(this, null, function* () {
            return (yield this.getMultipleAccountsInfoAndContext(e, t)).value;
          });
        }
        getStakeActivation(e, t, n) {
          return E(this, null, function* () {
            let { commitment: s, config: o } = pe(t),
              i = this._buildArgs(
                [e.toBase58()],
                s,
                void 0,
                Y(K({}, o), { epoch: n ?? o?.epoch })
              ),
              a = yield this._rpcRequest("getStakeActivation", i),
              c = L(a, ee(zg));
            if ("error" in c)
              throw new F(
                c.error,
                `failed to get Stake Activation ${e.toBase58()}`
              );
            return c.result;
          });
        }
        getProgramAccounts(e, t) {
          return E(this, null, function* () {
            let { commitment: n, config: s } = pe(t),
              p = s || {},
              { encoding: o } = p,
              i = et(p, ["encoding"]),
              a = this._buildArgs(
                [e.toBase58()],
                n,
                o || "base64",
                K(K({}, i), i.filters ? { filters: Hc(i.filters) } : null)
              ),
              c = yield this._rpcRequest("getProgramAccounts", a),
              u = B(Dg),
              l = i.withContext === !0 ? L(c, Ae(u)) : L(c, ee(u));
            if ("error" in l)
              throw new F(
                l.error,
                `failed to get accounts owned by program ${e.toBase58()}`
              );
            return l.result;
          });
        }
        getParsedProgramAccounts(e, t) {
          return E(this, null, function* () {
            let { commitment: n, config: s } = pe(t),
              o = this._buildArgs([e.toBase58()], n, "jsonParsed", s),
              i = yield this._rpcRequest("getProgramAccounts", o),
              a = L(i, ee(B(Mg)));
            if ("error" in a)
              throw new F(
                a.error,
                `failed to get accounts owned by program ${e.toBase58()}`
              );
            return a.result;
          });
        }
        confirmTransaction(e, t) {
          return E(this, null, function* () {
            let n;
            if (typeof e == "string") n = e;
            else {
              let o = e;
              if (o.abortSignal?.aborted)
                return Promise.reject(o.abortSignal.reason);
              n = o.signature;
            }
            let s;
            try {
              s = Ne.default.decode(n);
            } catch {
              throw new Error("signature must be base58 encoded: " + n);
            }
            return (
              ie(s.length === 64, "signature has invalid length"),
              typeof e == "string"
                ? yield this.confirmTransactionUsingLegacyTimeoutStrategy({
                    commitment: t || this.commitment,
                    signature: n,
                  })
                : "lastValidBlockHeight" in e
                ? yield this.confirmTransactionUsingBlockHeightExceedanceStrategy(
                    { commitment: t || this.commitment, strategy: e }
                  )
                : yield this.confirmTransactionUsingDurableNonceStrategy({
                    commitment: t || this.commitment,
                    strategy: e,
                  })
            );
          });
        }
        getCancellationPromise(e) {
          return new Promise((t, n) => {
            e != null &&
              (e.aborted
                ? n(e.reason)
                : e.addEventListener("abort", () => {
                    n(e.reason);
                  }));
          });
        }
        getTransactionConfirmationPromise({ commitment: e, signature: t }) {
          let n,
            s,
            o = !1,
            i = new Promise((c, u) => {
              try {
                n = this.onSignature(
                  t,
                  (p, h) => {
                    n = void 0;
                    let d = { context: h, value: p };
                    c({ __type: It.PROCESSED, response: d });
                  },
                  e
                );
                let l = new Promise((p) => {
                  n == null
                    ? p()
                    : (s = this._onSubscriptionStateChange(n, (h) => {
                        h === "subscribed" && p();
                      }));
                });
                E(this, null, function* () {
                  if ((yield l, o)) return;
                  let p = yield this.getSignatureStatus(t);
                  if (o || p == null) return;
                  let { context: h, value: d } = p;
                  if (d != null)
                    if (d?.err) u(d.err);
                    else {
                      switch (e) {
                        case "confirmed":
                        case "single":
                        case "singleGossip": {
                          if (d.confirmationStatus === "processed") return;
                          break;
                        }
                        case "finalized":
                        case "max":
                        case "root": {
                          if (
                            d.confirmationStatus === "processed" ||
                            d.confirmationStatus === "confirmed"
                          )
                            return;
                          break;
                        }
                        case "processed":
                        case "recent":
                      }
                      (o = !0),
                        c({
                          __type: It.PROCESSED,
                          response: { context: h, value: d },
                        });
                    }
                });
              } catch (l) {
                u(l);
              }
            });
          return {
            abortConfirmation: () => {
              s && (s(), (s = void 0)),
                n != null && (this.removeSignatureListener(n), (n = void 0));
            },
            confirmationPromise: i,
          };
        }
        confirmTransactionUsingBlockHeightExceedanceStrategy(o) {
          return E(
            this,
            arguments,
            function* ({
              commitment: e,
              strategy: {
                abortSignal: t,
                lastValidBlockHeight: n,
                signature: s,
              },
            }) {
              let i = !1,
                a = new Promise((h) => {
                  let d = () =>
                    E(this, null, function* () {
                      try {
                        return yield this.getBlockHeight(e);
                      } catch {
                        return -1;
                      }
                    });
                  E(this, null, function* () {
                    let g = yield d();
                    if (!i) {
                      for (; g <= n; )
                        if ((yield un(1e3), i || ((g = yield d()), i))) return;
                      h({ __type: It.BLOCKHEIGHT_EXCEEDED });
                    }
                  });
                }),
                { abortConfirmation: c, confirmationPromise: u } =
                  this.getTransactionConfirmationPromise({
                    commitment: e,
                    signature: s,
                  }),
                l = this.getCancellationPromise(t),
                p;
              try {
                let h = yield Promise.race([l, u, a]);
                if (h.__type === It.PROCESSED) p = h.response;
                else throw new dr(s);
              } finally {
                (i = !0), c();
              }
              return p;
            }
          );
        }
        confirmTransactionUsingDurableNonceStrategy(a) {
          return E(
            this,
            arguments,
            function* ({
              commitment: e,
              strategy: {
                abortSignal: t,
                minContextSlot: n,
                nonceAccountPubkey: s,
                nonceValue: o,
                signature: i,
              },
            }) {
              let c = !1,
                u = new Promise((g) => {
                  let y = o,
                    _ = null,
                    R = () =>
                      E(this, null, function* () {
                        try {
                          let { context: N, value: T } =
                            yield this.getNonceAndContext(s, {
                              commitment: e,
                              minContextSlot: n,
                            });
                          return (_ = N.slot), T?.nonce;
                        } catch {
                          return y;
                        }
                      });
                  E(this, null, function* () {
                    if (((y = yield R()), !c))
                      for (;;) {
                        if (o !== y) {
                          g({
                            __type: It.NONCE_INVALID,
                            slotInWhichNonceDidAdvance: _,
                          });
                          return;
                        }
                        if ((yield un(2e3), c || ((y = yield R()), c))) return;
                      }
                  });
                }),
                { abortConfirmation: l, confirmationPromise: p } =
                  this.getTransactionConfirmationPromise({
                    commitment: e,
                    signature: i,
                  }),
                h = this.getCancellationPromise(t),
                d;
              try {
                let g = yield Promise.race([h, p, u]);
                if (g.__type === It.PROCESSED) d = g.response;
                else {
                  let y;
                  for (;;) {
                    let _ = yield this.getSignatureStatus(i);
                    if (_ == null) break;
                    if (_.context.slot < (g.slotInWhichNonceDidAdvance ?? n)) {
                      yield un(400);
                      continue;
                    }
                    y = _;
                    break;
                  }
                  if (y?.value) {
                    let _ = e || "finalized",
                      { confirmationStatus: R } = y.value;
                    switch (_) {
                      case "processed":
                      case "recent":
                        if (
                          R !== "processed" &&
                          R !== "confirmed" &&
                          R !== "finalized"
                        )
                          throw new Vt(i);
                        break;
                      case "confirmed":
                      case "single":
                      case "singleGossip":
                        if (R !== "confirmed" && R !== "finalized")
                          throw new Vt(i);
                        break;
                      case "finalized":
                      case "max":
                      case "root":
                        if (R !== "finalized") throw new Vt(i);
                        break;
                      default:
                    }
                    d = { context: y.context, value: { err: y.value.err } };
                  } else throw new Vt(i);
                }
              } finally {
                (c = !0), l();
              }
              return d;
            }
          );
        }
        confirmTransactionUsingLegacyTimeoutStrategy(n) {
          return E(
            this,
            arguments,
            function* ({ commitment: e, signature: t }) {
              let s,
                o = new Promise((u) => {
                  let l = this._confirmTransactionInitialTimeout || 6e4;
                  switch (e) {
                    case "processed":
                    case "recent":
                    case "single":
                    case "confirmed":
                    case "singleGossip": {
                      l = this._confirmTransactionInitialTimeout || 3e4;
                      break;
                    }
                  }
                  s = setTimeout(
                    () => u({ __type: It.TIMED_OUT, timeoutMs: l }),
                    l
                  );
                }),
                { abortConfirmation: i, confirmationPromise: a } =
                  this.getTransactionConfirmationPromise({
                    commitment: e,
                    signature: t,
                  }),
                c;
              try {
                let u = yield Promise.race([a, o]);
                if (u.__type === It.PROCESSED) c = u.response;
                else throw new lr(t, u.timeoutMs / 1e3);
              } finally {
                clearTimeout(s), i();
              }
              return c;
            }
          );
        }
        getClusterNodes() {
          return E(this, null, function* () {
            let e = yield this._rpcRequest("getClusterNodes", []),
              t = L(e, ee(B(Zg)));
            if ("error" in t)
              throw new F(t.error, "failed to get cluster nodes");
            return t.result;
          });
        }
        getVoteAccounts(e) {
          return E(this, null, function* () {
            let t = this._buildArgs([], e),
              n = yield this._rpcRequest("getVoteAccounts", t),
              s = L(n, Jg);
            if ("error" in s)
              throw new F(s.error, "failed to get vote accounts");
            return s.result;
          });
        }
        getSlot(e) {
          return E(this, null, function* () {
            let { commitment: t, config: n } = pe(e),
              s = this._buildArgs([], t, void 0, n),
              o = yield this._rpcRequest("getSlot", s),
              i = L(o, ee(m()));
            if ("error" in i) throw new F(i.error, "failed to get slot");
            return i.result;
          });
        }
        getSlotLeader(e) {
          return E(this, null, function* () {
            let { commitment: t, config: n } = pe(e),
              s = this._buildArgs([], t, void 0, n),
              o = yield this._rpcRequest("getSlotLeader", s),
              i = L(o, ee(x()));
            if ("error" in i) throw new F(i.error, "failed to get slot leader");
            return i.result;
          });
        }
        getSlotLeaders(e, t) {
          return E(this, null, function* () {
            let n = [e, t],
              s = yield this._rpcRequest("getSlotLeaders", n),
              o = L(s, ee(B(Re)));
            if ("error" in o)
              throw new F(o.error, "failed to get slot leaders");
            return o.result;
          });
        }
        getSignatureStatus(e, t) {
          return E(this, null, function* () {
            let { context: n, value: s } = yield this.getSignatureStatuses(
              [e],
              t
            );
            ie(s.length === 1);
            let o = s[0];
            return { context: n, value: o };
          });
        }
        getSignatureStatuses(e, t) {
          return E(this, null, function* () {
            let n = [e];
            t && n.push(t);
            let s = yield this._rpcRequest("getSignatureStatuses", n),
              o = L(s, ty);
            if ("error" in o)
              throw new F(o.error, "failed to get signature status");
            return o.result;
          });
        }
        getTransactionCount(e) {
          return E(this, null, function* () {
            let { commitment: t, config: n } = pe(e),
              s = this._buildArgs([], t, void 0, n),
              o = yield this._rpcRequest("getTransactionCount", s),
              i = L(o, ee(m()));
            if ("error" in i)
              throw new F(i.error, "failed to get transaction count");
            return i.result;
          });
        }
        getTotalSupply(e) {
          return E(this, null, function* () {
            return (yield this.getSupply({
              commitment: e,
              excludeNonCirculatingAccountsList: !0,
            })).value.total;
          });
        }
        getInflationGovernor(e) {
          return E(this, null, function* () {
            let t = this._buildArgs([], e),
              n = yield this._rpcRequest("getInflationGovernor", t),
              s = L(n, wg);
            if ("error" in s) throw new F(s.error, "failed to get inflation");
            return s.result;
          });
        }
        getInflationReward(e, t, n) {
          return E(this, null, function* () {
            let { commitment: s, config: o } = pe(n),
              i = this._buildArgs(
                [e.map((u) => u.toBase58())],
                s,
                void 0,
                Y(K({}, o), { epoch: t ?? o?.epoch })
              ),
              a = yield this._rpcRequest("getInflationReward", i),
              c = L(a, ug);
            if ("error" in c)
              throw new F(c.error, "failed to get inflation reward");
            return c.result;
          });
        }
        getInflationRate() {
          return E(this, null, function* () {
            let e = yield this._rpcRequest("getInflationRate", []),
              t = L(e, Ig);
            if ("error" in t)
              throw new F(t.error, "failed to get inflation rate");
            return t.result;
          });
        }
        getEpochInfo(e) {
          return E(this, null, function* () {
            let { commitment: t, config: n } = pe(e),
              s = this._buildArgs([], t, void 0, n),
              o = yield this._rpcRequest("getEpochInfo", s),
              i = L(o, kg);
            if ("error" in i) throw new F(i.error, "failed to get epoch info");
            return i.result;
          });
        }
        getEpochSchedule() {
          return E(this, null, function* () {
            let e = yield this._rpcRequest("getEpochSchedule", []),
              t = L(e, Ng);
            if ("error" in t)
              throw new F(t.error, "failed to get epoch schedule");
            let n = t.result;
            return new Es(
              n.slotsPerEpoch,
              n.leaderScheduleSlotOffset,
              n.warmup,
              n.firstNormalEpoch,
              n.firstNormalSlot
            );
          });
        }
        getLeaderSchedule() {
          return E(this, null, function* () {
            let e = yield this._rpcRequest("getLeaderSchedule", []),
              t = L(e, xg);
            if ("error" in t)
              throw new F(t.error, "failed to get leader schedule");
            return t.result;
          });
        }
        getMinimumBalanceForRentExemption(e, t) {
          return E(this, null, function* () {
            let n = this._buildArgs([e], t),
              s = yield this._rpcRequest(
                "getMinimumBalanceForRentExemption",
                n
              ),
              o = L(s, ny);
            return "error" in o
              ? (console.warn(
                  "Unable to fetch minimum balance for rent exemption"
                ),
                0)
              : o.result;
          });
        }
        getRecentBlockhashAndContext(e) {
          return E(this, null, function* () {
            let {
              context: t,
              value: { blockhash: n },
            } = yield this.getLatestBlockhashAndContext(e);
            return {
              context: t,
              value: {
                blockhash: n,
                feeCalculator: {
                  get lamportsPerSignature() {
                    throw new Error(
                      "The capability to fetch `lamportsPerSignature` using the `getRecentBlockhash` API is no longer offered by the network. Use the `getFeeForMessage` API to obtain the fee for a given message."
                    );
                  },
                  toJSON() {
                    return {};
                  },
                },
              },
            };
          });
        }
        getRecentPerformanceSamples(e) {
          return E(this, null, function* () {
            let t = yield this._rpcRequest(
                "getRecentPerformanceSamples",
                e ? [e] : []
              ),
              n = L(t, gy);
            if ("error" in n)
              throw new F(n.error, "failed to get recent performance samples");
            return n.result;
          });
        }
        getFeeCalculatorForBlockhash(e, t) {
          return E(this, null, function* () {
            let n = this._buildArgs([e], t),
              s = yield this._rpcRequest("getFeeCalculatorForBlockhash", n),
              o = L(s, yy);
            if ("error" in o)
              throw new F(o.error, "failed to get fee calculator");
            let { context: i, value: a } = o.result;
            return { context: i, value: a !== null ? a.feeCalculator : null };
          });
        }
        getFeeForMessage(e, t) {
          return E(this, null, function* () {
            let n = te(e.serialize()).toString("base64"),
              s = this._buildArgs([n], t),
              o = yield this._rpcRequest("getFeeForMessage", s),
              i = L(o, Ae(P(m())));
            if ("error" in i)
              throw new F(i.error, "failed to get fee for message");
            if (i.result === null) throw new Error("invalid blockhash");
            return i.result;
          });
        }
        getRecentPrioritizationFees(e) {
          return E(this, null, function* () {
            let t = e?.lockedWritableAccounts?.map((i) => i.toBase58()),
              n = t?.length ? [t] : [],
              s = yield this._rpcRequest("getRecentPrioritizationFees", n),
              o = L(s, Og);
            if ("error" in o)
              throw new F(o.error, "failed to get recent prioritization fees");
            return o.result;
          });
        }
        getRecentBlockhash(e) {
          return E(this, null, function* () {
            try {
              return (yield this.getRecentBlockhashAndContext(e)).value;
            } catch (t) {
              throw new Error("failed to get recent blockhash: " + t);
            }
          });
        }
        getLatestBlockhash(e) {
          return E(this, null, function* () {
            try {
              return (yield this.getLatestBlockhashAndContext(e)).value;
            } catch (t) {
              throw new Error("failed to get recent blockhash: " + t);
            }
          });
        }
        getLatestBlockhashAndContext(e) {
          return E(this, null, function* () {
            let { commitment: t, config: n } = pe(e),
              s = this._buildArgs([], t, void 0, n),
              o = yield this._rpcRequest("getLatestBlockhash", s),
              i = L(o, ly);
            if ("error" in i)
              throw new F(i.error, "failed to get latest blockhash");
            return i.result;
          });
        }
        isBlockhashValid(e, t) {
          return E(this, null, function* () {
            let { commitment: n, config: s } = pe(t),
              o = this._buildArgs([e], n, void 0, s),
              i = yield this._rpcRequest("isBlockhashValid", o),
              a = L(i, hy);
            if ("error" in a)
              throw new F(
                a.error,
                "failed to determine if the blockhash `" + e + "`is valid"
              );
            return a.result;
          });
        }
        getVersion() {
          return E(this, null, function* () {
            let e = yield this._rpcRequest("getVersion", []),
              t = L(e, ee(_g));
            if ("error" in t) throw new F(t.error, "failed to get version");
            return t.result;
          });
        }
        getGenesisHash() {
          return E(this, null, function* () {
            let e = yield this._rpcRequest("getGenesisHash", []),
              t = L(e, ee(x()));
            if ("error" in t)
              throw new F(t.error, "failed to get genesis hash");
            return t.result;
          });
        }
        getBlock(e, t) {
          return E(this, null, function* () {
            let { commitment: n, config: s } = pe(t),
              o = this._buildArgsAtLeastConfirmed([e], n, void 0, s),
              i = yield this._rpcRequest("getBlock", o);
            try {
              switch (s?.transactionDetails) {
                case "accounts": {
                  let a = L(i, ay);
                  if ("error" in a) throw a.error;
                  return a.result;
                }
                case "none": {
                  let a = L(i, iy);
                  if ("error" in a) throw a.error;
                  return a.result;
                }
                default: {
                  let a = L(i, oy);
                  if ("error" in a) throw a.error;
                  let { result: c } = a;
                  return c
                    ? Y(K({}, c), {
                        transactions: c.transactions.map(
                          ({ transaction: u, meta: l, version: p }) => ({
                            meta: l,
                            transaction: Y(K({}, u), {
                              message: Mo(p, u.message),
                            }),
                            version: p,
                          })
                        ),
                      })
                    : null;
                }
              }
            } catch (a) {
              throw new F(a, "failed to get confirmed block");
            }
          });
        }
        getParsedBlock(e, t) {
          return E(this, null, function* () {
            let { commitment: n, config: s } = pe(t),
              o = this._buildArgsAtLeastConfirmed([e], n, "jsonParsed", s),
              i = yield this._rpcRequest("getBlock", o);
            try {
              switch (s?.transactionDetails) {
                case "accounts": {
                  let a = L(i, uy);
                  if ("error" in a) throw a.error;
                  return a.result;
                }
                case "none": {
                  let a = L(i, fy);
                  if ("error" in a) throw a.error;
                  return a.result;
                }
                default: {
                  let a = L(i, cy);
                  if ("error" in a) throw a.error;
                  return a.result;
                }
              }
            } catch (a) {
              throw new F(a, "failed to get block");
            }
          });
        }
        getBlockProduction(e) {
          return E(this, null, function* () {
            let t, n;
            if (typeof e == "string") n = e;
            else if (e) {
              let a = e,
                { commitment: c } = a,
                u = et(a, ["commitment"]);
              (n = c), (t = u);
            }
            let s = this._buildArgs([], n, "base64", t),
              o = yield this._rpcRequest("getBlockProduction", s),
              i = L(o, Rg);
            if ("error" in i)
              throw new F(
                i.error,
                "failed to get block production information"
              );
            return i.result;
          });
        }
        getTransaction(e, t) {
          return E(this, null, function* () {
            let { commitment: n, config: s } = pe(t),
              o = this._buildArgsAtLeastConfirmed([e], n, void 0, s),
              i = yield this._rpcRequest("getTransaction", o),
              a = L(i, zo);
            if ("error" in a) throw new F(a.error, "failed to get transaction");
            let c = a.result;
            return (
              c &&
              Y(K({}, c), {
                transaction: Y(K({}, c.transaction), {
                  message: Mo(c.version, c.transaction.message),
                }),
              })
            );
          });
        }
        getParsedTransaction(e, t) {
          return E(this, null, function* () {
            let { commitment: n, config: s } = pe(t),
              o = this._buildArgsAtLeastConfirmed([e], n, "jsonParsed", s),
              i = yield this._rpcRequest("getTransaction", o),
              a = L(i, gs);
            if ("error" in a) throw new F(a.error, "failed to get transaction");
            return a.result;
          });
        }
        getParsedTransactions(e, t) {
          return E(this, null, function* () {
            let { commitment: n, config: s } = pe(t),
              o = e.map((c) => ({
                methodName: "getTransaction",
                args: this._buildArgsAtLeastConfirmed([c], n, "jsonParsed", s),
              }));
            return (yield this._rpcBatchRequest(o)).map((c) => {
              let u = L(c, gs);
              if ("error" in u)
                throw new F(u.error, "failed to get transactions");
              return u.result;
            });
          });
        }
        getTransactions(e, t) {
          return E(this, null, function* () {
            let { commitment: n, config: s } = pe(t),
              o = e.map((c) => ({
                methodName: "getTransaction",
                args: this._buildArgsAtLeastConfirmed([c], n, void 0, s),
              }));
            return (yield this._rpcBatchRequest(o)).map((c) => {
              let u = L(c, zo);
              if ("error" in u)
                throw new F(u.error, "failed to get transactions");
              let l = u.result;
              return (
                l &&
                Y(K({}, l), {
                  transaction: Y(K({}, l.transaction), {
                    message: Mo(l.version, l.transaction.message),
                  }),
                })
              );
            });
          });
        }
        getConfirmedBlock(e, t) {
          return E(this, null, function* () {
            let n = this._buildArgsAtLeastConfirmed([e], t),
              s = yield this._rpcRequest("getBlock", n),
              o = L(s, dy);
            if ("error" in o)
              throw new F(o.error, "failed to get confirmed block");
            let i = o.result;
            if (!i) throw new Error("Confirmed block " + e + " not found");
            let a = Y(K({}, i), {
              transactions: i.transactions.map(
                ({ transaction: c, meta: u }) => {
                  let l = new pt(c.message);
                  return { meta: u, transaction: Y(K({}, c), { message: l }) };
                }
              ),
            });
            return Y(K({}, a), {
              transactions: a.transactions.map(
                ({ transaction: c, meta: u }) => ({
                  meta: u,
                  transaction: ue.populate(c.message, c.signatures),
                })
              ),
            });
          });
        }
        getBlocks(e, t, n) {
          return E(this, null, function* () {
            let s = this._buildArgsAtLeastConfirmed(
                t !== void 0 ? [e, t] : [e],
                n
              ),
              o = yield this._rpcRequest("getBlocks", s),
              i = L(o, ee(B(m())));
            if ("error" in i) throw new F(i.error, "failed to get blocks");
            return i.result;
          });
        }
        getBlockSignatures(e, t) {
          return E(this, null, function* () {
            let n = this._buildArgsAtLeastConfirmed([e], t, void 0, {
                transactionDetails: "signatures",
                rewards: !1,
              }),
              s = yield this._rpcRequest("getBlock", n),
              o = L(s, $c);
            if ("error" in o) throw new F(o.error, "failed to get block");
            let i = o.result;
            if (!i) throw new Error("Block " + e + " not found");
            return i;
          });
        }
        getConfirmedBlockSignatures(e, t) {
          return E(this, null, function* () {
            let n = this._buildArgsAtLeastConfirmed([e], t, void 0, {
                transactionDetails: "signatures",
                rewards: !1,
              }),
              s = yield this._rpcRequest("getBlock", n),
              o = L(s, $c);
            if ("error" in o)
              throw new F(o.error, "failed to get confirmed block");
            let i = o.result;
            if (!i) throw new Error("Confirmed block " + e + " not found");
            return i;
          });
        }
        getConfirmedTransaction(e, t) {
          return E(this, null, function* () {
            let n = this._buildArgsAtLeastConfirmed([e], t),
              s = yield this._rpcRequest("getTransaction", n),
              o = L(s, zo);
            if ("error" in o) throw new F(o.error, "failed to get transaction");
            let i = o.result;
            if (!i) return i;
            let a = new pt(i.transaction.message),
              c = i.transaction.signatures;
            return Y(K({}, i), { transaction: ue.populate(a, c) });
          });
        }
        getParsedConfirmedTransaction(e, t) {
          return E(this, null, function* () {
            let n = this._buildArgsAtLeastConfirmed([e], t, "jsonParsed"),
              s = yield this._rpcRequest("getTransaction", n),
              o = L(s, gs);
            if ("error" in o)
              throw new F(o.error, "failed to get confirmed transaction");
            return o.result;
          });
        }
        getParsedConfirmedTransactions(e, t) {
          return E(this, null, function* () {
            let n = e.map((i) => ({
              methodName: "getTransaction",
              args: this._buildArgsAtLeastConfirmed([i], t, "jsonParsed"),
            }));
            return (yield this._rpcBatchRequest(n)).map((i) => {
              let a = L(i, gs);
              if ("error" in a)
                throw new F(a.error, "failed to get confirmed transactions");
              return a.result;
            });
          });
        }
        getConfirmedSignaturesForAddress(e, t, n) {
          return E(this, null, function* () {
            let s = {},
              o = yield this.getFirstAvailableBlock();
            for (; !("until" in s) && (t--, !(t <= 0 || t < o)); )
              try {
                let c = yield this.getConfirmedBlockSignatures(t, "finalized");
                c.signatures.length > 0 &&
                  (s.until = c.signatures[c.signatures.length - 1].toString());
              } catch (c) {
                if (c instanceof Error && c.message.includes("skipped"))
                  continue;
                throw c;
              }
            let i = yield this.getSlot("finalized");
            for (; !("before" in s) && (n++, !(n > i)); )
              try {
                let c = yield this.getConfirmedBlockSignatures(n);
                c.signatures.length > 0 &&
                  (s.before = c.signatures[c.signatures.length - 1].toString());
              } catch (c) {
                if (c instanceof Error && c.message.includes("skipped"))
                  continue;
                throw c;
              }
            return (yield this.getConfirmedSignaturesForAddress2(e, s)).map(
              (c) => c.signature
            );
          });
        }
        getConfirmedSignaturesForAddress2(e, t, n) {
          return E(this, null, function* () {
            let s = this._buildArgsAtLeastConfirmed(
                [e.toBase58()],
                n,
                void 0,
                t
              ),
              o = yield this._rpcRequest(
                "getConfirmedSignaturesForAddress2",
                s
              ),
              i = L(o, Fg);
            if ("error" in i)
              throw new F(
                i.error,
                "failed to get confirmed signatures for address"
              );
            return i.result;
          });
        }
        getSignaturesForAddress(e, t, n) {
          return E(this, null, function* () {
            let s = this._buildArgsAtLeastConfirmed(
                [e.toBase58()],
                n,
                void 0,
                t
              ),
              o = yield this._rpcRequest("getSignaturesForAddress", s),
              i = L(o, Kg);
            if ("error" in i)
              throw new F(i.error, "failed to get signatures for address");
            return i.result;
          });
        }
        getAddressLookupTable(e, t) {
          return E(this, null, function* () {
            let { context: n, value: s } = yield this.getAccountInfoAndContext(
                e,
                t
              ),
              o = null;
            return (
              s !== null &&
                (o = new hr({ key: e, state: hr.deserialize(s.data) })),
              { context: n, value: o }
            );
          });
        }
        getNonceAndContext(e, t) {
          return E(this, null, function* () {
            let { context: n, value: s } = yield this.getAccountInfoAndContext(
                e,
                t
              ),
              o = null;
            return (
              s !== null && (o = Rs.fromAccountData(s.data)),
              { context: n, value: o }
            );
          });
        }
        getNonce(e, t) {
          return E(this, null, function* () {
            return yield this.getNonceAndContext(e, t)
              .then((n) => n.value)
              .catch((n) => {
                throw new Error(
                  "failed to get nonce for account " + e.toBase58() + ": " + n
                );
              });
          });
        }
        requestAirdrop(e, t) {
          return E(this, null, function* () {
            let n = yield this._rpcRequest("requestAirdrop", [e.toBase58(), t]),
              s = L(n, _y);
            if ("error" in s)
              throw new F(s.error, `airdrop to ${e.toBase58()} failed`);
            return s.result;
          });
        }
        _blockhashWithExpiryBlockHeight(e) {
          return E(this, null, function* () {
            if (!e) {
              for (; this._pollingBlockhash; ) yield un(100);
              let n = Date.now() - this._blockhashInfo.lastFetch >= fu;
              if (this._blockhashInfo.latestBlockhash !== null && !n)
                return this._blockhashInfo.latestBlockhash;
            }
            return yield this._pollNewBlockhash();
          });
        }
        _pollNewBlockhash() {
          return E(this, null, function* () {
            this._pollingBlockhash = !0;
            try {
              let e = Date.now(),
                t = this._blockhashInfo.latestBlockhash,
                n = t ? t.blockhash : null;
              for (let s = 0; s < 50; s++) {
                let o = yield this.getLatestBlockhash("finalized");
                if (n !== o.blockhash)
                  return (
                    (this._blockhashInfo = {
                      latestBlockhash: o,
                      lastFetch: Date.now(),
                      transactionSignatures: [],
                      simulatedSignatures: [],
                    }),
                    o
                  );
                yield un(iu / 2);
              }
              throw new Error(
                `Unable to obtain a new blockhash after ${Date.now() - e}ms`
              );
            } finally {
              this._pollingBlockhash = !1;
            }
          });
        }
        getStakeMinimumDelegation(e) {
          return E(this, null, function* () {
            let { commitment: t, config: n } = pe(e),
              s = this._buildArgs([], t, "base64", n),
              o = yield this._rpcRequest("getStakeMinimumDelegation", s),
              i = L(o, Ae(m()));
            if ("error" in i)
              throw new F(i.error, "failed to get stake minimum delegation");
            return i.result;
          });
        }
        simulateTransaction(e, t, n) {
          return E(this, null, function* () {
            if ("message" in e) {
              let y = e.serialize(),
                _ = $.Buffer.from(y).toString("base64");
              if (Array.isArray(t) || n !== void 0)
                throw new Error("Invalid arguments");
              let R = t || {};
              (R.encoding = "base64"),
                "commitment" in R || (R.commitment = this.commitment),
                t &&
                  typeof t == "object" &&
                  "innerInstructions" in t &&
                  (R.innerInstructions = t.innerInstructions);
              let N = [_, R],
                T = yield this._rpcRequest("simulateTransaction", N),
                C = L(T, Vc);
              if ("error" in C)
                throw new Error(
                  "failed to simulate transaction: " + C.error.message
                );
              return C.result;
            }
            let s;
            if (e instanceof ue) {
              let g = e;
              (s = new ue()),
                (s.feePayer = g.feePayer),
                (s.instructions = e.instructions),
                (s.nonceInfo = g.nonceInfo),
                (s.signatures = g.signatures);
            } else (s = ue.populate(e)), (s._message = s._json = void 0);
            if (t !== void 0 && !Array.isArray(t))
              throw new Error("Invalid arguments");
            let o = t;
            if (s.nonceInfo && o) s.sign(...o);
            else {
              let g = this._disableBlockhashCaching;
              for (;;) {
                let y = yield this._blockhashWithExpiryBlockHeight(g);
                if (
                  ((s.lastValidBlockHeight = y.lastValidBlockHeight),
                  (s.recentBlockhash = y.blockhash),
                  !o)
                )
                  break;
                if ((s.sign(...o), !s.signature)) throw new Error("!signature");
                let _ = s.signature.toString("base64");
                if (
                  !this._blockhashInfo.simulatedSignatures.includes(_) &&
                  !this._blockhashInfo.transactionSignatures.includes(_)
                ) {
                  this._blockhashInfo.simulatedSignatures.push(_);
                  break;
                } else g = !0;
              }
            }
            let i = s._compile(),
              a = i.serialize(),
              u = s._serialize(a).toString("base64"),
              l = { encoding: "base64", commitment: this.commitment };
            if (n) {
              let g = (Array.isArray(n) ? n : i.nonProgramIds()).map((y) =>
                y.toBase58()
              );
              l.accounts = { encoding: "base64", addresses: g };
            }
            o && (l.sigVerify = !0),
              t &&
                typeof t == "object" &&
                "innerInstructions" in t &&
                (l.innerInstructions = t.innerInstructions);
            let p = [u, l],
              h = yield this._rpcRequest("simulateTransaction", p),
              d = L(h, Vc);
            if ("error" in d) {
              let g;
              if (
                "data" in d.error &&
                ((g = d.error.data.logs), g && Array.isArray(g))
              ) {
                let y = `
    `,
                  _ = y + g.join(y);
                console.error(d.error.message, _);
              }
              throw new ln({
                action: "simulate",
                signature: "",
                transactionMessage: d.error.message,
                logs: g,
              });
            }
            return d.result;
          });
        }
        sendTransaction(e, t, n) {
          return E(this, null, function* () {
            if ("version" in e) {
              if (t && Array.isArray(t)) throw new Error("Invalid arguments");
              let i = e.serialize();
              return yield this.sendRawTransaction(i, t);
            }
            if (t === void 0 || !Array.isArray(t))
              throw new Error("Invalid arguments");
            let s = t;
            if (e.nonceInfo) e.sign(...s);
            else {
              let i = this._disableBlockhashCaching;
              for (;;) {
                let a = yield this._blockhashWithExpiryBlockHeight(i);
                if (
                  ((e.lastValidBlockHeight = a.lastValidBlockHeight),
                  (e.recentBlockhash = a.blockhash),
                  e.sign(...s),
                  !e.signature)
                )
                  throw new Error("!signature");
                let c = e.signature.toString("base64");
                if (this._blockhashInfo.transactionSignatures.includes(c))
                  i = !0;
                else {
                  this._blockhashInfo.transactionSignatures.push(c);
                  break;
                }
              }
            }
            let o = e.serialize();
            return yield this.sendRawTransaction(o, n);
          });
        }
        sendRawTransaction(e, t) {
          return E(this, null, function* () {
            let n = te(e).toString("base64");
            return yield this.sendEncodedTransaction(n, t);
          });
        }
        sendEncodedTransaction(e, t) {
          return E(this, null, function* () {
            let n = { encoding: "base64" },
              s = t && t.skipPreflight,
              o =
                s === !0
                  ? "processed"
                  : (t && t.preflightCommitment) || this.commitment;
            t && t.maxRetries != null && (n.maxRetries = t.maxRetries),
              t &&
                t.minContextSlot != null &&
                (n.minContextSlot = t.minContextSlot),
              s && (n.skipPreflight = s),
              o && (n.preflightCommitment = o);
            let i = [e, n],
              a = yield this._rpcRequest("sendTransaction", i),
              c = L(a, my);
            if ("error" in c) {
              let u;
              throw (
                ("data" in c.error && (u = c.error.data.logs),
                new ln({
                  action: s ? "send" : "simulate",
                  signature: "",
                  transactionMessage: c.error.message,
                  logs: u,
                }))
              );
            }
            return c.result;
          });
        }
        _wsOnOpen() {
          (this._rpcWebSocketConnected = !0),
            (this._rpcWebSocketHeartbeat = setInterval(() => {
              E(this, null, function* () {
                try {
                  yield this._rpcWebSocket.notify("ping");
                } catch {}
              });
            }, 5e3)),
            this._updateSubscriptions();
        }
        _wsOnError(e) {
          (this._rpcWebSocketConnected = !1),
            console.error("ws error:", e.message);
        }
        _wsOnClose(e) {
          if (
            ((this._rpcWebSocketConnected = !1),
            (this._rpcWebSocketGeneration =
              (this._rpcWebSocketGeneration + 1) % Number.MAX_SAFE_INTEGER),
            this._rpcWebSocketIdleTimeout &&
              (clearTimeout(this._rpcWebSocketIdleTimeout),
              (this._rpcWebSocketIdleTimeout = null)),
            this._rpcWebSocketHeartbeat &&
              (clearInterval(this._rpcWebSocketHeartbeat),
              (this._rpcWebSocketHeartbeat = null)),
            e === 1e3)
          ) {
            this._updateSubscriptions();
            return;
          }
          (this._subscriptionCallbacksByServerSubscriptionId = {}),
            Object.entries(this._subscriptionsByHash).forEach(([t, n]) => {
              this._setSubscription(t, Y(K({}, n), { state: "pending" }));
            });
        }
        _setSubscription(e, t) {
          let n = this._subscriptionsByHash[e]?.state;
          if (((this._subscriptionsByHash[e] = t), n !== t.state)) {
            let s = this._subscriptionStateChangeCallbacksByHash[e];
            s &&
              s.forEach((o) => {
                try {
                  o(t.state);
                } catch {}
              });
          }
        }
        _onSubscriptionStateChange(e, t) {
          let n = this._subscriptionHashByClientSubscriptionId[e];
          if (n == null) return () => {};
          let s = (this._subscriptionStateChangeCallbacksByHash[n] ||=
            new Set());
          return (
            s.add(t),
            () => {
              s.delete(t),
                s.size === 0 &&
                  delete this._subscriptionStateChangeCallbacksByHash[n];
            }
          );
        }
        _updateSubscriptions() {
          return E(this, null, function* () {
            if (Object.keys(this._subscriptionsByHash).length === 0) {
              this._rpcWebSocketConnected &&
                ((this._rpcWebSocketConnected = !1),
                (this._rpcWebSocketIdleTimeout = setTimeout(() => {
                  this._rpcWebSocketIdleTimeout = null;
                  try {
                    this._rpcWebSocket.close();
                  } catch (n) {
                    n instanceof Error &&
                      console.log(
                        `Error when closing socket connection: ${n.message}`
                      );
                  }
                }, 500)));
              return;
            }
            if (
              (this._rpcWebSocketIdleTimeout !== null &&
                (clearTimeout(this._rpcWebSocketIdleTimeout),
                (this._rpcWebSocketIdleTimeout = null),
                (this._rpcWebSocketConnected = !0)),
              !this._rpcWebSocketConnected)
            ) {
              this._rpcWebSocket.connect();
              return;
            }
            let e = this._rpcWebSocketGeneration,
              t = () => e === this._rpcWebSocketGeneration;
            yield Promise.all(
              Object.keys(this._subscriptionsByHash).map((n) =>
                E(this, null, function* () {
                  let s = this._subscriptionsByHash[n];
                  if (s !== void 0)
                    switch (s.state) {
                      case "pending":
                      case "unsubscribed":
                        if (s.callbacks.size === 0) {
                          delete this._subscriptionsByHash[n],
                            s.state === "unsubscribed" &&
                              delete this
                                ._subscriptionCallbacksByServerSubscriptionId[
                                s.serverSubscriptionId
                              ],
                            yield this._updateSubscriptions();
                          return;
                        }
                        yield E(this, null, function* () {
                          let { args: o, method: i } = s;
                          try {
                            this._setSubscription(
                              n,
                              Y(K({}, s), { state: "subscribing" })
                            );
                            let a = yield this._rpcWebSocket.call(i, o);
                            this._setSubscription(
                              n,
                              Y(K({}, s), {
                                serverSubscriptionId: a,
                                state: "subscribed",
                              })
                            ),
                              (this._subscriptionCallbacksByServerSubscriptionId[
                                a
                              ] = s.callbacks),
                              yield this._updateSubscriptions();
                          } catch (a) {
                            if (
                              (console.error(
                                `Received ${
                                  a instanceof Error ? "" : "JSON-RPC "
                                }error calling \`${i}\``,
                                { args: o, error: a }
                              ),
                              !t())
                            )
                              return;
                            this._setSubscription(
                              n,
                              Y(K({}, s), { state: "pending" })
                            ),
                              yield this._updateSubscriptions();
                          }
                        });
                        break;
                      case "subscribed":
                        s.callbacks.size === 0 &&
                          (yield E(this, null, function* () {
                            let {
                              serverSubscriptionId: o,
                              unsubscribeMethod: i,
                            } = s;
                            if (this._subscriptionsAutoDisposedByRpc.has(o))
                              this._subscriptionsAutoDisposedByRpc.delete(o);
                            else {
                              this._setSubscription(
                                n,
                                Y(K({}, s), { state: "unsubscribing" })
                              ),
                                this._setSubscription(
                                  n,
                                  Y(K({}, s), { state: "unsubscribing" })
                                );
                              try {
                                yield this._rpcWebSocket.call(i, [o]);
                              } catch (a) {
                                if (
                                  (a instanceof Error &&
                                    console.error(`${i} error:`, a.message),
                                  !t())
                                )
                                  return;
                                this._setSubscription(
                                  n,
                                  Y(K({}, s), { state: "subscribed" })
                                ),
                                  yield this._updateSubscriptions();
                                return;
                              }
                            }
                            this._setSubscription(
                              n,
                              Y(K({}, s), { state: "unsubscribed" })
                            ),
                              yield this._updateSubscriptions();
                          }));
                        break;
                    }
                })
              )
            );
          });
        }
        _handleServerNotification(e, t) {
          let n = this._subscriptionCallbacksByServerSubscriptionId[e];
          n !== void 0 &&
            n.forEach((s) => {
              try {
                s(...t);
              } catch (o) {
                console.error(o);
              }
            });
        }
        _wsOnAccountNotification(e) {
          let { result: t, subscription: n } = L(e, Hg);
          this._handleServerNotification(n, [t.value, t.context]);
        }
        _makeSubscription(e, t) {
          let n = this._nextClientSubscriptionId++,
            s = Fc([e.method, t]),
            o = this._subscriptionsByHash[s];
          return (
            o === void 0
              ? (this._subscriptionsByHash[s] = Y(K({}, e), {
                  args: t,
                  callbacks: new Set([e.callback]),
                  state: "pending",
                }))
              : o.callbacks.add(e.callback),
            (this._subscriptionHashByClientSubscriptionId[n] = s),
            (this._subscriptionDisposeFunctionsByClientSubscriptionId[n] = () =>
              E(this, null, function* () {
                delete this._subscriptionDisposeFunctionsByClientSubscriptionId[
                  n
                ],
                  delete this._subscriptionHashByClientSubscriptionId[n];
                let i = this._subscriptionsByHash[s];
                ie(
                  i !== void 0,
                  `Could not find a \`Subscription\` when tearing down client subscription #${n}`
                ),
                  i.callbacks.delete(e.callback),
                  yield this._updateSubscriptions();
              })),
            this._updateSubscriptions(),
            n
          );
        }
        onAccountChange(e, t, n) {
          let { commitment: s, config: o } = pe(n),
            i = this._buildArgs(
              [e.toBase58()],
              s || this._commitment || "finalized",
              "base64",
              o
            );
          return this._makeSubscription(
            {
              callback: t,
              method: "accountSubscribe",
              unsubscribeMethod: "accountUnsubscribe",
            },
            i
          );
        }
        removeAccountChangeListener(e) {
          return E(this, null, function* () {
            yield this._unsubscribeClientSubscription(e, "account change");
          });
        }
        _wsOnProgramAccountNotification(e) {
          let { result: t, subscription: n } = L(e, Wg);
          this._handleServerNotification(n, [
            { accountId: t.value.pubkey, accountInfo: t.value.account },
            t.context,
          ]);
        }
        onProgramAccountChange(e, t, n, s) {
          let { commitment: o, config: i } = pe(n),
            a = this._buildArgs(
              [e.toBase58()],
              o || this._commitment || "finalized",
              "base64",
              i || (s ? { filters: Hc(s) } : void 0)
            );
          return this._makeSubscription(
            {
              callback: t,
              method: "programSubscribe",
              unsubscribeMethod: "programUnsubscribe",
            },
            a
          );
        }
        removeProgramAccountChangeListener(e) {
          return E(this, null, function* () {
            yield this._unsubscribeClientSubscription(
              e,
              "program account change"
            );
          });
        }
        onLogs(e, t, n) {
          let s = this._buildArgs(
            [typeof e == "object" ? { mentions: [e.toString()] } : e],
            n || this._commitment || "finalized"
          );
          return this._makeSubscription(
            {
              callback: t,
              method: "logsSubscribe",
              unsubscribeMethod: "logsUnsubscribe",
            },
            s
          );
        }
        removeOnLogsListener(e) {
          return E(this, null, function* () {
            yield this._unsubscribeClientSubscription(e, "logs");
          });
        }
        _wsOnLogsNotification(e) {
          let { result: t, subscription: n } = L(e, Ry);
          this._handleServerNotification(n, [t.value, t.context]);
        }
        _wsOnSlotNotification(e) {
          let { result: t, subscription: n } = L(e, qg);
          this._handleServerNotification(n, [t]);
        }
        onSlotChange(e) {
          return this._makeSubscription(
            {
              callback: e,
              method: "slotSubscribe",
              unsubscribeMethod: "slotUnsubscribe",
            },
            []
          );
        }
        removeSlotChangeListener(e) {
          return E(this, null, function* () {
            yield this._unsubscribeClientSubscription(e, "slot change");
          });
        }
        _wsOnSlotUpdatesNotification(e) {
          let { result: t, subscription: n } = L(e, jg);
          this._handleServerNotification(n, [t]);
        }
        onSlotUpdate(e) {
          return this._makeSubscription(
            {
              callback: e,
              method: "slotsUpdatesSubscribe",
              unsubscribeMethod: "slotsUpdatesUnsubscribe",
            },
            []
          );
        }
        removeSlotUpdateListener(e) {
          return E(this, null, function* () {
            yield this._unsubscribeClientSubscription(e, "slot update");
          });
        }
        _unsubscribeClientSubscription(e, t) {
          return E(this, null, function* () {
            let n = this._subscriptionDisposeFunctionsByClientSubscriptionId[e];
            n
              ? yield n()
              : console.warn(
                  `Ignored unsubscribe request because an active subscription with id \`${e}\` for '${t}' events could not be found.`
                );
          });
        }
        _buildArgs(e, t, n, s) {
          let o = t || this._commitment;
          if (o || n || s) {
            let i = {};
            n && (i.encoding = n),
              o && (i.commitment = o),
              s && (i = Object.assign(i, s)),
              e.push(i);
          }
          return e;
        }
        _buildArgsAtLeastConfirmed(e, t, n, s) {
          let o = t || this._commitment;
          if (o && !["confirmed", "finalized"].includes(o))
            throw new Error(
              "Using Connection with default commitment: `" +
                this._commitment +
                "`, but method requires at least `confirmed`"
            );
          return this._buildArgs(e, t, n, s);
        }
        _wsOnSignatureNotification(e) {
          let { result: t, subscription: n } = L(e, Yg);
          t.value !== "receivedSignature" &&
            this._subscriptionsAutoDisposedByRpc.add(n),
            this._handleServerNotification(
              n,
              t.value === "receivedSignature"
                ? [{ type: "received" }, t.context]
                : [{ type: "status", result: t.value }, t.context]
            );
        }
        onSignature(e, t, n) {
          let s = this._buildArgs([e], n || this._commitment || "finalized"),
            o = this._makeSubscription(
              {
                callback: (i, a) => {
                  if (i.type === "status") {
                    t(i.result, a);
                    try {
                      this.removeSignatureListener(o);
                    } catch {}
                  }
                },
                method: "signatureSubscribe",
                unsubscribeMethod: "signatureUnsubscribe",
              },
              s
            );
          return o;
        }
        onSignatureWithOptions(e, t, n) {
          let c = Y(K({}, n), {
              commitment:
                (n && n.commitment) || this._commitment || "finalized",
            }),
            { commitment: s } = c,
            o = et(c, ["commitment"]),
            i = this._buildArgs([e], s, void 0, o),
            a = this._makeSubscription(
              {
                callback: (u, l) => {
                  t(u, l);
                  try {
                    this.removeSignatureListener(a);
                  } catch {}
                },
                method: "signatureSubscribe",
                unsubscribeMethod: "signatureUnsubscribe",
              },
              i
            );
          return a;
        }
        removeSignatureListener(e) {
          return E(this, null, function* () {
            yield this._unsubscribeClientSubscription(e, "signature result");
          });
        }
        _wsOnRootNotification(e) {
          let { result: t, subscription: n } = L(e, Xg);
          this._handleServerNotification(n, [t]);
        }
        onRootChange(e) {
          return this._makeSubscription(
            {
              callback: e,
              method: "rootSubscribe",
              unsubscribeMethod: "rootUnsubscribe",
            },
            []
          );
        }
        removeRootChangeListener(e) {
          return E(this, null, function* () {
            yield this._unsubscribeClientSubscription(e, "root change");
          });
        }
      }),
      (As = class r {
        constructor(e) {
          (this._keypair = void 0), (this._keypair = e ?? Dc());
        }
        static generate() {
          return new r(Dc());
        }
        static fromSecretKey(e, t) {
          if (e.byteLength !== 64) throw new Error("bad secret key size");
          let n = e.slice(32, 64);
          if (!t || !t.skipValidation) {
            let s = e.slice(0, 32),
              o = ms(s);
            for (let i = 0; i < 32; i++)
              if (n[i] !== o[i])
                throw new Error("provided secretKey is invalid");
          }
          return new r({ publicKey: n, secretKey: e });
        }
        static fromSeed(e) {
          let t = ms(e),
            n = new Uint8Array(64);
          return n.set(e), n.set(t, 32), new r({ publicKey: t, secretKey: n });
        }
        get publicKey() {
          return new v(this._keypair.publicKey);
        }
        get secretKey() {
          return new Uint8Array(this._keypair.secretKey);
        }
      }),
      (Ot = Object.freeze({
        CreateLookupTable: {
          index: 0,
          layout: f.struct([
            f.u32("instruction"),
            vn("recentSlot"),
            f.u8("bumpSeed"),
          ]),
        },
        FreezeLookupTable: {
          index: 1,
          layout: f.struct([f.u32("instruction")]),
        },
        ExtendLookupTable: {
          index: 2,
          layout: f.struct([
            f.u32("instruction"),
            vn(),
            f.seq(re(), f.offset(f.u32(), -8), "addresses"),
          ]),
        },
        DeactivateLookupTable: {
          index: 3,
          layout: f.struct([f.u32("instruction")]),
        },
        CloseLookupTable: {
          index: 4,
          layout: f.struct([f.u32("instruction")]),
        },
      })),
      (ri = class {
        constructor() {}
        static decodeInstructionType(e) {
          this.checkProgramId(e.programId);
          let n = f.u32("instruction").decode(e.data),
            s;
          for (let [o, i] of Object.entries(Ot))
            if (i.index == n) {
              s = o;
              break;
            }
          if (!s)
            throw new Error(
              "Invalid Instruction. Should be a LookupTable Instruction"
            );
          return s;
        }
        static decodeCreateLookupTable(e) {
          this.checkProgramId(e.programId), this.checkKeysLength(e.keys, 4);
          let { recentSlot: t } = ce(Ot.CreateLookupTable, e.data);
          return {
            authority: e.keys[1].pubkey,
            payer: e.keys[2].pubkey,
            recentSlot: Number(t),
          };
        }
        static decodeExtendLookupTable(e) {
          if ((this.checkProgramId(e.programId), e.keys.length < 2))
            throw new Error(
              `invalid instruction; found ${e.keys.length} keys, expected at least 2`
            );
          let { addresses: t } = ce(Ot.ExtendLookupTable, e.data);
          return {
            lookupTable: e.keys[0].pubkey,
            authority: e.keys[1].pubkey,
            payer: e.keys.length > 2 ? e.keys[2].pubkey : void 0,
            addresses: t.map((n) => new v(n)),
          };
        }
        static decodeCloseLookupTable(e) {
          return (
            this.checkProgramId(e.programId),
            this.checkKeysLength(e.keys, 3),
            {
              lookupTable: e.keys[0].pubkey,
              authority: e.keys[1].pubkey,
              recipient: e.keys[2].pubkey,
            }
          );
        }
        static decodeFreezeLookupTable(e) {
          return (
            this.checkProgramId(e.programId),
            this.checkKeysLength(e.keys, 2),
            { lookupTable: e.keys[0].pubkey, authority: e.keys[1].pubkey }
          );
        }
        static decodeDeactivateLookupTable(e) {
          return (
            this.checkProgramId(e.programId),
            this.checkKeysLength(e.keys, 2),
            { lookupTable: e.keys[0].pubkey, authority: e.keys[1].pubkey }
          );
        }
        static checkProgramId(e) {
          if (!e.equals(gr.programId))
            throw new Error(
              "invalid instruction; programId is not AddressLookupTable Program"
            );
        }
        static checkKeysLength(e, t) {
          if (e.length < t)
            throw new Error(
              `invalid instruction; found ${e.length} keys, expected at least ${t}`
            );
        }
      }),
      (gr = class {
        constructor() {}
        static createLookupTable(e) {
          let [t, n] = v.findProgramAddressSync(
              [e.authority.toBuffer(), go().encode(e.recentSlot)],
              this.programId
            ),
            s = Ot.CreateLookupTable,
            o = se(s, { recentSlot: BigInt(e.recentSlot), bumpSeed: n }),
            i = [
              { pubkey: t, isSigner: !1, isWritable: !0 },
              { pubkey: e.authority, isSigner: !0, isWritable: !1 },
              { pubkey: e.payer, isSigner: !0, isWritable: !0 },
              { pubkey: ve.programId, isSigner: !1, isWritable: !1 },
            ];
          return [new fe({ programId: this.programId, keys: i, data: o }), t];
        }
        static freezeLookupTable(e) {
          let t = Ot.FreezeLookupTable,
            n = se(t),
            s = [
              { pubkey: e.lookupTable, isSigner: !1, isWritable: !0 },
              { pubkey: e.authority, isSigner: !0, isWritable: !1 },
            ];
          return new fe({ programId: this.programId, keys: s, data: n });
        }
        static extendLookupTable(e) {
          let t = Ot.ExtendLookupTable,
            n = se(t, { addresses: e.addresses.map((o) => o.toBytes()) }),
            s = [
              { pubkey: e.lookupTable, isSigner: !1, isWritable: !0 },
              { pubkey: e.authority, isSigner: !0, isWritable: !1 },
            ];
          return (
            e.payer &&
              s.push(
                { pubkey: e.payer, isSigner: !0, isWritable: !0 },
                { pubkey: ve.programId, isSigner: !1, isWritable: !1 }
              ),
            new fe({ programId: this.programId, keys: s, data: n })
          );
        }
        static deactivateLookupTable(e) {
          let t = Ot.DeactivateLookupTable,
            n = se(t),
            s = [
              { pubkey: e.lookupTable, isSigner: !1, isWritable: !0 },
              { pubkey: e.authority, isSigner: !0, isWritable: !1 },
            ];
          return new fe({ programId: this.programId, keys: s, data: n });
        }
        static closeLookupTable(e) {
          let t = Ot.CloseLookupTable,
            n = se(t),
            s = [
              { pubkey: e.lookupTable, isSigner: !1, isWritable: !0 },
              { pubkey: e.authority, isSigner: !0, isWritable: !1 },
              { pubkey: e.recipient, isSigner: !1, isWritable: !0 },
            ];
          return new fe({ programId: this.programId, keys: s, data: n });
        }
      });
    gr.programId = new v("AddressLookupTab1e1111111111111111111111111");
    (si = class {
      constructor() {}
      static decodeInstructionType(e) {
        this.checkProgramId(e.programId);
        let n = f.u8("instruction").decode(e.data),
          s;
        for (let [o, i] of Object.entries(dt))
          if (i.index == n) {
            s = o;
            break;
          }
        if (!s)
          throw new Error(
            "Instruction type incorrect; not a ComputeBudgetInstruction"
          );
        return s;
      }
      static decodeRequestUnits(e) {
        this.checkProgramId(e.programId);
        let { units: t, additionalFee: n } = ce(dt.RequestUnits, e.data);
        return { units: t, additionalFee: n };
      }
      static decodeRequestHeapFrame(e) {
        this.checkProgramId(e.programId);
        let { bytes: t } = ce(dt.RequestHeapFrame, e.data);
        return { bytes: t };
      }
      static decodeSetComputeUnitLimit(e) {
        this.checkProgramId(e.programId);
        let { units: t } = ce(dt.SetComputeUnitLimit, e.data);
        return { units: t };
      }
      static decodeSetComputeUnitPrice(e) {
        this.checkProgramId(e.programId);
        let { microLamports: t } = ce(dt.SetComputeUnitPrice, e.data);
        return { microLamports: t };
      }
      static checkProgramId(e) {
        if (!e.equals(yr.programId))
          throw new Error(
            "invalid instruction; programId is not ComputeBudgetProgram"
          );
      }
    }),
      (dt = Object.freeze({
        RequestUnits: {
          index: 0,
          layout: f.struct([
            f.u8("instruction"),
            f.u32("units"),
            f.u32("additionalFee"),
          ]),
        },
        RequestHeapFrame: {
          index: 1,
          layout: f.struct([f.u8("instruction"), f.u32("bytes")]),
        },
        SetComputeUnitLimit: {
          index: 2,
          layout: f.struct([f.u8("instruction"), f.u32("units")]),
        },
        SetComputeUnitPrice: {
          index: 3,
          layout: f.struct([f.u8("instruction"), vn("microLamports")]),
        },
      })),
      (yr = class {
        constructor() {}
        static requestUnits(e) {
          let t = dt.RequestUnits,
            n = se(t, e);
          return new fe({ keys: [], programId: this.programId, data: n });
        }
        static requestHeapFrame(e) {
          let t = dt.RequestHeapFrame,
            n = se(t, e);
          return new fe({ keys: [], programId: this.programId, data: n });
        }
        static setComputeUnitLimit(e) {
          let t = dt.SetComputeUnitLimit,
            n = se(t, e);
          return new fe({ keys: [], programId: this.programId, data: n });
        }
        static setComputeUnitPrice(e) {
          let t = dt.SetComputeUnitPrice,
            n = se(t, { microLamports: BigInt(e.microLamports) });
          return new fe({ keys: [], programId: this.programId, data: n });
        }
      });
    yr.programId = new v("ComputeBudget111111111111111111111111111111");
    (qc = 64),
      (Gc = 32),
      (jc = 64),
      (Yc = f.struct([
        f.u8("numSignatures"),
        f.u8("padding"),
        f.u16("signatureOffset"),
        f.u16("signatureInstructionIndex"),
        f.u16("publicKeyOffset"),
        f.u16("publicKeyInstructionIndex"),
        f.u16("messageDataOffset"),
        f.u16("messageDataSize"),
        f.u16("messageInstructionIndex"),
      ])),
      (ws = class r {
        constructor() {}
        static createInstructionWithPublicKey(e) {
          let {
            publicKey: t,
            message: n,
            signature: s,
            instructionIndex: o,
          } = e;
          ie(
            t.length === Gc,
            `Public Key must be ${Gc} bytes but received ${t.length} bytes`
          ),
            ie(
              s.length === jc,
              `Signature must be ${jc} bytes but received ${s.length} bytes`
            );
          let i = Yc.span,
            a = i + t.length,
            c = a + s.length,
            u = 1,
            l = $.Buffer.alloc(c + n.length),
            p = o ?? 65535;
          return (
            Yc.encode(
              {
                numSignatures: u,
                padding: 0,
                signatureOffset: a,
                signatureInstructionIndex: p,
                publicKeyOffset: i,
                publicKeyInstructionIndex: p,
                messageDataOffset: c,
                messageDataSize: n.length,
                messageInstructionIndex: p,
              },
              l
            ),
            l.fill(t, i),
            l.fill(s, a),
            l.fill(n, c),
            new fe({ keys: [], programId: r.programId, data: l })
          );
        }
        static createInstructionWithPrivateKey(e) {
          let { privateKey: t, message: n, instructionIndex: s } = e;
          ie(
            t.length === qc,
            `Private key must be ${qc} bytes but received ${t.length} bytes`
          );
          try {
            let o = As.fromSecretKey(t),
              i = o.publicKey.toBytes(),
              a = ui(n, o.secretKey);
            return this.createInstructionWithPublicKey({
              publicKey: i,
              message: n,
              signature: a,
              instructionIndex: s,
            });
          } catch (o) {
            throw new Error(`Error creating instruction; ${o}`);
          }
        }
      });
    ws.programId = new v("Ed25519SigVerify111111111111111111111111111");
    Sy = (r, e) => {
      let t = ps.sign(r, e);
      return [t.toCompactRawBytes(), t.recovery];
    };
    ps.utils.isValidPrivateKey;
    (Ay = ps.getPublicKey),
      (Xc = 32),
      (Fo = 20),
      (Zc = 64),
      (wy = 11),
      (Ko = f.struct([
        f.u8("numSignatures"),
        f.u16("signatureOffset"),
        f.u8("signatureInstructionIndex"),
        f.u16("ethAddressOffset"),
        f.u8("ethAddressInstructionIndex"),
        f.u16("messageDataOffset"),
        f.u16("messageDataSize"),
        f.u8("messageInstructionIndex"),
        f.blob(20, "ethAddress"),
        f.blob(64, "signature"),
        f.u8("recoveryId"),
      ])),
      (Is = class r {
        constructor() {}
        static publicKeyToEthAddress(e) {
          ie(
            e.length === Zc,
            `Public key must be ${Zc} bytes but received ${e.length} bytes`
          );
          try {
            return $.Buffer.from(Lo(te(e))).slice(-Fo);
          } catch (t) {
            throw new Error(`Error constructing Ethereum address: ${t}`);
          }
        }
        static createInstructionWithPublicKey(e) {
          let {
            publicKey: t,
            message: n,
            signature: s,
            recoveryId: o,
            instructionIndex: i,
          } = e;
          return r.createInstructionWithEthAddress({
            ethAddress: r.publicKeyToEthAddress(t),
            message: n,
            signature: s,
            recoveryId: o,
            instructionIndex: i,
          });
        }
        static createInstructionWithEthAddress(e) {
          let {
              ethAddress: t,
              message: n,
              signature: s,
              recoveryId: o,
              instructionIndex: i = 0,
            } = e,
            a;
          typeof t == "string"
            ? t.startsWith("0x")
              ? (a = $.Buffer.from(t.substr(2), "hex"))
              : (a = $.Buffer.from(t, "hex"))
            : (a = t),
            ie(
              a.length === Fo,
              `Address must be ${Fo} bytes but received ${a.length} bytes`
            );
          let c = 1 + wy,
            u = c,
            l = c + a.length,
            p = l + s.length + 1,
            h = 1,
            d = $.Buffer.alloc(Ko.span + n.length);
          return (
            Ko.encode(
              {
                numSignatures: h,
                signatureOffset: l,
                signatureInstructionIndex: i,
                ethAddressOffset: u,
                ethAddressInstructionIndex: i,
                messageDataOffset: p,
                messageDataSize: n.length,
                messageInstructionIndex: i,
                signature: te(s),
                ethAddress: te(a),
                recoveryId: o,
              },
              d
            ),
            d.fill(te(n), Ko.span),
            new fe({ keys: [], programId: r.programId, data: d })
          );
        }
        static createInstructionWithPrivateKey(e) {
          let { privateKey: t, message: n, instructionIndex: s } = e;
          ie(
            t.length === Xc,
            `Private key must be ${Xc} bytes but received ${t.length} bytes`
          );
          try {
            let o = te(t),
              i = Ay(o, !1).slice(1),
              a = $.Buffer.from(Lo(te(n))),
              [c, u] = Sy(a, o);
            return this.createInstructionWithPublicKey({
              publicKey: i,
              message: n,
              signature: c,
              recoveryId: u,
              instructionIndex: s,
            });
          } catch (o) {
            throw new Error(`Error creating instruction; ${o}`);
          }
        }
      });
    Is.programId = new v("KeccakSecp256k11111111111111111111111111111");
    (Eu = new v("StakeConfig11111111111111111111111111111111")),
      (Os = class {
        constructor(e, t) {
          (this.staker = void 0),
            (this.withdrawer = void 0),
            (this.staker = e),
            (this.withdrawer = t);
        }
      }),
      (hn = class {
        constructor(e, t, n) {
          (this.unixTimestamp = void 0),
            (this.epoch = void 0),
            (this.custodian = void 0),
            (this.unixTimestamp = e),
            (this.epoch = t),
            (this.custodian = n);
        }
      });
    Ru = hn;
    hn.default = new Ru(0, 0, v.default);
    (oi = class {
      constructor() {}
      static decodeInstructionType(e) {
        this.checkProgramId(e.programId);
        let n = f.u32("instruction").decode(e.data),
          s;
        for (let [o, i] of Object.entries(ke))
          if (i.index == n) {
            s = o;
            break;
          }
        if (!s)
          throw new Error("Instruction type incorrect; not a StakeInstruction");
        return s;
      }
      static decodeInitialize(e) {
        this.checkProgramId(e.programId), this.checkKeyLength(e.keys, 2);
        let { authorized: t, lockup: n } = ce(ke.Initialize, e.data);
        return {
          stakePubkey: e.keys[0].pubkey,
          authorized: new Os(new v(t.staker), new v(t.withdrawer)),
          lockup: new hn(n.unixTimestamp, n.epoch, new v(n.custodian)),
        };
      }
      static decodeDelegate(e) {
        return (
          this.checkProgramId(e.programId),
          this.checkKeyLength(e.keys, 6),
          ce(ke.Delegate, e.data),
          {
            stakePubkey: e.keys[0].pubkey,
            votePubkey: e.keys[1].pubkey,
            authorizedPubkey: e.keys[5].pubkey,
          }
        );
      }
      static decodeAuthorize(e) {
        this.checkProgramId(e.programId), this.checkKeyLength(e.keys, 3);
        let { newAuthorized: t, stakeAuthorizationType: n } = ce(
            ke.Authorize,
            e.data
          ),
          s = {
            stakePubkey: e.keys[0].pubkey,
            authorizedPubkey: e.keys[2].pubkey,
            newAuthorizedPubkey: new v(t),
            stakeAuthorizationType: { index: n },
          };
        return e.keys.length > 3 && (s.custodianPubkey = e.keys[3].pubkey), s;
      }
      static decodeAuthorizeWithSeed(e) {
        this.checkProgramId(e.programId), this.checkKeyLength(e.keys, 2);
        let {
            newAuthorized: t,
            stakeAuthorizationType: n,
            authoritySeed: s,
            authorityOwner: o,
          } = ce(ke.AuthorizeWithSeed, e.data),
          i = {
            stakePubkey: e.keys[0].pubkey,
            authorityBase: e.keys[1].pubkey,
            authoritySeed: s,
            authorityOwner: new v(o),
            newAuthorizedPubkey: new v(t),
            stakeAuthorizationType: { index: n },
          };
        return e.keys.length > 3 && (i.custodianPubkey = e.keys[3].pubkey), i;
      }
      static decodeSplit(e) {
        this.checkProgramId(e.programId), this.checkKeyLength(e.keys, 3);
        let { lamports: t } = ce(ke.Split, e.data);
        return {
          stakePubkey: e.keys[0].pubkey,
          splitStakePubkey: e.keys[1].pubkey,
          authorizedPubkey: e.keys[2].pubkey,
          lamports: t,
        };
      }
      static decodeMerge(e) {
        return (
          this.checkProgramId(e.programId),
          this.checkKeyLength(e.keys, 3),
          ce(ke.Merge, e.data),
          {
            stakePubkey: e.keys[0].pubkey,
            sourceStakePubKey: e.keys[1].pubkey,
            authorizedPubkey: e.keys[4].pubkey,
          }
        );
      }
      static decodeWithdraw(e) {
        this.checkProgramId(e.programId), this.checkKeyLength(e.keys, 5);
        let { lamports: t } = ce(ke.Withdraw, e.data),
          n = {
            stakePubkey: e.keys[0].pubkey,
            toPubkey: e.keys[1].pubkey,
            authorizedPubkey: e.keys[4].pubkey,
            lamports: t,
          };
        return e.keys.length > 5 && (n.custodianPubkey = e.keys[5].pubkey), n;
      }
      static decodeDeactivate(e) {
        return (
          this.checkProgramId(e.programId),
          this.checkKeyLength(e.keys, 3),
          ce(ke.Deactivate, e.data),
          { stakePubkey: e.keys[0].pubkey, authorizedPubkey: e.keys[2].pubkey }
        );
      }
      static checkProgramId(e) {
        if (!e.equals(Bn.programId))
          throw new Error("invalid instruction; programId is not StakeProgram");
      }
      static checkKeyLength(e, t) {
        if (e.length < t)
          throw new Error(
            `invalid instruction; found ${e.length} keys, expected at least ${t}`
          );
      }
    }),
      (ke = Object.freeze({
        Initialize: {
          index: 0,
          layout: f.struct([f.u32("instruction"), P0(), D0()]),
        },
        Authorize: {
          index: 1,
          layout: f.struct([
            f.u32("instruction"),
            re("newAuthorized"),
            f.u32("stakeAuthorizationType"),
          ]),
        },
        Delegate: { index: 2, layout: f.struct([f.u32("instruction")]) },
        Split: {
          index: 3,
          layout: f.struct([f.u32("instruction"), f.ns64("lamports")]),
        },
        Withdraw: {
          index: 4,
          layout: f.struct([f.u32("instruction"), f.ns64("lamports")]),
        },
        Deactivate: { index: 5, layout: f.struct([f.u32("instruction")]) },
        Merge: { index: 7, layout: f.struct([f.u32("instruction")]) },
        AuthorizeWithSeed: {
          index: 8,
          layout: f.struct([
            f.u32("instruction"),
            re("newAuthorized"),
            f.u32("stakeAuthorizationType"),
            fn("authoritySeed"),
            re("authorityOwner"),
          ]),
        },
      })),
      (Iy = Object.freeze({ Staker: { index: 0 }, Withdrawer: { index: 1 } })),
      (Bn = class {
        constructor() {}
        static initialize(e) {
          let { stakePubkey: t, authorized: n, lockup: s } = e,
            o = s || hn.default,
            i = ke.Initialize,
            a = se(i, {
              authorized: {
                staker: te(n.staker.toBuffer()),
                withdrawer: te(n.withdrawer.toBuffer()),
              },
              lockup: {
                unixTimestamp: o.unixTimestamp,
                epoch: o.epoch,
                custodian: te(o.custodian.toBuffer()),
              },
            }),
            c = {
              keys: [
                { pubkey: t, isSigner: !1, isWritable: !0 },
                { pubkey: Ln, isSigner: !1, isWritable: !1 },
              ],
              programId: this.programId,
              data: a,
            };
          return new fe(c);
        }
        static createAccountWithSeed(e) {
          let t = new ue();
          t.add(
            ve.createAccountWithSeed({
              fromPubkey: e.fromPubkey,
              newAccountPubkey: e.stakePubkey,
              basePubkey: e.basePubkey,
              seed: e.seed,
              lamports: e.lamports,
              space: this.space,
              programId: this.programId,
            })
          );
          let { stakePubkey: n, authorized: s, lockup: o } = e;
          return t.add(
            this.initialize({ stakePubkey: n, authorized: s, lockup: o })
          );
        }
        static createAccount(e) {
          let t = new ue();
          t.add(
            ve.createAccount({
              fromPubkey: e.fromPubkey,
              newAccountPubkey: e.stakePubkey,
              lamports: e.lamports,
              space: this.space,
              programId: this.programId,
            })
          );
          let { stakePubkey: n, authorized: s, lockup: o } = e;
          return t.add(
            this.initialize({ stakePubkey: n, authorized: s, lockup: o })
          );
        }
        static delegate(e) {
          let { stakePubkey: t, authorizedPubkey: n, votePubkey: s } = e,
            o = ke.Delegate,
            i = se(o);
          return new ue().add({
            keys: [
              { pubkey: t, isSigner: !1, isWritable: !0 },
              { pubkey: s, isSigner: !1, isWritable: !1 },
              { pubkey: ut, isSigner: !1, isWritable: !1 },
              { pubkey: _s, isSigner: !1, isWritable: !1 },
              { pubkey: Eu, isSigner: !1, isWritable: !1 },
              { pubkey: n, isSigner: !0, isWritable: !1 },
            ],
            programId: this.programId,
            data: i,
          });
        }
        static authorize(e) {
          let {
              stakePubkey: t,
              authorizedPubkey: n,
              newAuthorizedPubkey: s,
              stakeAuthorizationType: o,
              custodianPubkey: i,
            } = e,
            a = ke.Authorize,
            c = se(a, {
              newAuthorized: te(s.toBuffer()),
              stakeAuthorizationType: o.index,
            }),
            u = [
              { pubkey: t, isSigner: !1, isWritable: !0 },
              { pubkey: ut, isSigner: !1, isWritable: !0 },
              { pubkey: n, isSigner: !0, isWritable: !1 },
            ];
          return (
            i && u.push({ pubkey: i, isSigner: !0, isWritable: !1 }),
            new ue().add({ keys: u, programId: this.programId, data: c })
          );
        }
        static authorizeWithSeed(e) {
          let {
              stakePubkey: t,
              authorityBase: n,
              authoritySeed: s,
              authorityOwner: o,
              newAuthorizedPubkey: i,
              stakeAuthorizationType: a,
              custodianPubkey: c,
            } = e,
            u = ke.AuthorizeWithSeed,
            l = se(u, {
              newAuthorized: te(i.toBuffer()),
              stakeAuthorizationType: a.index,
              authoritySeed: s,
              authorityOwner: te(o.toBuffer()),
            }),
            p = [
              { pubkey: t, isSigner: !1, isWritable: !0 },
              { pubkey: n, isSigner: !0, isWritable: !1 },
              { pubkey: ut, isSigner: !1, isWritable: !1 },
            ];
          return (
            c && p.push({ pubkey: c, isSigner: !0, isWritable: !1 }),
            new ue().add({ keys: p, programId: this.programId, data: l })
          );
        }
        static splitInstruction(e) {
          let {
              stakePubkey: t,
              authorizedPubkey: n,
              splitStakePubkey: s,
              lamports: o,
            } = e,
            i = ke.Split,
            a = se(i, { lamports: o });
          return new fe({
            keys: [
              { pubkey: t, isSigner: !1, isWritable: !0 },
              { pubkey: s, isSigner: !1, isWritable: !0 },
              { pubkey: n, isSigner: !0, isWritable: !1 },
            ],
            programId: this.programId,
            data: a,
          });
        }
        static split(e, t) {
          let n = new ue();
          return (
            n.add(
              ve.createAccount({
                fromPubkey: e.authorizedPubkey,
                newAccountPubkey: e.splitStakePubkey,
                lamports: t,
                space: this.space,
                programId: this.programId,
              })
            ),
            n.add(this.splitInstruction(e))
          );
        }
        static splitWithSeed(e, t) {
          let {
              stakePubkey: n,
              authorizedPubkey: s,
              splitStakePubkey: o,
              basePubkey: i,
              seed: a,
              lamports: c,
            } = e,
            u = new ue();
          return (
            u.add(
              ve.allocate({
                accountPubkey: o,
                basePubkey: i,
                seed: a,
                space: this.space,
                programId: this.programId,
              })
            ),
            t &&
              t > 0 &&
              u.add(
                ve.transfer({
                  fromPubkey: e.authorizedPubkey,
                  toPubkey: o,
                  lamports: t,
                })
              ),
            u.add(
              this.splitInstruction({
                stakePubkey: n,
                authorizedPubkey: s,
                splitStakePubkey: o,
                lamports: c,
              })
            )
          );
        }
        static merge(e) {
          let { stakePubkey: t, sourceStakePubKey: n, authorizedPubkey: s } = e,
            o = ke.Merge,
            i = se(o);
          return new ue().add({
            keys: [
              { pubkey: t, isSigner: !1, isWritable: !0 },
              { pubkey: n, isSigner: !1, isWritable: !0 },
              { pubkey: ut, isSigner: !1, isWritable: !1 },
              { pubkey: _s, isSigner: !1, isWritable: !1 },
              { pubkey: s, isSigner: !0, isWritable: !1 },
            ],
            programId: this.programId,
            data: i,
          });
        }
        static withdraw(e) {
          let {
              stakePubkey: t,
              authorizedPubkey: n,
              toPubkey: s,
              lamports: o,
              custodianPubkey: i,
            } = e,
            a = ke.Withdraw,
            c = se(a, { lamports: o }),
            u = [
              { pubkey: t, isSigner: !1, isWritable: !0 },
              { pubkey: s, isSigner: !1, isWritable: !0 },
              { pubkey: ut, isSigner: !1, isWritable: !1 },
              { pubkey: _s, isSigner: !1, isWritable: !1 },
              { pubkey: n, isSigner: !0, isWritable: !1 },
            ];
          return (
            i && u.push({ pubkey: i, isSigner: !0, isWritable: !1 }),
            new ue().add({ keys: u, programId: this.programId, data: c })
          );
        }
        static deactivate(e) {
          let { stakePubkey: t, authorizedPubkey: n } = e,
            s = ke.Deactivate,
            o = se(s);
          return new ue().add({
            keys: [
              { pubkey: t, isSigner: !1, isWritable: !0 },
              { pubkey: ut, isSigner: !1, isWritable: !1 },
              { pubkey: n, isSigner: !0, isWritable: !1 },
            ],
            programId: this.programId,
            data: o,
          });
        }
      });
    Bn.programId = new v("Stake11111111111111111111111111111111111111");
    Bn.space = 200;
    (ks = class {
      constructor(e, t, n, s) {
        (this.nodePubkey = void 0),
          (this.authorizedVoter = void 0),
          (this.authorizedWithdrawer = void 0),
          (this.commission = void 0),
          (this.nodePubkey = e),
          (this.authorizedVoter = t),
          (this.authorizedWithdrawer = n),
          (this.commission = s);
      }
    }),
      (ii = class {
        constructor() {}
        static decodeInstructionType(e) {
          this.checkProgramId(e.programId);
          let n = f.u32("instruction").decode(e.data),
            s;
          for (let [o, i] of Object.entries(lt))
            if (i.index == n) {
              s = o;
              break;
            }
          if (!s)
            throw new Error(
              "Instruction type incorrect; not a VoteInstruction"
            );
          return s;
        }
        static decodeInitializeAccount(e) {
          this.checkProgramId(e.programId), this.checkKeyLength(e.keys, 4);
          let { voteInit: t } = ce(lt.InitializeAccount, e.data);
          return {
            votePubkey: e.keys[0].pubkey,
            nodePubkey: e.keys[3].pubkey,
            voteInit: new ks(
              new v(t.nodePubkey),
              new v(t.authorizedVoter),
              new v(t.authorizedWithdrawer),
              t.commission
            ),
          };
        }
        static decodeAuthorize(e) {
          this.checkProgramId(e.programId), this.checkKeyLength(e.keys, 3);
          let { newAuthorized: t, voteAuthorizationType: n } = ce(
            lt.Authorize,
            e.data
          );
          return {
            votePubkey: e.keys[0].pubkey,
            authorizedPubkey: e.keys[2].pubkey,
            newAuthorizedPubkey: new v(t),
            voteAuthorizationType: { index: n },
          };
        }
        static decodeAuthorizeWithSeed(e) {
          this.checkProgramId(e.programId), this.checkKeyLength(e.keys, 3);
          let {
            voteAuthorizeWithSeedArgs: {
              currentAuthorityDerivedKeyOwnerPubkey: t,
              currentAuthorityDerivedKeySeed: n,
              newAuthorized: s,
              voteAuthorizationType: o,
            },
          } = ce(lt.AuthorizeWithSeed, e.data);
          return {
            currentAuthorityDerivedKeyBasePubkey: e.keys[2].pubkey,
            currentAuthorityDerivedKeyOwnerPubkey: new v(t),
            currentAuthorityDerivedKeySeed: n,
            newAuthorizedPubkey: new v(s),
            voteAuthorizationType: { index: o },
            votePubkey: e.keys[0].pubkey,
          };
        }
        static decodeWithdraw(e) {
          this.checkProgramId(e.programId), this.checkKeyLength(e.keys, 3);
          let { lamports: t } = ce(lt.Withdraw, e.data);
          return {
            votePubkey: e.keys[0].pubkey,
            authorizedWithdrawerPubkey: e.keys[2].pubkey,
            lamports: t,
            toPubkey: e.keys[1].pubkey,
          };
        }
        static checkProgramId(e) {
          if (!e.equals(Cn.programId))
            throw new Error(
              "invalid instruction; programId is not VoteProgram"
            );
        }
        static checkKeyLength(e, t) {
          if (e.length < t)
            throw new Error(
              `invalid instruction; found ${e.length} keys, expected at least ${t}`
            );
        }
      }),
      (lt = Object.freeze({
        InitializeAccount: {
          index: 0,
          layout: f.struct([f.u32("instruction"), U0()]),
        },
        Authorize: {
          index: 1,
          layout: f.struct([
            f.u32("instruction"),
            re("newAuthorized"),
            f.u32("voteAuthorizationType"),
          ]),
        },
        Withdraw: {
          index: 3,
          layout: f.struct([f.u32("instruction"), f.ns64("lamports")]),
        },
        UpdateValidatorIdentity: {
          index: 4,
          layout: f.struct([f.u32("instruction")]),
        },
        AuthorizeWithSeed: {
          index: 10,
          layout: f.struct([f.u32("instruction"), M0()]),
        },
      })),
      (Oy = Object.freeze({ Voter: { index: 0 }, Withdrawer: { index: 1 } })),
      (Cn = class r {
        constructor() {}
        static initializeAccount(e) {
          let { votePubkey: t, nodePubkey: n, voteInit: s } = e,
            o = lt.InitializeAccount,
            i = se(o, {
              voteInit: {
                nodePubkey: te(s.nodePubkey.toBuffer()),
                authorizedVoter: te(s.authorizedVoter.toBuffer()),
                authorizedWithdrawer: te(s.authorizedWithdrawer.toBuffer()),
                commission: s.commission,
              },
            }),
            a = {
              keys: [
                { pubkey: t, isSigner: !1, isWritable: !0 },
                { pubkey: Ln, isSigner: !1, isWritable: !1 },
                { pubkey: ut, isSigner: !1, isWritable: !1 },
                { pubkey: n, isSigner: !0, isWritable: !1 },
              ],
              programId: this.programId,
              data: i,
            };
          return new fe(a);
        }
        static createAccount(e) {
          let t = new ue();
          return (
            t.add(
              ve.createAccount({
                fromPubkey: e.fromPubkey,
                newAccountPubkey: e.votePubkey,
                lamports: e.lamports,
                space: this.space,
                programId: this.programId,
              })
            ),
            t.add(
              this.initializeAccount({
                votePubkey: e.votePubkey,
                nodePubkey: e.voteInit.nodePubkey,
                voteInit: e.voteInit,
              })
            )
          );
        }
        static authorize(e) {
          let {
              votePubkey: t,
              authorizedPubkey: n,
              newAuthorizedPubkey: s,
              voteAuthorizationType: o,
            } = e,
            i = lt.Authorize,
            a = se(i, {
              newAuthorized: te(s.toBuffer()),
              voteAuthorizationType: o.index,
            }),
            c = [
              { pubkey: t, isSigner: !1, isWritable: !0 },
              { pubkey: ut, isSigner: !1, isWritable: !1 },
              { pubkey: n, isSigner: !0, isWritable: !1 },
            ];
          return new ue().add({ keys: c, programId: this.programId, data: a });
        }
        static authorizeWithSeed(e) {
          let {
              currentAuthorityDerivedKeyBasePubkey: t,
              currentAuthorityDerivedKeyOwnerPubkey: n,
              currentAuthorityDerivedKeySeed: s,
              newAuthorizedPubkey: o,
              voteAuthorizationType: i,
              votePubkey: a,
            } = e,
            c = lt.AuthorizeWithSeed,
            u = se(c, {
              voteAuthorizeWithSeedArgs: {
                currentAuthorityDerivedKeyOwnerPubkey: te(n.toBuffer()),
                currentAuthorityDerivedKeySeed: s,
                newAuthorized: te(o.toBuffer()),
                voteAuthorizationType: i.index,
              },
            }),
            l = [
              { pubkey: a, isSigner: !1, isWritable: !0 },
              { pubkey: ut, isSigner: !1, isWritable: !1 },
              { pubkey: t, isSigner: !0, isWritable: !1 },
            ];
          return new ue().add({ keys: l, programId: this.programId, data: u });
        }
        static withdraw(e) {
          let {
              votePubkey: t,
              authorizedWithdrawerPubkey: n,
              lamports: s,
              toPubkey: o,
            } = e,
            i = lt.Withdraw,
            a = se(i, { lamports: s }),
            c = [
              { pubkey: t, isSigner: !1, isWritable: !0 },
              { pubkey: o, isSigner: !1, isWritable: !0 },
              { pubkey: n, isSigner: !0, isWritable: !1 },
            ];
          return new ue().add({ keys: c, programId: this.programId, data: a });
        }
        static safeWithdraw(e, t, n) {
          if (e.lamports > t - n)
            throw new Error(
              "Withdraw will leave vote account with insufficient funds."
            );
          return r.withdraw(e);
        }
        static updateValidatorIdentity(e) {
          let {
              votePubkey: t,
              authorizedWithdrawerPubkey: n,
              nodePubkey: s,
            } = e,
            o = lt.UpdateValidatorIdentity,
            i = se(o),
            a = [
              { pubkey: t, isSigner: !1, isWritable: !0 },
              { pubkey: s, isSigner: !0, isWritable: !1 },
              { pubkey: n, isSigner: !0, isWritable: !1 },
            ];
          return new ue().add({ keys: a, programId: this.programId, data: i });
        }
      });
    Cn.programId = new v("Vote111111111111111111111111111111111111111");
    Cn.space = 3762;
    (Su = new v("Va1idator1nfo111111111111111111111111111111")),
      (ky = I({
        name: x(),
        website: H(x()),
        details: H(x()),
        iconUrl: H(x()),
        keybaseUsername: H(x()),
      })),
      (ai = class r {
        constructor(e, t) {
          (this.key = void 0),
            (this.info = void 0),
            (this.key = e),
            (this.info = t);
        }
        static fromConfigData(e) {
          let t = [...e];
          if (We(t) !== 2) return null;
          let s = [];
          for (let o = 0; o < 2; o++) {
            let i = new v($e(t, 0, ht)),
              a = ft(t) === 1;
            s.push({ publicKey: i, isSigner: a });
          }
          if (s[0].publicKey.equals(Su) && s[1].isSigner) {
            let o = fn().decode($.Buffer.from(t)),
              i = JSON.parse(o);
            return mo(i, ky), new r(s[1].publicKey, i);
          }
          return null;
        }
      }),
      (Ny = new v("Vote111111111111111111111111111111111111111")),
      (xy = f.struct([
        re("nodePubkey"),
        re("authorizedWithdrawer"),
        f.u8("commission"),
        f.nu64(),
        f.seq(
          f.struct([f.nu64("slot"), f.u32("confirmationCount")]),
          f.offset(f.u32(), -8),
          "votes"
        ),
        f.u8("rootSlotValid"),
        f.nu64("rootSlot"),
        f.nu64(),
        f.seq(
          f.struct([f.nu64("epoch"), re("authorizedVoter")]),
          f.offset(f.u32(), -8),
          "authorizedVoters"
        ),
        f.struct(
          [
            f.seq(
              f.struct([
                re("authorizedPubkey"),
                f.nu64("epochOfLastAuthorizedSwitch"),
                f.nu64("targetEpoch"),
              ]),
              32,
              "buf"
            ),
            f.nu64("idx"),
            f.u8("isEmpty"),
          ],
          "priorVoters"
        ),
        f.nu64(),
        f.seq(
          f.struct([f.nu64("epoch"), f.nu64("credits"), f.nu64("prevCredits")]),
          f.offset(f.u32(), -8),
          "epochCredits"
        ),
        f.struct([f.nu64("slot"), f.nu64("timestamp")], "lastTimestamp"),
      ])),
      (ci = class r {
        constructor(e) {
          (this.nodePubkey = void 0),
            (this.authorizedWithdrawer = void 0),
            (this.commission = void 0),
            (this.rootSlot = void 0),
            (this.votes = void 0),
            (this.authorizedVoters = void 0),
            (this.priorVoters = void 0),
            (this.epochCredits = void 0),
            (this.lastTimestamp = void 0),
            (this.nodePubkey = e.nodePubkey),
            (this.authorizedWithdrawer = e.authorizedWithdrawer),
            (this.commission = e.commission),
            (this.rootSlot = e.rootSlot),
            (this.votes = e.votes),
            (this.authorizedVoters = e.authorizedVoters),
            (this.priorVoters = e.priorVoters),
            (this.epochCredits = e.epochCredits),
            (this.lastTimestamp = e.lastTimestamp);
        }
        static fromAccountData(e) {
          let n = xy.decode(te(e), 4),
            s = n.rootSlot;
          return (
            n.rootSlotValid || (s = null),
            new r({
              nodePubkey: new v(n.nodePubkey),
              authorizedWithdrawer: new v(n.authorizedWithdrawer),
              commission: n.commission,
              votes: n.votes,
              rootSlot: s,
              authorizedVoters: n.authorizedVoters.map(Ty),
              priorVoters: Ly(n.priorVoters),
              epochCredits: n.epochCredits,
              lastTimestamp: n.lastTimestamp,
            })
          );
        }
      });
    Qc = {
      http: {
        devnet: "http://api.devnet.solana.com",
        testnet: "http://api.testnet.solana.com",
        "mainnet-beta": "http://api.mainnet-beta.solana.com/",
      },
      https: {
        devnet: "https://api.devnet.solana.com",
        testnet: "https://api.testnet.solana.com",
        "mainnet-beta": "https://api.mainnet-beta.solana.com/",
      },
    };
    Cy = 1e9;
  });
export {
  Zs as a,
  Js as b,
  ha as c,
  ur as d,
  Vo as e,
  cr as f,
  ru as g,
  ht as h,
  v as i,
  Wo as j,
  B0 as k,
  Wt as l,
  Ns as m,
  fr as n,
  dr as o,
  lr as p,
  Vt as q,
  dn as r,
  pt as s,
  Tn as t,
  fi as u,
  It as v,
  fe as w,
  ue as x,
  $o as y,
  qo as z,
  ut as A,
  V0 as B,
  W0 as C,
  ys as D,
  Ln as E,
  $0 as F,
  q0 as G,
  G0 as H,
  _s as I,
  ln as J,
  j0 as K,
  F as L,
  Go as M,
  au as N,
  jo as O,
  Rs as P,
  Yo as Q,
  ge as R,
  ve as S,
  Xo as T,
  X0 as U,
  Zo as V,
  Es as W,
  hr as X,
  fu as Y,
  ni as Z,
  As as _,
  Ot as $,
  ri as aa,
  gr as ba,
  si as ca,
  dt as da,
  yr as ea,
  ws as fa,
  Is as ga,
  Eu as ha,
  Os as ia,
  hn as ja,
  oi as ka,
  ke as la,
  Iy as ma,
  Bn as na,
  ks as oa,
  ii as pa,
  Oy as qa,
  Cn as ra,
  Su as sa,
  ai as ta,
  Ny as ua,
  ci as va,
  vy as wa,
  By as xa,
  Cy as ya,
  Py as za,
  Dy as Aa,
};
