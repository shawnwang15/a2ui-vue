// ../node_modules/.pnpm/@preact+signals-core@1.15.0/node_modules/@preact/signals-core/dist/signals-core.module.js
var i = Symbol.for("preact-signals");
function t() {
  if (!(e > 1)) {
    var i2, t2 = false;
    !function() {
      var i3 = c;
      c = void 0;
      while (void 0 !== i3) {
        var t3 = i3.S;
        if (t3.v === i3.v) {
          for (var n3 = t3.t; void 0 !== n3; n3 = n3.x) if (n3.i === i3.i) n3.i = t3.i;
        }
        i3 = i3.o;
      }
    }();
    while (void 0 !== v) {
      var n2 = v;
      v = void 0;
      h++;
      while (void 0 !== n2) {
        var r2 = n2.u;
        n2.u = void 0;
        n2.f &= -3;
        if (!(8 & n2.f) && w(n2)) try {
          n2.c();
        } catch (n3) {
          if (!t2) {
            i2 = n3;
            t2 = true;
          }
        }
        n2 = r2;
      }
    }
    h = 0;
    e--;
    if (t2) throw i2;
  } else e--;
}
function n(i2) {
  if (e > 0) return i2();
  u = ++s;
  e++;
  try {
    return i2();
  } finally {
    t();
  }
}
var r;
var o = void 0;
function f(i2) {
  var t2 = o, n2 = r;
  o = void 0;
  r = void 0;
  try {
    return i2();
  } finally {
    o = t2;
    r = n2;
  }
}
var v = void 0;
var e = 0;
var h = 0;
var s = 0;
var u = 0;
var c = void 0;
var a = 0;
function d(i2) {
  if (void 0 !== o) {
    var t2 = i2.n;
    if (void 0 === t2 || t2.t !== o) {
      t2 = { i: 0, S: i2, p: o.s, n: void 0, t: o, e: void 0, x: void 0, r: t2 };
      if (void 0 !== o.s) o.s.n = t2;
      o.s = t2;
      i2.n = t2;
      if (32 & o.f) i2.S(t2);
      return t2;
    } else if (-1 === t2.i) {
      t2.i = 0;
      if (void 0 !== t2.n) {
        t2.n.p = t2.p;
        if (void 0 !== t2.p) t2.p.n = t2.n;
        t2.p = o.s;
        t2.n = void 0;
        o.s.n = t2;
        o.s = t2;
      }
      return t2;
    }
  }
}
function l(i2, t2) {
  this.v = i2;
  this.i = 0;
  this.n = void 0;
  this.t = void 0;
  this.l = 0;
  this.W = null == t2 ? void 0 : t2.watched;
  this.Z = null == t2 ? void 0 : t2.unwatched;
  this.name = null == t2 ? void 0 : t2.name;
}
l.prototype.brand = i;
l.prototype.h = function() {
  return true;
};
l.prototype.S = function(i2) {
  var t2 = this, n2 = this.t;
  if (n2 !== i2 && void 0 === i2.e) {
    i2.x = n2;
    this.t = i2;
    if (void 0 !== n2) n2.e = i2;
    else f(function() {
      var i3;
      null == (i3 = t2.W) || i3.call(t2);
    });
  }
};
l.prototype.U = function(i2) {
  var t2 = this;
  if (void 0 !== this.t) {
    var n2 = i2.e, r2 = i2.x;
    if (void 0 !== n2) {
      n2.x = r2;
      i2.e = void 0;
    }
    if (void 0 !== r2) {
      r2.e = n2;
      i2.x = void 0;
    }
    if (i2 === this.t) {
      this.t = r2;
      if (void 0 === r2) f(function() {
        var i3;
        null == (i3 = t2.Z) || i3.call(t2);
      });
    }
  }
};
l.prototype.subscribe = function(i2) {
  var t2 = this;
  return x(function() {
    var n2 = t2.value;
    f(function() {
      return i2(n2);
    });
  }, { name: "sub" });
};
l.prototype.valueOf = function() {
  return this.value;
};
l.prototype.toString = function() {
  return this.value + "";
};
l.prototype.toJSON = function() {
  return this.value;
};
l.prototype.peek = function() {
  var i2 = this;
  return f(function() {
    return i2.value;
  });
};
Object.defineProperty(l.prototype, "value", { get: function() {
  var i2 = d(this);
  if (void 0 !== i2) i2.i = this.i;
  return this.v;
}, set: function(i2) {
  if (i2 !== this.v) {
    if (h > 100) throw new Error("Cycle detected");
    !function(i3) {
      if (0 !== e && 0 === h) {
        if (i3.l !== u) {
          i3.l = u;
          c = { S: i3, v: i3.v, i: i3.i, o: c };
        }
      }
    }(this);
    this.v = i2;
    this.i++;
    a++;
    e++;
    try {
      for (var n2 = this.t; void 0 !== n2; n2 = n2.x) n2.t.N();
    } finally {
      t();
    }
  }
} });
function y(i2, t2) {
  return new l(i2, t2);
}
function w(i2) {
  for (var t2 = i2.s; void 0 !== t2; t2 = t2.n) if (t2.S.i !== t2.i || !t2.S.h() || t2.S.i !== t2.i) return true;
  return false;
}
function b(i2) {
  for (var t2 = i2.s; void 0 !== t2; t2 = t2.n) {
    var n2 = t2.S.n;
    if (void 0 !== n2) t2.r = n2;
    t2.S.n = t2;
    t2.i = -1;
    if (void 0 === t2.n) {
      i2.s = t2;
      break;
    }
  }
}
function _(i2) {
  var t2 = i2.s, n2 = void 0;
  while (void 0 !== t2) {
    var r2 = t2.p;
    if (-1 === t2.i) {
      t2.S.U(t2);
      if (void 0 !== r2) r2.n = t2.n;
      if (void 0 !== t2.n) t2.n.p = r2;
    } else n2 = t2;
    t2.S.n = t2.r;
    if (void 0 !== t2.r) t2.r = void 0;
    t2 = r2;
  }
  i2.s = n2;
}
function j(i2, t2) {
  l.call(this, void 0, t2);
  this.x = i2;
  this.s = void 0;
  this.g = a - 1;
  this.f = 4;
}
j.prototype = new l();
j.prototype.h = function() {
  this.f &= -3;
  if (1 & this.f) return false;
  if (32 == (36 & this.f)) return true;
  this.f &= -5;
  if (this.g === a) return true;
  this.g = a;
  this.f |= 1;
  if (this.i > 0 && !w(this)) {
    this.f &= -2;
    return true;
  }
  var i2 = o;
  try {
    b(this);
    o = this;
    var t2 = this.x();
    if (16 & this.f || this.v !== t2 || 0 === this.i) {
      this.v = t2;
      this.f &= -17;
      this.i++;
    }
  } catch (i3) {
    this.v = i3;
    this.f |= 16;
    this.i++;
  }
  o = i2;
  _(this);
  this.f &= -2;
  return true;
};
j.prototype.S = function(i2) {
  if (void 0 === this.t) {
    this.f |= 36;
    for (var t2 = this.s; void 0 !== t2; t2 = t2.n) t2.S.S(t2);
  }
  l.prototype.S.call(this, i2);
};
j.prototype.U = function(i2) {
  if (void 0 !== this.t) {
    l.prototype.U.call(this, i2);
    if (void 0 === this.t) {
      this.f &= -33;
      for (var t2 = this.s; void 0 !== t2; t2 = t2.n) t2.S.U(t2);
    }
  }
};
j.prototype.N = function() {
  if (!(2 & this.f)) {
    this.f |= 6;
    for (var i2 = this.t; void 0 !== i2; i2 = i2.x) i2.t.N();
  }
};
Object.defineProperty(j.prototype, "value", { get: function() {
  if (1 & this.f) throw new Error("Cycle detected");
  var i2 = d(this);
  this.h();
  if (void 0 !== i2) i2.i = this.i;
  if (16 & this.f) throw this.v;
  return this.v;
} });
function p(i2, t2) {
  return new j(i2, t2);
}
function O(i2) {
  var n2 = i2.j;
  i2.j = void 0;
  if ("function" == typeof n2) {
    e++;
    var r2 = o;
    o = void 0;
    try {
      n2();
    } catch (t2) {
      i2.x = void 0;
      i2.f &= -2;
      i2.f |= 8;
      m(i2);
      throw t2;
    } finally {
      o = r2;
      t();
    }
  }
}
function m(i2) {
  for (var t2 = i2.s; void 0 !== t2; t2 = t2.n) t2.S.U(t2);
  i2.s = void 0;
  O(i2);
}
function g(i2) {
  if (o !== this) throw new Error("Out-of-order effect");
  _(this);
  o = i2;
  this.f &= -2;
  try {
    if (8 & this.f) m(this);
  } finally {
    t();
  }
}
function S(i2, t2) {
  this.x = i2;
  this.j = void 0;
  this.s = void 0;
  this.u = void 0;
  this.f = 32;
  this.name = null == t2 ? void 0 : t2.name;
  if (r) r.push(this);
}
S.prototype.c = function() {
  var i2 = this.S();
  try {
    if (8 & this.f) return;
    if (void 0 === this.x) return;
    var t2 = this.x();
    if ("function" == typeof t2) this.j = t2;
  } finally {
    i2();
  }
};
S.prototype.S = function() {
  if (1 & this.f) throw new Error("Cycle detected");
  this.f |= 1;
  this.f &= -9;
  O(this);
  b(this);
  e++;
  var i2 = o;
  o = this;
  return g.bind(this, i2);
};
S.prototype.N = function() {
  if (!(2 & this.f)) {
    this.f |= 2;
    this.u = v;
    v = this;
  }
};
S.prototype.d = function() {
  this.x = void 0;
  this.f |= 8;
  if (!(1 & this.f)) m(this);
};
S.prototype.dispose = function() {
  this.d();
};
function x(i2, t2) {
  var n2 = new S(i2, t2);
  try {
    n2.c();
  } catch (i3) {
    n2.d();
    throw i3;
  }
  var r2 = n2.d.bind(n2);
  r2[Symbol.dispose] = r2;
  return r2;
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/reactivity/signals.js
var signalImpl;
var computedImpl;
var effectImpl;
var batchWriteImpl;
var isSignalImpl;
var getValueImpl;
var setValueImpl;
var peekValueImpl;
var _PRIVATE_DEFAULT_SIGNAL_IMPLEMENTATION = {
  signal: y,
  computed: p,
  effect: x,
  batchWrite: n,
  isSignal: (val) => typeof val === "function" || !!val && typeof val === "object" && ("value" in val || "peek" in val),
  getValue: (signal2) => {
    if (typeof signal2 === "function") {
      return signal2();
    }
    return signal2.value;
  },
  setValue: (signal2, value) => {
    if (typeof (signal2 == null ? void 0 : signal2.set) === "function") {
      signal2.set(value);
      return;
    }
    if (signal2 instanceof j || typeof signal2 === "function") {
      throw new TypeError("Cannot set value of a read-only computed signal.");
    }
    signal2.value = value;
  },
  peekValue: (signal2) => {
    if (typeof (signal2 == null ? void 0 : signal2.peek) === "function") {
      return signal2.peek();
    }
    if (typeof signal2 === "function") {
      return signal2();
    }
    if (signal2 && typeof signal2 === "object" && "value" in signal2) {
      return signal2.value;
    }
    return signal2;
  }
};
setSignalImplementation(_PRIVATE_DEFAULT_SIGNAL_IMPLEMENTATION);
function setSignalImplementation(impl) {
  signalImpl = impl.signal;
  computedImpl = impl.computed;
  effectImpl = impl.effect;
  batchWriteImpl = impl.batchWrite;
  isSignalImpl = impl.isSignal;
  getValueImpl = impl.getValue;
  setValueImpl = impl.setValue;
  peekValueImpl = impl.peekValue;
}
function signal(initialValue) {
  return signalImpl(initialValue);
}
function computed(computeFn) {
  return computedImpl(computeFn);
}
function effect(effectFn) {
  return effectImpl(effectFn);
}
function batchWrite(batchFn) {
  return batchWriteImpl(batchFn);
}
function isSignal(val) {
  return isSignalImpl(val);
}
function getValue(signal2) {
  return getValueImpl(signal2);
}
function setValue(signal2, value) {
  setValueImpl(signal2, value);
}
function peekValue(signal2) {
  return peekValueImpl(signal2);
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/resolution/resolved-binding.js
var ResolvedBinding = class {
  /**
   * Creates a new `ResolvedBinding` instance.
   *
   * @param value The resolved snapshot value.
   */
  constructor(value) {
    this.value = value;
  }
};
var WritableBinding = class extends ResolvedBinding {
  /**
   * Creates a new `WritableBinding` instance.
   *
   * @param value Current snapshot value.
   * @param set Setter callback to update the underlying model.
   * @param path Authored data path.
   */
  constructor(value, set, path) {
    super(value);
    this.set = set;
    this.path = path;
  }
};
function isWritable(binding) {
  return binding instanceof WritableBinding;
}
function sameBinding(a2, b2) {
  if (isWritable(a2) !== isWritable(b2)) {
    return false;
  }
  if (isWritable(a2) && isWritable(b2) && a2.path !== b2.path) {
    return false;
  }
  return valueEquals(a2.value, b2.value);
}
function valueEquals(a2, b2) {
  if (Object.is(a2, b2)) {
    return true;
  }
  if (Array.isArray(a2) && Array.isArray(b2)) {
    return a2.length === b2.length && a2.every((item, i2) => valueEquals(item, b2[i2]));
  }
  if (isPlainObject(a2) && isPlainObject(b2)) {
    const aKeys = Object.keys(a2);
    const bKeys = Object.keys(b2);
    return aKeys.length === bKeys.length && aKeys.every((key) => key in b2 && valueEquals(a2[key], b2[key]));
  }
  return false;
}
function isPlainObject(value) {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

export {
  _PRIVATE_DEFAULT_SIGNAL_IMPLEMENTATION,
  setSignalImplementation,
  signal,
  computed,
  effect,
  batchWrite,
  isSignal,
  getValue,
  setValue,
  peekValue,
  ResolvedBinding,
  WritableBinding,
  isWritable,
  sameBinding
};
//# sourceMappingURL=chunk-2XD6DNLQ.js.map
