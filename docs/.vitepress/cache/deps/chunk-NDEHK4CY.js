import {
  ResolvedBinding,
  WritableBinding,
  batchWrite,
  computed,
  effect,
  getValue,
  isSignal,
  peekValue,
  sameBinding,
  setValue,
  signal
} from "./chunk-2XD6DNLQ.js";
import {
  __export
} from "./chunk-G3PMV62Z.js";

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/errors.js
var A2uiError = class extends Error {
  /**
   * Initializes a new `A2uiError` instance.
   *
   * @param message Human-readable error description.
   * @param code Machine-readable error category code.
   * @param context Optional error context metadata (path, surfaceId, functionCallId).
   */
  constructor(message, code = "UNKNOWN_ERROR", context) {
    super(message);
    this.name = this.constructor.name;
    this.code = code;
    if ((context == null ? void 0 : context.path) !== void 0)
      this.path = context.path;
    if ((context == null ? void 0 : context.surfaceId) !== void 0)
      this.surfaceId = context.surfaceId;
    if ((context == null ? void 0 : context.functionCallId) !== void 0) {
      this.functionCallId = context.functionCallId;
    }
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }
  }
};
var A2uiValidationError = class extends A2uiError {
  /**
   * Initializes a new `A2uiValidationError` instance.
   *
   * @param message Error description detailing the validation failure.
   * @param details Additional error context or Zod validation issues.
   * @param code Optional error category code.
   * @param context Optional error context metadata.
   */
  constructor(message, details, code = "VALIDATION_ERROR", context) {
    super(message, code, context);
    this.details = details;
  }
};
var A2uiDataError = class extends A2uiError {
  /**
   * Initializes a new `A2uiDataError` instance.
   *
   * @param message Error description.
   * @param path Target data model path where the mutation failed.
   * @param surfaceId Optional target surface identifier.
   */
  constructor(message, path, surfaceId) {
    super(message, "DATA_ERROR", { path, surfaceId });
  }
};
var A2uiExpressionError = class extends A2uiError {
  /**
   * Initializes a new `A2uiExpressionError` instance.
   *
   * @param message Error description.
   * @param expression Evaluated expression string.
   * @param details Additional error details.
   * @param context Optional error context metadata.
   */
  constructor(message, expression, details, context) {
    super(message, "EXPRESSION_ERROR", context);
    this.expression = expression;
    this.details = details;
  }
};
var A2uiStateError = class extends A2uiError {
  /**
   * Initializes a new `A2uiStateError` instance.
   *
   * @param message Error description.
   * @param context Optional error context metadata.
   */
  constructor(message, context) {
    super(message, "STATE_ERROR", context);
  }
};
var A2uiCatalogError = class extends A2uiError {
  /**
   * Initializes a new `A2uiCatalogError` instance.
   *
   * @param message Human-readable error description.
   * @param code Machine-readable error category code. Defaults to `'CATALOG_ERROR'`.
   * @param context Optional error context metadata.
   */
  constructor(message, code = "CATALOG_ERROR", context) {
    super(message, code, context);
  }
};
var A2uiIntegrityError = class extends A2uiValidationError {
  /**
   * Initializes a new `A2uiIntegrityError` instance.
   *
   * @param message Error description.
   * @param details Additional error details.
   * @param code Error category code. Defaults to 'INTEGRITY_ERROR'.
   * @param context Optional error context metadata.
   */
  constructor(message, details, code = "INTEGRITY_ERROR", context) {
    super(message, details, code, context);
    this.name = "A2uiIntegrityError";
  }
};
var A2uiRecursionError = class extends A2uiValidationError {
  /**
   * Initializes a new `A2uiRecursionError` instance.
   *
   * @param message Error description.
   * @param details Additional error details.
   * @param code Error category code. Defaults to 'RECURSION_ERROR'.
   * @param context Optional error context metadata.
   */
  constructor(message, details, code = "RECURSION_ERROR", context) {
    super(message, details, code, context);
    this.name = "A2uiRecursionError";
  }
};
var RpcErrorCode;
(function(RpcErrorCode2) {
  RpcErrorCode2["INVALID_FUNCTION_CALL"] = "INVALID_FUNCTION_CALL";
  RpcErrorCode2["EXECUTION_ERROR"] = "EXECUTION_ERROR";
  RpcErrorCode2["UNKNOWN_FUNCTION"] = "UNKNOWN_FUNCTION";
  RpcErrorCode2["UNKNOWN_ERROR"] = "UNKNOWN_ERROR";
  RpcErrorCode2["TIMEOUT"] = "TIMEOUT";
  RpcErrorCode2["CANCELLED"] = "CANCELLED";
  RpcErrorCode2["DISPOSED"] = "DISPOSED";
  RpcErrorCode2["DUPLICATE"] = "DUPLICATE";
  RpcErrorCode2["NO_LISTENER"] = "NO_LISTENER";
  RpcErrorCode2["TOO_MANY_PENDING"] = "TOO_MANY_PENDING";
})(RpcErrorCode || (RpcErrorCode = {}));
var A2uiRpcError = class extends A2uiError {
  /**
   * Initializes a new `A2uiRpcError` instance.
   *
   * @param message Human-readable error description.
   * @param code Category code or string identifying the RPC error.
   * @param functionCallId Optional identifier of the failed function call.
   * @param details Optional structured error details.
   */
  constructor(message, code = RpcErrorCode.UNKNOWN_ERROR, functionCallId, details) {
    const resolvedCode = code || RpcErrorCode.UNKNOWN_ERROR;
    super(`[${resolvedCode}] ${message}`, resolvedCode);
    this.functionCallId = functionCallId;
    this.details = details;
    this.name = "A2uiRpcError";
    this.rawMessage = message;
  }
};

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/state/data-model.js
function isNumeric(value) {
  return /^(0|[1-9]\d*)$/.test(value);
}
var MAX_ARRAY_INDEX = 1e4;
var FORBIDDEN_KEYS = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
function cloneValue(val) {
  if (val === null || val === void 0 || typeof val !== "object") {
    return val;
  }
  if (Array.isArray(val)) {
    return val.map((item) => cloneValue(item));
  }
  const proto = Object.getPrototypeOf(val);
  if (proto === Object.prototype || proto === null) {
    const out = {};
    for (const [k, v] of Object.entries(val)) {
      Object.defineProperty(out, k, {
        value: cloneValue(v),
        enumerable: true,
        writable: true,
        configurable: true
      });
    }
    return out;
  }
  return val;
}
var DataModel = class {
  /**
   * Initializes a new `DataModel` instance.
   *
   * @param initialData Initial data for the model. Defaults to an empty object.
   */
  constructor(initialData = {}) {
    this.data = {};
    this.signals = /* @__PURE__ */ new Map();
    this.subscriptions = /* @__PURE__ */ new Set();
    this.data = cloneValue(initialData);
  }
  /**
   * Retrieves a Preact Signal for a specific data path.
   *
   * This provides a reactive way to access a value. If the value at the path
   * changes via `set()`, the signal will automatically be updated.
   *
   * @param path The JSON pointer path to create or retrieve a signal for.
   * @return A Preact Signal representing the value at the specified path.
   * @throws {A2uiDataError} If path is null, undefined, or contains forbidden
   *     segments (`__proto__`, `constructor`, `prototype`).
   */
  getSignal(path) {
    const normalizedPath = this.normalizePath(path);
    if (!this.signals.has(normalizedPath)) {
      this.signals.set(normalizedPath, signal(this.get(normalizedPath)));
    }
    return this.signals.get(normalizedPath);
  }
  /**
   * Updates the model at the specific path and notifies all relevant signals.
   * If path is '/' or empty, replaces the entire root.
   *
   * Note on `undefined` values:
   * - For objects: Setting a property to `undefined` removes the key from the
   * object.
   * - For arrays: Setting an index to `undefined` sets that index to
   * `undefined` but preserves the array length (sparse array).
   *
   * @param path The JSON pointer path to set value for.
   * @param value The value to set at the specified path.
   * @param preserveNull Whether to store `null` as a value instead of treating
   *     it like `undefined`. Pre-1.0 data models stored `null`; the v1.0
   *     protocol removes the entry.
   * @return This `DataModel` instance for chaining.
   * @throws {A2uiDataError} If path is null, undefined, invalid for
   *     arrays/primitives, exceeds max array bounds, or contains forbidden
   *     segments (`__proto__`, `constructor`, `prototype`).
   */
  set(path, value, preserveNull = false) {
    if (path === null || path === void 0) {
      throw new A2uiDataError("Path cannot be null or undefined.");
    }
    const segments = this.parsePath(path);
    if (segments.length === 0) {
      this.data = value === null || value === void 0 ? {} : cloneValue(value);
      this.notifyAllSignals();
      return this;
    }
    const removes = value === void 0 || !preserveNull && value === null;
    if (removes && this.get(path) === void 0) {
      return this;
    }
    if (this.data === void 0 || this.data === null) {
      const root = {};
      root[segments[0]] = segments.length === 1 ? cloneValue(value) : this.buildDetachedSubtree(path, segments.slice(1), value);
      this.data = root;
      this.notifySignals(path);
      return this;
    }
    if (typeof this.data !== "object") {
      throw new A2uiDataError(`Cannot set path '${path}': the data model root is a primitive value.`, path);
    }
    let current = this.data;
    for (let i = 0; i < segments.length - 1; i++) {
      const segment = segments[i];
      let nextVal;
      if (Array.isArray(current)) {
        const index = this.parseArrayIndex(path, segment);
        nextVal = current[index];
        if (nextVal === void 0 || nextVal === null) {
          current[index] = this.buildDetachedSubtree(path, segments.slice(i + 1), value);
          this.notifySignals(path);
          return this;
        }
      } else {
        nextVal = Object.prototype.hasOwnProperty.call(current, segment) ? current[segment] : void 0;
        if (nextVal === void 0 || nextVal === null) {
          current[segment] = this.buildDetachedSubtree(path, segments.slice(i + 1), value);
          this.notifySignals(path);
          return this;
        }
      }
      if (typeof nextVal !== "object") {
        throw new A2uiDataError(`Cannot set path '${path}': segment '${segment}' is a primitive value.`, path);
      }
      current = nextVal;
    }
    const lastSegment = segments[segments.length - 1];
    if (Array.isArray(current)) {
      const lastIndex = this.parseArrayIndex(path, lastSegment);
      if (removes) {
        if (lastIndex < current.length) {
          current[lastIndex] = void 0;
        }
      } else {
        current[lastIndex] = cloneValue(value);
      }
    } else if (removes) {
      delete current[lastSegment];
    } else {
      current[lastSegment] = cloneValue(value);
    }
    this.notifySignals(path);
    return this;
  }
  // Builds newly auto-vivified containers off `this.data` so a later bounds
  // error or clone failure throws without leaving partial mutations behind.
  buildDetachedSubtree(path, remainingSegments, value) {
    const root = isNumeric(remainingSegments[0]) ? [] : {};
    let current = root;
    for (let i = 0; i < remainingSegments.length - 1; i++) {
      const segment = remainingSegments[i];
      const child = isNumeric(remainingSegments[i + 1]) ? [] : {};
      if (Array.isArray(current)) {
        current[this.parseArrayIndex(path, segment)] = child;
      } else {
        current[segment] = child;
      }
      current = child;
    }
    const leafSegment = remainingSegments[remainingSegments.length - 1];
    if (Array.isArray(current)) {
      const leafIndex = this.parseArrayIndex(path, leafSegment);
      current[leafIndex] = cloneValue(value);
    } else {
      current[leafSegment] = cloneValue(value);
    }
    return root;
  }
  parseArrayIndex(path, segment) {
    if (!isNumeric(segment)) {
      throw new A2uiDataError(`Cannot use non-numeric segment '${segment}' on an array in path '${path}'.`, path);
    }
    const index = parseInt(segment, 10);
    if (index > MAX_ARRAY_INDEX) {
      throw new A2uiDataError(`Cannot set path '${path}': array index '${segment}' exceeds maximum supported index (${MAX_ARRAY_INDEX}).`, path);
    }
    return index;
  }
  /**
   * Deletes the value at the specified JSON pointer path.
   *
   * If `path` is `'/'` or empty, resets the root data model to an empty object.
   *
   * @param path The JSON pointer path to remove.
   * @return This `DataModel` instance for chaining.
   */
  delete(path) {
    return this.set(path, void 0);
  }
  /**
   * Resolves a relative path against a base context path.
   *
   * @param path The path to resolve.
   * @param contextPath The base path (optional).
   * @return The resolved absolute path.
   */
  static resolvePath(path, contextPath) {
    if (path.startsWith("/")) {
      return path;
    }
    if (contextPath) {
      const base = contextPath.endsWith("/") ? contextPath : `${contextPath}/`;
      return `${base}${path}`;
    }
    return `/${path}`;
  }
  /**
   * Retrieves data at a specific JSON pointer path.
   *
   * @template T The expected type of the returned value. Defaults to `any`.
   * @param path The JSON pointer path to read from.
   * @return The value at the specified path, or undefined if not found.
   * @throws {A2uiDataError} If path is null, undefined, or contains forbidden
   *     segments (`__proto__`, `constructor`, `prototype`).
   */
  get(path) {
    if (path === null || path === void 0) {
      throw new A2uiDataError("Path cannot be null or undefined.");
    }
    if (path === "/" || path === "") {
      return this.data;
    }
    const segments = this.parsePath(path);
    let current = this.data;
    for (const segment of segments) {
      if (current === void 0 || current === null || typeof current !== "object") {
        return void 0;
      }
      if (Array.isArray(current)) {
        if (!isNumeric(segment)) {
          return void 0;
        }
        const index = parseInt(segment, 10);
        if (index < 0 || index >= current.length) {
          return void 0;
        }
        current = current[index];
      } else {
        if (!Object.prototype.hasOwnProperty.call(current, segment)) {
          return void 0;
        }
        current = current[segment];
      }
    }
    return current;
  }
  /**
   * Checks whether a JSON pointer path physically exists in the data model.
   *
   * Differentiates between a path holding an explicit `null` value (`true`) and
   * a path that is absent from the object or array hierarchy (`false`).
   *
   * @param path Absolute JSON pointer path to check.
   * @return Whether every segment along `path` exists in the hierarchy.
   */
  hasPath(path) {
    if (path === null || path === void 0) {
      return false;
    }
    return this.get(path) !== void 0;
  }
  /**
   * Subscribes to changes at the specified data path.
   *
   * This is a backwards-compatible layer using Preact Signals internally. It
   * allows listeners to be notified whenever the value at the specified path
   * (or any of its ancestors/descendants) changes.
   *
   * @param path The JSON pointer path to observe.
   * @param onChange A callback fired whenever the value changes.
   * @return A `DataSubscription` containing the initial value and an
   *     `unsubscribe` method.
   * @throws {A2uiDataError} If path is null, undefined, or contains forbidden
   *     segments (`__proto__`, `constructor`, `prototype`).
   */
  subscribe(path, onChange) {
    const sig = this.getSignal(path);
    let isSync = true;
    let currentValue = peekValue(sig);
    const dispose = effect(() => {
      const val = getValue(sig);
      currentValue = val;
      if (!isSync) {
        onChange(val);
      }
    });
    isSync = false;
    this.subscriptions.add(dispose);
    return {
      get value() {
        return currentValue;
      },
      unsubscribe: () => {
        dispose();
        this.subscriptions.delete(dispose);
      }
    };
  }
  /**
   * Clears all internal subscriptions and active signals.
   */
  dispose() {
    for (const dispose of this.subscriptions) {
      dispose();
    }
    this.subscriptions.clear();
    this.signals.clear();
  }
  normalizePath(path) {
    const segments = path.split("/").filter((p) => p.length > 0);
    return segments.length === 0 ? "/" : `/${segments.join("/")}`;
  }
  parsePath(path) {
    return path.split("/").filter((p) => p.length > 0).map((rawSegment) => {
      const segment = rawSegment.replace(/~([01])/g, (_, g) => g === "1" ? "/" : "~");
      if (FORBIDDEN_KEYS.has(segment)) {
        throw new A2uiDataError(`Forbidden path segment '${segment}' in path '${path}'.`, path);
      }
      return segment;
    });
  }
  notifySignals(path) {
    const normalizedPath = this.normalizePath(path);
    batchWrite(() => {
      this.updateSignal(normalizedPath);
      let parentPath = normalizedPath;
      while (parentPath !== "/" && parentPath !== "") {
        parentPath = parentPath.substring(0, parentPath.lastIndexOf("/")) || "/";
        this.updateSignal(parentPath);
      }
      for (const subPath of this.signals.keys()) {
        if (this.isDescendant(subPath, normalizedPath)) {
          this.updateSignal(subPath);
        }
      }
    });
  }
  updateSignal(path) {
    const sig = this.signals.get(path);
    if (sig) {
      const val = this.get(path);
      if (Array.isArray(val)) {
        setValue(sig, val.slice());
      } else if (typeof val === "object" && val !== null) {
        setValue(sig, { ...val });
      } else {
        setValue(sig, val);
      }
    }
  }
  notifyAllSignals() {
    batchWrite(() => {
      for (const path of this.signals.keys()) {
        this.updateSignal(path);
      }
    });
  }
  isDescendant(childPath, parentPath) {
    if (parentPath === "/" || parentPath === "") {
      return childPath !== "/";
    }
    return childPath.startsWith(parentPath + "/");
  }
};

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/types/child-ref-helpers.js
function markChildRef(schema, ref) {
  schema._def.a2uiChildRef = ref;
  return schema;
}
function childRefKindOf(schema) {
  var _a2;
  return (_a2 = schema == null ? void 0 : schema._def) == null ? void 0 : _a2.a2uiChildRef;
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/common/uax31.js
var UAX31_IDENTIFIER = new RegExp("^[\\p{XID_Start}_][\\p{XID_Continue}]*$", "u");
function isValidUax31Identifier(name, allowLeadingAt = false) {
  if (!name)
    return false;
  const testName = allowLeadingAt && name.startsWith("@") ? name.slice(1) : name;
  return UAX31_IDENTIFIER.test(testName);
}
function assertUax31Identifier(name, context, allowLeadingAt = false) {
  if (!isValidUax31Identifier(name, allowLeadingAt)) {
    throw new A2uiCatalogError(`Invalid UAX #31 ${context}`);
  }
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/common/semver.js
var SEMVER_REGEX = /^[vV]?(0|[1-9]\d*)\.(0|[1-9]\d*)(?:\.(0|[1-9]\d*))?(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/;
function normalizeVersionString(version) {
  if (!version || typeof version !== "string") {
    return "";
  }
  const text = version.trim().replace(/^[vV]/, "");
  const dashIdx = text.indexOf("-");
  const plusIdx = text.indexOf("+");
  let splitIdx = text.length;
  if (dashIdx !== -1 && plusIdx !== -1) {
    splitIdx = Math.min(dashIdx, plusIdx);
  } else if (dashIdx !== -1) {
    splitIdx = dashIdx;
  } else if (plusIdx !== -1) {
    splitIdx = plusIdx;
  }
  const core = text.slice(0, splitIdx).replace(/_/g, ".");
  return `${core}${text.slice(splitIdx)}`;
}
function parseSemVer(versionStr) {
  if (!versionStr || typeof versionStr !== "string") {
    return null;
  }
  const match = versionStr.trim().match(SEMVER_REGEX);
  if (!match) {
    return null;
  }
  return {
    major: parseInt(match[1], 10),
    minor: parseInt(match[2], 10),
    patch: match[3] !== void 0 ? parseInt(match[3], 10) : 0,
    prerelease: match[4] ? match[4].split(".") : [],
    build: match[5] ? match[5].split(".") : []
  };
}
function toSemVer(v) {
  if (!v) {
    return null;
  }
  if (typeof v === "object") {
    const obj = v;
    if (typeof obj.major !== "number" || !Number.isInteger(obj.major) || obj.major < 0 || typeof obj.minor === "number" && (!Number.isInteger(obj.minor) || obj.minor < 0) || typeof obj.patch === "number" && (!Number.isInteger(obj.patch) || obj.patch < 0)) {
      return null;
    }
    return {
      major: obj.major,
      minor: typeof obj.minor === "number" ? obj.minor : 0,
      patch: typeof obj.patch === "number" ? obj.patch : 0,
      prerelease: Array.isArray(obj.prerelease) ? obj.prerelease : [],
      build: Array.isArray(obj.build) ? obj.build : []
    };
  }
  return parseSemVer(normalizeVersionString(v));
}
function toCanonicalVersion(version) {
  if (!version) {
    return null;
  }
  const parsed = toSemVer(version);
  if (!parsed) {
    return null;
  }
  if (parsed.patch === 0 && parsed.prerelease.length === 0 && parsed.build.length === 0) {
    return `${parsed.major}.${parsed.minor}`;
  }
  const pre = parsed.prerelease.length > 0 ? `-${parsed.prerelease.join(".")}` : "";
  const bld = parsed.build.length > 0 ? `+${parsed.build.join(".")}` : "";
  return `${parsed.major}.${parsed.minor}.${parsed.patch}${pre}${bld}`;
}
function comparePrereleaseId(idA, idB) {
  const isNumA = /^\d+$/.test(idA);
  const isNumB = /^\d+$/.test(idB);
  if (isNumA && isNumB) {
    if (idA.length !== idB.length) {
      return idA.length - idB.length;
    }
    if (idA < idB) {
      return -1;
    }
    if (idA > idB) {
      return 1;
    }
    return 0;
  }
  if (isNumA) {
    return -1;
  }
  if (isNumB) {
    return 1;
  }
  if (idA < idB) {
    return -1;
  }
  if (idA > idB) {
    return 1;
  }
  return 0;
}
function comparePrereleaseLists(preA, preB) {
  if (preA.length === 0 && preB.length === 0) {
    return 0;
  }
  if (preA.length === 0) {
    return 1;
  }
  if (preB.length === 0) {
    return -1;
  }
  const minLen = Math.min(preA.length, preB.length);
  for (let i = 0; i < minLen; i++) {
    const diff = comparePrereleaseId(preA[i], preB[i]);
    if (diff !== 0) {
      return diff;
    }
  }
  return preA.length - preB.length;
}
function compareSemVer(a, b) {
  const versionA = toSemVer(a);
  const versionB = toSemVer(b);
  if (!versionA && !versionB) {
    return 0;
  }
  if (!versionA) {
    return -1;
  }
  if (!versionB) {
    return 1;
  }
  if (versionA.major !== versionB.major) {
    return versionA.major - versionB.major;
  }
  if (versionA.minor !== versionB.minor) {
    return versionA.minor - versionB.minor;
  }
  if (versionA.patch !== versionB.patch) {
    return versionA.patch - versionB.patch;
  }
  return comparePrereleaseLists(versionA.prerelease, versionB.prerelease);
}
function isAtLeastVersion(version, minVersion) {
  if (!version) {
    return false;
  }
  const parsed = toSemVer(version);
  const minParsed = toSemVer(minVersion);
  if (!parsed || !minParsed) {
    return false;
  }
  return compareSemVer(parsed, minParsed) >= 0;
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/spec_versions.js
var SpecVersion;
(function(SpecVersion2) {
  SpecVersion2["V0_8"] = "v0.8";
  SpecVersion2["V0_9"] = "v0.9";
  SpecVersion2["V0_9_1"] = "v0.9.1";
  SpecVersion2["V1_0"] = "1.0";
})(SpecVersion || (SpecVersion = {}));

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/v1_0/schema/common-types.js
var common_types_exports = {};
__export(common_types_exports, {
  AccessibilityAttributesSchema: () => AccessibilityAttributesSchema,
  ActionSchema: () => ActionSchema,
  CallIdSchema: () => CallIdSchema,
  CheckRuleSchema: () => CheckRuleSchema,
  CheckableSchema: () => CheckableSchema,
  ChildListSchema: () => ChildListSchema,
  ChildSchema: () => ChildSchema,
  CommonSchemas: () => CommonSchemas,
  ComponentCommonSchema: () => ComponentCommonSchema,
  ComponentIdSchema: () => ComponentIdSchema,
  DataBindingSchema: () => DataBindingSchema,
  DynamicBooleanSchema: () => DynamicBooleanSchema,
  DynamicNumberSchema: () => DynamicNumberSchema,
  DynamicStringListSchema: () => DynamicStringListSchema,
  DynamicStringSchema: () => DynamicStringSchema,
  DynamicValueSchema: () => DynamicValueSchema,
  ExtensionsSchema: () => ExtensionsSchema,
  FunctionCallSchema: () => FunctionCallSchema,
  FunctionCommonSchema: () => FunctionCommonSchema,
  FunctionResponseSchema: () => FunctionResponseSchema,
  IndexSystemFunctionSchema: () => IndexSystemFunctionSchema,
  SurfaceSchema: () => SurfaceSchema
});

// ../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/external.js
var external_exports = {};
__export(external_exports, {
  BRAND: () => BRAND,
  DIRTY: () => DIRTY,
  EMPTY_PATH: () => EMPTY_PATH,
  INVALID: () => INVALID,
  NEVER: () => NEVER,
  OK: () => OK,
  ParseStatus: () => ParseStatus,
  Schema: () => ZodType,
  ZodAny: () => ZodAny,
  ZodArray: () => ZodArray,
  ZodBigInt: () => ZodBigInt,
  ZodBoolean: () => ZodBoolean,
  ZodBranded: () => ZodBranded,
  ZodCatch: () => ZodCatch,
  ZodDate: () => ZodDate,
  ZodDefault: () => ZodDefault,
  ZodDiscriminatedUnion: () => ZodDiscriminatedUnion,
  ZodEffects: () => ZodEffects,
  ZodEnum: () => ZodEnum,
  ZodError: () => ZodError,
  ZodFirstPartyTypeKind: () => ZodFirstPartyTypeKind,
  ZodFunction: () => ZodFunction,
  ZodIntersection: () => ZodIntersection,
  ZodIssueCode: () => ZodIssueCode,
  ZodLazy: () => ZodLazy,
  ZodLiteral: () => ZodLiteral,
  ZodMap: () => ZodMap,
  ZodNaN: () => ZodNaN,
  ZodNativeEnum: () => ZodNativeEnum,
  ZodNever: () => ZodNever,
  ZodNull: () => ZodNull,
  ZodNullable: () => ZodNullable,
  ZodNumber: () => ZodNumber,
  ZodObject: () => ZodObject,
  ZodOptional: () => ZodOptional,
  ZodParsedType: () => ZodParsedType,
  ZodPipeline: () => ZodPipeline,
  ZodPromise: () => ZodPromise,
  ZodReadonly: () => ZodReadonly,
  ZodRecord: () => ZodRecord,
  ZodSchema: () => ZodType,
  ZodSet: () => ZodSet,
  ZodString: () => ZodString,
  ZodSymbol: () => ZodSymbol,
  ZodTransformer: () => ZodEffects,
  ZodTuple: () => ZodTuple,
  ZodType: () => ZodType,
  ZodUndefined: () => ZodUndefined,
  ZodUnion: () => ZodUnion,
  ZodUnknown: () => ZodUnknown,
  ZodVoid: () => ZodVoid,
  addIssueToContext: () => addIssueToContext,
  any: () => anyType,
  array: () => arrayType,
  bigint: () => bigIntType,
  boolean: () => booleanType,
  coerce: () => coerce,
  custom: () => custom,
  date: () => dateType,
  datetimeRegex: () => datetimeRegex,
  defaultErrorMap: () => en_default,
  discriminatedUnion: () => discriminatedUnionType,
  effect: () => effectsType,
  enum: () => enumType,
  function: () => functionType,
  getErrorMap: () => getErrorMap,
  getParsedType: () => getParsedType,
  instanceof: () => instanceOfType,
  intersection: () => intersectionType,
  isAborted: () => isAborted,
  isAsync: () => isAsync,
  isDirty: () => isDirty,
  isValid: () => isValid,
  late: () => late,
  lazy: () => lazyType,
  literal: () => literalType,
  makeIssue: () => makeIssue,
  map: () => mapType,
  nan: () => nanType,
  nativeEnum: () => nativeEnumType,
  never: () => neverType,
  null: () => nullType,
  nullable: () => nullableType,
  number: () => numberType,
  object: () => objectType,
  objectUtil: () => objectUtil,
  oboolean: () => oboolean,
  onumber: () => onumber,
  optional: () => optionalType,
  ostring: () => ostring,
  pipeline: () => pipelineType,
  preprocess: () => preprocessType,
  promise: () => promiseType,
  quotelessJson: () => quotelessJson,
  record: () => recordType,
  set: () => setType,
  setErrorMap: () => setErrorMap,
  strictObject: () => strictObjectType,
  string: () => stringType,
  symbol: () => symbolType,
  transformer: () => effectsType,
  tuple: () => tupleType,
  undefined: () => undefinedType,
  union: () => unionType,
  unknown: () => unknownType,
  util: () => util,
  void: () => voidType
});

// ../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/helpers/util.js
var util;
(function(util2) {
  util2.assertEqual = (_) => {
  };
  function assertIs(_arg) {
  }
  util2.assertIs = assertIs;
  function assertNever(_x) {
    throw new Error();
  }
  util2.assertNever = assertNever;
  util2.arrayToEnum = (items) => {
    const obj = {};
    for (const item of items) {
      obj[item] = item;
    }
    return obj;
  };
  util2.getValidEnumValues = (obj) => {
    const validKeys = util2.objectKeys(obj).filter((k) => typeof obj[obj[k]] !== "number");
    const filtered = {};
    for (const k of validKeys) {
      filtered[k] = obj[k];
    }
    return util2.objectValues(filtered);
  };
  util2.objectValues = (obj) => {
    return util2.objectKeys(obj).map(function(e) {
      return obj[e];
    });
  };
  util2.objectKeys = typeof Object.keys === "function" ? (obj) => Object.keys(obj) : (object) => {
    const keys = [];
    for (const key in object) {
      if (Object.prototype.hasOwnProperty.call(object, key)) {
        keys.push(key);
      }
    }
    return keys;
  };
  util2.find = (arr, checker) => {
    for (const item of arr) {
      if (checker(item))
        return item;
    }
    return void 0;
  };
  util2.isInteger = typeof Number.isInteger === "function" ? (val) => Number.isInteger(val) : (val) => typeof val === "number" && Number.isFinite(val) && Math.floor(val) === val;
  function joinValues(array, separator = " | ") {
    return array.map((val) => typeof val === "string" ? `'${val}'` : val).join(separator);
  }
  util2.joinValues = joinValues;
  util2.jsonStringifyReplacer = (_, value) => {
    if (typeof value === "bigint") {
      return value.toString();
    }
    return value;
  };
})(util || (util = {}));
var objectUtil;
(function(objectUtil2) {
  objectUtil2.mergeShapes = (first2, second) => {
    return {
      ...first2,
      ...second
      // second overwrites first
    };
  };
})(objectUtil || (objectUtil = {}));
var ZodParsedType = util.arrayToEnum([
  "string",
  "nan",
  "number",
  "integer",
  "float",
  "boolean",
  "date",
  "bigint",
  "symbol",
  "function",
  "undefined",
  "null",
  "array",
  "object",
  "unknown",
  "promise",
  "void",
  "never",
  "map",
  "set"
]);
var getParsedType = (data) => {
  const t = typeof data;
  switch (t) {
    case "undefined":
      return ZodParsedType.undefined;
    case "string":
      return ZodParsedType.string;
    case "number":
      return Number.isNaN(data) ? ZodParsedType.nan : ZodParsedType.number;
    case "boolean":
      return ZodParsedType.boolean;
    case "function":
      return ZodParsedType.function;
    case "bigint":
      return ZodParsedType.bigint;
    case "symbol":
      return ZodParsedType.symbol;
    case "object":
      if (Array.isArray(data)) {
        return ZodParsedType.array;
      }
      if (data === null) {
        return ZodParsedType.null;
      }
      if (data.then && typeof data.then === "function" && data.catch && typeof data.catch === "function") {
        return ZodParsedType.promise;
      }
      if (typeof Map !== "undefined" && data instanceof Map) {
        return ZodParsedType.map;
      }
      if (typeof Set !== "undefined" && data instanceof Set) {
        return ZodParsedType.set;
      }
      if (typeof Date !== "undefined" && data instanceof Date) {
        return ZodParsedType.date;
      }
      return ZodParsedType.object;
    default:
      return ZodParsedType.unknown;
  }
};

// ../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/ZodError.js
var ZodIssueCode = util.arrayToEnum([
  "invalid_type",
  "invalid_literal",
  "custom",
  "invalid_union",
  "invalid_union_discriminator",
  "invalid_enum_value",
  "unrecognized_keys",
  "invalid_arguments",
  "invalid_return_type",
  "invalid_date",
  "invalid_string",
  "too_small",
  "too_big",
  "invalid_intersection_types",
  "not_multiple_of",
  "not_finite"
]);
var quotelessJson = (obj) => {
  const json = JSON.stringify(obj, null, 2);
  return json.replace(/"([^"]+)":/g, "$1:");
};
var ZodError = class _ZodError extends Error {
  get errors() {
    return this.issues;
  }
  constructor(issues) {
    super();
    this.issues = [];
    this.addIssue = (sub) => {
      this.issues = [...this.issues, sub];
    };
    this.addIssues = (subs = []) => {
      this.issues = [...this.issues, ...subs];
    };
    const actualProto = new.target.prototype;
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(this, actualProto);
    } else {
      this.__proto__ = actualProto;
    }
    this.name = "ZodError";
    this.issues = issues;
  }
  format(_mapper) {
    const mapper = _mapper || function(issue) {
      return issue.message;
    };
    const fieldErrors = { _errors: [] };
    const processError = (error) => {
      for (const issue of error.issues) {
        if (issue.code === "invalid_union") {
          issue.unionErrors.map(processError);
        } else if (issue.code === "invalid_return_type") {
          processError(issue.returnTypeError);
        } else if (issue.code === "invalid_arguments") {
          processError(issue.argumentsError);
        } else if (issue.path.length === 0) {
          fieldErrors._errors.push(mapper(issue));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < issue.path.length) {
            const el = issue.path[i];
            const terminal = i === issue.path.length - 1;
            if (!terminal) {
              curr[el] = curr[el] || { _errors: [] };
            } else {
              curr[el] = curr[el] || { _errors: [] };
              curr[el]._errors.push(mapper(issue));
            }
            curr = curr[el];
            i++;
          }
        }
      }
    };
    processError(this);
    return fieldErrors;
  }
  static assert(value) {
    if (!(value instanceof _ZodError)) {
      throw new Error(`Not a ZodError: ${value}`);
    }
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, util.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(mapper = (issue) => issue.message) {
    const fieldErrors = {};
    const formErrors = [];
    for (const sub of this.issues) {
      if (sub.path.length > 0) {
        const firstEl = sub.path[0];
        fieldErrors[firstEl] = fieldErrors[firstEl] || [];
        fieldErrors[firstEl].push(mapper(sub));
      } else {
        formErrors.push(mapper(sub));
      }
    }
    return { formErrors, fieldErrors };
  }
  get formErrors() {
    return this.flatten();
  }
};
ZodError.create = (issues) => {
  const error = new ZodError(issues);
  return error;
};

// ../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/locales/en.js
var errorMap = (issue, _ctx) => {
  let message;
  switch (issue.code) {
    case ZodIssueCode.invalid_type:
      if (issue.received === ZodParsedType.undefined) {
        message = "Required";
      } else {
        message = `Expected ${issue.expected}, received ${issue.received}`;
      }
      break;
    case ZodIssueCode.invalid_literal:
      message = `Invalid literal value, expected ${JSON.stringify(issue.expected, util.jsonStringifyReplacer)}`;
      break;
    case ZodIssueCode.unrecognized_keys:
      message = `Unrecognized key(s) in object: ${util.joinValues(issue.keys, ", ")}`;
      break;
    case ZodIssueCode.invalid_union:
      message = `Invalid input`;
      break;
    case ZodIssueCode.invalid_union_discriminator:
      message = `Invalid discriminator value. Expected ${util.joinValues(issue.options)}`;
      break;
    case ZodIssueCode.invalid_enum_value:
      message = `Invalid enum value. Expected ${util.joinValues(issue.options)}, received '${issue.received}'`;
      break;
    case ZodIssueCode.invalid_arguments:
      message = `Invalid function arguments`;
      break;
    case ZodIssueCode.invalid_return_type:
      message = `Invalid function return type`;
      break;
    case ZodIssueCode.invalid_date:
      message = `Invalid date`;
      break;
    case ZodIssueCode.invalid_string:
      if (typeof issue.validation === "object") {
        if ("includes" in issue.validation) {
          message = `Invalid input: must include "${issue.validation.includes}"`;
          if (typeof issue.validation.position === "number") {
            message = `${message} at one or more positions greater than or equal to ${issue.validation.position}`;
          }
        } else if ("startsWith" in issue.validation) {
          message = `Invalid input: must start with "${issue.validation.startsWith}"`;
        } else if ("endsWith" in issue.validation) {
          message = `Invalid input: must end with "${issue.validation.endsWith}"`;
        } else {
          util.assertNever(issue.validation);
        }
      } else if (issue.validation !== "regex") {
        message = `Invalid ${issue.validation}`;
      } else {
        message = "Invalid";
      }
      break;
    case ZodIssueCode.too_small:
      if (issue.type === "array")
        message = `Array must contain ${issue.exact ? "exactly" : issue.inclusive ? `at least` : `more than`} ${issue.minimum} element(s)`;
      else if (issue.type === "string")
        message = `String must contain ${issue.exact ? "exactly" : issue.inclusive ? `at least` : `over`} ${issue.minimum} character(s)`;
      else if (issue.type === "number")
        message = `Number must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${issue.minimum}`;
      else if (issue.type === "bigint")
        message = `Number must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${issue.minimum}`;
      else if (issue.type === "date")
        message = `Date must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${new Date(Number(issue.minimum))}`;
      else
        message = "Invalid input";
      break;
    case ZodIssueCode.too_big:
      if (issue.type === "array")
        message = `Array must contain ${issue.exact ? `exactly` : issue.inclusive ? `at most` : `less than`} ${issue.maximum} element(s)`;
      else if (issue.type === "string")
        message = `String must contain ${issue.exact ? `exactly` : issue.inclusive ? `at most` : `under`} ${issue.maximum} character(s)`;
      else if (issue.type === "number")
        message = `Number must be ${issue.exact ? `exactly` : issue.inclusive ? `less than or equal to` : `less than`} ${issue.maximum}`;
      else if (issue.type === "bigint")
        message = `BigInt must be ${issue.exact ? `exactly` : issue.inclusive ? `less than or equal to` : `less than`} ${issue.maximum}`;
      else if (issue.type === "date")
        message = `Date must be ${issue.exact ? `exactly` : issue.inclusive ? `smaller than or equal to` : `smaller than`} ${new Date(Number(issue.maximum))}`;
      else
        message = "Invalid input";
      break;
    case ZodIssueCode.custom:
      message = `Invalid input`;
      break;
    case ZodIssueCode.invalid_intersection_types:
      message = `Intersection results could not be merged`;
      break;
    case ZodIssueCode.not_multiple_of:
      message = `Number must be a multiple of ${issue.multipleOf}`;
      break;
    case ZodIssueCode.not_finite:
      message = "Number must be finite";
      break;
    default:
      message = _ctx.defaultError;
      util.assertNever(issue);
  }
  return { message };
};
var en_default = errorMap;

// ../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/errors.js
var overrideErrorMap = en_default;
function setErrorMap(map) {
  overrideErrorMap = map;
}
function getErrorMap() {
  return overrideErrorMap;
}

// ../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/helpers/parseUtil.js
var makeIssue = (params) => {
  const { data, path, errorMaps, issueData } = params;
  const fullPath = [...path, ...issueData.path || []];
  const fullIssue = {
    ...issueData,
    path: fullPath
  };
  if (issueData.message !== void 0) {
    return {
      ...issueData,
      path: fullPath,
      message: issueData.message
    };
  }
  let errorMessage = "";
  const maps = errorMaps.filter((m) => !!m).slice().reverse();
  for (const map of maps) {
    errorMessage = map(fullIssue, { data, defaultError: errorMessage }).message;
  }
  return {
    ...issueData,
    path: fullPath,
    message: errorMessage
  };
};
var EMPTY_PATH = [];
function addIssueToContext(ctx, issueData) {
  const overrideMap = getErrorMap();
  const issue = makeIssue({
    issueData,
    data: ctx.data,
    path: ctx.path,
    errorMaps: [
      ctx.common.contextualErrorMap,
      // contextual error map is first priority
      ctx.schemaErrorMap,
      // then schema-bound map if available
      overrideMap,
      // then global override map
      overrideMap === en_default ? void 0 : en_default
      // then global default map
    ].filter((x) => !!x)
  });
  ctx.common.issues.push(issue);
}
var ParseStatus = class _ParseStatus {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    if (this.value === "valid")
      this.value = "dirty";
  }
  abort() {
    if (this.value !== "aborted")
      this.value = "aborted";
  }
  static mergeArray(status, results) {
    const arrayValue = [];
    for (const s of results) {
      if (s.status === "aborted")
        return INVALID;
      if (s.status === "dirty")
        status.dirty();
      arrayValue.push(s.value);
    }
    return { status: status.value, value: arrayValue };
  }
  static async mergeObjectAsync(status, pairs) {
    const syncPairs = [];
    for (const pair of pairs) {
      const key = await pair.key;
      const value = await pair.value;
      syncPairs.push({
        key,
        value
      });
    }
    return _ParseStatus.mergeObjectSync(status, syncPairs);
  }
  static mergeObjectSync(status, pairs) {
    const finalObject = {};
    for (const pair of pairs) {
      const { key, value } = pair;
      if (key.status === "aborted")
        return INVALID;
      if (value.status === "aborted")
        return INVALID;
      if (key.status === "dirty")
        status.dirty();
      if (value.status === "dirty")
        status.dirty();
      if (key.value !== "__proto__" && (typeof value.value !== "undefined" || pair.alwaysSet)) {
        finalObject[key.value] = value.value;
      }
    }
    return { status: status.value, value: finalObject };
  }
};
var INVALID = Object.freeze({
  status: "aborted"
});
var DIRTY = (value) => ({ status: "dirty", value });
var OK = (value) => ({ status: "valid", value });
var isAborted = (x) => x.status === "aborted";
var isDirty = (x) => x.status === "dirty";
var isValid = (x) => x.status === "valid";
var isAsync = (x) => typeof Promise !== "undefined" && x instanceof Promise;

// ../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/helpers/errorUtil.js
var errorUtil;
(function(errorUtil2) {
  errorUtil2.errToObj = (message) => typeof message === "string" ? { message } : message || {};
  errorUtil2.toString = (message) => typeof message === "string" ? message : message == null ? void 0 : message.message;
})(errorUtil || (errorUtil = {}));

// ../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/types.js
var ParseInputLazyPath = class {
  constructor(parent, value, path, key) {
    this._cachedPath = [];
    this.parent = parent;
    this.data = value;
    this._path = path;
    this._key = key;
  }
  get path() {
    if (!this._cachedPath.length) {
      if (Array.isArray(this._key)) {
        this._cachedPath.push(...this._path, ...this._key);
      } else {
        this._cachedPath.push(...this._path, this._key);
      }
    }
    return this._cachedPath;
  }
};
var handleResult = (ctx, result) => {
  if (isValid(result)) {
    return { success: true, data: result.value };
  } else {
    if (!ctx.common.issues.length) {
      throw new Error("Validation failed but no issues detected.");
    }
    return {
      success: false,
      get error() {
        if (this._error)
          return this._error;
        const error = new ZodError(ctx.common.issues);
        this._error = error;
        return this._error;
      }
    };
  }
};
function processCreateParams(params) {
  if (!params)
    return {};
  const { errorMap: errorMap2, invalid_type_error, required_error, description } = params;
  if (errorMap2 && (invalid_type_error || required_error)) {
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  }
  if (errorMap2)
    return { errorMap: errorMap2, description };
  const customMap = (iss, ctx) => {
    const { message } = params;
    if (iss.code === "invalid_enum_value") {
      return { message: message ?? ctx.defaultError };
    }
    if (typeof ctx.data === "undefined") {
      return { message: message ?? required_error ?? ctx.defaultError };
    }
    if (iss.code !== "invalid_type")
      return { message: ctx.defaultError };
    return { message: message ?? invalid_type_error ?? ctx.defaultError };
  };
  return { errorMap: customMap, description };
}
var ZodType = class {
  get description() {
    return this._def.description;
  }
  _getType(input) {
    return getParsedType(input.data);
  }
  _getOrReturnCtx(input, ctx) {
    return ctx || {
      common: input.parent.common,
      data: input.data,
      parsedType: getParsedType(input.data),
      schemaErrorMap: this._def.errorMap,
      path: input.path,
      parent: input.parent
    };
  }
  _processInputParams(input) {
    return {
      status: new ParseStatus(),
      ctx: {
        common: input.parent.common,
        data: input.data,
        parsedType: getParsedType(input.data),
        schemaErrorMap: this._def.errorMap,
        path: input.path,
        parent: input.parent
      }
    };
  }
  _parseSync(input) {
    const result = this._parse(input);
    if (isAsync(result)) {
      throw new Error("Synchronous parse encountered promise.");
    }
    return result;
  }
  _parseAsync(input) {
    const result = this._parse(input);
    return Promise.resolve(result);
  }
  parse(data, params) {
    const result = this.safeParse(data, params);
    if (result.success)
      return result.data;
    throw result.error;
  }
  safeParse(data, params) {
    const ctx = {
      common: {
        issues: [],
        async: (params == null ? void 0 : params.async) ?? false,
        contextualErrorMap: params == null ? void 0 : params.errorMap
      },
      path: (params == null ? void 0 : params.path) || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    const result = this._parseSync({ data, path: ctx.path, parent: ctx });
    return handleResult(ctx, result);
  }
  "~validate"(data) {
    var _a2, _b;
    const ctx = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    if (!this["~standard"].async) {
      try {
        const result = this._parseSync({ data, path: [], parent: ctx });
        return isValid(result) ? {
          value: result.value
        } : {
          issues: ctx.common.issues
        };
      } catch (err) {
        if ((_b = (_a2 = err == null ? void 0 : err.message) == null ? void 0 : _a2.toLowerCase()) == null ? void 0 : _b.includes("encountered")) {
          this["~standard"].async = true;
        }
        ctx.common = {
          issues: [],
          async: true
        };
      }
    }
    return this._parseAsync({ data, path: [], parent: ctx }).then((result) => isValid(result) ? {
      value: result.value
    } : {
      issues: ctx.common.issues
    });
  }
  async parseAsync(data, params) {
    const result = await this.safeParseAsync(data, params);
    if (result.success)
      return result.data;
    throw result.error;
  }
  async safeParseAsync(data, params) {
    const ctx = {
      common: {
        issues: [],
        contextualErrorMap: params == null ? void 0 : params.errorMap,
        async: true
      },
      path: (params == null ? void 0 : params.path) || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    const maybeAsyncResult = this._parse({ data, path: ctx.path, parent: ctx });
    const result = await (isAsync(maybeAsyncResult) ? maybeAsyncResult : Promise.resolve(maybeAsyncResult));
    return handleResult(ctx, result);
  }
  refine(check, message) {
    const getIssueProperties = (val) => {
      if (typeof message === "string" || typeof message === "undefined") {
        return { message };
      } else if (typeof message === "function") {
        return message(val);
      } else {
        return message;
      }
    };
    return this._refinement((val, ctx) => {
      const result = check(val);
      const setError = () => ctx.addIssue({
        code: ZodIssueCode.custom,
        ...getIssueProperties(val)
      });
      if (typeof Promise !== "undefined" && result instanceof Promise) {
        return result.then((data) => {
          if (!data) {
            setError();
            return false;
          } else {
            return true;
          }
        });
      }
      if (!result) {
        setError();
        return false;
      } else {
        return true;
      }
    });
  }
  refinement(check, refinementData) {
    return this._refinement((val, ctx) => {
      if (!check(val)) {
        ctx.addIssue(typeof refinementData === "function" ? refinementData(val, ctx) : refinementData);
        return false;
      } else {
        return true;
      }
    });
  }
  _refinement(refinement) {
    return new ZodEffects({
      schema: this,
      typeName: ZodFirstPartyTypeKind.ZodEffects,
      effect: { type: "refinement", refinement }
    });
  }
  superRefine(refinement) {
    return this._refinement(refinement);
  }
  constructor(def) {
    this.spa = this.safeParseAsync;
    this._def = def;
    this.parse = this.parse.bind(this);
    this.safeParse = this.safeParse.bind(this);
    this.parseAsync = this.parseAsync.bind(this);
    this.safeParseAsync = this.safeParseAsync.bind(this);
    this.spa = this.spa.bind(this);
    this.refine = this.refine.bind(this);
    this.refinement = this.refinement.bind(this);
    this.superRefine = this.superRefine.bind(this);
    this.optional = this.optional.bind(this);
    this.nullable = this.nullable.bind(this);
    this.nullish = this.nullish.bind(this);
    this.array = this.array.bind(this);
    this.promise = this.promise.bind(this);
    this.or = this.or.bind(this);
    this.and = this.and.bind(this);
    this.transform = this.transform.bind(this);
    this.brand = this.brand.bind(this);
    this.default = this.default.bind(this);
    this.catch = this.catch.bind(this);
    this.describe = this.describe.bind(this);
    this.pipe = this.pipe.bind(this);
    this.readonly = this.readonly.bind(this);
    this.isNullable = this.isNullable.bind(this);
    this.isOptional = this.isOptional.bind(this);
    this["~standard"] = {
      version: 1,
      vendor: "zod",
      validate: (data) => this["~validate"](data)
    };
  }
  optional() {
    return ZodOptional.create(this, this._def);
  }
  nullable() {
    return ZodNullable.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return ZodArray.create(this);
  }
  promise() {
    return ZodPromise.create(this, this._def);
  }
  or(option) {
    return ZodUnion.create([this, option], this._def);
  }
  and(incoming) {
    return ZodIntersection.create(this, incoming, this._def);
  }
  transform(transform) {
    return new ZodEffects({
      ...processCreateParams(this._def),
      schema: this,
      typeName: ZodFirstPartyTypeKind.ZodEffects,
      effect: { type: "transform", transform }
    });
  }
  default(def) {
    const defaultValueFunc = typeof def === "function" ? def : () => def;
    return new ZodDefault({
      ...processCreateParams(this._def),
      innerType: this,
      defaultValue: defaultValueFunc,
      typeName: ZodFirstPartyTypeKind.ZodDefault
    });
  }
  brand() {
    return new ZodBranded({
      typeName: ZodFirstPartyTypeKind.ZodBranded,
      type: this,
      ...processCreateParams(this._def)
    });
  }
  catch(def) {
    const catchValueFunc = typeof def === "function" ? def : () => def;
    return new ZodCatch({
      ...processCreateParams(this._def),
      innerType: this,
      catchValue: catchValueFunc,
      typeName: ZodFirstPartyTypeKind.ZodCatch
    });
  }
  describe(description) {
    const This = this.constructor;
    return new This({
      ...this._def,
      description
    });
  }
  pipe(target) {
    return ZodPipeline.create(this, target);
  }
  readonly() {
    return ZodReadonly.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
};
var cuidRegex = /^c[^\s-]{8,}$/i;
var cuid2Regex = /^[0-9a-z]+$/;
var ulidRegex = /^[0-9A-HJKMNP-TV-Z]{26}$/i;
var uuidRegex = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i;
var nanoidRegex = /^[a-z0-9_-]{21}$/i;
var jwtRegex = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/;
var durationRegex = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/;
var emailRegex = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
var _emojiRegex = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
var emojiRegex;
var ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv4CidrRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/;
var ipv6Regex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/;
var ipv6CidrRegex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64Regex = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/;
var base64urlRegex = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/;
var dateRegexSource = `((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))`;
var dateRegex = new RegExp(`^${dateRegexSource}$`);
function timeRegexSource(args) {
  let secondsRegexSource = `[0-5]\\d`;
  if (args.precision) {
    secondsRegexSource = `${secondsRegexSource}\\.\\d{${args.precision}}`;
  } else if (args.precision == null) {
    secondsRegexSource = `${secondsRegexSource}(\\.\\d+)?`;
  }
  const secondsQuantifier = args.precision ? "+" : "?";
  return `([01]\\d|2[0-3]):[0-5]\\d(:${secondsRegexSource})${secondsQuantifier}`;
}
function timeRegex(args) {
  return new RegExp(`^${timeRegexSource(args)}$`);
}
function datetimeRegex(args) {
  let regex = `${dateRegexSource}T${timeRegexSource(args)}`;
  const opts = [];
  opts.push(args.local ? `Z?` : `Z`);
  if (args.offset)
    opts.push(`([+-]\\d{2}:?\\d{2})`);
  regex = `${regex}(${opts.join("|")})`;
  return new RegExp(`^${regex}$`);
}
function isValidIP(ip, version) {
  if ((version === "v4" || !version) && ipv4Regex.test(ip)) {
    return true;
  }
  if ((version === "v6" || !version) && ipv6Regex.test(ip)) {
    return true;
  }
  return false;
}
function isValidJWT(jwt, alg) {
  if (!jwtRegex.test(jwt))
    return false;
  try {
    const [header] = jwt.split(".");
    if (!header)
      return false;
    const base64 = header.replace(/-/g, "+").replace(/_/g, "/").padEnd(header.length + (4 - header.length % 4) % 4, "=");
    const decoded = JSON.parse(atob(base64));
    if (typeof decoded !== "object" || decoded === null)
      return false;
    if ("typ" in decoded && (decoded == null ? void 0 : decoded.typ) !== "JWT")
      return false;
    if (!decoded.alg)
      return false;
    if (alg && decoded.alg !== alg)
      return false;
    return true;
  } catch {
    return false;
  }
}
function isValidCidr(ip, version) {
  if ((version === "v4" || !version) && ipv4CidrRegex.test(ip)) {
    return true;
  }
  if ((version === "v6" || !version) && ipv6CidrRegex.test(ip)) {
    return true;
  }
  return false;
}
var ZodString = class _ZodString extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = String(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.string) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.string,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    const status = new ParseStatus();
    let ctx = void 0;
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        if (input.data.length < check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            minimum: check.value,
            type: "string",
            inclusive: true,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        if (input.data.length > check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            maximum: check.value,
            type: "string",
            inclusive: true,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "length") {
        const tooBig = input.data.length > check.value;
        const tooSmall = input.data.length < check.value;
        if (tooBig || tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          if (tooBig) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_big,
              maximum: check.value,
              type: "string",
              inclusive: true,
              exact: true,
              message: check.message
            });
          } else if (tooSmall) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_small,
              minimum: check.value,
              type: "string",
              inclusive: true,
              exact: true,
              message: check.message
            });
          }
          status.dirty();
        }
      } else if (check.kind === "email") {
        if (!emailRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "email",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "emoji") {
        if (!emojiRegex) {
          emojiRegex = new RegExp(_emojiRegex, "u");
        }
        if (!emojiRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "emoji",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "uuid") {
        if (!uuidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "uuid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "nanoid") {
        if (!nanoidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "nanoid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cuid") {
        if (!cuidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cuid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cuid2") {
        if (!cuid2Regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cuid2",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "ulid") {
        if (!ulidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "ulid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "url") {
        try {
          new URL(input.data);
        } catch {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "url",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "regex") {
        check.regex.lastIndex = 0;
        const testResult = check.regex.test(input.data);
        if (!testResult) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "regex",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "trim") {
        input.data = input.data.trim();
      } else if (check.kind === "includes") {
        if (!input.data.includes(check.value, check.position)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { includes: check.value, position: check.position },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "toLowerCase") {
        input.data = input.data.toLowerCase();
      } else if (check.kind === "toUpperCase") {
        input.data = input.data.toUpperCase();
      } else if (check.kind === "startsWith") {
        if (!input.data.startsWith(check.value)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { startsWith: check.value },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "endsWith") {
        if (!input.data.endsWith(check.value)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { endsWith: check.value },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "datetime") {
        const regex = datetimeRegex(check);
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "datetime",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "date") {
        const regex = dateRegex;
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "date",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "time") {
        const regex = timeRegex(check);
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "time",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "duration") {
        if (!durationRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "duration",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "ip") {
        if (!isValidIP(input.data, check.version)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "ip",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "jwt") {
        if (!isValidJWT(input.data, check.alg)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "jwt",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cidr") {
        if (!isValidCidr(input.data, check.version)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cidr",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "base64") {
        if (!base64Regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "base64",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "base64url") {
        if (!base64urlRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "base64url",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  _regex(regex, validation, message) {
    return this.refinement((data) => regex.test(data), {
      validation,
      code: ZodIssueCode.invalid_string,
      ...errorUtil.errToObj(message)
    });
  }
  _addCheck(check) {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  email(message) {
    return this._addCheck({ kind: "email", ...errorUtil.errToObj(message) });
  }
  url(message) {
    return this._addCheck({ kind: "url", ...errorUtil.errToObj(message) });
  }
  emoji(message) {
    return this._addCheck({ kind: "emoji", ...errorUtil.errToObj(message) });
  }
  uuid(message) {
    return this._addCheck({ kind: "uuid", ...errorUtil.errToObj(message) });
  }
  nanoid(message) {
    return this._addCheck({ kind: "nanoid", ...errorUtil.errToObj(message) });
  }
  cuid(message) {
    return this._addCheck({ kind: "cuid", ...errorUtil.errToObj(message) });
  }
  cuid2(message) {
    return this._addCheck({ kind: "cuid2", ...errorUtil.errToObj(message) });
  }
  ulid(message) {
    return this._addCheck({ kind: "ulid", ...errorUtil.errToObj(message) });
  }
  base64(message) {
    return this._addCheck({ kind: "base64", ...errorUtil.errToObj(message) });
  }
  base64url(message) {
    return this._addCheck({
      kind: "base64url",
      ...errorUtil.errToObj(message)
    });
  }
  jwt(options) {
    return this._addCheck({ kind: "jwt", ...errorUtil.errToObj(options) });
  }
  ip(options) {
    return this._addCheck({ kind: "ip", ...errorUtil.errToObj(options) });
  }
  cidr(options) {
    return this._addCheck({ kind: "cidr", ...errorUtil.errToObj(options) });
  }
  datetime(options) {
    if (typeof options === "string") {
      return this._addCheck({
        kind: "datetime",
        precision: null,
        offset: false,
        local: false,
        message: options
      });
    }
    return this._addCheck({
      kind: "datetime",
      precision: typeof (options == null ? void 0 : options.precision) === "undefined" ? null : options == null ? void 0 : options.precision,
      offset: (options == null ? void 0 : options.offset) ?? false,
      local: (options == null ? void 0 : options.local) ?? false,
      ...errorUtil.errToObj(options == null ? void 0 : options.message)
    });
  }
  date(message) {
    return this._addCheck({ kind: "date", message });
  }
  time(options) {
    if (typeof options === "string") {
      return this._addCheck({
        kind: "time",
        precision: null,
        message: options
      });
    }
    return this._addCheck({
      kind: "time",
      precision: typeof (options == null ? void 0 : options.precision) === "undefined" ? null : options == null ? void 0 : options.precision,
      ...errorUtil.errToObj(options == null ? void 0 : options.message)
    });
  }
  duration(message) {
    return this._addCheck({ kind: "duration", ...errorUtil.errToObj(message) });
  }
  regex(regex, message) {
    return this._addCheck({
      kind: "regex",
      regex,
      ...errorUtil.errToObj(message)
    });
  }
  includes(value, options) {
    return this._addCheck({
      kind: "includes",
      value,
      position: options == null ? void 0 : options.position,
      ...errorUtil.errToObj(options == null ? void 0 : options.message)
    });
  }
  startsWith(value, message) {
    return this._addCheck({
      kind: "startsWith",
      value,
      ...errorUtil.errToObj(message)
    });
  }
  endsWith(value, message) {
    return this._addCheck({
      kind: "endsWith",
      value,
      ...errorUtil.errToObj(message)
    });
  }
  min(minLength, message) {
    return this._addCheck({
      kind: "min",
      value: minLength,
      ...errorUtil.errToObj(message)
    });
  }
  max(maxLength, message) {
    return this._addCheck({
      kind: "max",
      value: maxLength,
      ...errorUtil.errToObj(message)
    });
  }
  length(len, message) {
    return this._addCheck({
      kind: "length",
      value: len,
      ...errorUtil.errToObj(message)
    });
  }
  /**
   * Equivalent to `.min(1)`
   */
  nonempty(message) {
    return this.min(1, errorUtil.errToObj(message));
  }
  trim() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "toUpperCase" }]
    });
  }
  get isDatetime() {
    return !!this._def.checks.find((ch) => ch.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((ch) => ch.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((ch) => ch.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((ch) => ch.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((ch) => ch.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((ch) => ch.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((ch) => ch.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((ch) => ch.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((ch) => ch.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((ch) => ch.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((ch) => ch.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((ch) => ch.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((ch) => ch.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((ch) => ch.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((ch) => ch.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((ch) => ch.kind === "base64url");
  }
  get minLength() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxLength() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
};
ZodString.create = (params) => {
  return new ZodString({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodString,
    coerce: (params == null ? void 0 : params.coerce) ?? false,
    ...processCreateParams(params)
  });
};
function floatSafeRemainder(val, step) {
  const valDecCount = (val.toString().split(".")[1] || "").length;
  const stepDecCount = (step.toString().split(".")[1] || "").length;
  const decCount = valDecCount > stepDecCount ? valDecCount : stepDecCount;
  const valInt = Number.parseInt(val.toFixed(decCount).replace(".", ""));
  const stepInt = Number.parseInt(step.toFixed(decCount).replace(".", ""));
  return valInt % stepInt / 10 ** decCount;
}
var ZodNumber = class _ZodNumber extends ZodType {
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
    this.step = this.multipleOf;
  }
  _parse(input) {
    if (this._def.coerce) {
      input.data = Number(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.number) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.number,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    let ctx = void 0;
    const status = new ParseStatus();
    for (const check of this._def.checks) {
      if (check.kind === "int") {
        if (!util.isInteger(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: "integer",
            received: "float",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "min") {
        const tooSmall = check.inclusive ? input.data < check.value : input.data <= check.value;
        if (tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            minimum: check.value,
            type: "number",
            inclusive: check.inclusive,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        const tooBig = check.inclusive ? input.data > check.value : input.data >= check.value;
        if (tooBig) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            maximum: check.value,
            type: "number",
            inclusive: check.inclusive,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "multipleOf") {
        if (floatSafeRemainder(input.data, check.value) !== 0) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_multiple_of,
            multipleOf: check.value,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "finite") {
        if (!Number.isFinite(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_finite,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  gte(value, message) {
    return this.setLimit("min", value, true, errorUtil.toString(message));
  }
  gt(value, message) {
    return this.setLimit("min", value, false, errorUtil.toString(message));
  }
  lte(value, message) {
    return this.setLimit("max", value, true, errorUtil.toString(message));
  }
  lt(value, message) {
    return this.setLimit("max", value, false, errorUtil.toString(message));
  }
  setLimit(kind, value, inclusive, message) {
    return new _ZodNumber({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind,
          value,
          inclusive,
          message: errorUtil.toString(message)
        }
      ]
    });
  }
  _addCheck(check) {
    return new _ZodNumber({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  int(message) {
    return this._addCheck({
      kind: "int",
      message: errorUtil.toString(message)
    });
  }
  positive(message) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  negative(message) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  nonpositive(message) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  nonnegative(message) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  multipleOf(value, message) {
    return this._addCheck({
      kind: "multipleOf",
      value,
      message: errorUtil.toString(message)
    });
  }
  finite(message) {
    return this._addCheck({
      kind: "finite",
      message: errorUtil.toString(message)
    });
  }
  safe(message) {
    return this._addCheck({
      kind: "min",
      inclusive: true,
      value: Number.MIN_SAFE_INTEGER,
      message: errorUtil.toString(message)
    })._addCheck({
      kind: "max",
      inclusive: true,
      value: Number.MAX_SAFE_INTEGER,
      message: errorUtil.toString(message)
    });
  }
  get minValue() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxValue() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
  get isInt() {
    return !!this._def.checks.find((ch) => ch.kind === "int" || ch.kind === "multipleOf" && util.isInteger(ch.value));
  }
  get isFinite() {
    let max = null;
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "finite" || ch.kind === "int" || ch.kind === "multipleOf") {
        return true;
      } else if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      } else if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return Number.isFinite(min) && Number.isFinite(max);
  }
};
ZodNumber.create = (params) => {
  return new ZodNumber({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodNumber,
    coerce: (params == null ? void 0 : params.coerce) || false,
    ...processCreateParams(params)
  });
};
var ZodBigInt = class _ZodBigInt extends ZodType {
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
  }
  _parse(input) {
    if (this._def.coerce) {
      try {
        input.data = BigInt(input.data);
      } catch {
        return this._getInvalidInput(input);
      }
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.bigint) {
      return this._getInvalidInput(input);
    }
    let ctx = void 0;
    const status = new ParseStatus();
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        const tooSmall = check.inclusive ? input.data < check.value : input.data <= check.value;
        if (tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            type: "bigint",
            minimum: check.value,
            inclusive: check.inclusive,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        const tooBig = check.inclusive ? input.data > check.value : input.data >= check.value;
        if (tooBig) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            type: "bigint",
            maximum: check.value,
            inclusive: check.inclusive,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "multipleOf") {
        if (input.data % check.value !== BigInt(0)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_multiple_of,
            multipleOf: check.value,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  _getInvalidInput(input) {
    const ctx = this._getOrReturnCtx(input);
    addIssueToContext(ctx, {
      code: ZodIssueCode.invalid_type,
      expected: ZodParsedType.bigint,
      received: ctx.parsedType
    });
    return INVALID;
  }
  gte(value, message) {
    return this.setLimit("min", value, true, errorUtil.toString(message));
  }
  gt(value, message) {
    return this.setLimit("min", value, false, errorUtil.toString(message));
  }
  lte(value, message) {
    return this.setLimit("max", value, true, errorUtil.toString(message));
  }
  lt(value, message) {
    return this.setLimit("max", value, false, errorUtil.toString(message));
  }
  setLimit(kind, value, inclusive, message) {
    return new _ZodBigInt({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind,
          value,
          inclusive,
          message: errorUtil.toString(message)
        }
      ]
    });
  }
  _addCheck(check) {
    return new _ZodBigInt({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  positive(message) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  negative(message) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  nonpositive(message) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  nonnegative(message) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  multipleOf(value, message) {
    return this._addCheck({
      kind: "multipleOf",
      value,
      message: errorUtil.toString(message)
    });
  }
  get minValue() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxValue() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
};
ZodBigInt.create = (params) => {
  return new ZodBigInt({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodBigInt,
    coerce: (params == null ? void 0 : params.coerce) ?? false,
    ...processCreateParams(params)
  });
};
var ZodBoolean = class extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = Boolean(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.boolean) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.boolean,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodBoolean.create = (params) => {
  return new ZodBoolean({
    typeName: ZodFirstPartyTypeKind.ZodBoolean,
    coerce: (params == null ? void 0 : params.coerce) || false,
    ...processCreateParams(params)
  });
};
var ZodDate = class _ZodDate extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = new Date(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.date) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.date,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    if (Number.isNaN(input.data.getTime())) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_date
      });
      return INVALID;
    }
    const status = new ParseStatus();
    let ctx = void 0;
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        if (input.data.getTime() < check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            message: check.message,
            inclusive: true,
            exact: false,
            minimum: check.value,
            type: "date"
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        if (input.data.getTime() > check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            message: check.message,
            inclusive: true,
            exact: false,
            maximum: check.value,
            type: "date"
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return {
      status: status.value,
      value: new Date(input.data.getTime())
    };
  }
  _addCheck(check) {
    return new _ZodDate({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  min(minDate, message) {
    return this._addCheck({
      kind: "min",
      value: minDate.getTime(),
      message: errorUtil.toString(message)
    });
  }
  max(maxDate, message) {
    return this._addCheck({
      kind: "max",
      value: maxDate.getTime(),
      message: errorUtil.toString(message)
    });
  }
  get minDate() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min != null ? new Date(min) : null;
  }
  get maxDate() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max != null ? new Date(max) : null;
  }
};
ZodDate.create = (params) => {
  return new ZodDate({
    checks: [],
    coerce: (params == null ? void 0 : params.coerce) || false,
    typeName: ZodFirstPartyTypeKind.ZodDate,
    ...processCreateParams(params)
  });
};
var ZodSymbol = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.symbol) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.symbol,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodSymbol.create = (params) => {
  return new ZodSymbol({
    typeName: ZodFirstPartyTypeKind.ZodSymbol,
    ...processCreateParams(params)
  });
};
var ZodUndefined = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.undefined) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.undefined,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodUndefined.create = (params) => {
  return new ZodUndefined({
    typeName: ZodFirstPartyTypeKind.ZodUndefined,
    ...processCreateParams(params)
  });
};
var ZodNull = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.null) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.null,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodNull.create = (params) => {
  return new ZodNull({
    typeName: ZodFirstPartyTypeKind.ZodNull,
    ...processCreateParams(params)
  });
};
var ZodAny = class extends ZodType {
  constructor() {
    super(...arguments);
    this._any = true;
  }
  _parse(input) {
    return OK(input.data);
  }
};
ZodAny.create = (params) => {
  return new ZodAny({
    typeName: ZodFirstPartyTypeKind.ZodAny,
    ...processCreateParams(params)
  });
};
var ZodUnknown = class extends ZodType {
  constructor() {
    super(...arguments);
    this._unknown = true;
  }
  _parse(input) {
    return OK(input.data);
  }
};
ZodUnknown.create = (params) => {
  return new ZodUnknown({
    typeName: ZodFirstPartyTypeKind.ZodUnknown,
    ...processCreateParams(params)
  });
};
var ZodNever = class extends ZodType {
  _parse(input) {
    const ctx = this._getOrReturnCtx(input);
    addIssueToContext(ctx, {
      code: ZodIssueCode.invalid_type,
      expected: ZodParsedType.never,
      received: ctx.parsedType
    });
    return INVALID;
  }
};
ZodNever.create = (params) => {
  return new ZodNever({
    typeName: ZodFirstPartyTypeKind.ZodNever,
    ...processCreateParams(params)
  });
};
var ZodVoid = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.undefined) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.void,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodVoid.create = (params) => {
  return new ZodVoid({
    typeName: ZodFirstPartyTypeKind.ZodVoid,
    ...processCreateParams(params)
  });
};
var ZodArray = class _ZodArray extends ZodType {
  _parse(input) {
    const { ctx, status } = this._processInputParams(input);
    const def = this._def;
    if (ctx.parsedType !== ZodParsedType.array) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.array,
        received: ctx.parsedType
      });
      return INVALID;
    }
    if (def.exactLength !== null) {
      const tooBig = ctx.data.length > def.exactLength.value;
      const tooSmall = ctx.data.length < def.exactLength.value;
      if (tooBig || tooSmall) {
        addIssueToContext(ctx, {
          code: tooBig ? ZodIssueCode.too_big : ZodIssueCode.too_small,
          minimum: tooSmall ? def.exactLength.value : void 0,
          maximum: tooBig ? def.exactLength.value : void 0,
          type: "array",
          inclusive: true,
          exact: true,
          message: def.exactLength.message
        });
        status.dirty();
      }
    }
    if (def.minLength !== null) {
      if (ctx.data.length < def.minLength.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_small,
          minimum: def.minLength.value,
          type: "array",
          inclusive: true,
          exact: false,
          message: def.minLength.message
        });
        status.dirty();
      }
    }
    if (def.maxLength !== null) {
      if (ctx.data.length > def.maxLength.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_big,
          maximum: def.maxLength.value,
          type: "array",
          inclusive: true,
          exact: false,
          message: def.maxLength.message
        });
        status.dirty();
      }
    }
    if (ctx.common.async) {
      return Promise.all([...ctx.data].map((item, i) => {
        return def.type._parseAsync(new ParseInputLazyPath(ctx, item, ctx.path, i));
      })).then((result2) => {
        return ParseStatus.mergeArray(status, result2);
      });
    }
    const result = [...ctx.data].map((item, i) => {
      return def.type._parseSync(new ParseInputLazyPath(ctx, item, ctx.path, i));
    });
    return ParseStatus.mergeArray(status, result);
  }
  get element() {
    return this._def.type;
  }
  min(minLength, message) {
    return new _ZodArray({
      ...this._def,
      minLength: { value: minLength, message: errorUtil.toString(message) }
    });
  }
  max(maxLength, message) {
    return new _ZodArray({
      ...this._def,
      maxLength: { value: maxLength, message: errorUtil.toString(message) }
    });
  }
  length(len, message) {
    return new _ZodArray({
      ...this._def,
      exactLength: { value: len, message: errorUtil.toString(message) }
    });
  }
  nonempty(message) {
    return this.min(1, message);
  }
};
ZodArray.create = (schema, params) => {
  return new ZodArray({
    type: schema,
    minLength: null,
    maxLength: null,
    exactLength: null,
    typeName: ZodFirstPartyTypeKind.ZodArray,
    ...processCreateParams(params)
  });
};
function deepPartialify(schema) {
  if (schema instanceof ZodObject) {
    const newShape = {};
    for (const key in schema.shape) {
      const fieldSchema = schema.shape[key];
      newShape[key] = ZodOptional.create(deepPartialify(fieldSchema));
    }
    return new ZodObject({
      ...schema._def,
      shape: () => newShape
    });
  } else if (schema instanceof ZodArray) {
    return new ZodArray({
      ...schema._def,
      type: deepPartialify(schema.element)
    });
  } else if (schema instanceof ZodOptional) {
    return ZodOptional.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodNullable) {
    return ZodNullable.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodTuple) {
    return ZodTuple.create(schema.items.map((item) => deepPartialify(item)));
  } else {
    return schema;
  }
}
var ZodObject = class _ZodObject extends ZodType {
  constructor() {
    super(...arguments);
    this._cached = null;
    this.nonstrict = this.passthrough;
    this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const shape = this._def.shape();
    const keys = util.objectKeys(shape);
    this._cached = { shape, keys };
    return this._cached;
  }
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.object) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    const { status, ctx } = this._processInputParams(input);
    const { shape, keys: shapeKeys } = this._getCached();
    const extraKeys = [];
    if (!(this._def.catchall instanceof ZodNever && this._def.unknownKeys === "strip")) {
      for (const key in ctx.data) {
        if (!shapeKeys.includes(key)) {
          extraKeys.push(key);
        }
      }
    }
    const pairs = [];
    for (const key of shapeKeys) {
      const keyValidator = shape[key];
      const value = ctx.data[key];
      pairs.push({
        key: { status: "valid", value: key },
        value: keyValidator._parse(new ParseInputLazyPath(ctx, value, ctx.path, key)),
        alwaysSet: key in ctx.data
      });
    }
    if (this._def.catchall instanceof ZodNever) {
      const unknownKeys = this._def.unknownKeys;
      if (unknownKeys === "passthrough") {
        for (const key of extraKeys) {
          pairs.push({
            key: { status: "valid", value: key },
            value: { status: "valid", value: ctx.data[key] }
          });
        }
      } else if (unknownKeys === "strict") {
        if (extraKeys.length > 0) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.unrecognized_keys,
            keys: extraKeys
          });
          status.dirty();
        }
      } else if (unknownKeys === "strip") {
      } else {
        throw new Error(`Internal ZodObject error: invalid unknownKeys value.`);
      }
    } else {
      const catchall = this._def.catchall;
      for (const key of extraKeys) {
        const value = ctx.data[key];
        pairs.push({
          key: { status: "valid", value: key },
          value: catchall._parse(
            new ParseInputLazyPath(ctx, value, ctx.path, key)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: key in ctx.data
        });
      }
    }
    if (ctx.common.async) {
      return Promise.resolve().then(async () => {
        const syncPairs = [];
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          syncPairs.push({
            key,
            value,
            alwaysSet: pair.alwaysSet
          });
        }
        return syncPairs;
      }).then((syncPairs) => {
        return ParseStatus.mergeObjectSync(status, syncPairs);
      });
    } else {
      return ParseStatus.mergeObjectSync(status, pairs);
    }
  }
  get shape() {
    return this._def.shape();
  }
  strict(message) {
    errorUtil.errToObj;
    return new _ZodObject({
      ...this._def,
      unknownKeys: "strict",
      ...message !== void 0 ? {
        errorMap: (issue, ctx) => {
          var _a2, _b;
          const defaultError = ((_b = (_a2 = this._def).errorMap) == null ? void 0 : _b.call(_a2, issue, ctx).message) ?? ctx.defaultError;
          if (issue.code === "unrecognized_keys")
            return {
              message: errorUtil.errToObj(message).message ?? defaultError
            };
          return {
            message: defaultError
          };
        }
      } : {}
    });
  }
  strip() {
    return new _ZodObject({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new _ZodObject({
      ...this._def,
      unknownKeys: "passthrough"
    });
  }
  // const AugmentFactory =
  //   <Def extends ZodObjectDef>(def: Def) =>
  //   <Augmentation extends ZodRawShape>(
  //     augmentation: Augmentation
  //   ): ZodObject<
  //     extendShape<ReturnType<Def["shape"]>, Augmentation>,
  //     Def["unknownKeys"],
  //     Def["catchall"]
  //   > => {
  //     return new ZodObject({
  //       ...def,
  //       shape: () => ({
  //         ...def.shape(),
  //         ...augmentation,
  //       }),
  //     }) as any;
  //   };
  extend(augmentation) {
    return new _ZodObject({
      ...this._def,
      shape: () => ({
        ...this._def.shape(),
        ...augmentation
      })
    });
  }
  /**
   * Prior to zod@1.0.12 there was a bug in the
   * inferred type of merged objects. Please
   * upgrade if you are experiencing issues.
   */
  merge(merging) {
    const merged = new _ZodObject({
      unknownKeys: merging._def.unknownKeys,
      catchall: merging._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...merging._def.shape()
      }),
      typeName: ZodFirstPartyTypeKind.ZodObject
    });
    return merged;
  }
  // merge<
  //   Incoming extends AnyZodObject,
  //   Augmentation extends Incoming["shape"],
  //   NewOutput extends {
  //     [k in keyof Augmentation | keyof Output]: k extends keyof Augmentation
  //       ? Augmentation[k]["_output"]
  //       : k extends keyof Output
  //       ? Output[k]
  //       : never;
  //   },
  //   NewInput extends {
  //     [k in keyof Augmentation | keyof Input]: k extends keyof Augmentation
  //       ? Augmentation[k]["_input"]
  //       : k extends keyof Input
  //       ? Input[k]
  //       : never;
  //   }
  // >(
  //   merging: Incoming
  // ): ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"],
  //   NewOutput,
  //   NewInput
  // > {
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  setKey(key, schema) {
    return this.augment({ [key]: schema });
  }
  // merge<Incoming extends AnyZodObject>(
  //   merging: Incoming
  // ): //ZodObject<T & Incoming["_shape"], UnknownKeys, Catchall> = (merging) => {
  // ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"]
  // > {
  //   // const mergedShape = objectUtil.mergeShapes(
  //   //   this._def.shape(),
  //   //   merging._def.shape()
  //   // );
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  catchall(index) {
    return new _ZodObject({
      ...this._def,
      catchall: index
    });
  }
  pick(mask) {
    const shape = {};
    for (const key of util.objectKeys(mask)) {
      if (mask[key] && this.shape[key]) {
        shape[key] = this.shape[key];
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => shape
    });
  }
  omit(mask) {
    const shape = {};
    for (const key of util.objectKeys(this.shape)) {
      if (!mask[key]) {
        shape[key] = this.shape[key];
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => shape
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return deepPartialify(this);
  }
  partial(mask) {
    const newShape = {};
    for (const key of util.objectKeys(this.shape)) {
      const fieldSchema = this.shape[key];
      if (mask && !mask[key]) {
        newShape[key] = fieldSchema;
      } else {
        newShape[key] = fieldSchema.optional();
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => newShape
    });
  }
  required(mask) {
    const newShape = {};
    for (const key of util.objectKeys(this.shape)) {
      if (mask && !mask[key]) {
        newShape[key] = this.shape[key];
      } else {
        const fieldSchema = this.shape[key];
        let newField = fieldSchema;
        while (newField instanceof ZodOptional) {
          newField = newField._def.innerType;
        }
        newShape[key] = newField;
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => newShape
    });
  }
  keyof() {
    return createZodEnum(util.objectKeys(this.shape));
  }
};
ZodObject.create = (shape, params) => {
  return new ZodObject({
    shape: () => shape,
    unknownKeys: "strip",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
ZodObject.strictCreate = (shape, params) => {
  return new ZodObject({
    shape: () => shape,
    unknownKeys: "strict",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
ZodObject.lazycreate = (shape, params) => {
  return new ZodObject({
    shape,
    unknownKeys: "strip",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
var ZodUnion = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const options = this._def.options;
    function handleResults(results) {
      for (const result of results) {
        if (result.result.status === "valid") {
          return result.result;
        }
      }
      for (const result of results) {
        if (result.result.status === "dirty") {
          ctx.common.issues.push(...result.ctx.common.issues);
          return result.result;
        }
      }
      const unionErrors = results.map((result) => new ZodError(result.ctx.common.issues));
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union,
        unionErrors
      });
      return INVALID;
    }
    if (ctx.common.async) {
      return Promise.all(options.map(async (option) => {
        const childCtx = {
          ...ctx,
          common: {
            ...ctx.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await option._parseAsync({
            data: ctx.data,
            path: ctx.path,
            parent: childCtx
          }),
          ctx: childCtx
        };
      })).then(handleResults);
    } else {
      let dirty = void 0;
      const issues = [];
      for (const option of options) {
        const childCtx = {
          ...ctx,
          common: {
            ...ctx.common,
            issues: []
          },
          parent: null
        };
        const result = option._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: childCtx
        });
        if (result.status === "valid") {
          return result;
        } else if (result.status === "dirty" && !dirty) {
          dirty = { result, ctx: childCtx };
        }
        if (childCtx.common.issues.length) {
          issues.push(childCtx.common.issues);
        }
      }
      if (dirty) {
        ctx.common.issues.push(...dirty.ctx.common.issues);
        return dirty.result;
      }
      const unionErrors = issues.map((issues2) => new ZodError(issues2));
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union,
        unionErrors
      });
      return INVALID;
    }
  }
  get options() {
    return this._def.options;
  }
};
ZodUnion.create = (types, params) => {
  return new ZodUnion({
    options: types,
    typeName: ZodFirstPartyTypeKind.ZodUnion,
    ...processCreateParams(params)
  });
};
var getDiscriminator = (type) => {
  if (type instanceof ZodLazy) {
    return getDiscriminator(type.schema);
  } else if (type instanceof ZodEffects) {
    return getDiscriminator(type.innerType());
  } else if (type instanceof ZodLiteral) {
    return [type.value];
  } else if (type instanceof ZodEnum) {
    return type.options;
  } else if (type instanceof ZodNativeEnum) {
    return util.objectValues(type.enum);
  } else if (type instanceof ZodDefault) {
    return getDiscriminator(type._def.innerType);
  } else if (type instanceof ZodUndefined) {
    return [void 0];
  } else if (type instanceof ZodNull) {
    return [null];
  } else if (type instanceof ZodOptional) {
    return [void 0, ...getDiscriminator(type.unwrap())];
  } else if (type instanceof ZodNullable) {
    return [null, ...getDiscriminator(type.unwrap())];
  } else if (type instanceof ZodBranded) {
    return getDiscriminator(type.unwrap());
  } else if (type instanceof ZodReadonly) {
    return getDiscriminator(type.unwrap());
  } else if (type instanceof ZodCatch) {
    return getDiscriminator(type._def.innerType);
  } else {
    return [];
  }
};
var ZodDiscriminatedUnion = class _ZodDiscriminatedUnion extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.object) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const discriminator = this.discriminator;
    const discriminatorValue = ctx.data[discriminator];
    const option = this.optionsMap.get(discriminatorValue);
    if (!option) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union_discriminator,
        options: Array.from(this.optionsMap.keys()),
        path: [discriminator]
      });
      return INVALID;
    }
    if (ctx.common.async) {
      return option._parseAsync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
    } else {
      return option._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
    }
  }
  get discriminator() {
    return this._def.discriminator;
  }
  get options() {
    return this._def.options;
  }
  get optionsMap() {
    return this._def.optionsMap;
  }
  /**
   * The constructor of the discriminated union schema. Its behaviour is very similar to that of the normal z.union() constructor.
   * However, it only allows a union of objects, all of which need to share a discriminator property. This property must
   * have a different value for each object in the union.
   * @param discriminator the name of the discriminator property
   * @param types an array of object schemas
   * @param params
   */
  static create(discriminator, options, params) {
    const optionsMap = /* @__PURE__ */ new Map();
    for (const type of options) {
      const discriminatorValues = getDiscriminator(type.shape[discriminator]);
      if (!discriminatorValues.length) {
        throw new Error(`A discriminator value for key \`${discriminator}\` could not be extracted from all schema options`);
      }
      for (const value of discriminatorValues) {
        if (optionsMap.has(value)) {
          throw new Error(`Discriminator property ${String(discriminator)} has duplicate value ${String(value)}`);
        }
        optionsMap.set(value, type);
      }
    }
    return new _ZodDiscriminatedUnion({
      typeName: ZodFirstPartyTypeKind.ZodDiscriminatedUnion,
      discriminator,
      options,
      optionsMap,
      ...processCreateParams(params)
    });
  }
};
function mergeValues(a, b) {
  const aType = getParsedType(a);
  const bType = getParsedType(b);
  if (a === b) {
    return { valid: true, data: a };
  } else if (aType === ZodParsedType.object && bType === ZodParsedType.object) {
    const bKeys = util.objectKeys(b);
    const sharedKeys = util.objectKeys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    for (const key of sharedKeys) {
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  } else if (aType === ZodParsedType.array && bType === ZodParsedType.array) {
    if (a.length !== b.length) {
      return { valid: false };
    }
    const newArray = [];
    for (let index = 0; index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  } else if (aType === ZodParsedType.date && bType === ZodParsedType.date && +a === +b) {
    return { valid: true, data: a };
  } else {
    return { valid: false };
  }
}
var ZodIntersection = class extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    const handleParsed = (parsedLeft, parsedRight) => {
      if (isAborted(parsedLeft) || isAborted(parsedRight)) {
        return INVALID;
      }
      const merged = mergeValues(parsedLeft.value, parsedRight.value);
      if (!merged.valid) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.invalid_intersection_types
        });
        return INVALID;
      }
      if (isDirty(parsedLeft) || isDirty(parsedRight)) {
        status.dirty();
      }
      return { status: status.value, value: merged.data };
    };
    if (ctx.common.async) {
      return Promise.all([
        this._def.left._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        }),
        this._def.right._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        })
      ]).then(([left, right]) => handleParsed(left, right));
    } else {
      return handleParsed(this._def.left._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      }), this._def.right._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      }));
    }
  }
};
ZodIntersection.create = (left, right, params) => {
  return new ZodIntersection({
    left,
    right,
    typeName: ZodFirstPartyTypeKind.ZodIntersection,
    ...processCreateParams(params)
  });
};
var ZodTuple = class _ZodTuple extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.array) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.array,
        received: ctx.parsedType
      });
      return INVALID;
    }
    if (ctx.data.length < this._def.items.length) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.too_small,
        minimum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      });
      return INVALID;
    }
    const rest = this._def.rest;
    if (!rest && ctx.data.length > this._def.items.length) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.too_big,
        maximum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      });
      status.dirty();
    }
    const items = [...ctx.data].map((item, itemIndex) => {
      const schema = this._def.items[itemIndex] || this._def.rest;
      if (!schema)
        return null;
      return schema._parse(new ParseInputLazyPath(ctx, item, ctx.path, itemIndex));
    }).filter((x) => !!x);
    if (ctx.common.async) {
      return Promise.all(items).then((results) => {
        return ParseStatus.mergeArray(status, results);
      });
    } else {
      return ParseStatus.mergeArray(status, items);
    }
  }
  get items() {
    return this._def.items;
  }
  rest(rest) {
    return new _ZodTuple({
      ...this._def,
      rest
    });
  }
};
ZodTuple.create = (schemas, params) => {
  if (!Array.isArray(schemas)) {
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  }
  return new ZodTuple({
    items: schemas,
    typeName: ZodFirstPartyTypeKind.ZodTuple,
    rest: null,
    ...processCreateParams(params)
  });
};
var ZodRecord = class _ZodRecord extends ZodType {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.object) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const pairs = [];
    const keyType = this._def.keyType;
    const valueType = this._def.valueType;
    for (const key in ctx.data) {
      pairs.push({
        key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, key)),
        value: valueType._parse(new ParseInputLazyPath(ctx, ctx.data[key], ctx.path, key)),
        alwaysSet: key in ctx.data
      });
    }
    if (ctx.common.async) {
      return ParseStatus.mergeObjectAsync(status, pairs);
    } else {
      return ParseStatus.mergeObjectSync(status, pairs);
    }
  }
  get element() {
    return this._def.valueType;
  }
  static create(first2, second, third) {
    if (second instanceof ZodType) {
      return new _ZodRecord({
        keyType: first2,
        valueType: second,
        typeName: ZodFirstPartyTypeKind.ZodRecord,
        ...processCreateParams(third)
      });
    }
    return new _ZodRecord({
      keyType: ZodString.create(),
      valueType: first2,
      typeName: ZodFirstPartyTypeKind.ZodRecord,
      ...processCreateParams(second)
    });
  }
};
var ZodMap = class extends ZodType {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.map) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.map,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const keyType = this._def.keyType;
    const valueType = this._def.valueType;
    const pairs = [...ctx.data.entries()].map(([key, value], index) => {
      return {
        key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, [index, "key"])),
        value: valueType._parse(new ParseInputLazyPath(ctx, value, ctx.path, [index, "value"]))
      };
    });
    if (ctx.common.async) {
      const finalMap = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          if (key.status === "aborted" || value.status === "aborted") {
            return INVALID;
          }
          if (key.status === "dirty" || value.status === "dirty") {
            status.dirty();
          }
          finalMap.set(key.value, value.value);
        }
        return { status: status.value, value: finalMap };
      });
    } else {
      const finalMap = /* @__PURE__ */ new Map();
      for (const pair of pairs) {
        const key = pair.key;
        const value = pair.value;
        if (key.status === "aborted" || value.status === "aborted") {
          return INVALID;
        }
        if (key.status === "dirty" || value.status === "dirty") {
          status.dirty();
        }
        finalMap.set(key.value, value.value);
      }
      return { status: status.value, value: finalMap };
    }
  }
};
ZodMap.create = (keyType, valueType, params) => {
  return new ZodMap({
    valueType,
    keyType,
    typeName: ZodFirstPartyTypeKind.ZodMap,
    ...processCreateParams(params)
  });
};
var ZodSet = class _ZodSet extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.set) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.set,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const def = this._def;
    if (def.minSize !== null) {
      if (ctx.data.size < def.minSize.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_small,
          minimum: def.minSize.value,
          type: "set",
          inclusive: true,
          exact: false,
          message: def.minSize.message
        });
        status.dirty();
      }
    }
    if (def.maxSize !== null) {
      if (ctx.data.size > def.maxSize.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_big,
          maximum: def.maxSize.value,
          type: "set",
          inclusive: true,
          exact: false,
          message: def.maxSize.message
        });
        status.dirty();
      }
    }
    const valueType = this._def.valueType;
    function finalizeSet(elements2) {
      const parsedSet = /* @__PURE__ */ new Set();
      for (const element of elements2) {
        if (element.status === "aborted")
          return INVALID;
        if (element.status === "dirty")
          status.dirty();
        parsedSet.add(element.value);
      }
      return { status: status.value, value: parsedSet };
    }
    const elements = [...ctx.data.values()].map((item, i) => valueType._parse(new ParseInputLazyPath(ctx, item, ctx.path, i)));
    if (ctx.common.async) {
      return Promise.all(elements).then((elements2) => finalizeSet(elements2));
    } else {
      return finalizeSet(elements);
    }
  }
  min(minSize, message) {
    return new _ZodSet({
      ...this._def,
      minSize: { value: minSize, message: errorUtil.toString(message) }
    });
  }
  max(maxSize, message) {
    return new _ZodSet({
      ...this._def,
      maxSize: { value: maxSize, message: errorUtil.toString(message) }
    });
  }
  size(size, message) {
    return this.min(size, message).max(size, message);
  }
  nonempty(message) {
    return this.min(1, message);
  }
};
ZodSet.create = (valueType, params) => {
  return new ZodSet({
    valueType,
    minSize: null,
    maxSize: null,
    typeName: ZodFirstPartyTypeKind.ZodSet,
    ...processCreateParams(params)
  });
};
var ZodFunction = class _ZodFunction extends ZodType {
  constructor() {
    super(...arguments);
    this.validate = this.implement;
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.function) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.function,
        received: ctx.parsedType
      });
      return INVALID;
    }
    function makeArgsIssue(args, error) {
      return makeIssue({
        data: args,
        path: ctx.path,
        errorMaps: [ctx.common.contextualErrorMap, ctx.schemaErrorMap, getErrorMap(), en_default].filter((x) => !!x),
        issueData: {
          code: ZodIssueCode.invalid_arguments,
          argumentsError: error
        }
      });
    }
    function makeReturnsIssue(returns, error) {
      return makeIssue({
        data: returns,
        path: ctx.path,
        errorMaps: [ctx.common.contextualErrorMap, ctx.schemaErrorMap, getErrorMap(), en_default].filter((x) => !!x),
        issueData: {
          code: ZodIssueCode.invalid_return_type,
          returnTypeError: error
        }
      });
    }
    const params = { errorMap: ctx.common.contextualErrorMap };
    const fn = ctx.data;
    if (this._def.returns instanceof ZodPromise) {
      const me = this;
      return OK(async function(...args) {
        const error = new ZodError([]);
        const parsedArgs = await me._def.args.parseAsync(args, params).catch((e) => {
          error.addIssue(makeArgsIssue(args, e));
          throw error;
        });
        const result = await Reflect.apply(fn, this, parsedArgs);
        const parsedReturns = await me._def.returns._def.type.parseAsync(result, params).catch((e) => {
          error.addIssue(makeReturnsIssue(result, e));
          throw error;
        });
        return parsedReturns;
      });
    } else {
      const me = this;
      return OK(function(...args) {
        const parsedArgs = me._def.args.safeParse(args, params);
        if (!parsedArgs.success) {
          throw new ZodError([makeArgsIssue(args, parsedArgs.error)]);
        }
        const result = Reflect.apply(fn, this, parsedArgs.data);
        const parsedReturns = me._def.returns.safeParse(result, params);
        if (!parsedReturns.success) {
          throw new ZodError([makeReturnsIssue(result, parsedReturns.error)]);
        }
        return parsedReturns.data;
      });
    }
  }
  parameters() {
    return this._def.args;
  }
  returnType() {
    return this._def.returns;
  }
  args(...items) {
    return new _ZodFunction({
      ...this._def,
      args: ZodTuple.create(items).rest(ZodUnknown.create())
    });
  }
  returns(returnType) {
    return new _ZodFunction({
      ...this._def,
      returns: returnType
    });
  }
  implement(func) {
    const validatedFunc = this.parse(func);
    return validatedFunc;
  }
  strictImplement(func) {
    const validatedFunc = this.parse(func);
    return validatedFunc;
  }
  static create(args, returns, params) {
    return new _ZodFunction({
      args: args ? args : ZodTuple.create([]).rest(ZodUnknown.create()),
      returns: returns || ZodUnknown.create(),
      typeName: ZodFirstPartyTypeKind.ZodFunction,
      ...processCreateParams(params)
    });
  }
};
var ZodLazy = class extends ZodType {
  get schema() {
    return this._def.getter();
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const lazySchema = this._def.getter();
    return lazySchema._parse({ data: ctx.data, path: ctx.path, parent: ctx });
  }
};
ZodLazy.create = (getter, params) => {
  return new ZodLazy({
    getter,
    typeName: ZodFirstPartyTypeKind.ZodLazy,
    ...processCreateParams(params)
  });
};
var ZodLiteral = class extends ZodType {
  _parse(input) {
    if (input.data !== this._def.value) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_literal,
        expected: this._def.value
      });
      return INVALID;
    }
    return { status: "valid", value: input.data };
  }
  get value() {
    return this._def.value;
  }
};
ZodLiteral.create = (value, params) => {
  return new ZodLiteral({
    value,
    typeName: ZodFirstPartyTypeKind.ZodLiteral,
    ...processCreateParams(params)
  });
};
function createZodEnum(values, params) {
  return new ZodEnum({
    values,
    typeName: ZodFirstPartyTypeKind.ZodEnum,
    ...processCreateParams(params)
  });
}
var ZodEnum = class _ZodEnum extends ZodType {
  _parse(input) {
    if (typeof input.data !== "string") {
      const ctx = this._getOrReturnCtx(input);
      const expectedValues = this._def.values;
      addIssueToContext(ctx, {
        expected: util.joinValues(expectedValues),
        received: ctx.parsedType,
        code: ZodIssueCode.invalid_type
      });
      return INVALID;
    }
    if (!this._cache) {
      this._cache = new Set(this._def.values);
    }
    if (!this._cache.has(input.data)) {
      const ctx = this._getOrReturnCtx(input);
      const expectedValues = this._def.values;
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_enum_value,
        options: expectedValues
      });
      return INVALID;
    }
    return OK(input.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  get Values() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  get Enum() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  extract(values, newDef = this._def) {
    return _ZodEnum.create(values, {
      ...this._def,
      ...newDef
    });
  }
  exclude(values, newDef = this._def) {
    return _ZodEnum.create(this.options.filter((opt) => !values.includes(opt)), {
      ...this._def,
      ...newDef
    });
  }
};
ZodEnum.create = createZodEnum;
var ZodNativeEnum = class extends ZodType {
  _parse(input) {
    const nativeEnumValues = util.getValidEnumValues(this._def.values);
    const ctx = this._getOrReturnCtx(input);
    if (ctx.parsedType !== ZodParsedType.string && ctx.parsedType !== ZodParsedType.number) {
      const expectedValues = util.objectValues(nativeEnumValues);
      addIssueToContext(ctx, {
        expected: util.joinValues(expectedValues),
        received: ctx.parsedType,
        code: ZodIssueCode.invalid_type
      });
      return INVALID;
    }
    if (!this._cache) {
      this._cache = new Set(util.getValidEnumValues(this._def.values));
    }
    if (!this._cache.has(input.data)) {
      const expectedValues = util.objectValues(nativeEnumValues);
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_enum_value,
        options: expectedValues
      });
      return INVALID;
    }
    return OK(input.data);
  }
  get enum() {
    return this._def.values;
  }
};
ZodNativeEnum.create = (values, params) => {
  return new ZodNativeEnum({
    values,
    typeName: ZodFirstPartyTypeKind.ZodNativeEnum,
    ...processCreateParams(params)
  });
};
var ZodPromise = class extends ZodType {
  unwrap() {
    return this._def.type;
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.promise && ctx.common.async === false) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.promise,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const promisified = ctx.parsedType === ZodParsedType.promise ? ctx.data : Promise.resolve(ctx.data);
    return OK(promisified.then((data) => {
      return this._def.type.parseAsync(data, {
        path: ctx.path,
        errorMap: ctx.common.contextualErrorMap
      });
    }));
  }
};
ZodPromise.create = (schema, params) => {
  return new ZodPromise({
    type: schema,
    typeName: ZodFirstPartyTypeKind.ZodPromise,
    ...processCreateParams(params)
  });
};
var ZodEffects = class extends ZodType {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === ZodFirstPartyTypeKind.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    const effect2 = this._def.effect || null;
    const checkCtx = {
      addIssue: (arg) => {
        addIssueToContext(ctx, arg);
        if (arg.fatal) {
          status.abort();
        } else {
          status.dirty();
        }
      },
      get path() {
        return ctx.path;
      }
    };
    checkCtx.addIssue = checkCtx.addIssue.bind(checkCtx);
    if (effect2.type === "preprocess") {
      const processed = effect2.transform(ctx.data, checkCtx);
      if (ctx.common.async) {
        return Promise.resolve(processed).then(async (processed2) => {
          if (status.value === "aborted")
            return INVALID;
          const result = await this._def.schema._parseAsync({
            data: processed2,
            path: ctx.path,
            parent: ctx
          });
          if (result.status === "aborted")
            return INVALID;
          if (result.status === "dirty")
            return DIRTY(result.value);
          if (status.value === "dirty")
            return DIRTY(result.value);
          return result;
        });
      } else {
        if (status.value === "aborted")
          return INVALID;
        const result = this._def.schema._parseSync({
          data: processed,
          path: ctx.path,
          parent: ctx
        });
        if (result.status === "aborted")
          return INVALID;
        if (result.status === "dirty")
          return DIRTY(result.value);
        if (status.value === "dirty")
          return DIRTY(result.value);
        return result;
      }
    }
    if (effect2.type === "refinement") {
      const executeRefinement = (acc) => {
        const result = effect2.refinement(acc, checkCtx);
        if (ctx.common.async) {
          return Promise.resolve(result);
        }
        if (result instanceof Promise) {
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        }
        return acc;
      };
      if (ctx.common.async === false) {
        const inner = this._def.schema._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (inner.status === "aborted")
          return INVALID;
        if (inner.status === "dirty")
          status.dirty();
        executeRefinement(inner.value);
        return { status: status.value, value: inner.value };
      } else {
        return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((inner) => {
          if (inner.status === "aborted")
            return INVALID;
          if (inner.status === "dirty")
            status.dirty();
          return executeRefinement(inner.value).then(() => {
            return { status: status.value, value: inner.value };
          });
        });
      }
    }
    if (effect2.type === "transform") {
      if (ctx.common.async === false) {
        const base = this._def.schema._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (!isValid(base))
          return INVALID;
        const result = effect2.transform(base.value, checkCtx);
        if (result instanceof Promise) {
          throw new Error(`Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.`);
        }
        return { status: status.value, value: result };
      } else {
        return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((base) => {
          if (!isValid(base))
            return INVALID;
          return Promise.resolve(effect2.transform(base.value, checkCtx)).then((result) => ({
            status: status.value,
            value: result
          }));
        });
      }
    }
    util.assertNever(effect2);
  }
};
ZodEffects.create = (schema, effect2, params) => {
  return new ZodEffects({
    schema,
    typeName: ZodFirstPartyTypeKind.ZodEffects,
    effect: effect2,
    ...processCreateParams(params)
  });
};
ZodEffects.createWithPreprocess = (preprocess, schema, params) => {
  return new ZodEffects({
    schema,
    effect: { type: "preprocess", transform: preprocess },
    typeName: ZodFirstPartyTypeKind.ZodEffects,
    ...processCreateParams(params)
  });
};
var ZodOptional = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType === ZodParsedType.undefined) {
      return OK(void 0);
    }
    return this._def.innerType._parse(input);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodOptional.create = (type, params) => {
  return new ZodOptional({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodOptional,
    ...processCreateParams(params)
  });
};
var ZodNullable = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType === ZodParsedType.null) {
      return OK(null);
    }
    return this._def.innerType._parse(input);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodNullable.create = (type, params) => {
  return new ZodNullable({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodNullable,
    ...processCreateParams(params)
  });
};
var ZodDefault = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    let data = ctx.data;
    if (ctx.parsedType === ZodParsedType.undefined) {
      data = this._def.defaultValue();
    }
    return this._def.innerType._parse({
      data,
      path: ctx.path,
      parent: ctx
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
};
ZodDefault.create = (type, params) => {
  return new ZodDefault({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodDefault,
    defaultValue: typeof params.default === "function" ? params.default : () => params.default,
    ...processCreateParams(params)
  });
};
var ZodCatch = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const newCtx = {
      ...ctx,
      common: {
        ...ctx.common,
        issues: []
      }
    };
    const result = this._def.innerType._parse({
      data: newCtx.data,
      path: newCtx.path,
      parent: {
        ...newCtx
      }
    });
    if (isAsync(result)) {
      return result.then((result2) => {
        return {
          status: "valid",
          value: result2.status === "valid" ? result2.value : this._def.catchValue({
            get error() {
              return new ZodError(newCtx.common.issues);
            },
            input: newCtx.data
          })
        };
      });
    } else {
      return {
        status: "valid",
        value: result.status === "valid" ? result.value : this._def.catchValue({
          get error() {
            return new ZodError(newCtx.common.issues);
          },
          input: newCtx.data
        })
      };
    }
  }
  removeCatch() {
    return this._def.innerType;
  }
};
ZodCatch.create = (type, params) => {
  return new ZodCatch({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodCatch,
    catchValue: typeof params.catch === "function" ? params.catch : () => params.catch,
    ...processCreateParams(params)
  });
};
var ZodNaN = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.nan) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.nan,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return { status: "valid", value: input.data };
  }
};
ZodNaN.create = (params) => {
  return new ZodNaN({
    typeName: ZodFirstPartyTypeKind.ZodNaN,
    ...processCreateParams(params)
  });
};
var BRAND = Symbol("zod_brand");
var ZodBranded = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const data = ctx.data;
    return this._def.type._parse({
      data,
      path: ctx.path,
      parent: ctx
    });
  }
  unwrap() {
    return this._def.type;
  }
};
var ZodPipeline = class _ZodPipeline extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.common.async) {
      const handleAsync = async () => {
        const inResult = await this._def.in._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (inResult.status === "aborted")
          return INVALID;
        if (inResult.status === "dirty") {
          status.dirty();
          return DIRTY(inResult.value);
        } else {
          return this._def.out._parseAsync({
            data: inResult.value,
            path: ctx.path,
            parent: ctx
          });
        }
      };
      return handleAsync();
    } else {
      const inResult = this._def.in._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
      if (inResult.status === "aborted")
        return INVALID;
      if (inResult.status === "dirty") {
        status.dirty();
        return {
          status: "dirty",
          value: inResult.value
        };
      } else {
        return this._def.out._parseSync({
          data: inResult.value,
          path: ctx.path,
          parent: ctx
        });
      }
    }
  }
  static create(a, b) {
    return new _ZodPipeline({
      in: a,
      out: b,
      typeName: ZodFirstPartyTypeKind.ZodPipeline
    });
  }
};
var ZodReadonly = class extends ZodType {
  _parse(input) {
    const result = this._def.innerType._parse(input);
    const freeze = (data) => {
      if (isValid(data)) {
        data.value = Object.freeze(data.value);
      }
      return data;
    };
    return isAsync(result) ? result.then((data) => freeze(data)) : freeze(result);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodReadonly.create = (type, params) => {
  return new ZodReadonly({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodReadonly,
    ...processCreateParams(params)
  });
};
function cleanParams(params, data) {
  const p = typeof params === "function" ? params(data) : typeof params === "string" ? { message: params } : params;
  const p2 = typeof p === "string" ? { message: p } : p;
  return p2;
}
function custom(check, _params = {}, fatal) {
  if (check)
    return ZodAny.create().superRefine((data, ctx) => {
      const r = check(data);
      if (r instanceof Promise) {
        return r.then((r2) => {
          if (!r2) {
            const params = cleanParams(_params, data);
            const _fatal = params.fatal ?? fatal ?? true;
            ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
          }
        });
      }
      if (!r) {
        const params = cleanParams(_params, data);
        const _fatal = params.fatal ?? fatal ?? true;
        ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
      }
      return;
    });
  return ZodAny.create();
}
var late = {
  object: ZodObject.lazycreate
};
var ZodFirstPartyTypeKind;
(function(ZodFirstPartyTypeKind2) {
  ZodFirstPartyTypeKind2["ZodString"] = "ZodString";
  ZodFirstPartyTypeKind2["ZodNumber"] = "ZodNumber";
  ZodFirstPartyTypeKind2["ZodNaN"] = "ZodNaN";
  ZodFirstPartyTypeKind2["ZodBigInt"] = "ZodBigInt";
  ZodFirstPartyTypeKind2["ZodBoolean"] = "ZodBoolean";
  ZodFirstPartyTypeKind2["ZodDate"] = "ZodDate";
  ZodFirstPartyTypeKind2["ZodSymbol"] = "ZodSymbol";
  ZodFirstPartyTypeKind2["ZodUndefined"] = "ZodUndefined";
  ZodFirstPartyTypeKind2["ZodNull"] = "ZodNull";
  ZodFirstPartyTypeKind2["ZodAny"] = "ZodAny";
  ZodFirstPartyTypeKind2["ZodUnknown"] = "ZodUnknown";
  ZodFirstPartyTypeKind2["ZodNever"] = "ZodNever";
  ZodFirstPartyTypeKind2["ZodVoid"] = "ZodVoid";
  ZodFirstPartyTypeKind2["ZodArray"] = "ZodArray";
  ZodFirstPartyTypeKind2["ZodObject"] = "ZodObject";
  ZodFirstPartyTypeKind2["ZodUnion"] = "ZodUnion";
  ZodFirstPartyTypeKind2["ZodDiscriminatedUnion"] = "ZodDiscriminatedUnion";
  ZodFirstPartyTypeKind2["ZodIntersection"] = "ZodIntersection";
  ZodFirstPartyTypeKind2["ZodTuple"] = "ZodTuple";
  ZodFirstPartyTypeKind2["ZodRecord"] = "ZodRecord";
  ZodFirstPartyTypeKind2["ZodMap"] = "ZodMap";
  ZodFirstPartyTypeKind2["ZodSet"] = "ZodSet";
  ZodFirstPartyTypeKind2["ZodFunction"] = "ZodFunction";
  ZodFirstPartyTypeKind2["ZodLazy"] = "ZodLazy";
  ZodFirstPartyTypeKind2["ZodLiteral"] = "ZodLiteral";
  ZodFirstPartyTypeKind2["ZodEnum"] = "ZodEnum";
  ZodFirstPartyTypeKind2["ZodEffects"] = "ZodEffects";
  ZodFirstPartyTypeKind2["ZodNativeEnum"] = "ZodNativeEnum";
  ZodFirstPartyTypeKind2["ZodOptional"] = "ZodOptional";
  ZodFirstPartyTypeKind2["ZodNullable"] = "ZodNullable";
  ZodFirstPartyTypeKind2["ZodDefault"] = "ZodDefault";
  ZodFirstPartyTypeKind2["ZodCatch"] = "ZodCatch";
  ZodFirstPartyTypeKind2["ZodPromise"] = "ZodPromise";
  ZodFirstPartyTypeKind2["ZodBranded"] = "ZodBranded";
  ZodFirstPartyTypeKind2["ZodPipeline"] = "ZodPipeline";
  ZodFirstPartyTypeKind2["ZodReadonly"] = "ZodReadonly";
})(ZodFirstPartyTypeKind || (ZodFirstPartyTypeKind = {}));
var instanceOfType = (cls, params = {
  message: `Input not instance of ${cls.name}`
}) => custom((data) => data instanceof cls, params);
var stringType = ZodString.create;
var numberType = ZodNumber.create;
var nanType = ZodNaN.create;
var bigIntType = ZodBigInt.create;
var booleanType = ZodBoolean.create;
var dateType = ZodDate.create;
var symbolType = ZodSymbol.create;
var undefinedType = ZodUndefined.create;
var nullType = ZodNull.create;
var anyType = ZodAny.create;
var unknownType = ZodUnknown.create;
var neverType = ZodNever.create;
var voidType = ZodVoid.create;
var arrayType = ZodArray.create;
var objectType = ZodObject.create;
var strictObjectType = ZodObject.strictCreate;
var unionType = ZodUnion.create;
var discriminatedUnionType = ZodDiscriminatedUnion.create;
var intersectionType = ZodIntersection.create;
var tupleType = ZodTuple.create;
var recordType = ZodRecord.create;
var mapType = ZodMap.create;
var setType = ZodSet.create;
var functionType = ZodFunction.create;
var lazyType = ZodLazy.create;
var literalType = ZodLiteral.create;
var enumType = ZodEnum.create;
var nativeEnumType = ZodNativeEnum.create;
var promiseType = ZodPromise.create;
var effectsType = ZodEffects.create;
var optionalType = ZodOptional.create;
var nullableType = ZodNullable.create;
var preprocessType = ZodEffects.createWithPreprocess;
var pipelineType = ZodPipeline.create;
var ostring = () => stringType().optional();
var onumber = () => numberType().optional();
var oboolean = () => booleanType().optional();
var coerce = {
  string: (arg) => ZodString.create({ ...arg, coerce: true }),
  number: (arg) => ZodNumber.create({ ...arg, coerce: true }),
  boolean: (arg) => ZodBoolean.create({
    ...arg,
    coerce: true
  }),
  bigint: (arg) => ZodBigInt.create({ ...arg, coerce: true }),
  date: (arg) => ZodDate.create({ ...arg, coerce: true })
};
var NEVER = INVALID;

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/v1_0/schema/common-types.js
var ComponentIdSchema = markChildRef(external_exports.string().describe("REF:#/$defs/ComponentId|The unique identifier for a component, used for both definitions and references within the same surface."), "component-id");
var CallIdSchema = external_exports.string().describe("REF:#/$defs/CallId|The unique identifier for a function call.");
var DataBindingSchema = external_exports.object({
  "@path": external_exports.string().describe("A JSON Pointer path to a value in the data model.").optional(),
  "path": external_exports.string().describe("A JSON Pointer path to a value in the data model.").optional()
}).refine((data) => data["@path"] !== void 0 || data.path !== void 0, {
  message: "Either '@path' or 'path' must be provided."
}).describe("REF:#/$defs/DataBinding");
var FunctionCommonSchema = external_exports.object({
  "@call": external_exports.string().describe("The name of the function to call.").optional(),
  "call": external_exports.string().describe("The name of the function to call.").optional(),
  "catalogId": external_exports.string().describe("The catalog ID for this function, overriding any surface-level default catalogId.").optional()
}).refine((data) => data["@call"] !== void 0 || data.call !== void 0, {
  message: "Either '@call' or 'call' must be provided."
}).describe("REF:#/$defs/FunctionCommon|Baseline envelope properties common to all function calls. Function-specific argument schemas ('args') are defined individually by each function in the active catalog.");
var FunctionCallSchema = external_exports.record(external_exports.string(), external_exports.any()).and(external_exports.intersection(FunctionCommonSchema, external_exports.any())).describe("REF:#/$defs/FunctionCall|Invokes a named function, combining common function properties with the catalog function definition.");
var DynamicStringSchema = external_exports.union([external_exports.string(), DataBindingSchema, FunctionCallSchema]).describe("REF:#/$defs/DynamicString|Represents a string");
var DynamicBooleanSchema = external_exports.union([external_exports.boolean(), DataBindingSchema, FunctionCallSchema]).describe("REF:#/$defs/DynamicBoolean|A boolean value that can be a literal, a path, or a function call returning a boolean or a validation result object (coerced to its 'valid' boolean).");
var AccessibilityAttributesSchema = external_exports.object({
  "label": DynamicStringSchema.optional(),
  "description": DynamicStringSchema.optional(),
  "live": external_exports.enum(["off", "polite", "assertive"]).describe("Controls screen reader announcements for dynamic updates (WAI-ARIA aria-live). 'polite' waits for user pause; 'assertive' interrupts immediately for alerts.").default("off"),
  "hidden": DynamicBooleanSchema.optional()
}).strict().describe("REF:#/$defs/AccessibilityAttributes|Attributes to enhance accessibility when using assistive technologies like screen readers or model understanding.");
var ExtensionsSchema = external_exports.record(external_exports.string(), external_exports.unknown()).superRefine((value, ctx) => {
  for (const key in value) {
    if (!isValidUax31Identifier(key)) {
      ctx.addIssue({
        path: [key],
        code: external_exports.ZodIssueCode.custom,
        message: `Invalid extension key "${key}": Keys MUST be Unicode identifiers (UAX #31).`
      });
    }
  }
}).describe("REF:#/$defs/Extensions|Optional extension metadata. Keys MUST be Unicode identifiers (UAX #31). Keys starting with 'a2ui_' are reserved for official extensions.");
var ComponentCommonSchema = external_exports.object({
  "id": ComponentIdSchema,
  "@catalogId": external_exports.string().describe("The catalog ID for this component, overriding any surface-level default catalogId.").optional(),
  "@accessibility": AccessibilityAttributesSchema.optional(),
  "@metadata": external_exports.object({ "extensions": ExtensionsSchema.optional() }).strict().describe("Optional component-level metadata for vendor extensions.").optional()
}).describe("REF:#/$defs/ComponentCommon");
var ChildSchema = ComponentIdSchema;
var ChildListSchema = markChildRef(external_exports.union([
  external_exports.array(ComponentIdSchema).describe("A static list of child component IDs."),
  external_exports.object({
    "componentId": ComponentIdSchema,
    "path": external_exports.string().describe("The path to the list of component property objects in the data model.")
  }).strict().describe("A template for generating a dynamic list of children from a data model list. The `componentId` is the component to use as a template.")
]).describe("REF:#/$defs/ChildList"), "child-list");
var DynamicValueSchema = external_exports.union([
  external_exports.string(),
  external_exports.number(),
  external_exports.boolean(),
  external_exports.array(external_exports.any()),
  external_exports.record(external_exports.string(), external_exports.unknown()).refine((obj) => !obj || !("@path" in obj) && !("path" in obj) && !("@call" in obj) && !("call" in obj)),
  DataBindingSchema,
  FunctionCallSchema
]).describe("REF:#/$defs/DynamicValue|A value that can be a literal, a path, or a function call returning any type.");
var DynamicNumberSchema = external_exports.union([external_exports.number(), DataBindingSchema, FunctionCallSchema]).describe("REF:#/$defs/DynamicNumber|Represents a value that can be either a literal number, a path to a number in the data model, or a function call returning a number.");
var DynamicStringListSchema = external_exports.union([external_exports.array(external_exports.string()), DataBindingSchema, FunctionCallSchema]).describe("REF:#/$defs/DynamicStringList|Represents a value that can be either a literal array of strings, a path to a string array in the data model, or a function call returning a string array.");
var IndexSystemFunctionSchema = external_exports.object({
  "@call": external_exports.literal("@index").optional(),
  "call": external_exports.literal("@index").optional(),
  "args": external_exports.object({ "offset": DynamicNumberSchema.optional() }).optional()
}).refine((data) => data["@call"] !== void 0 || data.call !== void 0, {
  message: "Either '@call' or 'call' must be '@index'."
}).describe("REF:#/$defs/IndexSystemFunction");
var CheckRuleSchema = external_exports.object({
  "condition": external_exports.union([DataBindingSchema, FunctionCallSchema]).describe("Path or function call evaluating to a structured validation result object or a boolean."),
  "message": external_exports.string().describe("Optional fallback error message.").optional()
}).strict().describe("REF:#/$defs/CheckRule|A single validation check rule applied to an input component. The condition function or path evaluates to a structured validation result object or a boolean (which is coerced to a validation result object).");
var CheckableSchema = external_exports.object({
  "@checks": external_exports.array(CheckRuleSchema).describe("A list of validation check rules to perform on the component.").optional()
}).describe("REF:#/$defs/Checkable|Properties for components that support renderer-side checks.");
var ActionSchema = external_exports.union([
  external_exports.object({
    "event": external_exports.object({
      "name": external_exports.string().describe("The name of the action to be dispatched to the agent."),
      "userMessage": DynamicStringSchema.optional(),
      "context": external_exports.record(external_exports.string(), DynamicValueSchema).describe("A JSON object containing the key-value pairs for the action context. Values can be literals or paths. Use literal values unless the value must be dynamically bound to the data model. Do NOT use paths for static IDs.").optional()
    }).strict().describe("The event to dispatch to the agent.")
  }).strict().describe("Triggers an agent-side event."),
  external_exports.object({ "functionCall": FunctionCallSchema }).strict().describe("Executes a renderer or agent-side function.")
]).describe("REF:#/$defs/Action|Defines an interaction handler that can either trigger an agent-side event or execute a local renderer-side function.");
var SurfaceSchema = external_exports.object({ "component": external_exports.literal("Surface").optional(), "child": external_exports.literal("root").optional() }).strict().describe("REF:#/$defs/Surface|The reserved canonical container component representing an A2UI surface. The Surface component is immutable and always has 'child': 'root'.");
var FunctionResponseSchema = external_exports.object({
  "functionCallId": CallIdSchema,
  "value": external_exports.any().describe("The return value of the function.").optional(),
  "error": external_exports.object({ "code": external_exports.string(), "message": external_exports.string() }).strict().describe("An error object indicating failure of the function execution.").optional()
}).strict().superRefine((val, ctx) => {
  const hasValue = "value" in val;
  const hasError = "error" in val;
  if (hasValue && hasError || !hasValue && !hasError) {
    ctx.addIssue({
      code: external_exports.ZodIssueCode.custom,
      message: 'FunctionResponse must have either "value" or "error", but not both or neither.'
    });
  }
}).describe("REF:#/$defs/FunctionResponse|The return response matching a callAgentFunction or callRendererFunction invocation.");
var CommonSchemas = {
  ComponentId: ComponentIdSchema,
  CallId: CallIdSchema,
  DataBinding: DataBindingSchema,
  FunctionCommon: FunctionCommonSchema,
  FunctionCall: FunctionCallSchema,
  DynamicString: DynamicStringSchema,
  DynamicBoolean: DynamicBooleanSchema,
  AccessibilityAttributes: AccessibilityAttributesSchema,
  Extensions: ExtensionsSchema,
  ComponentCommon: ComponentCommonSchema,
  Child: ChildSchema,
  ChildList: ChildListSchema,
  DynamicValue: DynamicValueSchema,
  DynamicNumber: DynamicNumberSchema,
  DynamicStringList: DynamicStringListSchema,
  IndexSystemFunction: IndexSystemFunctionSchema,
  CheckRule: CheckRuleSchema,
  Checkable: CheckableSchema,
  Action: ActionSchema,
  Surface: SurfaceSchema,
  FunctionResponse: FunctionResponseSchema
};

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/types/common-types.js
var common_types_exports2 = {};
__export(common_types_exports2, {
  AccessibilityAttributesSchema: () => AccessibilityAttributesSchema2,
  ActionSchema: () => ActionSchema2,
  CallIdSchema: () => CallIdSchema2,
  CheckRuleSchema: () => CheckRuleSchema2,
  CheckableSchema: () => CheckableSchema2,
  ChildListSchema: () => ChildListSchema2,
  ChildSchema: () => ChildSchema2,
  CommonSchemas: () => CommonSchemas2,
  ComponentCommonSchema: () => ComponentCommonSchema2,
  ComponentIdSchema: () => ComponentIdSchema2,
  DataBindingSchema: () => DataBindingSchema2,
  DynamicBooleanSchema: () => DynamicBooleanSchema2,
  DynamicNumberSchema: () => DynamicNumberSchema2,
  DynamicStringListSchema: () => DynamicStringListSchema2,
  DynamicStringSchema: () => DynamicStringSchema2,
  DynamicValueSchema: () => DynamicValueSchema2,
  ExtensionsSchema: () => ExtensionsSchema2,
  FunctionCallSchema: () => FunctionCallSchema2,
  FunctionCommonSchema: () => FunctionCommonSchema2,
  FunctionResponseSchema: () => FunctionResponseSchema2,
  IndexSystemFunctionSchema: () => IndexSystemFunctionSchema2,
  SurfaceSchema: () => SurfaceSchema2
});
var ComponentIdSchema2 = markChildRef(external_exports.string().describe("REF:common_types.json#/$defs/ComponentId|The unique identifier for a component, used for both definitions and references within the same surface."), "component-id");
var DataBindingSchema2 = external_exports.object({
  "path": external_exports.string().describe("A JSON Pointer path to a value in the data model.").optional(),
  "@path": external_exports.string().describe("A JSON Pointer path to a value in the data model.").optional()
}).refine((data) => data["@path"] !== void 0 || data.path !== void 0, {
  message: "Either '@path' or 'path' must be provided."
}).describe("REF:common_types.json#/$defs/DataBinding");
var FunctionCallSchema2 = external_exports.object({
  "call": external_exports.string().describe("The name of the function to call.").optional(),
  "@call": external_exports.string().describe("The name of the function to call.").optional(),
  "args": external_exports.record(external_exports.string(), external_exports.unknown()).describe("Arguments passed to the function.").optional(),
  "returnType": external_exports.enum(["string", "number", "boolean", "array", "object", "any", "void"]).describe("The expected return type of the function call.").optional(),
  "catalogId": external_exports.string().describe("The catalog ID for this function, overriding any surface-level default catalogId.").optional()
}).strict().refine((data) => data["@call"] !== void 0 || data.call !== void 0, {
  message: "Either '@call' or 'call' must be provided."
}).describe("REF:common_types.json#/$defs/FunctionCall|Invokes a named function, combining common function properties with the catalog function definition.");
var DynamicStringSchema2 = external_exports.union([external_exports.string(), DataBindingSchema2, FunctionCallSchema2]).describe("REF:common_types.json#/$defs/DynamicString|Represents a string");
var DynamicBooleanSchema2 = external_exports.union([external_exports.boolean(), DataBindingSchema2, FunctionCallSchema2]).describe("REF:common_types.json#/$defs/DynamicBoolean|A boolean value that can be a literal, a path, or a function call returning a boolean or a validation result object (coerced to its \\'valid\\' boolean).");
var AccessibilityAttributesSchema2 = external_exports.object({
  "label": DynamicStringSchema2.optional(),
  "description": DynamicStringSchema2.optional(),
  "live": external_exports.enum(["off", "polite", "assertive"]).default("off").describe("Controls screen reader announcements for dynamic updates (WAI-ARIA aria-live). 'polite' waits for user pause; 'assertive' interrupts immediately for alerts.").optional(),
  "hidden": DynamicBooleanSchema2.optional()
}).describe("REF:common_types.json#/$defs/AccessibilityAttributes|Attributes to enhance accessibility when using assistive technologies like screen readers or model understanding.");
var ExtensionsSchema2 = external_exports.record(external_exports.string(), external_exports.unknown()).superRefine((value, ctx) => {
  for (const key in value) {
    if (!isValidUax31Identifier(key)) {
      ctx.addIssue({
        path: [key],
        code: external_exports.ZodIssueCode.custom,
        message: `Invalid extension key "${key}": Keys MUST be Unicode identifiers (UAX #31).`
      });
    }
  }
}).describe("REF:#/$defs/Extensions|Optional extension metadata. Keys MUST be Unicode identifiers (UAX #31). Keys starting with 'a2ui_' are reserved for official extensions.");
var ComponentCommonSchema2 = external_exports.object({
  "id": ComponentIdSchema2,
  "accessibility": AccessibilityAttributesSchema2.optional(),
  "@catalogId": external_exports.string().describe("The catalog ID for this component, overriding any surface-level default catalogId.").optional(),
  "@accessibility": AccessibilityAttributesSchema2.optional(),
  "@metadata": external_exports.object({
    "extensions": ExtensionsSchema2.optional()
  }).strict().describe("Optional component-level metadata for vendor extensions.").optional()
}).describe("REF:common_types.json#/$defs/ComponentCommon");
var ChildListSchema2 = markChildRef(external_exports.union([
  external_exports.array(ComponentIdSchema2).describe("A static list of child component IDs."),
  external_exports.object({
    "componentId": ComponentIdSchema2,
    "path": external_exports.string().describe("The path to the list of component property objects in the data model.")
  }).describe("A template for generating a dynamic list of children.")
]).describe("REF:common_types.json#/$defs/ChildList"), "child-list");
var DynamicValueSchema2 = external_exports.union([
  external_exports.string(),
  external_exports.number(),
  external_exports.boolean(),
  external_exports.array(external_exports.unknown()),
  DataBindingSchema2,
  FunctionCallSchema2,
  external_exports.record(external_exports.string(), external_exports.unknown()).refine((obj) => !obj || !("@path" in obj) && !("path" in obj) && !("@call" in obj) && !("call" in obj))
]).describe("REF:common_types.json#/$defs/DynamicValue|A value that can be a literal, a path, or a function call returning any type.");
var DynamicNumberSchema2 = external_exports.union([external_exports.number(), DataBindingSchema2, FunctionCallSchema2]).describe("REF:common_types.json#/$defs/DynamicNumber|Represents a value that can be either a literal number, a path to a number in the data model, or a function call returning a number.");
var DynamicStringListSchema2 = external_exports.union([external_exports.array(external_exports.string()), DataBindingSchema2, FunctionCallSchema2]).describe("REF:common_types.json#/$defs/DynamicStringList|Represents a value that can be either a literal array of strings, a path to a string array in the data model, or a function call returning a string array.");
var CheckRuleSchema2 = external_exports.object({
  "condition": external_exports.union([DynamicBooleanSchema2, DataBindingSchema2, FunctionCallSchema2]).describe("Path or function call evaluating to a structured validation result object or a boolean."),
  "message": external_exports.string().describe("Optional fallback error message.").optional()
}).describe("REF:common_types.json#/$defs/CheckRule|A single validation check rule applied to an input component. The condition function or path evaluates to a structured validation result object or a boolean (which is coerced to a validation result object).");
var CheckableSchema2 = external_exports.object({
  "checks": external_exports.array(CheckRuleSchema2).describe("A list of checks to perform. These are function calls that must return a boolean indicating validity.").optional(),
  "@checks": external_exports.array(CheckRuleSchema2).describe("A list of validation check rules to perform on the component.").optional()
}).describe("REF:common_types.json#/$defs/Checkable|Properties for components that support renderer-side checks.");
var ActionSchema2 = external_exports.union([
  external_exports.object({
    "event": external_exports.object({
      "name": external_exports.string().describe("The name of the action to be dispatched to the server."),
      "context": external_exports.record(external_exports.string(), external_exports.unknown()).describe("A JSON object containing the key-value pairs for the action context. Values can be literals or paths. Use literal values unless the value must be dynamically bound to the data model. Do NOT use paths for static IDs.").optional()
    }).strict().describe("The event to dispatch to the server.")
  }).strict().describe("Triggers a server-side event."),
  external_exports.object({
    "functionCall": FunctionCallSchema2
  }).strict().describe("Executes a local client-side function."),
  external_exports.object({
    "event": external_exports.object({
      "name": external_exports.string().describe("The name of the action to be dispatched to the agent."),
      "userMessage": DynamicStringSchema2.optional(),
      "context": external_exports.record(external_exports.string(), external_exports.unknown()).describe("A JSON object containing the key-value pairs for the action context. Values can be literals or paths. Use literal values unless the value must be dynamically bound to the data model. Do NOT use paths for static IDs.").optional()
    }).strict().describe("The event to dispatch to the agent.")
  }).strict().describe("Triggers an agent-side event."),
  external_exports.object({
    "functionCall": FunctionCallSchema2
  }).strict().describe("Executes a renderer or agent-side function.")
]).describe("REF:common_types.json#/$defs/Action|Defines an interaction handler that can either trigger an agent-side event or execute a local renderer-side function.");
var CallIdSchema2 = external_exports.string().describe("REF:common_types.json#/$defs/CallId|The unique identifier for a function call.");
var ChildSchema2 = ComponentIdSchema2;
var FunctionCommonSchema2 = external_exports.object({
  "call": external_exports.string().describe("The name of the function to call.").optional(),
  "@call": external_exports.string().describe("The name of the function to call.").optional(),
  "catalogId": external_exports.string().describe("The catalog ID for this function, overriding any surface-level default catalogId.").optional()
}).refine((data) => data["@call"] !== void 0 || data.call !== void 0, {
  message: "Either '@call' or 'call' must be provided."
}).describe("REF:common_types.json#/$defs/FunctionCommon|Baseline envelope properties common to all function calls. Function-specific argument schemas ('args') are defined individually by each function in the active catalog.");
var IndexSystemFunctionSchema2 = external_exports.object({
  "call": external_exports.literal("@index").optional(),
  "@call": external_exports.literal("@index").optional(),
  "args": external_exports.object({
    "offset": DynamicNumberSchema2.optional()
  }).optional()
}).refine((data) => data["@call"] !== void 0 || data.call !== void 0, {
  message: "Either '@call' or 'call' must be '@index'."
}).describe("REF:common_types.json#/$defs/IndexSystemFunction|Returns the 0-based index of the current item when rendering a dynamic list from a template. This function MUST ONLY be available when evaluating template items within a list context.");
var SurfaceSchema2 = external_exports.object({
  "component": external_exports.literal("Surface").optional(),
  "child": external_exports.literal("root").optional()
}).strict().describe("REF:common_types.json#/$defs/Surface|The reserved canonical container component representing an A2UI surface. The Surface component is immutable and always has \\'child\\': \\'root\\'.");
var FunctionResponseSchema2 = external_exports.object({
  "functionCallId": CallIdSchema2,
  "value": external_exports.unknown().describe("The return value of the function.").optional(),
  "error": external_exports.object({
    "code": external_exports.string(),
    "message": external_exports.string()
  }).strict().describe("An error object indicating failure of the function execution.").optional()
}).strict().describe("REF:common_types.json#/$defs/FunctionResponse|The return response matching a callAgentFunction or callRendererFunction invocation.");
var CommonSchemas2 = {
  ComponentId: ComponentIdSchema2,
  DataBinding: DataBindingSchema2,
  FunctionCall: FunctionCallSchema2,
  DynamicString: DynamicStringSchema2,
  DynamicBoolean: DynamicBooleanSchema2,
  AccessibilityAttributes: AccessibilityAttributesSchema2,
  Extensions: ExtensionsSchema2,
  ComponentCommon: ComponentCommonSchema2,
  ChildList: ChildListSchema2,
  DynamicValue: DynamicValueSchema2,
  DynamicNumber: DynamicNumberSchema2,
  DynamicStringList: DynamicStringListSchema2,
  CheckRule: CheckRuleSchema2,
  Checkable: CheckableSchema2,
  Action: ActionSchema2,
  CallId: CallIdSchema2,
  Child: ChildSchema2,
  FunctionCommon: FunctionCommonSchema2,
  IndexSystemFunction: IndexSystemFunctionSchema2,
  Surface: SurfaceSchema2,
  FunctionResponse: FunctionResponseSchema2
};

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/types/helpers.js
var MAX_FUNCTION_CALL_ARGS = 1e3;
var AnyComponentSchema = external_exports.object({
  "component": external_exports.string().describe("The type name of the component."),
  "id": external_exports.lazy(() => ComponentIdSchema2).optional(),
  "weight": external_exports.number().optional()
}).passthrough().describe("A generic A2UI component definition.");

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/common/canonical_json.js
var NonJsonValueError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "NonJsonValueError";
  }
};
function toJsonValue(value, sortKeys = false) {
  return copyJson(value, sortKeys, /* @__PURE__ */ new Set(), "");
}
function canonicalJsonKey(value) {
  try {
    return JSON.stringify(toJsonValue(value, true));
  } catch {
    return void 0;
  }
}
function copyJson(value, sortKeys, seen, path) {
  var _a2;
  if (value === null || typeof value === "string" || typeof value === "boolean") {
    return value;
  }
  if (typeof value === "number") {
    if (!Number.isFinite(value)) {
      throw new NonJsonValueError(`${describe(path)} is ${String(value)}`);
    }
    return value;
  }
  if (typeof value !== "object") {
    throw new NonJsonValueError(`${describe(path)} is a ${typeof value}`);
  }
  if (seen.has(value)) {
    throw new NonJsonValueError(`${describe(path)} is a circular reference`);
  }
  seen.add(value);
  try {
    if (Array.isArray(value)) {
      return value.map((item, i) => {
        if (item === void 0) {
          throw new NonJsonValueError(`${describe(`${path}/${i}`)} is undefined`);
        }
        return copyJson(item, sortKeys, seen, `${path}/${i}`);
      });
    }
    const proto = Object.getPrototypeOf(value);
    if (proto !== Object.prototype && proto !== null) {
      const typeName = ((_a2 = value.constructor) == null ? void 0 : _a2.name) || "object";
      throw new NonJsonValueError(`${describe(path)} is a ${typeName}, not a plain object`);
    }
    const keys = Object.keys(value);
    if (sortKeys)
      keys.sort();
    const copy = {};
    for (const key of keys) {
      const item = value[key];
      if (item === void 0)
        continue;
      Object.defineProperty(copy, key, {
        value: copyJson(item, sortKeys, seen, `${path}/${key}`),
        enumerable: true,
        writable: true,
        configurable: true
      });
    }
    return copy;
  } finally {
    seen.delete(value);
  }
}
function describe(path) {
  return path ? `the value at '${path}'` : "the value";
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/common/settle_deep.js
var FailedArgument = class {
  constructor(error) {
    this.error = error;
  }
};
function findFailedArgument(value) {
  if (value instanceof FailedArgument) {
    return value;
  }
  if (Array.isArray(value)) {
    for (const item of value) {
      const found = findFailedArgument(item);
      if (found)
        return found;
    }
    return void 0;
  }
  if (isPlainObject(value)) {
    for (const item of Object.values(value)) {
      const found = findFailedArgument(item);
      if (found)
        return found;
    }
    return void 0;
  }
  return void 0;
}
var settledPromises = /* @__PURE__ */ new WeakMap();
function recordSettledValue(promise, value) {
  settledPromises.set(promise, { value });
}
function isThenable(value) {
  return typeof value === "object" && value !== null && typeof value.then === "function";
}
function isPlainObject(value) {
  if (Array.isArray(value) || typeof value !== "object" || value === null) {
    return false;
  }
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}
function settleDeep(value) {
  if (isThenable(value)) {
    const recorded = settledPromises.get(value);
    if (recorded !== void 0) {
      return settleDeep(recorded.value);
    }
    return Promise.resolve(value).then(settleDeep);
  }
  if (Array.isArray(value)) {
    const items = value.map(settleDeep);
    if (!items.some(isThenable)) {
      return items.every((item, i) => item === value[i]) ? value : items;
    }
    return Promise.all(items);
  }
  if (isPlainObject(value)) {
    const entries = Object.entries(value).map(([key, item]) => [key, settleDeep(item)]);
    if (!entries.some(([, item]) => isThenable(item))) {
      return entries.every(([key, item]) => item === value[key]) ? value : Object.fromEntries(entries);
    }
    return Promise.all(entries.map(([, item]) => item)).then((settled) => Object.fromEntries(entries.map(([key], i) => [key, settled[i]])));
  }
  return value;
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/state/resolve-surface-catalog.js
function resolveSurfaceCatalog(surface, catalogId, subject) {
  var _a2;
  const defaultCatalog = surface.defaultCatalog ?? surface.catalog;
  if (catalogId !== void 0) {
    const found = (_a2 = surface.availableCatalogs) == null ? void 0 : _a2.get(catalogId);
    if (found) {
      return found;
    }
    if (defaultCatalog && defaultCatalog.id === catalogId) {
      return defaultCatalog;
    }
    throw new A2uiCatalogError(`Catalog not found: ${catalogId}`);
  }
  if (!defaultCatalog) {
    throw new A2uiCatalogError(`${subject} names no catalogId and surface '${surface.id}' has no default catalogId.`);
  }
  return defaultCatalog;
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/resolution/data-context-internal.js
var internals;
function getInternals() {
  if (!internals) {
    throw new Error("DataContext internals have not been registered.");
  }
  return internals;
}
function registerDataContextInternals(impl) {
  internals = impl;
}
function resolveArgumentValue(ctx, value, depth, userActivated, options) {
  const impl = getInternals();
  const scope = (options == null ? void 0 : options.allowAgentRouting) === false ? impl.withFlags(ctx, { noAgentRouting: true }) : ctx;
  return impl.resolveValue(scope, value, depth, userActivated, true);
}
function allowsAgentRouting(ctx) {
  return getInternals().allowsAgentRouting(ctx);
}
function resolveSignalKeepingPending(ctx, value) {
  return getInternals().resolveSignalValue(ctx, value, 0, true);
}
function withoutAgentRouting(ctx) {
  return getInternals().withFlags(ctx, { noAgentRouting: true });
}
function activeCallCatalogId(ctx) {
  return getInternals().activeCatalogId(ctx);
}
function withActiveCallCatalogId(ctx, catalogId, catalog) {
  const impl = getInternals();
  if (impl.activeCatalogId(ctx) === catalogId && (catalog === void 0 || impl.activeCatalog(ctx) === catalog)) {
    return ctx;
  }
  return impl.withFlags(ctx, { activeCatalogId: catalogId, activeCatalog: catalog });
}
function withAgentCaller(ctx, userActivated = false) {
  return getInternals().withFlags(ctx, { agentCaller: true, userActivated });
}
function isAgentCaller(ctx) {
  return getInternals().isAgentCaller(ctx);
}
function isInvalidFunctionCallError(err) {
  return err instanceof A2uiExpressionError && Boolean(err.details && typeof err.details === "object" && err.details.invalidFunctionCall);
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/resolution/data-context.js
var schemaKeysCache = /* @__PURE__ */ new WeakMap();
var SYSTEM_FUNCTION_CATALOG_ID = "a2ui:system-functions";
var systemFunctionCatalog;
function getSystemFunctionCatalog() {
  systemFunctionCatalog ?? (systemFunctionCatalog = new Catalog(SYSTEM_FUNCTION_CATALOG_ID, SpecVersion.V1_0, [], SYSTEM_FUNCTIONS));
  return systemFunctionCatalog;
}
function getKnownSchemaKeys(schema) {
  if (schemaKeysCache.has(schema)) {
    return schemaKeysCache.get(schema);
  }
  const result = (() => {
    var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j;
    let current = schema;
    while (current) {
      if (current instanceof external_exports.ZodObject || ((_a2 = current._def) == null ? void 0 : _a2.typeName) === "ZodObject") {
        if (((_b = current._def) == null ? void 0 : _b.unknownKeys) === "passthrough") {
          return null;
        }
        const shape = typeof current.shape === "function" ? current.shape() : current.shape;
        if (shape && typeof shape === "object") {
          return new Set(Object.keys(shape));
        }
        return null;
      }
      if (current instanceof external_exports.ZodEffects || ((_c = current._def) == null ? void 0 : _c.typeName) === "ZodEffects") {
        current = current._def.schema;
        continue;
      }
      if (current instanceof external_exports.ZodOptional || current instanceof external_exports.ZodNullable || ((_d = current._def) == null ? void 0 : _d.typeName) === "ZodOptional" || ((_e = current._def) == null ? void 0 : _e.typeName) === "ZodNullable") {
        current = current._def.innerType;
        continue;
      }
      if (current instanceof external_exports.ZodDefault || ((_f = current._def) == null ? void 0 : _f.typeName) === "ZodDefault") {
        current = current._def.innerType;
        continue;
      }
      if (current instanceof external_exports.ZodCatch || ((_g = current._def) == null ? void 0 : _g.typeName) === "ZodCatch") {
        current = current._def.innerType;
        continue;
      }
      if (current instanceof external_exports.ZodIntersection || ((_h = current._def) == null ? void 0 : _h.typeName) === "ZodIntersection") {
        const leftKeys = getKnownSchemaKeys(current._def.left);
        const rightKeys = getKnownSchemaKeys(current._def.right);
        if (!leftKeys || !rightKeys) {
          return null;
        }
        return /* @__PURE__ */ new Set([...leftKeys, ...rightKeys]);
      }
      if (current instanceof external_exports.ZodUnion || current instanceof external_exports.ZodDiscriminatedUnion || ((_i = current._def) == null ? void 0 : _i.typeName) === "ZodUnion" || ((_j = current._def) == null ? void 0 : _j.typeName) === "ZodDiscriminatedUnion") {
        const options = current._def.options;
        const allKeys = /* @__PURE__ */ new Set();
        for (const opt of options) {
          const k = getKnownSchemaKeys(opt);
          if (!k)
            return null;
          for (const key of k) {
            allKeys.add(key);
          }
        }
        return allKeys;
      }
      return null;
    }
    return null;
  })();
  schemaKeysCache.set(schema, result);
  return result;
}
function validateFunctionArgs(functionName, rawArgs, catalog) {
  var _a2, _b;
  if (!rawArgs || typeof rawArgs !== "object" || Array.isArray(rawArgs)) {
    return;
  }
  const suppliedKeys = Object.keys(rawArgs);
  if (suppliedKeys.length > MAX_FUNCTION_CALL_ARGS) {
    throw new A2uiExpressionError(`Function call '${functionName}' exceeds maximum allowed arguments count (${MAX_FUNCTION_CALL_ARGS})`, functionName);
  }
  const fn = ((_b = (_a2 = catalog == null ? void 0 : catalog.functions) == null ? void 0 : _a2.get) == null ? void 0 : _b.call(_a2, functionName)) ?? (functionName === "@index" && (catalog == null ? void 0 : catalog.protocolVersion) && isAtLeastVersion(catalog.protocolVersion, SpecVersion.V1_0) ? IndexApi : void 0);
  if (!(fn == null ? void 0 : fn.schema)) {
    return;
  }
  const knownKeys = getKnownSchemaKeys(fn.schema);
  if (!knownKeys) {
    return;
  }
  for (const key of suppliedKeys) {
    if (!knownKeys.has(key)) {
      throw new A2uiExpressionError(`Unknown argument '${key}' passed to function '${functionName}'`, functionName);
    }
  }
  if (suppliedKeys.length > knownKeys.size) {
    throw new A2uiExpressionError(`Too many arguments for function '${functionName}': expected at most ${knownKeys.size}, received ${suppliedKeys.length}`, functionName);
  }
}
function isSingleAtKey(key) {
  return key.startsWith("@") && !key.startsWith("@@");
}
function unescapeObjectKey(key) {
  return key.startsWith("@@") ? key.slice(1) : key;
}
var RESERVED_DIRECTIVES = /* @__PURE__ */ new Set(["@path", "@call"]);
function validateReservedDirectives(keys, protocolVersion) {
  if (!isAtLeastVersion(protocolVersion, "1.0")) {
    return;
  }
  for (const key of keys) {
    if (isSingleAtKey(key) && !RESERVED_DIRECTIVES.has(key)) {
      throw new A2uiValidationError(`Unrecognized reserved protocol directive '${key}' in v1.0 dynamic object. Reserved keys must be in ${Array.from(RESERVED_DIRECTIVES).join(", ")}, or escaped with prefix doubling (e.g. '@${key}').`, void 0, "INVALID_RESERVED_KEY");
    }
  }
}
function resolveContextIndex(startCtx) {
  let ctx = startCtx;
  while (ctx) {
    if (ctx.explicitIndex !== void 0 && Number.isFinite(ctx.explicitIndex)) {
      return ctx.explicitIndex;
    }
    if (!(ctx instanceof DataContext) && typeof ctx.getIndex === "function") {
      const idx = ctx.getIndex();
      if (idx !== void 0 && Number.isFinite(idx)) {
        return idx;
      }
    }
    if (!(ctx instanceof DataContext) && typeof ctx.index === "number" && Number.isFinite(ctx.index)) {
      return ctx.index;
    }
    if (typeof ctx.path === "string") {
      const parts = ctx.path.split("/").filter(Boolean);
      if (parts.length > 0 && /^\d+$/.test(parts[parts.length - 1])) {
        return parseInt(parts[parts.length - 1], 10);
      }
    }
    ctx = ctx.parent;
  }
  return void 0;
}
function linkedAbortController(parent) {
  const controller = new AbortController();
  if (parent == null ? void 0 : parent.aborted) {
    controller.abort();
  } else {
    parent == null ? void 0 : parent.addEventListener("abort", () => controller.abort(), { once: true });
  }
  return controller;
}
function abortOnFailedArgument(args, controller) {
  if (isThenable(args)) {
    Promise.resolve(args).then((settled) => {
      if (findFailedArgument(settled))
        controller.abort();
    }, () => controller.abort());
  } else if (Array.isArray(args)) {
    for (const item of args)
      abortOnFailedArgument(item, controller);
  } else if (isPlainObject(args)) {
    for (const item of Object.values(args))
      abortOnFailedArgument(item, controller);
  }
}
function isCancellation(e) {
  return e instanceof A2uiRpcError && e.code === RpcErrorCode.CANCELLED;
}
function defineOwn(target, key, value) {
  Object.defineProperty(target, key, { value, enumerable: true, writable: true, configurable: true });
}
var MAX_DYNAMIC_VALUE_DEPTH = 1e3;
var DataContext = class _DataContext {
  /**
   * Initializes a new DataContext instance.
   *
   * @param surface The surface model or data model this context belongs to.
   * @param path The absolute path in the DataModel that this context is scoped to.
   * @param index Optional explicit collection iteration index.
   * @param parent Optional parent DataContext in the scope chain.
   */
  constructor(surface, path, index, parent) {
    this.path = path;
    this._isUserActivated = false;
    this._isPassiveEvaluation = false;
    this._isActionExecution = false;
    this._noAgentRouting = false;
    this._isAgentCaller = false;
    if (surface instanceof DataModel) {
      this.surface = void 0;
      this.dataModel = surface;
      this.functionInvoker = () => void 0;
    } else {
      this.surface = surface;
      this.dataModel = surface.dataModel;
      const defaultCatalog = surface.defaultCatalog ?? surface.catalog;
      this.functionInvoker = (defaultCatalog == null ? void 0 : defaultCatalog.invoker) ?? ((name, ...rest) => resolveSurfaceCatalog(surface, void 0, `Function call '${name}'`).invoker(name, ...rest));
    }
    this.explicitIndex = index;
    this.parent = parent;
    this.warnedPaths = parent ? parent.warnedPaths : /* @__PURE__ */ new Set();
  }
  /** Whether the current function evaluation was initiated by an active user action. */
  get isUserActivated() {
    var _a2;
    return this._isUserActivated || Boolean((_a2 = this.parent) == null ? void 0 : _a2.isUserActivated);
  }
  /** Whether the current function evaluation is running inside a passive reactive binding. */
  get isPassiveEvaluation() {
    var _a2;
    return this._isPassiveEvaluation || Boolean((_a2 = this.parent) == null ? void 0 : _a2.isPassiveEvaluation);
  }
  /** Whether the current function evaluation was initiated by an imperative action. */
  get isActionExecution() {
    var _a2;
    return this._isActionExecution || Boolean((_a2 = this.parent) == null ? void 0 : _a2.isActionExecution);
  }
  /**
   * Returns the 0-based iteration index if this context (or an ancestor context)
   * is scoped to a collection template item, or `undefined` when outside any
   * collection template scope.
   *
   * Mirrors `DataContext.index` in Python: checks an explicit `explicitIndex` first,
   * then checks strictly the trailing segment of `ctx.path`, walking `ctx.parent`.
   *
   * @return The 0-based iteration index, or `undefined` if outside an iteration scope.
   */
  getIndex() {
    return resolveContextIndex(this);
  }
  /** Active iteration index if inside a collection template scope, or `undefined`. */
  get index() {
    return this.getIndex();
  }
  /**
   * Mutates the underlying DataModel at the specified path.
   *
   * @param path JSON pointer path, resolved relative to this context's `path` if not absolute.
   * @param value New value to store in the DataModel.
   */
  set(path, value) {
    const absolutePath = this.resolvePath(path);
    const preserveNull = Boolean(this.surfaceProtocolVersion && !this.atLeastV10);
    this.dataModel.set(absolutePath, value, preserveNull);
  }
  /**
   * Protocol version of the bound surface.
   *
   * Reads the surface's own version, which is set even when the surface has
   * no default catalog, and falls back to the default or active catalog's
   * version for surface-like or surface-less contexts.
   */
  get surfaceProtocolVersion() {
    var _a2, _b, _c, _d, _e, _f;
    return ((_a2 = this.surface) == null ? void 0 : _a2.protocolVersion) ?? ((_c = (_b = this.surface) == null ? void 0 : _b.defaultCatalog) == null ? void 0 : _c.protocolVersion) ?? ((_d = this.activeCatalog) == null ? void 0 : _d.protocolVersion) ?? ((_f = (_e = this.surface) == null ? void 0 : _e.catalog) == null ? void 0 : _f.protocolVersion);
  }
  /** Whether this context targets A2UI protocol v1.0 or newer. */
  get atLeastV10() {
    if (this._cachedAtLeastV10 === void 0) {
      this._cachedAtLeastV10 = isAtLeastVersion(this.surfaceProtocolVersion, "1.0");
    }
    return this._cachedAtLeastV10;
  }
  /**
   * Checks whether an object represents a data binding.
   *
   * In v1.0, data bindings must use `@path`. In v0.9, data bindings use `path`.
   *
   * @param val Candidate object to inspect.
   * @return Whether the object represents a valid data binding for this context's protocol version.
   */
  isDataBindingObject(val) {
    const hasPath = this.atLeastV10 ? "@path" in val && typeof val["@path"] === "string" : "path" in val && typeof val.path === "string";
    return hasPath && !("componentId" in val);
  }
  /**
   * Checks whether an object represents a function call.
   *
   * In v1.0, function calls must use `@call`. In v0.9, function calls use `call`.
   *
   * @param val Candidate object to inspect.
   * @return Whether the object represents a valid function call for this context's protocol version.
   */
  isFunctionCallObject(val) {
    return this.atLeastV10 ? "@call" in val && typeof val["@call"] === "string" : "call" in val && typeof val.call === "string";
  }
  /**
   * Checks whether a value contains any dynamic parts (path bindings,
   * function calls, or escaped/reserved directive keys) at any nesting depth.
   *
   * @param value The value or data structure to inspect.
   * @return Whether the value contains dynamic elements requiring resolution.
   */
  containsDynamicValue(value) {
    if (value === null || typeof value !== "object" || isThenable(value)) {
      return false;
    }
    if (Array.isArray(value)) {
      return value.some((item) => this.containsDynamicValue(item));
    }
    const rec = value;
    if (this.isDataBindingObject(rec) || this.isFunctionCallObject(rec)) {
      return true;
    }
    if (this.atLeastV10) {
      for (const k of Object.keys(rec)) {
        if (k.startsWith("@")) {
          return true;
        }
      }
    }
    return Object.values(rec).some((v) => this.containsDynamicValue(v));
  }
  /**
   * Emits a warning if a data binding path does not exist in the data model.
   *
   * @param absolutePath Absolute JSON pointer path to check.
   */
  emitMissingDataBindingWarning(absolutePath) {
    var _a2, _b, _c;
    if (typeof ((_a2 = this.dataModel) == null ? void 0 : _a2.hasPath) === "function" && !this.dataModel.hasPath(absolutePath) && !this.warnedPaths.has(absolutePath)) {
      this.warnedPaths.add(absolutePath);
      void ((_c = (_b = this.surface) == null ? void 0 : _b.dispatchWarning) == null ? void 0 : _c.call(_b, {
        code: "MISSING_DATA_BINDING",
        path: absolutePath,
        message: `Preflight DataBinding Warning: The bound JSON Pointer '${absolutePath}' does not physically exist in the active DataModel. Evaluating to None.`
      }));
    }
  }
  /**
   * Synchronously evaluates a DynamicValue into its concrete runtime value.
   *
   * Evaluates the value once at the current moment without creating reactive subscriptions.
   * Use `subscribeDynamicValue` for reactive updates.
   *
   * The result of an asynchronous function, such as a call routed to the
   * agent, is a Promise that resolves to the value, or to `undefined` once
   * the failure has been reported on the surface.
   * @param value The DynamicValue object or raw value from the A2UI JSON payload.
   * @param depth The current recursion depth when evaluating nested arguments or expressions.
   * @param userActivated Whether the evaluation was initiated by an active user action.
   * @return The synchronously resolved value.
   */
  resolveDynamicValue(value, depth = 0, userActivated = false) {
    return this.resolveValue(value, depth, userActivated, false);
  }
  /**
   * Evaluates a DynamicValue once, as {@link resolveDynamicValue} does.
   *
   * Inside the arguments of a function call (`keepPending`), a pending result
   * stays a Promise, which the invoker of the enclosing call awaits before
   * validating its arguments, and, from v1.0, a call that fails resolves to a
   * `FailedArgument` that stops the enclosing call.
   *
   * @param value The DynamicValue object or raw value.
   * @param depth The current recursion depth.
   * @param userActivated Whether the evaluation was initiated by an active user action.
   * @param keepPending Whether the value is (part of) a function argument.
   * @param parentSignal Abort signal of the enclosing call. Calls nested in
   *   `value` are aborted with it.
   * @return The resolved value.
   */
  resolveValue(value, depth, userActivated, keepPending, parentSignal) {
    if (depth > MAX_DYNAMIC_VALUE_DEPTH) {
      const err = new A2uiExpressionError(`Maximum dynamic value nesting depth exceeded (${MAX_DYNAMIC_VALUE_DEPTH})`);
      this.dispatchExpressionError(err, "DynamicValue");
      return keepPending ? this.failedArgument(err) : void 0;
    }
    if (value === null || typeof value !== "object" || isThenable(value)) {
      return value;
    }
    if (Array.isArray(value)) {
      if (!this.containsDynamicValue(value)) {
        return value;
      }
      return value.map((item) => this.resolveValue(item, depth + 1, userActivated, keepPending, parentSignal));
    }
    const rec = value;
    if (this.isDataBindingObject(rec)) {
      const bindingPath = rec["@path"] ?? rec.path;
      const absolutePath = this.resolvePath(bindingPath);
      const val = this.dataModel.get(absolutePath);
      if (val === void 0) {
        this.emitMissingDataBindingWarning(absolutePath);
      }
      return val;
    }
    if (this.isFunctionCallObject(rec)) {
      return this.resolveFunctionCallValue(rec, depth, userActivated, keepPending, parentSignal);
    }
    return this.resolvePlainObjectValue(rec, depth, userActivated, keepPending, parentSignal);
  }
  /**
   * Resolves a function call by validating arguments and invoking the function.
   *
   * An asynchronous function returns a pending Promise. Outside function
   * arguments (`!keepPending`), the Promise is returned with its rejection
   * turned into an `EXPRESSION_ERROR` on the surface, since nothing else would
   * report it; inside the arguments of another call (`keepPending`) it is
   * wrapped so the inner call reports its own rejection once and resolves to a
   * `FailedArgument` that stops the enclosing call from executing.
   *
   * When an argument fails, the call is aborted, and with it the calls in its
   * other arguments: one that has not sent its agent call yet does not send
   * it, and one that fails later reports nothing.
   *
   * @param call Function call definition to execute.
   * @param depth Current recursion depth for nested expression tracking.
   * @param userActivated Whether the evaluation was initiated by an active user action.
   * @param keepPending Whether the call is nested inside a function argument.
   * @param parentSignal Abort signal of the enclosing call, if any.
   * @return The resolved function return value.
   */
  resolveFunctionCallValue(call, depth, userActivated, keepPending, parentSignal) {
    var _a2;
    const callName = call["@call"] ?? call.call;
    const targetCatalog = this.resolveCallCatalog(callName, call);
    if (!targetCatalog) {
      return keepPending ? this.failedArgument(void 0) : void 0;
    }
    const activeCatalogId = !callName.startsWith("@") ? targetCatalog.id : void 0;
    const scope = userActivated && !this.isUserActivated || activeCatalogId !== void 0 ? this.withFlags({
      userActivated: userActivated && !this.isUserActivated,
      activeCatalogId,
      activeCatalog: activeCatalogId !== void 0 ? targetCatalog : void 0
    }) : this;
    const fnDecl = !callName.startsWith("@") ? (_a2 = targetCatalog.functions) == null ? void 0 : _a2.get(callName) : void 0;
    if (fnDecl) {
      try {
        assertFunctionPermissions(fnDecl, scope);
      } catch (e) {
        if (scope.isAgentCaller && isInvalidFunctionCallError(e)) {
          throw e;
        }
        scope.dispatchExpressionError(e, callName);
        return keepPending ? scope.failedArgument(e) : void 0;
      }
    }
    try {
      validateFunctionArgs(callName, call.args, targetCatalog);
    } catch (e) {
      this.dispatchExpressionError(e, callName);
      return keepPending ? this.failedArgument(e) : void 0;
    }
    const abortController = linkedAbortController(parentSignal);
    const args = {};
    for (const [key, argVal] of Object.entries(call.args ?? {})) {
      const arg = this.resolveValue(argVal, depth + 1, userActivated, true, abortController.signal);
      const failed = findFailedArgument(arg);
      if (failed) {
        abortController.abort();
        return keepPending ? failed : void 0;
      }
      defineOwn(args, key, arg);
    }
    abortOnFailedArgument(args, abortController);
    const result = scope.evaluateFunctionReactive(callName, args, targetCatalog.invoker, abortController.signal, keepPending);
    if (result === void 0) {
      return void 0;
    }
    if (result instanceof FailedArgument) {
      abortController.abort();
      return keepPending ? result : void 0;
    }
    if (isThenable(result)) {
      if (keepPending) {
        return scope.keepPendingResult(result, callName, abortController.signal);
      }
      return Promise.resolve(result).then((value) => {
        if (value instanceof FailedArgument) {
          return void 0;
        }
        return isSignal(value) ? peekValue(value) : value;
      }, (e) => {
        scope.dispatchExpressionError(e, callName);
        return void 0;
      });
    }
    return isSignal(result) ? peekValue(result) : result;
  }
  /**
   * Recursively resolves dynamic values nested inside a plain object.
   *
   * @param rec Plain object dictionary to resolve.
   * @param depth Current recursion depth for nested expression tracking.
   * @param userActivated Whether the evaluation was initiated by an active user action.
   * @param keepPending Whether the object is nested inside a function argument.
   * @param parentSignal Abort signal of the enclosing call, if any.
   * @return A copy of the object with all nested dynamic values resolved.
   */
  resolvePlainObjectValue(rec, depth, userActivated, keepPending, parentSignal) {
    if (this.atLeastV10) {
      validateReservedDirectives(Object.keys(rec), this.surfaceProtocolVersion);
    }
    if (!this.containsDynamicValue(rec)) {
      return rec;
    }
    const resolved = {};
    for (const [k, v] of Object.entries(rec)) {
      const key = this.atLeastV10 ? unescapeObjectKey(k) : k;
      defineOwn(resolved, key, this.resolveValue(v, depth + 1, userActivated, keepPending, parentSignal));
    }
    return resolved;
  }
  /**
   * Reactively listens to changes in a DynamicValue.
   *
   * Whenever the underlying data or function dependencies change, the `onChange`
   * callback fires with the freshly evaluated result.
   *
   * @template V Expected type of the resolved value.
   * @param value The DynamicValue or raw value to evaluate and observe.
   * @param onChange Callback fired whenever the evaluated result changes.
   * @return A subscription containing the current value and an `unsubscribe` method.
   */
  subscribeDynamicValue(value, onChange) {
    const sig = this.resolveSignal(value);
    let isSync = true;
    let currentValue = peekValue(sig);
    const dispose = effect(() => {
      const val = getValue(sig);
      currentValue = val;
      if (!isSync) {
        onChange(val);
      }
    });
    isSync = false;
    return {
      get value() {
        return currentValue;
      },
      unsubscribe: () => {
        var _a2;
        dispose();
        (_a2 = sig.unsubscribe) == null ? void 0 : _a2.call(sig);
      }
    };
  }
  /**
   * Resolves a DynamicValue into a reactive Signal.
   *
   * Recursively resolves any nested path bindings or function calls into a
   * single reactive `Signal`. Changes to underlying data or function dependencies
   * cause the signal's value to update.
   *
   * @template V Expected type of the signal value.
   * @param value The DynamicValue or raw value to evaluate and observe.
   * @param depth The current recursion depth when evaluating nested arguments or expressions.
   * @return A reactive Signal containing the result of the evaluation.
   */
  resolveSignal(value, depth = 0) {
    return this.resolveSignalValue(value, depth, false);
  }
  /**
   * Resolves a DynamicValue into a reactive Signal, as {@link resolveSignal}.
   *
   * Inside the arguments of a function call (`keepPending`), the pending
   * result of an asynchronous function stays in its signal as a Promise, so
   * the invoker of the enclosing call waits for it before validating and
   * running, as it does when the value is resolved once. Elsewhere the
   * signal holds `undefined` until the result settles.
   *
   * @param value The DynamicValue or raw value to evaluate and observe.
   * @param depth The current recursion depth.
   * @param keepPending Whether the value is (part of) a function argument.
   * @return A reactive Signal containing the result of the evaluation.
   */
  resolveSignalValue(value, depth, keepPending) {
    var _a2, _b;
    if (depth > MAX_DYNAMIC_VALUE_DEPTH) {
      const err = new A2uiExpressionError(`Maximum dynamic value nesting depth exceeded (${MAX_DYNAMIC_VALUE_DEPTH})`);
      this.dispatchExpressionError(err, typeof value === "object" && value && ("@call" in value || "call" in value) ? value["@call"] ?? value.call : "DynamicValue");
      return signal(keepPending ? this.failedArgument(err) : void 0);
    }
    if (typeof value !== "object" || value === null) {
      return signal(value);
    }
    if (isThenable(value)) {
      if (keepPending) {
        return signal(this.keepPendingResult(value, "DynamicValue"));
      }
      const pendingSig = signal(void 0);
      this.settleIntoSignal(pendingSig, value, "DynamicValue");
      return pendingSig;
    }
    if (Array.isArray(value)) {
      if (!this.containsDynamicValue(value)) {
        return signal(value);
      }
      const itemSignals = value.map((item) => this.resolveSignalValue(item, depth + 1, keepPending));
      const resultSig = computed(() => itemSignals.map((s) => getValue(s)));
      resultSig.unsubscribe = () => {
        var _a3;
        for (const s of itemSignals) {
          (_a3 = s.unsubscribe) == null ? void 0 : _a3.call(s);
        }
      };
      return resultSig;
    }
    const rec = value;
    if (this.isDataBindingObject(rec)) {
      const bindingPath = rec["@path"] ?? rec.path;
      const absolutePath = this.resolvePath(bindingPath);
      this.emitMissingDataBindingWarning(absolutePath);
      return this.dataModel.getSignal(absolutePath);
    }
    if (this.isFunctionCallObject(rec)) {
      const call = rec;
      const callName = call["@call"] ?? call.call;
      const targetCatalog = this.resolveCallCatalog(callName, call);
      if (!targetCatalog) {
        return signal(keepPending ? this.failedArgument(void 0) : void 0);
      }
      const activeCatalogId = !callName.startsWith("@") ? targetCatalog.id : void 0;
      const scope = this.withFlags({
        passive: true,
        activeCatalogId,
        activeCatalog: activeCatalogId !== void 0 ? targetCatalog : void 0
      });
      const fnDecl = !callName.startsWith("@") ? (_a2 = targetCatalog.functions) == null ? void 0 : _a2.get(callName) : void 0;
      if (fnDecl) {
        try {
          assertFunctionPermissions(fnDecl, scope);
        } catch (e) {
          if (scope.isAgentCaller && isInvalidFunctionCallError(e)) {
            throw e;
          }
          scope.dispatchExpressionError(e, callName);
          return signal(keepPending ? scope.failedArgument(e) : void 0);
        }
      }
      try {
        validateFunctionArgs(callName, call.args, targetCatalog);
      } catch (e) {
        this.dispatchExpressionError(e, callName);
        return signal(keepPending ? this.failedArgument(e) : void 0);
      }
      const argSignals = {};
      for (const [key, argVal] of Object.entries(call.args ?? {})) {
        argSignals[key] = this.resolveSignalValue(argVal, depth + 1, true);
      }
      const keys = Object.keys(argSignals);
      if (keys.length === 0 || scope.isAgentCaller) {
        return scope.resolveImmediateFunctionSignal(callName, keys, argSignals, targetCatalog.invoker, keepPending);
      }
      const resultSig = signal(void 0);
      let abortController;
      let innerUnsubscribe;
      let failedArgsKey;
      const argsSig = computed(() => {
        const argsRecord = {};
        for (let i = 0; i < keys.length; i++) {
          defineOwn(argsRecord, keys[i], getValue(argSignals[keys[i]]));
        }
        return argsRecord;
      });
      const stopper = effect(() => {
        let argsKey;
        try {
          const args = getValue(argsSig);
          argsKey = canonicalJsonKey(args);
          if (argsKey !== void 0 && argsKey === failedArgsKey) {
            return;
          }
          failedArgsKey = void 0;
          if (abortController)
            abortController.abort();
          if (innerUnsubscribe) {
            innerUnsubscribe();
            innerUnsubscribe = void 0;
          }
          const evaluation = new AbortController();
          abortController = evaluation;
          const evaluatedKey = argsKey;
          const markFailed = () => {
            if (!evaluation.signal.aborted) {
              failedArgsKey = evaluatedKey;
            }
          };
          const res = scope.evaluateFunctionReactive(callName, args, targetCatalog.invoker, evaluation.signal, keepPending);
          if (isSignal(res)) {
            setValue(resultSig, peekValue(res));
            innerUnsubscribe = effect(() => {
              setValue(resultSig, getValue(res));
            });
          } else if (isThenable(res)) {
            if (keepPending) {
              setValue(resultSig, scope.keepPendingResult(res, callName, evaluation.signal, {
                onSignal: (inner) => scope.forwardSignal(resultSig, inner, evaluation.signal),
                onFailure: markFailed
              }));
            } else {
              scope.settleIntoSignal(resultSig, res, callName, evaluation.signal, markFailed);
            }
          } else if (res instanceof FailedArgument) {
            markFailed();
            setValue(resultSig, keepPending ? res : this.atLeastV10 ? null : void 0);
          } else {
            setValue(resultSig, res);
          }
        } catch (e) {
          failedArgsKey = argsKey;
          scope.dispatchExpressionError(e, callName);
          setValue(resultSig, keepPending ? scope.failedArgument(e) : void 0);
        }
      });
      resultSig.unsubscribe = () => {
        var _a3, _b2;
        stopper();
        if (innerUnsubscribe)
          innerUnsubscribe();
        if (abortController)
          abortController.abort();
        for (let i = 0; i < keys.length; i++) {
          (_b2 = (_a3 = argSignals[keys[i]]).unsubscribe) == null ? void 0 : _b2.call(_a3);
        }
      };
      return resultSig;
    }
    if (this.atLeastV10) {
      validateReservedDirectives(Object.keys(rec), this.surfaceProtocolVersion);
    }
    if (!this.containsDynamicValue(rec)) {
      return signal(value);
    }
    const entrySignals = Object.entries(rec).map(([k, v]) => {
      const key = this.atLeastV10 ? unescapeObjectKey(k) : k;
      return [key, this.resolveSignalValue(v, depth + 1, keepPending)];
    });
    const objSig = computed(() => {
      const resolved = {};
      for (const [k, s] of entrySignals) {
        defineOwn(resolved, k, getValue(s));
      }
      return resolved;
    });
    const prevUnsubscribe = (_b = objSig.unsubscribe) == null ? void 0 : _b.bind(objSig);
    objSig.unsubscribe = () => {
      var _a3;
      prevUnsubscribe == null ? void 0 : prevUnsubscribe();
      for (const [, s] of entrySignals) {
        (_a3 = s.unsubscribe) == null ? void 0 : _a3.call(s);
      }
    };
    return objSig;
  }
  handleInvalidAction(message) {
    var _a2, _b;
    (_b = this.surface) == null ? void 0 : _b.dispatchError({
      code: "INVALID_ACTION",
      surfaceId: (_a2 = this.surface) == null ? void 0 : _a2.id,
      message
    });
    return void 0;
  }
  /**
   * Resolves the `context` entries and `userMessage` of an event action.
   *
   * The entries are resolved in declared order, then `userMessage`, one at a
   * time: an entry that waits on an asynchronous call, such as an agent
   * function call, settles before the next entry is evaluated. The first entry
   * that fails stops the resolution, so no later entry is evaluated and no
   * later agent call is sent.
   *
   * @param ev The event to resolve.
   * @param options `userActivation` as passed to {@link resolveAction}.
   * @return The resolved event, a Promise of it when an entry waits on an
   *   asynchronous call, or `undefined` (or a Promise of it) when the event is
   *   invalid or an entry failed. Every failure has been reported by then.
   */
  resolveActionEventObject(ev, options) {
    if (typeof ev.name !== "string" || ev.name.length === 0) {
      return this.handleInvalidAction("Action event is missing required 'name' string.");
    }
    const userActivated = (options == null ? void 0 : options.userActivation) ?? true;
    const scope = this.withFlags({ action: true, passive: (options == null ? void 0 : options.userActivation) === false });
    const contextEntries = ev.context && typeof ev.context === "object" && !Array.isArray(ev.context) ? Object.entries(ev.context) : void 0;
    const hasUserMessage = ev.userMessage !== void 0;
    const entryCount = ((contextEntries == null ? void 0 : contextEntries.length) ?? 0) + (hasUserMessage ? 1 : 0);
    const resolvedContext = {};
    let resolvedUserMessage = void 0;
    const finish = () => {
      const resolvedEvent = { ...ev };
      if (contextEntries) {
        resolvedEvent.context = resolvedContext;
      }
      if (ev.context === void 0) {
        delete resolvedEvent.context;
      }
      if (hasUserMessage) {
        if (resolvedUserMessage === void 0 || resolvedUserMessage === null) {
          delete resolvedEvent.userMessage;
        } else if (typeof resolvedUserMessage !== "string") {
          return this.handleInvalidAction("Action event 'userMessage' must resolve to a string.");
        } else {
          resolvedEvent.userMessage = resolvedUserMessage;
        }
      }
      return resolvedEvent;
    };
    const resolveFrom = (start) => {
      var _a2, _b;
      for (let index = start; index < entryCount; index++) {
        const contextEntry = contextEntries == null ? void 0 : contextEntries[index];
        const entryController = new AbortController();
        let value;
        try {
          value = scope.resolveValue(contextEntry ? contextEntry[1] : ev.userMessage, 0, userActivated, true, entryController.signal);
        } catch (e) {
          entryController.abort();
          (_b = this.surface) == null ? void 0 : _b.dispatchError({
            code: "EXPRESSION_ERROR",
            surfaceId: (_a2 = this.surface) == null ? void 0 : _a2.id,
            message: `Action event ${contextEntry ? `context entry '${contextEntry[0]}'` : "userMessage"} is invalid: ${(e == null ? void 0 : e.message) ?? String(e)}`
          });
          return void 0;
        }
        const store = (settled2) => {
          if (findFailedArgument(settled2)) {
            entryController.abort();
            return false;
          }
          if (contextEntry) {
            defineOwn(resolvedContext, contextEntry[0], settled2);
          } else {
            resolvedUserMessage = settled2;
          }
          return true;
        };
        const settled = settleDeep(value);
        if (isThenable(settled)) {
          return Promise.resolve(settled).then((settledValue) => store(settledValue) ? resolveFrom(index + 1) : void 0, (e) => {
            entryController.abort();
            scope.dispatchExpressionError(e, "DynamicValue");
            return void 0;
          });
        }
        if (!store(settled)) {
          return void 0;
        }
      }
      return finish();
    };
    return resolveFrom(0);
  }
  executeActionFunctionCall(action, options) {
    let callTarget = "functionCall" in action ? action.functionCall : action;
    if (callTarget && typeof callTarget === "object") {
      const callName = callTarget["@call"] ?? callTarget.call;
      if (typeof callName === "string") {
        callTarget = this.atLeastV10 && !("@call" in callTarget) ? { "@call": callName, ...callTarget } : !this.atLeastV10 && !("call" in callTarget) ? { call: callName, ...callTarget } : callTarget;
      }
    }
    const userActivated = (options == null ? void 0 : options.userActivation) ?? true;
    const scope = this.withFlags({ action: true, passive: (options == null ? void 0 : options.userActivation) === false });
    return scope.resolveValue(callTarget, 0, userActivated, false);
  }
  /**
   * Resolves an action by evaluating its top-level dynamic values.
   *
   * For event actions, resolves each value in the context map, then
   * `userMessage`, in order and one at a time (see the protocol's event
   * actions). For function call actions, evaluates the function call.
   *
   * A `userMessage` that resolves to `null` or `undefined` is left out of the
   * resolved event; one that resolves to any other non-string is reported as
   * an `INVALID_ACTION`, and the action resolves to `undefined`.
   *
   * `options.userActivation` applies to both kinds: a function that requires
   * user activation runs, or is sent to the agent, only when the action is
   * user-activated (the default), and is refused when it is `false`.
   *
   * @param action The Action object to resolve.
   * @param options Whether the action was initiated by an active user gesture.
   * @return For an event action, the action with its context and
   *   `userMessage` resolved, or a Promise of it when an entry waits on an
   *   asynchronous call such as an agent function call. `undefined`, or a
   *   Promise of `undefined`, when the action is invalid or an entry failed;
   *   the failure has then been reported and the action must not be
   *   dispatched. For a function call action, the function's result.
   */
  resolveAction(action, options) {
    if ("event" in action && typeof action.event === "object" && action.event !== null) {
      const resolvedEvent = this.resolveActionEventObject(action.event, options);
      const withEvent = (event) => event === void 0 ? void 0 : { ...action, event };
      return isThenable(resolvedEvent) ? Promise.resolve(resolvedEvent).then(withEvent) : withEvent(resolvedEvent);
    }
    if ("name" in action) {
      return this.resolveActionEventObject(action, options);
    }
    if ("functionCall" in action || "call" in action || "@call" in action) {
      return this.executeActionFunctionCall(action, options);
    }
    return action;
  }
  /**
   * Resolves the catalog against which a function call executes.
   *
   * From v1.0, reserved `@`-prefixed system functions such as `@index` belong
   * to no catalog, so they resolve to the built-in system function set
   * whatever the surface's catalogs are. Before v1.0 a call cannot select a
   * catalog, so a `catalogId` on it is ignored and the call runs in the
   * surface catalog.
   *
   * @param name Name of the function being called.
   * @param catalogId Identifier of the catalog named by the call, if specified.
   * @param namesCatalog Whether the call carries a `catalogId` key, whatever
   *   its value.
   * @return The resolved Catalog instance, or the surface default catalog if omitted.
   * @throws {A2uiExpressionError} If, from v1.0, a call to a reserved `@`
   *   system function names a catalog: such a function belongs to no catalog,
   *   so the call is a malformed expression.
   * @throws {A2uiCatalogError} If the call names a catalog ID that cannot be
   *   resolved on this surface, or names none on a surface without a default
   *   catalog. This is reported as a catalog fault rather than a missing
   *   function, since the function may exist in a catalog that is not
   *   available here.
   */
  resolveFunctionCatalog(name, catalogId, namesCatalog) {
    if (this.atLeastV10 && name.startsWith("@")) {
      if (namesCatalog) {
        throw new A2uiExpressionError(`System function '${name}' belongs to no catalog and must not name a catalogId.`, name);
      }
      return getSystemFunctionCatalog();
    }
    const effectiveCatalogId = this.atLeastV10 ? catalogId : void 0;
    if (typeof effectiveCatalogId === "string") {
      const activeCatalog = this.lookupActiveCatalog(effectiveCatalogId);
      if (activeCatalog) {
        return activeCatalog;
      }
    }
    if (!this.surface) {
      throw new A2uiCatalogError(`No surface available to resolve catalog: ${catalogId ?? "default"}`);
    }
    return resolveSurfaceCatalog(this.surface, effectiveCatalogId, `Function call '${name}'`);
  }
  /**
   * Resolves the catalog a function call runs in, dispatching a
   * `CATALOG_ERROR` to the surface when it cannot be resolved, and an
   * `EXPRESSION_ERROR` for any other failure, such as a system function call
   * that names a catalog.
   *
   * @param name Name of the function being called.
   * @param call The function call, whose `catalogId` selects the catalog.
   * @return The resolved Catalog instance, or `undefined` if resolution failed.
   */
  resolveCallCatalog(name, call) {
    try {
      return this.resolveFunctionCatalog(name, call.catalogId, "catalogId" in call);
    } catch (e) {
      if (e instanceof A2uiCatalogError && this.surface) {
        this.surface.dispatchError({
          code: "CATALOG_ERROR",
          message: e.message,
          expression: name
        });
      } else {
        this.dispatchExpressionError(e, name);
      }
      return void 0;
    }
  }
  /**
   * Returns a view of this context with evaluation flags added.
   *
   * The view shares everything else with this context. A call evaluated
   * through it keeps the flags for as long as it runs, including the parts
   * that run after its pending arguments settle, instead of reading flags
   * that were reset when the synchronous part returned.
   *
   * @param flags The flags to add to those of this context.
   * @return The view.
   */
  withFlags(flags) {
    const view = Object.create(this);
    view._isUserActivated = this._isUserActivated || Boolean(flags.userActivated);
    view._isPassiveEvaluation = this._isPassiveEvaluation || Boolean(flags.passive);
    view._isActionExecution = this._isActionExecution || Boolean(flags.action);
    view._noAgentRouting = this._noAgentRouting || Boolean(flags.noAgentRouting);
    view._isAgentCaller = this._isAgentCaller || Boolean(flags.agentCaller);
    view._activeCatalogId = flags.activeCatalogId ?? this._activeCatalogId;
    view._activeCatalog = flags.activeCatalog !== void 0 ? flags.activeCatalog : flags.activeCatalogId !== void 0 && flags.activeCatalogId !== this._activeCatalogId ? void 0 : this._activeCatalog;
    if (flags.activeCatalogId !== void 0 || flags.activeCatalog !== void 0) {
      view._cachedAtLeastV10 = void 0;
    }
    return view;
  }
  /**
   * The catalog ID of the catalog function currently executing in this context
   * or an ancestor context, if any.
   */
  get activeCatalogId() {
    var _a2;
    return this._activeCatalogId ?? ((_a2 = this.parent) == null ? void 0 : _a2.activeCatalogId);
  }
  /**
   * The active `Catalog` instance attached to the nearest active catalog scope,
   * stopping at the closest context that defines `_activeCatalogId`.
   */
  get activeCatalog() {
    var _a2;
    if (this._activeCatalogId !== void 0) {
      return this._activeCatalog;
    }
    return (_a2 = this.parent) == null ? void 0 : _a2.activeCatalog;
  }
  /**
   * Looks up a scoped active `Catalog` instance matching `catalogId` on the
   * nearest active catalog scope.
   */
  lookupActiveCatalog(catalogId) {
    const active = this.activeCatalog;
    return (active == null ? void 0 : active.id) === catalogId ? active : void 0;
  }
  /**
   * Whether a call the renderer does not implement may be sent to the agent.
   * It may not in an evaluation that cannot wait for the answer, such as the
   * arguments of an agent's `callRendererFunction`.
   */
  get allowsAgentRouting() {
    var _a2;
    return !this._noAgentRouting && (((_a2 = this.parent) == null ? void 0 : _a2.allowsAgentRouting) ?? true);
  }
  get isAgentCaller() {
    var _a2;
    return this._isAgentCaller || Boolean((_a2 = this.parent) == null ? void 0 : _a2.isAgentCaller);
  }
  /**
   * The value of a failed call inside the arguments of another call.
   *
   * From v1.0 it is a `FailedArgument`, which stops the enclosing call. Before
   * v1.0 it is `undefined`, as it always was.
   *
   * @param error The failure.
   * @return The value standing for the failed call.
   */
  failedArgument(error) {
    return this.atLeastV10 ? new FailedArgument(error) : void 0;
  }
  /**
   * Evaluates a function call immediately (for zero-arg or agent-initiated
   * calls) and wraps its result in a `Signal` that cleans up argument
   * subscriptions and aborts pending work when unsubscribed.
   *
   * @template V Expected return type of the function evaluation.
   * @param callName Name of the function to evaluate.
   * @param keys Argument names in `argSignals`.
   * @param argSignals Resolved argument signals to read and clean up.
   * @param invoker Invoker of the catalog the call resolved to.
   * @param keepPending Whether the call is nested inside a function argument.
   * @return A `Signal` holding the evaluated result.
   */
  resolveImmediateFunctionSignal(callName, keys, argSignals, invoker, keepPending) {
    var _a2, _b, _c;
    const args = {};
    for (let i = 0; i < keys.length; i++) {
      defineOwn(args, keys[i], getValue(argSignals[keys[i]]));
    }
    const abortController = new AbortController();
    let result;
    try {
      result = this.evaluateFunctionReactive(callName, args, invoker, abortController.signal, keepPending);
    } catch (e) {
      abortController.abort();
      for (let i = 0; i < keys.length; i++) {
        (_b = (_a2 = argSignals[keys[i]]).unsubscribe) == null ? void 0 : _b.call(_a2);
      }
      throw e;
    }
    if (isSignal(result)) {
      const inner = result;
      const prevUnsubscribe = (_c = inner.unsubscribe) == null ? void 0 : _c.bind(inner);
      const wrapped = computed(() => getValue(inner));
      wrapped.unsubscribe = () => {
        var _a3, _b2;
        abortController.abort();
        prevUnsubscribe == null ? void 0 : prevUnsubscribe();
        for (let i = 0; i < keys.length; i++) {
          (_b2 = (_a3 = argSignals[keys[i]]).unsubscribe) == null ? void 0 : _b2.call(_a3);
        }
      };
      return wrapped;
    }
    let sig;
    if (isThenable(result)) {
      const pendingSig = signal(void 0);
      if (keepPending) {
        setValue(pendingSig, this.keepPendingResult(result, callName, abortController.signal, {
          onSignal: (inner) => this.forwardSignal(pendingSig, inner, abortController.signal)
        }));
      } else {
        this.settleIntoSignal(pendingSig, result, callName, abortController.signal);
      }
      sig = pendingSig;
    } else if (result instanceof FailedArgument) {
      sig = signal(keepPending ? result : this.atLeastV10 ? null : void 0);
    } else {
      sig = signal(result);
    }
    sig.unsubscribe = () => {
      var _a3, _b2;
      abortController.abort();
      for (let i = 0; i < keys.length; i++) {
        (_b2 = (_a3 = argSignals[keys[i]]).unsubscribe) == null ? void 0 : _b2.call(_a3);
      }
    };
    return sig;
  }
  /**
   * Evaluates a catalog function and returns its reactive Signal or static value.
   *
   * Invokes the function with this context through the invoker of the
   * catalog the call resolved to, and dispatches an `EXPRESSION_ERROR` if
   * execution throws.
   *
   * @template V Expected return type of the function evaluation.
   * @param name Name of the function to evaluate.
   * @param args Resolved arguments to pass to the function.
   * @param invoker Invoker of the catalog the call resolved to.
   * @param abortSignal Optional abort signal to cancel asynchronous execution.
   * @param keepPending Whether the call is nested inside a function argument.
   * @return The evaluated result as a reactive `Signal` or static value, or `undefined` on failure.
   */
  evaluateFunctionReactive(name, args, invoker, abortSignal, keepPending = false) {
    try {
      return invoker(name, args, this, abortSignal);
    } catch (e) {
      if (this.isAgentCaller && isInvalidFunctionCallError(e)) {
        throw e;
      }
      this.dispatchExpressionError(e, name);
      return keepPending ? this.failedArgument(e) : void 0;
    }
  }
  /**
   * Wraps a pending function result nested inside a function argument.
   *
   * The inner call reports its own rejection once (attributed to `name`) and
   * resolves to a `FailedArgument` (`undefined` before v1.0), which stops the
   * enclosing call from executing or reporting a duplicate error. Settled
   * values are recorded so `settleDeep` can read them synchronously if a
   * sibling reactive dependency changes later.
   *
   * @param pending The pending result.
   * @param name Name of the function that produced `pending`.
   * @param abortSignal Signal that marks the evaluation as stale.
   * @param handlers `onSignal` receives a `Signal` the result settles to, so
   *   a binding can follow its later values; `onFailure` runs when the result
   *   rejects. Neither runs once `abortSignal` has fired.
   * @return A Promise resolving to the settled value or a `FailedArgument`.
   */
  keepPendingResult(pending, name, abortSignal, handlers) {
    const tracked = Promise.resolve(pending).then((value) => {
      var _a2;
      const unwrapped = isSignal(value) ? peekValue(value) : value;
      recordSettledValue(tracked, unwrapped);
      if (isSignal(value) && !(abortSignal == null ? void 0 : abortSignal.aborted)) {
        (_a2 = handlers == null ? void 0 : handlers.onSignal) == null ? void 0 : _a2.call(handlers, value);
      }
      return unwrapped;
    }, (e) => {
      var _a2;
      if (!(abortSignal == null ? void 0 : abortSignal.aborted)) {
        if (!isCancellation(e))
          (_a2 = handlers == null ? void 0 : handlers.onFailure) == null ? void 0 : _a2.call(handlers);
        this.dispatchExpressionError(e, name);
      }
      const failed = this.failedArgument(e);
      recordSettledValue(tracked, failed);
      return failed;
    });
    return tracked;
  }
  /**
   * Writes the settled value of a pending function result into a signal.
   *
   * The signal keeps its current value while the result is pending. A
   * completion that arrives after `abortSignal` fired is ignored, since the
   * arguments changed or the subscription ended in the meantime. A result
   * that settles to a `Signal` is followed until `abortSignal` fires. A
   * rejection is dispatched as an `EXPRESSION_ERROR` and resets the signal,
   * as a synchronous failure of the same call would.
   *
   * @param sig The signal that exposes the result.
   * @param pending The pending result.
   * @param name Name of the function being evaluated.
   * @param abortSignal Signal that marks the evaluation as stale.
   * @param onFailure Runs when the result rejects, before subscribers see it.
   */
  settleIntoSignal(sig, pending, name, abortSignal, onFailure) {
    Promise.resolve(pending).then((value) => {
      var _a2;
      if ((abortSignal == null ? void 0 : abortSignal.aborted) || ((_a2 = this.surface) == null ? void 0 : _a2.disposed))
        return;
      if (value instanceof FailedArgument) {
        setValue(sig, this.atLeastV10 ? null : void 0);
      } else if (isSignal(value) && abortSignal) {
        this.forwardSignal(sig, value, abortSignal);
      } else {
        setValue(sig, isSignal(value) ? peekValue(value) : value);
      }
    }, (e) => {
      var _a2;
      if ((abortSignal == null ? void 0 : abortSignal.aborted) || ((_a2 = this.surface) == null ? void 0 : _a2.disposed))
        return;
      const cancelled = isCancellation(e);
      if (!cancelled)
        onFailure == null ? void 0 : onFailure();
      this.dispatchExpressionError(e, name);
      setValue(sig, !cancelled && this.atLeastV10 ? null : void 0);
    });
  }
  /**
   * Copies the values of `source` into `target` until `abortSignal` fires.
   *
   * @param target The signal that exposes the result.
   * @param source The signal a function returned.
   * @param abortSignal Signal that ends the forwarding.
   */
  forwardSignal(target, source, abortSignal) {
    if (abortSignal.aborted)
      return;
    const stop = effect(() => {
      setValue(target, getValue(source));
    });
    abortSignal.addEventListener("abort", () => stop(), { once: true });
  }
  /**
   * Dispatches an evaluation failure to the surface as an `EXPRESSION_ERROR`.
   *
   * Every failure other than an unresolvable catalog uses this code, including
   * a function missing from the catalog the call resolved to and an unknown
   * system function. Unresolvable catalogs are reported by
   * {@link resolveCallCatalog} as `CATALOG_ERROR`. A cancelled agent call
   * (an `A2uiRpcError` with code `CANCELLED`, as when its surface is deleted)
   * is not reported.
   *
   * @param e The error thrown while evaluating the call.
   * @param name Name of the function being evaluated.
   */
  dispatchExpressionError(e, name) {
    if (!this.surface || this.surface.disposed)
      return;
    if (isCancellation(e))
      return;
    if (e instanceof external_exports.ZodError || typeof e === "object" && e !== null && e.name === "ZodError") {
      const zodErr = e;
      const err = new A2uiExpressionError(`Validation failed for function '${name}': ${zodErr.message}`, name, zodErr.errors ?? zodErr.issues);
      this.surface.dispatchError({
        code: "EXPRESSION_ERROR",
        message: err.message,
        expression: name,
        details: err.details
      });
    } else if (e instanceof A2uiExpressionError) {
      this.surface.dispatchError({
        code: "EXPRESSION_ERROR",
        message: e.message,
        expression: e.expression,
        details: e.details
      });
    } else {
      const errObj = typeof e === "object" && e !== null ? e : {};
      const isAgentFailure = e instanceof A2uiRpcError;
      this.surface.dispatchError({
        code: this.isActionExecution && !isAgentFailure ? "EXECUTION_ERROR" : "EXPRESSION_ERROR",
        message: errObj.message ?? `An unexpected error occurred in function ${name}.`,
        expression: name,
        ...isAgentFailure && e.functionCallId ? { functionCallId: e.functionCallId } : {}
      });
    }
  }
  /**
   * Creates a child DataContext scoped to a deeper relative path.
   *
   * @param relativePath The path relative to the current context's path.
   * @param index Optional explicit iteration index for this nested scope.
   * @return A new DataContext instance pointing to the resolved absolute path.
   */
  nested(relativePath, index) {
    const newPath = this.resolvePath(relativePath);
    return new _DataContext(this.surface ?? this.dataModel, newPath, index, this);
  }
  resolvePath(path) {
    if (path.startsWith("/")) {
      return path;
    }
    let base = this.path;
    if (base.endsWith("/") && base.length > 1) {
      base = base.slice(0, -1);
    }
    if (path === "" || path === ".") {
      return base || "/";
    }
    if (base === "/")
      base = "";
    return `${base}/${path}`;
  }
};
(() => {
  registerDataContextInternals({
    withFlags: (ctx, flags) => ctx.withFlags(flags),
    resolveValue: (ctx, value, depth, userActivated, keepPending) => ctx.resolveValue(value, depth, userActivated, keepPending),
    allowsAgentRouting: (ctx) => ctx.allowsAgentRouting,
    isAgentCaller: (ctx) => ctx.isAgentCaller,
    resolveSignalValue: (ctx, value, depth, keepPending) => ctx.resolveSignalValue(value, depth, keepPending),
    activeCatalogId: (ctx) => ctx.activeCatalogId,
    activeCatalog: (ctx) => ctx.activeCatalog
  });
})();

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/common/metadata.js
function isPlainObject2(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function validateExtensionsMap(extensions) {
  if (!isPlainObject2(extensions)) {
    throw new A2uiValidationError("Invalid metadata.extensions: expected a plain object.");
  }
  for (const key of Object.keys(extensions)) {
    if (!isValidUax31Identifier(key)) {
      throw new A2uiValidationError(`Invalid UAX #31 extension identifier: "${key}". Keys MUST be Unicode identifiers (UAX #31).`);
    }
  }
}
function validateMetadata(metadata) {
  if (metadata === void 0)
    return;
  if (!isPlainObject2(metadata)) {
    throw new A2uiValidationError("Invalid metadata: expected a plain object.");
  }
  for (const key of Object.keys(metadata)) {
    if (key !== "extensions") {
      throw new A2uiValidationError(`Unexpected property "${key}" in metadata; only "extensions" is allowed.`);
    }
  }
  if ("extensions" in metadata && metadata.extensions !== void 0) {
    validateExtensionsMap(metadata.extensions);
  }
}
function cloneAndFreezeValue(value) {
  if (Array.isArray(value)) {
    const clonedArray = value.map((item) => cloneAndFreezeValue(item));
    return Object.freeze(clonedArray);
  }
  if (isPlainObject2(value)) {
    const clonedObj = {};
    for (const [key, entry] of Object.entries(value)) {
      if (entry !== void 0) {
        Object.defineProperty(clonedObj, key, {
          value: cloneAndFreezeValue(entry),
          enumerable: true,
          configurable: true,
          writable: true
        });
      }
    }
    return Object.freeze(clonedObj);
  }
  return value;
}
function mergeActionMetadata(payloadMetadata, callSiteMetadata) {
  validateMetadata(payloadMetadata);
  validateMetadata(callSiteMetadata);
  if (payloadMetadata === void 0 && callSiteMetadata === void 0) {
    return void 0;
  }
  if (payloadMetadata === void 0) {
    return cloneMetadata(callSiteMetadata);
  }
  if (callSiteMetadata === void 0) {
    return cloneMetadata(payloadMetadata);
  }
  const mergedExtensions = {};
  if (isPlainObject2(payloadMetadata.extensions)) {
    for (const [key, val] of Object.entries(payloadMetadata.extensions)) {
      Object.defineProperty(mergedExtensions, key, {
        value: val,
        enumerable: true,
        configurable: true,
        writable: true
      });
    }
  }
  if (isPlainObject2(callSiteMetadata.extensions)) {
    for (const [key, val] of Object.entries(callSiteMetadata.extensions)) {
      Object.defineProperty(mergedExtensions, key, {
        value: val,
        enumerable: true,
        configurable: true,
        writable: true
      });
    }
  }
  const merged = Object.keys(mergedExtensions).length > 0 ? { extensions: mergedExtensions } : {};
  return cloneMetadata(merged);
}
function cloneMetadata(metadata) {
  if (metadata === void 0)
    return void 0;
  validateMetadata(metadata);
  if (!metadata.extensions || Object.keys(metadata.extensions).length === 0) {
    return void 0;
  }
  return cloneAndFreezeValue(metadata);
}
function arraysEqual(a, b) {
  if (a.length !== b.length)
    return false;
  for (let i = 0; i < a.length; i++) {
    if (!jsonValueEquals(a[i], b[i]))
      return false;
  }
  return true;
}
function objectsEqual(a, b) {
  const keysA = Object.keys(a).filter((k) => a[k] !== void 0);
  const keysB = Object.keys(b).filter((k) => b[k] !== void 0);
  if (keysA.length !== keysB.length)
    return false;
  for (const key of keysA) {
    if (!Object.prototype.hasOwnProperty.call(b, key))
      return false;
    if (!jsonValueEquals(a[key], b[key]))
      return false;
  }
  return true;
}
function jsonValueEquals(a, b) {
  if (Object.is(a, b))
    return true;
  if (Array.isArray(a) && Array.isArray(b)) {
    return arraysEqual(a, b);
  }
  if (isPlainObject2(a) && isPlainObject2(b)) {
    return objectsEqual(a, b);
  }
  return false;
}
function metadataEquals(a, b) {
  return jsonValueEquals(a, b);
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/catalog/agent_function_brand.js
var AGENT_FUNCTION_BRAND = Symbol.for("@a2ui/web_core/AgentFunction");
function isAgentFunction(value) {
  return typeof value === "object" && value !== null && value[AGENT_FUNCTION_BRAND] === true && typeof value.handler === "function";
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/catalog/json_entries.js
var definitions = /* @__PURE__ */ new WeakMap();
function loadedDefinition(entry) {
  return definitions.get(entry);
}
function copyLoadedDefinition(source, target) {
  const definition = definitions.get(source);
  if (definition !== void 0) {
    definitions.set(target, definition);
  }
}
function defineViews(target, views) {
  for (const [key, compute] of Object.entries(views)) {
    let computed2 = false;
    let value;
    Object.defineProperty(target, key, {
      enumerable: true,
      get() {
        if (!computed2) {
          value = compute();
          computed2 = true;
        }
        return value;
      }
    });
  }
}
function isObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function stringList(value) {
  return Array.isArray(value) ? value.filter((item) => typeof item === "string") : void 0;
}
var JsonComponentApi = class {
  /**
   * @param name The component's name.
   * @param jsonSchema The component's definition, deeply frozen.
   * @param deriveSchema Derives the component's Zod schema from its definition.
   */
  constructor(name, jsonSchema, deriveSchema) {
    this.name = name;
    definitions.set(this, jsonSchema);
    defineViews(this, {
      schema: () => deriveSchema(jsonSchema),
      allowedParents: () => stringList(jsonSchema["allowedParents"]),
      allowedChildren: () => stringList(jsonSchema["allowedChildren"]),
      metadata: () => isObject(jsonSchema["metadata"]) ? jsonSchema["metadata"] : void 0
    });
    Object.freeze(this);
  }
  /** The component's JSON Schema definition, as its catalog document writes it. */
  get jsonSchema() {
    return definitions.get(this);
  }
};
var JsonFunctionApi = class {
  /**
   * @param name The function's name.
   * @param jsonSchema The function's definition, deeply frozen.
   * @param deriveSchema Derives the Zod schema of the function's arguments
   *     from its definition.
   */
  constructor(name, jsonSchema, deriveSchema) {
    this.name = name;
    definitions.set(this, jsonSchema);
    const props = isObject(jsonSchema["properties"]) ? jsonSchema["properties"] : void 0;
    const constant = (key) => {
      const property = props == null ? void 0 : props[key];
      return isObject(property) ? property["const"] : void 0;
    };
    defineViews(this, {
      schema: () => deriveSchema(jsonSchema),
      returnType: () => {
        const declared = jsonSchema["returnType"] ?? constant("returnType");
        return typeof declared === "string" ? declared : "any";
      },
      description: () => typeof jsonSchema["description"] === "string" ? jsonSchema["description"] : void 0,
      allowedCallers: () => jsonSchema["allowedCallers"] ?? constant("allowedCallers"),
      requiresUserActivation: () => jsonSchema["requiresUserActivation"] ?? constant("requiresUserActivation")
    });
    Object.freeze(this);
  }
  /** The function's JSON Schema definition, as its catalog document writes it. */
  get jsonSchema() {
    return definitions.get(this);
  }
};

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/catalog/spec_annotations.js
var annotations = /* @__PURE__ */ new WeakMap();
var rawDescribeMethods = /* @__PURE__ */ new WeakMap();
function cloneSchema(schema, description = schema.description) {
  var _a2, _b;
  const describeFn = rawDescribeMethods.get(schema) ?? ((_b = (_a2 = external_exports.ZodType) == null ? void 0 : _a2.prototype) == null ? void 0 : _b.describe) ?? schema.describe;
  return describeFn.call(schema, description);
}
function cloneWithDefAnnotation(schema, nextAnnotation, description = schema.description) {
  var _a2, _b;
  const copy = cloneSchema(schema, description);
  rawDescribeMethods.set(copy, ((_b = (_a2 = external_exports.ZodType) == null ? void 0 : _a2.prototype) == null ? void 0 : _b.describe) ?? copy.describe);
  annotations.set(copy, nextAnnotation);
  copy.describe = (nextDescription) => cloneWithDefAnnotation(copy, annotations.get(copy) ?? nextAnnotation, nextDescription);
  return copy;
}
function spec(schema, annotation) {
  const copy = cloneSchema(schema, schema.description);
  annotations.set(copy, { ...annotations.get(schema), ...annotation });
  return copy;
}
function specDef(name, schema, annotation = {}) {
  const copy = cloneWithDefAnnotation(schema, {
    ...annotations.get(schema),
    ...annotation,
    defName: name
  });
  annotations.set(copy, {
    ...annotations.get(copy),
    defName: name,
    defModel: copy
  });
  return copy;
}
function getSpecAnnotation(schema) {
  return typeof schema === "object" && schema !== null ? annotations.get(schema) : void 0;
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/v0_9/schema/common-types.js
var common_types_exports3 = {};
__export(common_types_exports3, {
  AccessibilityAttributesSchema: () => AccessibilityAttributesSchema3,
  ActionSchema: () => ActionSchema3,
  CheckRuleSchema: () => CheckRuleSchema3,
  CheckableSchema: () => CheckableSchema3,
  ChildListSchema: () => ChildListSchema3,
  CommonSchemas: () => CommonSchemas3,
  ComponentCommonSchema: () => ComponentCommonSchema3,
  ComponentIdSchema: () => ComponentIdSchema3,
  DataBindingSchema: () => DataBindingSchema3,
  DynamicBooleanSchema: () => DynamicBooleanSchema3,
  DynamicNumberSchema: () => DynamicNumberSchema3,
  DynamicStringListSchema: () => DynamicStringListSchema3,
  DynamicStringSchema: () => DynamicStringSchema3,
  DynamicValueSchema: () => DynamicValueSchema3,
  FunctionCallSchema: () => FunctionCallSchema3
});
var ComponentIdSchema3 = markChildRef(external_exports.string().describe("REF:#/$defs/ComponentId|The unique identifier for a component, used for both definitions and references within the same surface."), "component-id");
var DataBindingSchema3 = external_exports.object({ "path": external_exports.string().describe("A JSON Pointer path to a value in the data model.") }).strict().describe("REF:#/$defs/DataBinding");
var DynamicValueSchema3 = external_exports.union([
  external_exports.string(),
  external_exports.number(),
  external_exports.boolean(),
  external_exports.array(external_exports.any()),
  DataBindingSchema3,
  external_exports.lazy(() => FunctionCallSchema3)
]).describe("REF:#/$defs/DynamicValue|A value that can be a literal, a path, or a function call returning any type.");
var FunctionCallSchema3 = external_exports.object({
  "call": external_exports.string().describe("The name of the function to call."),
  "args": external_exports.record(external_exports.string(), external_exports.union([
    DynamicValueSchema3,
    external_exports.record(external_exports.string(), external_exports.any()).describe("A literal object argument (e.g. configuration).")
  ])).describe("Arguments passed to the function.").optional(),
  "returnType": external_exports.enum(["string", "number", "boolean", "array", "object", "any", "void"]).describe("The expected return type of the function call.").default("boolean")
}).describe("REF:#/$defs/FunctionCall|Invokes a named function on the client.");
var DynamicStringSchema3 = external_exports.union([external_exports.string(), DataBindingSchema3, FunctionCallSchema3]).describe("REF:#/$defs/DynamicString|Represents a string");
var AccessibilityAttributesSchema3 = external_exports.object({ "label": DynamicStringSchema3.optional(), "description": DynamicStringSchema3.optional() }).describe("REF:#/$defs/AccessibilityAttributes|Attributes to enhance accessibility when using assistive technologies like screen readers.");
var ComponentCommonSchema3 = external_exports.object({ "id": ComponentIdSchema3, "accessibility": AccessibilityAttributesSchema3.optional() }).describe("REF:#/$defs/ComponentCommon");
var ChildListSchema3 = markChildRef(external_exports.union([
  external_exports.array(ComponentIdSchema3).describe("A static list of child component IDs."),
  external_exports.object({
    "componentId": ComponentIdSchema3,
    "path": external_exports.string().describe("The path to the list of component property objects in the data model.")
  }).strict().describe("A template for generating a dynamic list of children from a data model list. The `componentId` is the component to use as a template.")
]).describe("REF:#/$defs/ChildList"), "child-list");
var DynamicNumberSchema3 = external_exports.union([external_exports.number(), DataBindingSchema3, FunctionCallSchema3]).describe("REF:#/$defs/DynamicNumber|Represents a value that can be either a literal number, a path to a number in the data model, or a function call returning a number.");
var DynamicBooleanSchema3 = external_exports.union([external_exports.boolean(), DataBindingSchema3, FunctionCallSchema3]).describe("REF:#/$defs/DynamicBoolean|A boolean value that can be a literal, a path, or a function call returning a boolean.");
var DynamicStringListSchema3 = external_exports.union([external_exports.array(external_exports.string()), DataBindingSchema3, FunctionCallSchema3]).describe("REF:#/$defs/DynamicStringList|Represents a value that can be either a literal array of strings, a path to a string array in the data model, or a function call returning a string array.");
var CheckRuleSchema3 = external_exports.object({
  "condition": DynamicBooleanSchema3,
  "message": external_exports.string().describe("The error message to display if the check fails.")
}).strict().describe("REF:#/$defs/CheckRule|A single validation rule applied to an input component.");
var CheckableSchema3 = external_exports.object({
  "checks": external_exports.array(CheckRuleSchema3).describe("A list of checks to perform. These are function calls that must return a boolean indicating validity.").optional()
}).describe("REF:#/$defs/Checkable|Properties for components that support client-side checks.");
var ActionSchema3 = external_exports.union([
  external_exports.object({
    "event": external_exports.object({
      "name": external_exports.string().describe("The name of the action to be dispatched to the server."),
      "context": external_exports.record(external_exports.string(), DynamicValueSchema3).describe("A JSON object containing the key-value pairs for the action context. Values can be literals or paths. Use literal values unless the value must be dynamically bound to the data model. Do NOT use paths for static IDs.").optional()
    }).strict().describe("The event to dispatch to the server.")
  }).strict().describe("Triggers a server-side event."),
  external_exports.object({ "functionCall": FunctionCallSchema3 }).strict().describe("Executes a local client-side function.")
]).describe("REF:#/$defs/Action|Defines an interaction handler that can either trigger a server-side event or execute a local client-side function.");
var CommonSchemas3 = {
  ComponentId: ComponentIdSchema3,
  DataBinding: DataBindingSchema3,
  DynamicValue: DynamicValueSchema3,
  FunctionCall: FunctionCallSchema3,
  DynamicString: DynamicStringSchema3,
  AccessibilityAttributes: AccessibilityAttributesSchema3,
  ComponentCommon: ComponentCommonSchema3,
  ChildList: ChildListSchema3,
  DynamicNumber: DynamicNumberSchema3,
  DynamicBoolean: DynamicBooleanSchema3,
  DynamicStringList: DynamicStringListSchema3,
  CheckRule: CheckRuleSchema3,
  Checkable: CheckableSchema3,
  Action: ActionSchema3
};

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/catalog/component_envelope.js
var COMPONENT_MIXIN_KEYS = ["metadata", "catalogId", "accessibility", "checks"];
var AT_COMPONENT_MIXIN_KEYS = new Set(COMPONENT_MIXIN_KEYS.map(atMixinKey));
function atMixinKey(key) {
  return `@${key}`;
}
var standardMixinSchemas = /* @__PURE__ */ new WeakSet();
function markStandardMixinSchema(schema) {
  standardMixinSchemas.add(schema);
  return schema;
}
for (const types of [common_types_exports2, common_types_exports3, common_types_exports]) {
  for (const [key, prop] of Object.entries(types.ComponentCommonSchema.shape)) {
    if (key !== "id")
      markStandardMixinSchema(prop);
  }
  for (const prop of Object.values(types.CheckableSchema.shape)) {
    markStandardMixinSchema(prop);
  }
  markStandardMixinSchema(types.CheckRuleSchema);
  markStandardMixinSchema(types.AccessibilityAttributesSchema);
}
var EMPTY_LAYOUT = { customKeys: /* @__PURE__ */ new Set(), schemaKeys: /* @__PURE__ */ new Map() };
var layoutCache = /* @__PURE__ */ new WeakMap();
var INNER_TYPE_WRAPPERS = /* @__PURE__ */ new Set([
  "ZodOptional",
  "ZodNullable",
  "ZodDefault",
  "ZodCatch",
  "ZodReadonly"
]);
function unwrapSchemaLayer(def) {
  const typeName = def == null ? void 0 : def.typeName;
  if (typeName === "ZodEffects")
    return def.schema;
  if (INNER_TYPE_WRAPPERS.has(typeName))
    return def.innerType;
  if (typeName === "ZodBranded")
    return def.type;
  if (typeName === "ZodLazy")
    return def.getter();
  return void 0;
}
function collectDeclaredProperties(schema, declared = /* @__PURE__ */ new Map(), visited = /* @__PURE__ */ new Set()) {
  let current = schema;
  while (current && !visited.has(current)) {
    visited.add(current);
    const def = current._def;
    switch (def == null ? void 0 : def.typeName) {
      case "ZodObject": {
        const siblings = typeof current.shape === "function" ? current.shape() : current.shape;
        for (const [key, prop] of Object.entries(siblings)) {
          const declaration = { schema: prop, siblings };
          const declarations = declared.get(key);
          if (declarations) {
            declarations.push(declaration);
          } else {
            declared.set(key, [declaration]);
          }
        }
        return declared;
      }
      case "ZodIntersection":
        collectDeclaredProperties(def.left, declared, visited);
        collectDeclaredProperties(def.right, declared, visited);
        return declared;
      case "ZodUnion":
      case "ZodDiscriminatedUnion":
        for (const option of def.options)
          collectDeclaredProperties(option, declared, visited);
        return declared;
      case "ZodPipeline":
        collectDeclaredProperties(def.in, declared, visited);
        collectDeclaredProperties(def.out, declared, visited);
        return declared;
    }
    current = unwrapSchemaLayer(def);
  }
  return declared;
}
function unwrapProperty(schema) {
  let current = schema;
  while (current && !standardMixinSchemas.has(current)) {
    const inner = unwrapSchemaLayer(current._def);
    if (!inner)
      break;
    current = inner;
  }
  return current;
}
function refDefName(schema) {
  const description = schema == null ? void 0 : schema.description;
  if (typeof description !== "string" || !description.startsWith("REF:"))
    return void 0;
  const ref = description.slice(4).split("|")[0];
  return ref.split("/").pop();
}
function isStandardMixinProperty(componentSchema, key, { schema: prop, siblings }) {
  var _a2, _b, _c, _d;
  const inner = unwrapProperty(prop);
  if (standardMixinSchemas.has(prop) || standardMixinSchemas.has(inner))
    return true;
  const mixins = ((_a2 = getSpecAnnotation(componentSchema)) == null ? void 0 : _a2.mixins) ?? [];
  switch (key) {
    case "checks": {
      if (mixins.includes("Checkable"))
        return true;
      if (((_b = inner == null ? void 0 : inner._def) == null ? void 0 : _b.typeName) !== "ZodArray")
        return false;
      const element = unwrapProperty(inner._def.type);
      return standardMixinSchemas.has(element) || refDefName(element) === "CheckRule";
    }
    case "accessibility":
      return refDefName(inner) === "AccessibilityAttributes";
    case "catalogId":
      return Object.hasOwn(siblings, "id") && ((_c = inner == null ? void 0 : inner._def) == null ? void 0 : _c.typeName) === "ZodString";
    case "metadata": {
      if (!Object.hasOwn(siblings, "id") || ((_d = inner == null ? void 0 : inner._def) == null ? void 0 : _d.typeName) !== "ZodObject")
        return false;
      const keys = Object.keys(typeof inner.shape === "function" ? inner.shape() : inner.shape);
      return keys.length === 1 && keys[0] === "extensions";
    }
  }
}
function componentMixinLayout(schema) {
  if (!schema)
    return EMPTY_LAYOUT;
  const cached = layoutCache.get(schema);
  if (cached)
    return cached;
  const declared = collectDeclaredProperties(schema);
  const customKeys = /* @__PURE__ */ new Set();
  const schemaKeys = /* @__PURE__ */ new Map();
  for (const key of COMPONENT_MIXIN_KEYS) {
    const atKey = atMixinKey(key);
    const bare = declared.get(key);
    if (declared.has(atKey)) {
      schemaKeys.set(key, atKey);
      if (bare && !bare.every(({ schema: prop }) => standardMixinSchemas.has(prop))) {
        customKeys.add(key);
      }
    } else if (bare) {
      if (bare.every((declaration) => isStandardMixinProperty(schema, key, declaration))) {
        schemaKeys.set(key, key);
      } else {
        customKeys.add(key);
      }
    }
  }
  const layout = { customKeys, schemaKeys };
  layoutCache.set(schema, layout);
  return layout;
}
function routeLegacyCatalogId(layout, comp, defaultCatalogSchema) {
  if (!layout.customKeys.has("catalogId") || comp[atMixinKey("catalogId")] !== void 0 || comp["catalogId"] === void 0 || componentMixinLayout(defaultCatalogSchema).customKeys.has("catalogId")) {
    return layout;
  }
  const customKeys = new Set(layout.customKeys);
  customKeys.delete("catalogId");
  return { customKeys, schemaKeys: layout.schemaKeys };
}
function splitComponentEnvelope(comp, layout) {
  const properties = {};
  for (const [key, value] of Object.entries(comp)) {
    if (key === "id" || key === "component" || AT_COMPONENT_MIXIN_KEYS.has(key))
      continue;
    properties[key] = value;
  }
  const mixins = {};
  for (const key of COMPONENT_MIXIN_KEYS) {
    const atKey = atMixinKey(key);
    const hasAt = comp[atKey] !== void 0;
    const hasBare = comp[key] !== void 0;
    const custom2 = layout.customKeys.has(key);
    if (hasAt && hasBare && !custom2) {
      const msg = `Component '${String(comp["id"])}' cannot specify both '${atKey}' and legacy '${key}'.`;
      throw new A2uiValidationError(msg, [{ path: `/${atKey}`, code: "invalid_value", message: msg }], "VALIDATION_ERROR", { path: `/${atKey}` });
    }
    if (hasAt) {
      mixins[key] = { value: comp[atKey], wireKey: atKey };
    } else if (hasBare && !custom2 && (key !== "checks" || layout.schemaKeys.has("checks"))) {
      mixins[key] = { value: comp[key], wireKey: key };
      delete properties[key];
    }
  }
  return { properties, mixins };
}
function componentPayloadState(comp, protocolVersion, schema, options) {
  var _a2;
  if (!isAtLeastVersion(protocolVersion, "1.0")) {
    const { id: _id, component: _component, ...properties2 } = comp;
    return { properties: properties2, metadata: void 0 };
  }
  let layout = componentMixinLayout(schema);
  if (options)
    layout = routeLegacyCatalogId(layout, comp, options.defaultCatalogSchema);
  const { properties, mixins } = splitComponentEnvelope(comp, layout);
  if (mixins.accessibility)
    properties[atMixinKey("accessibility")] = mixins.accessibility.value;
  if (mixins.checks)
    properties[atMixinKey("checks")] = mixins.checks.value;
  return { properties, metadata: (_a2 = mixins.metadata) == null ? void 0 : _a2.value };
}

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/Options.js
var ignoreOverride = Symbol("Let zodToJsonSchema decide on which parser to use");
var defaultOptions = {
  name: void 0,
  $refStrategy: "root",
  basePath: ["#"],
  effectStrategy: "input",
  pipeStrategy: "all",
  dateStrategy: "format:date-time",
  mapStrategy: "entries",
  removeAdditionalStrategy: "passthrough",
  allowedAdditionalProperties: true,
  rejectedAdditionalProperties: false,
  definitionPath: "definitions",
  target: "jsonSchema7",
  strictUnions: false,
  definitions: {},
  errorMessages: false,
  markdownDescription: false,
  patternStrategy: "escape",
  applyRegexFlags: false,
  emailStrategy: "format:email",
  base64Strategy: "contentEncoding:base64",
  nameStrategy: "ref",
  openAiAnyTypeName: "OpenAiAnyType"
};
var getDefaultOptions = (options) => typeof options === "string" ? {
  ...defaultOptions,
  name: options
} : {
  ...defaultOptions,
  ...options
};

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/Refs.js
var getRefs = (options) => {
  const _options = getDefaultOptions(options);
  const currentPath = _options.name !== void 0 ? [..._options.basePath, _options.definitionPath, _options.name] : _options.basePath;
  return {
    ..._options,
    flags: { hasReferencedOpenAiAnyType: false },
    currentPath,
    propertyPath: void 0,
    seen: new Map(Object.entries(_options.definitions).map(([name, def]) => [
      def._def,
      {
        def: def._def,
        path: [..._options.basePath, _options.definitionPath, name],
        // Resolution of references will be forced even though seen, so it's ok that the schema is undefined here for now.
        jsonSchema: void 0
      }
    ]))
  };
};

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/errorMessages.js
function addErrorMessage(res, key, errorMessage, refs) {
  if (!(refs == null ? void 0 : refs.errorMessages))
    return;
  if (errorMessage) {
    res.errorMessage = {
      ...res.errorMessage,
      [key]: errorMessage
    };
  }
}
function setResponseValueAndErrors(res, key, value, errorMessage, refs) {
  res[key] = value;
  addErrorMessage(res, key, errorMessage, refs);
}

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/getRelativePath.js
var getRelativePath = (pathA, pathB) => {
  let i = 0;
  for (; i < pathA.length && i < pathB.length; i++) {
    if (pathA[i] !== pathB[i])
      break;
  }
  return [(pathA.length - i).toString(), ...pathB.slice(i)].join("/");
};

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/any.js
function parseAnyDef(refs) {
  if (refs.target !== "openAi") {
    return {};
  }
  const anyDefinitionPath = [
    ...refs.basePath,
    refs.definitionPath,
    refs.openAiAnyTypeName
  ];
  refs.flags.hasReferencedOpenAiAnyType = true;
  return {
    $ref: refs.$refStrategy === "relative" ? getRelativePath(anyDefinitionPath, refs.currentPath) : anyDefinitionPath.join("/")
  };
}

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/array.js
function parseArrayDef(def, refs) {
  var _a2, _b, _c;
  const res = {
    type: "array"
  };
  if (((_a2 = def.type) == null ? void 0 : _a2._def) && ((_c = (_b = def.type) == null ? void 0 : _b._def) == null ? void 0 : _c.typeName) !== ZodFirstPartyTypeKind.ZodAny) {
    res.items = parseDef(def.type._def, {
      ...refs,
      currentPath: [...refs.currentPath, "items"]
    });
  }
  if (def.minLength) {
    setResponseValueAndErrors(res, "minItems", def.minLength.value, def.minLength.message, refs);
  }
  if (def.maxLength) {
    setResponseValueAndErrors(res, "maxItems", def.maxLength.value, def.maxLength.message, refs);
  }
  if (def.exactLength) {
    setResponseValueAndErrors(res, "minItems", def.exactLength.value, def.exactLength.message, refs);
    setResponseValueAndErrors(res, "maxItems", def.exactLength.value, def.exactLength.message, refs);
  }
  return res;
}

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/bigint.js
function parseBigintDef(def, refs) {
  const res = {
    type: "integer",
    format: "int64"
  };
  if (!def.checks)
    return res;
  for (const check of def.checks) {
    switch (check.kind) {
      case "min":
        if (refs.target === "jsonSchema7") {
          if (check.inclusive) {
            setResponseValueAndErrors(res, "minimum", check.value, check.message, refs);
          } else {
            setResponseValueAndErrors(res, "exclusiveMinimum", check.value, check.message, refs);
          }
        } else {
          if (!check.inclusive) {
            res.exclusiveMinimum = true;
          }
          setResponseValueAndErrors(res, "minimum", check.value, check.message, refs);
        }
        break;
      case "max":
        if (refs.target === "jsonSchema7") {
          if (check.inclusive) {
            setResponseValueAndErrors(res, "maximum", check.value, check.message, refs);
          } else {
            setResponseValueAndErrors(res, "exclusiveMaximum", check.value, check.message, refs);
          }
        } else {
          if (!check.inclusive) {
            res.exclusiveMaximum = true;
          }
          setResponseValueAndErrors(res, "maximum", check.value, check.message, refs);
        }
        break;
      case "multipleOf":
        setResponseValueAndErrors(res, "multipleOf", check.value, check.message, refs);
        break;
    }
  }
  return res;
}

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/boolean.js
function parseBooleanDef() {
  return {
    type: "boolean"
  };
}

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/branded.js
function parseBrandedDef(_def, refs) {
  return parseDef(_def.type._def, refs);
}

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/catch.js
var parseCatchDef = (def, refs) => {
  return parseDef(def.innerType._def, refs);
};

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/date.js
function parseDateDef(def, refs, overrideDateStrategy) {
  const strategy = overrideDateStrategy ?? refs.dateStrategy;
  if (Array.isArray(strategy)) {
    return {
      anyOf: strategy.map((item, i) => parseDateDef(def, refs, item))
    };
  }
  switch (strategy) {
    case "string":
    case "format:date-time":
      return {
        type: "string",
        format: "date-time"
      };
    case "format:date":
      return {
        type: "string",
        format: "date"
      };
    case "integer":
      return integerDateParser(def, refs);
  }
}
var integerDateParser = (def, refs) => {
  const res = {
    type: "integer",
    format: "unix-time"
  };
  if (refs.target === "openApi3") {
    return res;
  }
  for (const check of def.checks) {
    switch (check.kind) {
      case "min":
        setResponseValueAndErrors(
          res,
          "minimum",
          check.value,
          // This is in milliseconds
          check.message,
          refs
        );
        break;
      case "max":
        setResponseValueAndErrors(
          res,
          "maximum",
          check.value,
          // This is in milliseconds
          check.message,
          refs
        );
        break;
    }
  }
  return res;
};

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/default.js
function parseDefaultDef(_def, refs) {
  return {
    ...parseDef(_def.innerType._def, refs),
    default: _def.defaultValue()
  };
}

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/effects.js
function parseEffectsDef(_def, refs) {
  return refs.effectStrategy === "input" ? parseDef(_def.schema._def, refs) : parseAnyDef(refs);
}

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/enum.js
function parseEnumDef(def) {
  return {
    type: "string",
    enum: Array.from(def.values)
  };
}

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/intersection.js
var isJsonSchema7AllOfType = (type) => {
  if ("type" in type && type.type === "string")
    return false;
  return "allOf" in type;
};
function parseIntersectionDef(def, refs) {
  const allOf = [
    parseDef(def.left._def, {
      ...refs,
      currentPath: [...refs.currentPath, "allOf", "0"]
    }),
    parseDef(def.right._def, {
      ...refs,
      currentPath: [...refs.currentPath, "allOf", "1"]
    })
  ].filter((x) => !!x);
  let unevaluatedProperties = refs.target === "jsonSchema2019-09" ? { unevaluatedProperties: false } : void 0;
  const mergedAllOf = [];
  allOf.forEach((schema) => {
    if (isJsonSchema7AllOfType(schema)) {
      mergedAllOf.push(...schema.allOf);
      if (schema.unevaluatedProperties === void 0) {
        unevaluatedProperties = void 0;
      }
    } else {
      let nestedSchema = schema;
      if ("additionalProperties" in schema && schema.additionalProperties === false) {
        const { additionalProperties, ...rest } = schema;
        nestedSchema = rest;
      } else {
        unevaluatedProperties = void 0;
      }
      mergedAllOf.push(nestedSchema);
    }
  });
  return mergedAllOf.length ? {
    allOf: mergedAllOf,
    ...unevaluatedProperties
  } : void 0;
}

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/literal.js
function parseLiteralDef(def, refs) {
  const parsedType = typeof def.value;
  if (parsedType !== "bigint" && parsedType !== "number" && parsedType !== "boolean" && parsedType !== "string") {
    return {
      type: Array.isArray(def.value) ? "array" : "object"
    };
  }
  if (refs.target === "openApi3") {
    return {
      type: parsedType === "bigint" ? "integer" : parsedType,
      enum: [def.value]
    };
  }
  return {
    type: parsedType === "bigint" ? "integer" : parsedType,
    const: def.value
  };
}

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/string.js
var emojiRegex2 = void 0;
var zodPatterns = {
  /**
   * `c` was changed to `[cC]` to replicate /i flag
   */
  cuid: /^[cC][^\s-]{8,}$/,
  cuid2: /^[0-9a-z]+$/,
  ulid: /^[0-9A-HJKMNP-TV-Z]{26}$/,
  /**
   * `a-z` was added to replicate /i flag
   */
  email: /^(?!\.)(?!.*\.\.)([a-zA-Z0-9_'+\-\.]*)[a-zA-Z0-9_+-]@([a-zA-Z0-9][a-zA-Z0-9\-]*\.)+[a-zA-Z]{2,}$/,
  /**
   * Constructed a valid Unicode RegExp
   *
   * Lazily instantiate since this type of regex isn't supported
   * in all envs (e.g. React Native).
   *
   * See:
   * https://github.com/colinhacks/zod/issues/2433
   * Fix in Zod:
   * https://github.com/colinhacks/zod/commit/9340fd51e48576a75adc919bff65dbc4a5d4c99b
   */
  emoji: () => {
    if (emojiRegex2 === void 0) {
      emojiRegex2 = RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u");
    }
    return emojiRegex2;
  },
  /**
   * Unused
   */
  uuid: /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/,
  /**
   * Unused
   */
  ipv4: /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
  ipv4Cidr: /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,
  /**
   * Unused
   */
  ipv6: /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
  ipv6Cidr: /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
  base64: /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
  base64url: /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,
  nanoid: /^[a-zA-Z0-9_-]{21}$/,
  jwt: /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/
};
function parseStringDef(def, refs) {
  const res = {
    type: "string"
  };
  if (def.checks) {
    for (const check of def.checks) {
      switch (check.kind) {
        case "min":
          setResponseValueAndErrors(res, "minLength", typeof res.minLength === "number" ? Math.max(res.minLength, check.value) : check.value, check.message, refs);
          break;
        case "max":
          setResponseValueAndErrors(res, "maxLength", typeof res.maxLength === "number" ? Math.min(res.maxLength, check.value) : check.value, check.message, refs);
          break;
        case "email":
          switch (refs.emailStrategy) {
            case "format:email":
              addFormat(res, "email", check.message, refs);
              break;
            case "format:idn-email":
              addFormat(res, "idn-email", check.message, refs);
              break;
            case "pattern:zod":
              addPattern(res, zodPatterns.email, check.message, refs);
              break;
          }
          break;
        case "url":
          addFormat(res, "uri", check.message, refs);
          break;
        case "uuid":
          addFormat(res, "uuid", check.message, refs);
          break;
        case "regex":
          addPattern(res, check.regex, check.message, refs);
          break;
        case "cuid":
          addPattern(res, zodPatterns.cuid, check.message, refs);
          break;
        case "cuid2":
          addPattern(res, zodPatterns.cuid2, check.message, refs);
          break;
        case "startsWith":
          addPattern(res, RegExp(`^${escapeLiteralCheckValue(check.value, refs)}`), check.message, refs);
          break;
        case "endsWith":
          addPattern(res, RegExp(`${escapeLiteralCheckValue(check.value, refs)}$`), check.message, refs);
          break;
        case "datetime":
          addFormat(res, "date-time", check.message, refs);
          break;
        case "date":
          addFormat(res, "date", check.message, refs);
          break;
        case "time":
          addFormat(res, "time", check.message, refs);
          break;
        case "duration":
          addFormat(res, "duration", check.message, refs);
          break;
        case "length":
          setResponseValueAndErrors(res, "minLength", typeof res.minLength === "number" ? Math.max(res.minLength, check.value) : check.value, check.message, refs);
          setResponseValueAndErrors(res, "maxLength", typeof res.maxLength === "number" ? Math.min(res.maxLength, check.value) : check.value, check.message, refs);
          break;
        case "includes": {
          addPattern(res, RegExp(escapeLiteralCheckValue(check.value, refs)), check.message, refs);
          break;
        }
        case "ip": {
          if (check.version !== "v6") {
            addFormat(res, "ipv4", check.message, refs);
          }
          if (check.version !== "v4") {
            addFormat(res, "ipv6", check.message, refs);
          }
          break;
        }
        case "base64url":
          addPattern(res, zodPatterns.base64url, check.message, refs);
          break;
        case "jwt":
          addPattern(res, zodPatterns.jwt, check.message, refs);
          break;
        case "cidr": {
          if (check.version !== "v6") {
            addPattern(res, zodPatterns.ipv4Cidr, check.message, refs);
          }
          if (check.version !== "v4") {
            addPattern(res, zodPatterns.ipv6Cidr, check.message, refs);
          }
          break;
        }
        case "emoji":
          addPattern(res, zodPatterns.emoji(), check.message, refs);
          break;
        case "ulid": {
          addPattern(res, zodPatterns.ulid, check.message, refs);
          break;
        }
        case "base64": {
          switch (refs.base64Strategy) {
            case "format:binary": {
              addFormat(res, "binary", check.message, refs);
              break;
            }
            case "contentEncoding:base64": {
              setResponseValueAndErrors(res, "contentEncoding", "base64", check.message, refs);
              break;
            }
            case "pattern:zod": {
              addPattern(res, zodPatterns.base64, check.message, refs);
              break;
            }
          }
          break;
        }
        case "nanoid": {
          addPattern(res, zodPatterns.nanoid, check.message, refs);
        }
        case "toLowerCase":
        case "toUpperCase":
        case "trim":
          break;
        default:
          /* @__PURE__ */ ((_) => {
          })(check);
      }
    }
  }
  return res;
}
function escapeLiteralCheckValue(literal, refs) {
  return refs.patternStrategy === "escape" ? escapeNonAlphaNumeric(literal) : literal;
}
var ALPHA_NUMERIC = new Set("ABCDEFGHIJKLMNOPQRSTUVXYZabcdefghijklmnopqrstuvxyz0123456789");
function escapeNonAlphaNumeric(source) {
  let result = "";
  for (let i = 0; i < source.length; i++) {
    if (!ALPHA_NUMERIC.has(source[i])) {
      result += "\\";
    }
    result += source[i];
  }
  return result;
}
function addFormat(schema, value, message, refs) {
  var _a2;
  if (schema.format || ((_a2 = schema.anyOf) == null ? void 0 : _a2.some((x) => x.format))) {
    if (!schema.anyOf) {
      schema.anyOf = [];
    }
    if (schema.format) {
      schema.anyOf.push({
        format: schema.format,
        ...schema.errorMessage && refs.errorMessages && {
          errorMessage: { format: schema.errorMessage.format }
        }
      });
      delete schema.format;
      if (schema.errorMessage) {
        delete schema.errorMessage.format;
        if (Object.keys(schema.errorMessage).length === 0) {
          delete schema.errorMessage;
        }
      }
    }
    schema.anyOf.push({
      format: value,
      ...message && refs.errorMessages && { errorMessage: { format: message } }
    });
  } else {
    setResponseValueAndErrors(schema, "format", value, message, refs);
  }
}
function addPattern(schema, regex, message, refs) {
  var _a2;
  if (schema.pattern || ((_a2 = schema.allOf) == null ? void 0 : _a2.some((x) => x.pattern))) {
    if (!schema.allOf) {
      schema.allOf = [];
    }
    if (schema.pattern) {
      schema.allOf.push({
        pattern: schema.pattern,
        ...schema.errorMessage && refs.errorMessages && {
          errorMessage: { pattern: schema.errorMessage.pattern }
        }
      });
      delete schema.pattern;
      if (schema.errorMessage) {
        delete schema.errorMessage.pattern;
        if (Object.keys(schema.errorMessage).length === 0) {
          delete schema.errorMessage;
        }
      }
    }
    schema.allOf.push({
      pattern: stringifyRegExpWithFlags(regex, refs),
      ...message && refs.errorMessages && { errorMessage: { pattern: message } }
    });
  } else {
    setResponseValueAndErrors(schema, "pattern", stringifyRegExpWithFlags(regex, refs), message, refs);
  }
}
function stringifyRegExpWithFlags(regex, refs) {
  var _a2;
  if (!refs.applyRegexFlags || !regex.flags) {
    return regex.source;
  }
  const flags = {
    i: regex.flags.includes("i"),
    m: regex.flags.includes("m"),
    s: regex.flags.includes("s")
    // `.` matches newlines
  };
  const source = flags.i ? regex.source.toLowerCase() : regex.source;
  let pattern = "";
  let isEscaped = false;
  let inCharGroup = false;
  let inCharRange = false;
  for (let i = 0; i < source.length; i++) {
    if (isEscaped) {
      pattern += source[i];
      isEscaped = false;
      continue;
    }
    if (flags.i) {
      if (inCharGroup) {
        if (source[i].match(/[a-z]/)) {
          if (inCharRange) {
            pattern += source[i];
            pattern += `${source[i - 2]}-${source[i]}`.toUpperCase();
            inCharRange = false;
          } else if (source[i + 1] === "-" && ((_a2 = source[i + 2]) == null ? void 0 : _a2.match(/[a-z]/))) {
            pattern += source[i];
            inCharRange = true;
          } else {
            pattern += `${source[i]}${source[i].toUpperCase()}`;
          }
          continue;
        }
      } else if (source[i].match(/[a-z]/)) {
        pattern += `[${source[i]}${source[i].toUpperCase()}]`;
        continue;
      }
    }
    if (flags.m) {
      if (source[i] === "^") {
        pattern += `(^|(?<=[\r
]))`;
        continue;
      } else if (source[i] === "$") {
        pattern += `($|(?=[\r
]))`;
        continue;
      }
    }
    if (flags.s && source[i] === ".") {
      pattern += inCharGroup ? `${source[i]}\r
` : `[${source[i]}\r
]`;
      continue;
    }
    pattern += source[i];
    if (source[i] === "\\") {
      isEscaped = true;
    } else if (inCharGroup && source[i] === "]") {
      inCharGroup = false;
    } else if (!inCharGroup && source[i] === "[") {
      inCharGroup = true;
    }
  }
  try {
    new RegExp(pattern);
  } catch {
    console.warn(`Could not convert regex pattern at ${refs.currentPath.join("/")} to a flag-independent form! Falling back to the flag-ignorant source`);
    return regex.source;
  }
  return pattern;
}

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/record.js
function parseRecordDef(def, refs) {
  var _a2, _b, _c, _d, _e, _f;
  if (refs.target === "openAi") {
    console.warn("Warning: OpenAI may not support records in schemas! Try an array of key-value pairs instead.");
  }
  if (refs.target === "openApi3" && ((_a2 = def.keyType) == null ? void 0 : _a2._def.typeName) === ZodFirstPartyTypeKind.ZodEnum) {
    return {
      type: "object",
      required: def.keyType._def.values,
      properties: def.keyType._def.values.reduce((acc, key) => ({
        ...acc,
        [key]: parseDef(def.valueType._def, {
          ...refs,
          currentPath: [...refs.currentPath, "properties", key]
        }) ?? parseAnyDef(refs)
      }), {}),
      additionalProperties: refs.rejectedAdditionalProperties
    };
  }
  const schema = {
    type: "object",
    additionalProperties: parseDef(def.valueType._def, {
      ...refs,
      currentPath: [...refs.currentPath, "additionalProperties"]
    }) ?? refs.allowedAdditionalProperties
  };
  if (refs.target === "openApi3") {
    return schema;
  }
  if (((_b = def.keyType) == null ? void 0 : _b._def.typeName) === ZodFirstPartyTypeKind.ZodString && ((_c = def.keyType._def.checks) == null ? void 0 : _c.length)) {
    const { type, ...keyType } = parseStringDef(def.keyType._def, refs);
    return {
      ...schema,
      propertyNames: keyType
    };
  } else if (((_d = def.keyType) == null ? void 0 : _d._def.typeName) === ZodFirstPartyTypeKind.ZodEnum) {
    return {
      ...schema,
      propertyNames: {
        enum: def.keyType._def.values
      }
    };
  } else if (((_e = def.keyType) == null ? void 0 : _e._def.typeName) === ZodFirstPartyTypeKind.ZodBranded && def.keyType._def.type._def.typeName === ZodFirstPartyTypeKind.ZodString && ((_f = def.keyType._def.type._def.checks) == null ? void 0 : _f.length)) {
    const { type, ...keyType } = parseBrandedDef(def.keyType._def, refs);
    return {
      ...schema,
      propertyNames: keyType
    };
  }
  return schema;
}

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/map.js
function parseMapDef(def, refs) {
  if (refs.mapStrategy === "record") {
    return parseRecordDef(def, refs);
  }
  const keys = parseDef(def.keyType._def, {
    ...refs,
    currentPath: [...refs.currentPath, "items", "items", "0"]
  }) || parseAnyDef(refs);
  const values = parseDef(def.valueType._def, {
    ...refs,
    currentPath: [...refs.currentPath, "items", "items", "1"]
  }) || parseAnyDef(refs);
  return {
    type: "array",
    maxItems: 125,
    items: {
      type: "array",
      items: [keys, values],
      minItems: 2,
      maxItems: 2
    }
  };
}

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/nativeEnum.js
function parseNativeEnumDef(def) {
  const object = def.values;
  const actualKeys = Object.keys(def.values).filter((key) => {
    return typeof object[object[key]] !== "number";
  });
  const actualValues = actualKeys.map((key) => object[key]);
  const parsedTypes = Array.from(new Set(actualValues.map((values) => typeof values)));
  return {
    type: parsedTypes.length === 1 ? parsedTypes[0] === "string" ? "string" : "number" : ["string", "number"],
    enum: actualValues
  };
}

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/never.js
function parseNeverDef(refs) {
  return refs.target === "openAi" ? void 0 : {
    not: parseAnyDef({
      ...refs,
      currentPath: [...refs.currentPath, "not"]
    })
  };
}

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/null.js
function parseNullDef(refs) {
  return refs.target === "openApi3" ? {
    enum: ["null"],
    nullable: true
  } : {
    type: "null"
  };
}

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/union.js
var primitiveMappings = {
  ZodString: "string",
  ZodNumber: "number",
  ZodBigInt: "integer",
  ZodBoolean: "boolean",
  ZodNull: "null"
};
function parseUnionDef(def, refs) {
  if (refs.target === "openApi3")
    return asAnyOf(def, refs);
  const options = def.options instanceof Map ? Array.from(def.options.values()) : def.options;
  if (options.every((x) => x._def.typeName in primitiveMappings && (!x._def.checks || !x._def.checks.length))) {
    const types = options.reduce((types2, x) => {
      const type = primitiveMappings[x._def.typeName];
      return type && !types2.includes(type) ? [...types2, type] : types2;
    }, []);
    return {
      type: types.length > 1 ? types : types[0]
    };
  } else if (options.every((x) => x._def.typeName === "ZodLiteral" && !x.description)) {
    const types = options.reduce((acc, x) => {
      const type = typeof x._def.value;
      switch (type) {
        case "string":
        case "number":
        case "boolean":
          return [...acc, type];
        case "bigint":
          return [...acc, "integer"];
        case "object":
          if (x._def.value === null)
            return [...acc, "null"];
        case "symbol":
        case "undefined":
        case "function":
        default:
          return acc;
      }
    }, []);
    if (types.length === options.length) {
      const uniqueTypes = types.filter((x, i, a) => a.indexOf(x) === i);
      return {
        type: uniqueTypes.length > 1 ? uniqueTypes : uniqueTypes[0],
        enum: options.reduce((acc, x) => {
          return acc.includes(x._def.value) ? acc : [...acc, x._def.value];
        }, [])
      };
    }
  } else if (options.every((x) => x._def.typeName === "ZodEnum")) {
    return {
      type: "string",
      enum: options.reduce((acc, x) => [
        ...acc,
        ...x._def.values.filter((x2) => !acc.includes(x2))
      ], [])
    };
  }
  return asAnyOf(def, refs);
}
var asAnyOf = (def, refs) => {
  const anyOf = (def.options instanceof Map ? Array.from(def.options.values()) : def.options).map((x, i) => parseDef(x._def, {
    ...refs,
    currentPath: [...refs.currentPath, "anyOf", `${i}`]
  })).filter((x) => !!x && (!refs.strictUnions || typeof x === "object" && Object.keys(x).length > 0));
  return anyOf.length ? { anyOf } : void 0;
};

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/nullable.js
function parseNullableDef(def, refs) {
  if (["ZodString", "ZodNumber", "ZodBigInt", "ZodBoolean", "ZodNull"].includes(def.innerType._def.typeName) && (!def.innerType._def.checks || !def.innerType._def.checks.length)) {
    if (refs.target === "openApi3") {
      return {
        type: primitiveMappings[def.innerType._def.typeName],
        nullable: true
      };
    }
    return {
      type: [
        primitiveMappings[def.innerType._def.typeName],
        "null"
      ]
    };
  }
  if (refs.target === "openApi3") {
    const base2 = parseDef(def.innerType._def, {
      ...refs,
      currentPath: [...refs.currentPath]
    });
    if (base2 && "$ref" in base2)
      return { allOf: [base2], nullable: true };
    return base2 && { ...base2, nullable: true };
  }
  const base = parseDef(def.innerType._def, {
    ...refs,
    currentPath: [...refs.currentPath, "anyOf", "0"]
  });
  return base && { anyOf: [base, { type: "null" }] };
}

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/number.js
function parseNumberDef(def, refs) {
  const res = {
    type: "number"
  };
  if (!def.checks)
    return res;
  for (const check of def.checks) {
    switch (check.kind) {
      case "int":
        res.type = "integer";
        addErrorMessage(res, "type", check.message, refs);
        break;
      case "min":
        if (refs.target === "jsonSchema7") {
          if (check.inclusive) {
            setResponseValueAndErrors(res, "minimum", check.value, check.message, refs);
          } else {
            setResponseValueAndErrors(res, "exclusiveMinimum", check.value, check.message, refs);
          }
        } else {
          if (!check.inclusive) {
            res.exclusiveMinimum = true;
          }
          setResponseValueAndErrors(res, "minimum", check.value, check.message, refs);
        }
        break;
      case "max":
        if (refs.target === "jsonSchema7") {
          if (check.inclusive) {
            setResponseValueAndErrors(res, "maximum", check.value, check.message, refs);
          } else {
            setResponseValueAndErrors(res, "exclusiveMaximum", check.value, check.message, refs);
          }
        } else {
          if (!check.inclusive) {
            res.exclusiveMaximum = true;
          }
          setResponseValueAndErrors(res, "maximum", check.value, check.message, refs);
        }
        break;
      case "multipleOf":
        setResponseValueAndErrors(res, "multipleOf", check.value, check.message, refs);
        break;
    }
  }
  return res;
}

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/object.js
function parseObjectDef(def, refs) {
  const forceOptionalIntoNullable = refs.target === "openAi";
  const result = {
    type: "object",
    properties: {}
  };
  const required = [];
  const shape = def.shape();
  for (const propName in shape) {
    let propDef = shape[propName];
    if (propDef === void 0 || propDef._def === void 0) {
      continue;
    }
    let propOptional = safeIsOptional(propDef);
    if (propOptional && forceOptionalIntoNullable) {
      if (propDef._def.typeName === "ZodOptional") {
        propDef = propDef._def.innerType;
      }
      if (!propDef.isNullable()) {
        propDef = propDef.nullable();
      }
      propOptional = false;
    }
    const parsedDef = parseDef(propDef._def, {
      ...refs,
      currentPath: [...refs.currentPath, "properties", propName],
      propertyPath: [...refs.currentPath, "properties", propName]
    });
    if (parsedDef === void 0) {
      continue;
    }
    result.properties[propName] = parsedDef;
    if (!propOptional) {
      required.push(propName);
    }
  }
  if (required.length) {
    result.required = required;
  }
  const additionalProperties = decideAdditionalProperties(def, refs);
  if (additionalProperties !== void 0) {
    result.additionalProperties = additionalProperties;
  }
  return result;
}
function decideAdditionalProperties(def, refs) {
  if (def.catchall._def.typeName !== "ZodNever") {
    return parseDef(def.catchall._def, {
      ...refs,
      currentPath: [...refs.currentPath, "additionalProperties"]
    });
  }
  switch (def.unknownKeys) {
    case "passthrough":
      return refs.allowedAdditionalProperties;
    case "strict":
      return refs.rejectedAdditionalProperties;
    case "strip":
      return refs.removeAdditionalStrategy === "strict" ? refs.allowedAdditionalProperties : refs.rejectedAdditionalProperties;
  }
}
function safeIsOptional(schema) {
  try {
    return schema.isOptional();
  } catch {
    return true;
  }
}

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/optional.js
var parseOptionalDef = (def, refs) => {
  var _a2;
  if (refs.currentPath.toString() === ((_a2 = refs.propertyPath) == null ? void 0 : _a2.toString())) {
    return parseDef(def.innerType._def, refs);
  }
  const innerSchema3 = parseDef(def.innerType._def, {
    ...refs,
    currentPath: [...refs.currentPath, "anyOf", "1"]
  });
  return innerSchema3 ? {
    anyOf: [
      {
        not: parseAnyDef(refs)
      },
      innerSchema3
    ]
  } : parseAnyDef(refs);
};

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/pipeline.js
var parsePipelineDef = (def, refs) => {
  if (refs.pipeStrategy === "input") {
    return parseDef(def.in._def, refs);
  } else if (refs.pipeStrategy === "output") {
    return parseDef(def.out._def, refs);
  }
  const a = parseDef(def.in._def, {
    ...refs,
    currentPath: [...refs.currentPath, "allOf", "0"]
  });
  const b = parseDef(def.out._def, {
    ...refs,
    currentPath: [...refs.currentPath, "allOf", a ? "1" : "0"]
  });
  return {
    allOf: [a, b].filter((x) => x !== void 0)
  };
};

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/promise.js
function parsePromiseDef(def, refs) {
  return parseDef(def.type._def, refs);
}

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/set.js
function parseSetDef(def, refs) {
  const items = parseDef(def.valueType._def, {
    ...refs,
    currentPath: [...refs.currentPath, "items"]
  });
  const schema = {
    type: "array",
    uniqueItems: true,
    items
  };
  if (def.minSize) {
    setResponseValueAndErrors(schema, "minItems", def.minSize.value, def.minSize.message, refs);
  }
  if (def.maxSize) {
    setResponseValueAndErrors(schema, "maxItems", def.maxSize.value, def.maxSize.message, refs);
  }
  return schema;
}

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/tuple.js
function parseTupleDef(def, refs) {
  if (def.rest) {
    return {
      type: "array",
      minItems: def.items.length,
      items: def.items.map((x, i) => parseDef(x._def, {
        ...refs,
        currentPath: [...refs.currentPath, "items", `${i}`]
      })).reduce((acc, x) => x === void 0 ? acc : [...acc, x], []),
      additionalItems: parseDef(def.rest._def, {
        ...refs,
        currentPath: [...refs.currentPath, "additionalItems"]
      })
    };
  } else {
    return {
      type: "array",
      minItems: def.items.length,
      maxItems: def.items.length,
      items: def.items.map((x, i) => parseDef(x._def, {
        ...refs,
        currentPath: [...refs.currentPath, "items", `${i}`]
      })).reduce((acc, x) => x === void 0 ? acc : [...acc, x], [])
    };
  }
}

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/undefined.js
function parseUndefinedDef(refs) {
  return {
    not: parseAnyDef(refs)
  };
}

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/unknown.js
function parseUnknownDef(refs) {
  return parseAnyDef(refs);
}

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parsers/readonly.js
var parseReadonlyDef = (def, refs) => {
  return parseDef(def.innerType._def, refs);
};

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/selectParser.js
var selectParser = (def, typeName, refs) => {
  switch (typeName) {
    case ZodFirstPartyTypeKind.ZodString:
      return parseStringDef(def, refs);
    case ZodFirstPartyTypeKind.ZodNumber:
      return parseNumberDef(def, refs);
    case ZodFirstPartyTypeKind.ZodObject:
      return parseObjectDef(def, refs);
    case ZodFirstPartyTypeKind.ZodBigInt:
      return parseBigintDef(def, refs);
    case ZodFirstPartyTypeKind.ZodBoolean:
      return parseBooleanDef();
    case ZodFirstPartyTypeKind.ZodDate:
      return parseDateDef(def, refs);
    case ZodFirstPartyTypeKind.ZodUndefined:
      return parseUndefinedDef(refs);
    case ZodFirstPartyTypeKind.ZodNull:
      return parseNullDef(refs);
    case ZodFirstPartyTypeKind.ZodArray:
      return parseArrayDef(def, refs);
    case ZodFirstPartyTypeKind.ZodUnion:
    case ZodFirstPartyTypeKind.ZodDiscriminatedUnion:
      return parseUnionDef(def, refs);
    case ZodFirstPartyTypeKind.ZodIntersection:
      return parseIntersectionDef(def, refs);
    case ZodFirstPartyTypeKind.ZodTuple:
      return parseTupleDef(def, refs);
    case ZodFirstPartyTypeKind.ZodRecord:
      return parseRecordDef(def, refs);
    case ZodFirstPartyTypeKind.ZodLiteral:
      return parseLiteralDef(def, refs);
    case ZodFirstPartyTypeKind.ZodEnum:
      return parseEnumDef(def);
    case ZodFirstPartyTypeKind.ZodNativeEnum:
      return parseNativeEnumDef(def);
    case ZodFirstPartyTypeKind.ZodNullable:
      return parseNullableDef(def, refs);
    case ZodFirstPartyTypeKind.ZodOptional:
      return parseOptionalDef(def, refs);
    case ZodFirstPartyTypeKind.ZodMap:
      return parseMapDef(def, refs);
    case ZodFirstPartyTypeKind.ZodSet:
      return parseSetDef(def, refs);
    case ZodFirstPartyTypeKind.ZodLazy:
      return () => def.getter()._def;
    case ZodFirstPartyTypeKind.ZodPromise:
      return parsePromiseDef(def, refs);
    case ZodFirstPartyTypeKind.ZodNaN:
    case ZodFirstPartyTypeKind.ZodNever:
      return parseNeverDef(refs);
    case ZodFirstPartyTypeKind.ZodEffects:
      return parseEffectsDef(def, refs);
    case ZodFirstPartyTypeKind.ZodAny:
      return parseAnyDef(refs);
    case ZodFirstPartyTypeKind.ZodUnknown:
      return parseUnknownDef(refs);
    case ZodFirstPartyTypeKind.ZodDefault:
      return parseDefaultDef(def, refs);
    case ZodFirstPartyTypeKind.ZodBranded:
      return parseBrandedDef(def, refs);
    case ZodFirstPartyTypeKind.ZodReadonly:
      return parseReadonlyDef(def, refs);
    case ZodFirstPartyTypeKind.ZodCatch:
      return parseCatchDef(def, refs);
    case ZodFirstPartyTypeKind.ZodPipeline:
      return parsePipelineDef(def, refs);
    case ZodFirstPartyTypeKind.ZodFunction:
    case ZodFirstPartyTypeKind.ZodVoid:
    case ZodFirstPartyTypeKind.ZodSymbol:
      return void 0;
    default:
      return /* @__PURE__ */ ((_) => void 0)(typeName);
  }
};

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/parseDef.js
function parseDef(def, refs, forceResolution = false) {
  var _a2;
  const seenItem = refs.seen.get(def);
  if (refs.override) {
    const overrideResult = (_a2 = refs.override) == null ? void 0 : _a2.call(refs, def, refs, seenItem, forceResolution);
    if (overrideResult !== ignoreOverride) {
      return overrideResult;
    }
  }
  if (seenItem && !forceResolution) {
    const seenSchema = get$ref(seenItem, refs);
    if (seenSchema !== void 0) {
      return seenSchema;
    }
  }
  const newItem = { def, path: refs.currentPath, jsonSchema: void 0 };
  refs.seen.set(def, newItem);
  const jsonSchemaOrGetter = selectParser(def, def.typeName, refs);
  const jsonSchema = typeof jsonSchemaOrGetter === "function" ? parseDef(jsonSchemaOrGetter(), refs) : jsonSchemaOrGetter;
  if (jsonSchema) {
    addMeta(def, refs, jsonSchema);
  }
  if (refs.postProcess) {
    const postProcessResult = refs.postProcess(jsonSchema, def, refs);
    newItem.jsonSchema = jsonSchema;
    return postProcessResult;
  }
  newItem.jsonSchema = jsonSchema;
  return jsonSchema;
}
var get$ref = (item, refs) => {
  switch (refs.$refStrategy) {
    case "root":
      return { $ref: item.path.join("/") };
    case "relative":
      return { $ref: getRelativePath(refs.currentPath, item.path) };
    case "none":
    case "seen": {
      if (item.path.length < refs.currentPath.length && item.path.every((value, index) => refs.currentPath[index] === value)) {
        console.warn(`Recursive reference detected at ${refs.currentPath.join("/")}! Defaulting to any`);
        return parseAnyDef(refs);
      }
      return refs.$refStrategy === "seen" ? parseAnyDef(refs) : void 0;
    }
  }
};
var addMeta = (def, refs, jsonSchema) => {
  if (def.description) {
    jsonSchema.description = def.description;
    if (refs.markdownDescription) {
      jsonSchema.markdownDescription = def.description;
    }
  }
  return jsonSchema;
};

// ../node_modules/.pnpm/zod-to-json-schema@3.25.2_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/zodToJsonSchema.js
var zodToJsonSchema = (schema, options) => {
  const refs = getRefs(options);
  let definitions2 = typeof options === "object" && options.definitions ? Object.entries(options.definitions).reduce((acc, [name2, schema2]) => ({
    ...acc,
    [name2]: parseDef(schema2._def, {
      ...refs,
      currentPath: [...refs.basePath, refs.definitionPath, name2]
    }, true) ?? parseAnyDef(refs)
  }), {}) : void 0;
  const name = typeof options === "string" ? options : (options == null ? void 0 : options.nameStrategy) === "title" ? void 0 : options == null ? void 0 : options.name;
  const main = parseDef(schema._def, name === void 0 ? refs : {
    ...refs,
    currentPath: [...refs.basePath, refs.definitionPath, name]
  }, false) ?? parseAnyDef(refs);
  const title = typeof options === "object" && options.name !== void 0 && options.nameStrategy === "title" ? options.name : void 0;
  if (title !== void 0) {
    main.title = title;
  }
  if (refs.flags.hasReferencedOpenAiAnyType) {
    if (!definitions2) {
      definitions2 = {};
    }
    if (!definitions2[refs.openAiAnyTypeName]) {
      definitions2[refs.openAiAnyTypeName] = {
        // Skipping "object" as no properties can be defined and additionalProperties must be "false"
        type: ["string", "number", "integer", "boolean", "array", "null"],
        items: {
          $ref: refs.$refStrategy === "relative" ? "1" : [
            ...refs.basePath,
            refs.definitionPath,
            refs.openAiAnyTypeName
          ].join("/")
        }
      };
    }
  }
  const combined = name === void 0 ? definitions2 ? {
    ...main,
    [refs.definitionPath]: definitions2
  } : main : {
    $ref: [
      ...refs.$refStrategy === "relative" ? [] : refs.basePath,
      refs.definitionPath,
      name
    ].join("/"),
    [refs.definitionPath]: {
      ...definitions2,
      [name]: main
    }
  };
  if (refs.target === "jsonSchema7") {
    combined.$schema = "http://json-schema.org/draft-07/schema#";
  } else if (refs.target === "jsonSchema2019-09" || refs.target === "openAi") {
    combined.$schema = "https://json-schema.org/draft/2019-09/schema#";
  }
  if (refs.target === "openAi" && ("anyOf" in combined || "oneOf" in combined || "allOf" in combined || "type" in combined && Array.isArray(combined.type))) {
    console.warn("Warning: OpenAI may not support schemas with unions as roots! Try wrapping it in an object property.");
  }
  return combined;
};

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/catalog/exclusive_union.js
var exclusiveGuards = /* @__PURE__ */ new WeakSet();
function exclusiveUnion(branches) {
  const guard = external_exports.any().superRefine((val, ctx) => {
    let matches = 0;
    for (const b of branches) {
      if (b.safeParse(val).success && ++matches > 1) {
        ctx.addIssue({
          code: external_exports.ZodIssueCode.custom,
          message: "Value matched more than one schema in oneOf"
        });
        return;
      }
    }
  });
  exclusiveGuards.add(guard._def);
  return guard.pipe(external_exports.union(branches));
}
var exclusiveUnionOverride = (def, refs) => {
  const pipe = def;
  if (!pipe.in || !pipe.out || !exclusiveGuards.has(pipe.in._def))
    return ignoreOverride;
  const options = pipe.out._def.options;
  const oneOf = options.map((option, index) => parseDef(option._def, { ...refs, currentPath: [...refs.currentPath, "oneOf", `${index}`] })).filter((branch) => branch !== void 0);
  return def.description === void 0 ? { oneOf } : { oneOf, description: def.description };
};

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/v0_8/standard_defs.js
var V08_CHILD_REF_OPTIONS = {
  childRefNames: /* @__PURE__ */ new Set(["ComponentId", "Child", "ChildComponentId"]),
  childListRefNames: /* @__PURE__ */ new Set(["ChildList", "TemplateChildList"]),
  childPropertyNames: /* @__PURE__ */ new Set(["child", "entryPointChild", "contentChild"])
};
var V08_STANDARD_DEFS = {
  "ComponentId": {
    "description": "The unique identifier for a component, used for both definitions and references within the same surface.",
    "type": "string"
  },
  "TextItem": {
    "additionalProperties": false,
    "description": "The value of the text field. This can be a literal string or a reference to a value in the data model ('path', e.g. '/user/name').",
    "properties": {
      "literalString": {
        "type": "string"
      },
      "path": {
        "type": "string"
      }
    },
    "type": "object"
  },
  "UrlItem": {
    "additionalProperties": false,
    "description": "The URL of the audio to be played. This can be a literal string ('literal') or a reference to a value in the data model ('path', e.g. '/song/url').",
    "properties": {
      "literalString": {
        "type": "string"
      },
      "path": {
        "type": "string"
      }
    },
    "type": "object"
  },
  "AltTextItem": {
    "additionalProperties": false,
    "description": "The alt text for the image. This can be a literal string ('literal') or a reference to a value in the data model ('path', e.g. '/thumbnail/altText').",
    "properties": {
      "literalString": {
        "type": "string"
      },
      "path": {
        "type": "string"
      }
    },
    "type": "object"
  },
  "NameItem": {
    "additionalProperties": false,
    "description": "The name of the icon to display. This can be a literal string or a reference to a value in the data model ('path', e.g. '/form/submit').",
    "properties": {
      "literalString": {
        "enum": [
          "accountCircle",
          "add",
          "arrowBack",
          "arrowForward",
          "attachFile",
          "calendarToday",
          "call",
          "camera",
          "check",
          "close",
          "delete",
          "download",
          "edit",
          "event",
          "error",
          "favorite",
          "favoriteOff",
          "folder",
          "help",
          "home",
          "info",
          "locationOn",
          "lock",
          "lockOpen",
          "mail",
          "menu",
          "moreVert",
          "moreHoriz",
          "notificationsOff",
          "notifications",
          "payment",
          "person",
          "phone",
          "photo",
          "print",
          "refresh",
          "search",
          "send",
          "settings",
          "share",
          "shoppingCart",
          "star",
          "starHalf",
          "starOff",
          "upload",
          "visibility",
          "visibilityOff",
          "warning"
        ],
        "type": "string"
      },
      "path": {
        "type": "string"
      }
    },
    "type": "object"
  },
  "DescriptionItem": {
    "additionalProperties": false,
    "description": "A description of the audio, such as a title or summary. This can be a literal string or a reference to a value in the data model ('path', e.g. '/song/title').",
    "properties": {
      "literalString": {
        "type": "string"
      },
      "path": {
        "type": "string"
      }
    },
    "type": "object"
  },
  "ChildrenItem": {
    "additionalProperties": false,
    "description": "Defines the children. Use 'explicitList' for a fixed set of children, or 'template' to generate children from a data list.",
    "properties": {
      "explicitList": {
        "items": {
          "type": "string"
        },
        "type": "array"
      },
      "template": {
        "$ref": "#/$defs/TemplateItem",
        "description": "A template for generating a dynamic list of children from a data model list. `componentId` is the component to use as a template, and `dataBinding` is the path to the map of components in the data model. Values in the map will define the list of children."
      }
    },
    "type": "object"
  },
  "TemplateItem": {
    "additionalProperties": false,
    "description": "A template for generating a dynamic list of children from a data model list. `componentId` is the component to use as a template, and `dataBinding` is the path to the map of components in the data model. Values in the map will define the list of children.",
    "properties": {
      "componentId": {
        "type": "string"
      },
      "dataBinding": {
        "type": "string"
      }
    },
    "required": ["componentId", "dataBinding"],
    "type": "object"
  },
  "TabItemItem": {
    "additionalProperties": false,
    "properties": {
      "child": {
        "type": "string"
      },
      "title": {
        "$ref": "#/$defs/TitleItem"
      }
    },
    "required": ["title", "child"],
    "type": "object"
  },
  "TitleItem": {
    "additionalProperties": false,
    "description": "The tab title. Defines the value as either a literal value or a path to data model value (e.g. '/options/title').",
    "properties": {
      "literalString": {
        "type": "string"
      },
      "path": {
        "type": "string"
      }
    },
    "type": "object"
  },
  "ActionItem": {
    "additionalProperties": false,
    "description": "The client-side action to be dispatched when the button is clicked. It includes the action's name and an optional context payload.",
    "properties": {
      "context": {
        "items": {
          "$ref": "#/$defs/ContextItem"
        },
        "type": "array"
      },
      "name": {
        "type": "string"
      }
    },
    "required": ["name"],
    "type": "object"
  },
  "ContextItem": {
    "additionalProperties": false,
    "properties": {
      "key": {
        "type": "string"
      },
      "value": {
        "$ref": "#/$defs/ValueItem",
        "description": "Defines the value to be included in the context as either a literal value or a path to a data model value (e.g. '/user/name')."
      }
    },
    "required": ["key", "value"],
    "type": "object"
  },
  "ValueItem": {
    "additionalProperties": false,
    "description": "The current value of the slider. This can be a literal number ('literalNumber') or a reference to a value in the data model ('path', e.g. '/restaurant/cost').",
    "properties": {
      "literalNumber": {
        "type": "number"
      },
      "path": {
        "type": "string"
      }
    },
    "type": "object"
  },
  "LabelItem": {
    "additionalProperties": false,
    "description": "The label for the slider. This can be a literal string or a reference to a value in the data model ('path').",
    "properties": {
      "literalString": {
        "type": "string"
      },
      "path": {
        "type": "string"
      }
    },
    "type": "object"
  },
  "OptionItem": {
    "additionalProperties": false,
    "properties": {
      "label": {
        "$ref": "#/$defs/LabelItem",
        "description": "The text to display for this option. This can be a literal string or a reference to a value in the data model (e.g. '/option/label')."
      },
      "value": {
        "description": "The value to be associated with this option when selected.",
        "type": "string"
      }
    },
    "required": ["label", "value"],
    "type": "object"
  },
  "SelectionItem": {
    "additionalProperties": false,
    "description": "The currently selected values for the component. This can be a literal array of strings or a path to an array in the data model('path', e.g. '/hotel/options').",
    "properties": {
      "literalArray": {
        "items": {
          "type": "string"
        },
        "type": "array"
      },
      "path": {
        "type": "string"
      }
    },
    "type": "object"
  }
};

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/v0_9/standard_defs.js
var V09_CHILD_REF_OPTIONS = {
  childRefNames: /* @__PURE__ */ new Set(["ComponentId", "Child", "ChildComponentId"]),
  childListRefNames: /* @__PURE__ */ new Set(["ChildList", "TemplateChildList", "ChildrenItem", "TemplateItem"])
};
var V09_STANDARD_DEFS = {
  "ComponentId": {
    "type": "string",
    "description": "The unique identifier for a component, used for both definitions and references within the same surface."
  },
  "AccessibilityAttributes": {
    "type": "object",
    "description": "Attributes to enhance accessibility when using assistive technologies like screen readers.",
    "properties": {
      "label": {
        "$ref": "#/$defs/DynamicString",
        "description": "A short string, typically 1 to 3 words, used by assistive technologies to convey the purpose or intent of an element. For example, an input field might have an accessible label of 'User ID' or a button might be labeled 'Submit'."
      },
      "description": {
        "$ref": "#/$defs/DynamicString",
        "description": "Additional information provided by assistive technologies about an element such as instructions, format requirements, or result of an action. For example, a mute button might have a label of 'Mute' and a description of 'Silences notifications about this conversation'."
      }
    }
  },
  "ComponentCommon": {
    "type": "object",
    "properties": {
      "id": {
        "$ref": "#/$defs/ComponentId"
      },
      "accessibility": {
        "$ref": "#/$defs/AccessibilityAttributes"
      }
    },
    "required": ["id"]
  },
  "ChildList": {
    "oneOf": [
      {
        "type": "array",
        "description": "A static list of child component IDs.",
        "items": {
          "$ref": "#/$defs/ComponentId"
        }
      },
      {
        "type": "object",
        "description": "A template for generating a dynamic list of children from a data model list. The `componentId` is the component to use as a template.",
        "properties": {
          "componentId": {
            "$ref": "#/$defs/ComponentId"
          },
          "path": {
            "type": "string",
            "description": "The path to the list of component property objects in the data model."
          }
        },
        "required": ["componentId", "path"],
        "additionalProperties": false
      }
    ]
  },
  "DataBinding": {
    "type": "object",
    "properties": {
      "path": {
        "type": "string",
        "description": "A JSON Pointer path to a value in the data model."
      }
    },
    "required": ["path"],
    "additionalProperties": false
  },
  "DynamicValue": {
    "description": "A value that can be a literal, a path, or a function call returning any type.",
    "oneOf": [
      {
        "type": "string"
      },
      {
        "type": "number"
      },
      {
        "type": "boolean"
      },
      {
        "type": "array"
      },
      {
        "$ref": "#/$defs/DataBinding"
      },
      {
        "$ref": "#/$defs/FunctionCall"
      }
    ]
  },
  "DynamicString": {
    "description": "Represents a string",
    "oneOf": [
      {
        "type": "string"
      },
      {
        "$ref": "#/$defs/DataBinding"
      },
      {
        "allOf": [
          {
            "$ref": "#/$defs/FunctionCall"
          },
          {
            "properties": {
              "returnType": {
                "const": "string"
              }
            }
          }
        ]
      }
    ]
  },
  "DynamicNumber": {
    "description": "Represents a value that can be either a literal number, a path to a number in the data model, or a function call returning a number.",
    "oneOf": [
      {
        "type": "number"
      },
      {
        "$ref": "#/$defs/DataBinding"
      },
      {
        "allOf": [
          {
            "$ref": "#/$defs/FunctionCall"
          },
          {
            "properties": {
              "returnType": {
                "const": "number"
              }
            }
          }
        ]
      }
    ]
  },
  "DynamicBoolean": {
    "description": "A boolean value that can be a literal, a path, or a function call returning a boolean.",
    "oneOf": [
      {
        "type": "boolean"
      },
      {
        "$ref": "#/$defs/DataBinding"
      },
      {
        "allOf": [
          {
            "$ref": "#/$defs/FunctionCall"
          },
          {
            "properties": {
              "returnType": {
                "const": "boolean"
              }
            }
          }
        ]
      }
    ]
  },
  "DynamicStringList": {
    "description": "Represents a value that can be either a literal array of strings, a path to a string array in the data model, or a function call returning a string array.",
    "oneOf": [
      {
        "type": "array",
        "items": {
          "type": "string"
        }
      },
      {
        "$ref": "#/$defs/DataBinding"
      },
      {
        "allOf": [
          {
            "$ref": "#/$defs/FunctionCall"
          },
          {
            "properties": {
              "returnType": {
                "const": "array"
              }
            }
          }
        ]
      }
    ]
  },
  "FunctionCall": {
    "type": "object",
    "description": "Invokes a named function on the client.",
    "properties": {
      "call": {
        "type": "string",
        "description": "The name of the function to call."
      },
      "args": {
        "type": "object",
        "description": "Arguments passed to the function.",
        "additionalProperties": {
          "anyOf": [
            {
              "$ref": "#/$defs/DynamicValue"
            },
            {
              "type": "object",
              "description": "A literal object argument (e.g. configuration)."
            }
          ]
        }
      },
      "returnType": {
        "type": "string",
        "description": "The expected return type of the function call.",
        "enum": ["string", "number", "boolean", "array", "object", "any", "void"],
        "default": "boolean"
      }
    },
    "required": ["call"],
    "oneOf": [
      {
        "$ref": "catalog.json#/$defs/anyFunction"
      }
    ]
  },
  "CheckRule": {
    "type": "object",
    "description": "A single validation rule applied to an input component.",
    "properties": {
      "condition": {
        "$ref": "#/$defs/DynamicBoolean"
      },
      "message": {
        "type": "string",
        "description": "The error message to display if the check fails."
      }
    },
    "required": ["condition", "message"],
    "additionalProperties": false
  },
  "Checkable": {
    "type": "object",
    "description": "Properties for components that support client-side checks.",
    "properties": {
      "checks": {
        "type": "array",
        "description": "A list of checks to perform. These are function calls that must return a boolean indicating validity.",
        "items": {
          "$ref": "#/$defs/CheckRule"
        }
      }
    }
  },
  "Action": {
    "description": "Defines an interaction handler that can either trigger a server-side event or execute a local client-side function.",
    "oneOf": [
      {
        "type": "object",
        "description": "Triggers a server-side event.",
        "properties": {
          "event": {
            "type": "object",
            "description": "The event to dispatch to the server.",
            "properties": {
              "name": {
                "type": "string",
                "description": "The name of the action to be dispatched to the server."
              },
              "context": {
                "type": "object",
                "description": "A JSON object containing the key-value pairs for the action context. Values can be literals or paths. Use literal values unless the value must be dynamically bound to the data model. Do NOT use paths for static IDs.",
                "additionalProperties": {
                  "$ref": "#/$defs/DynamicValue"
                }
              }
            },
            "required": ["name"],
            "additionalProperties": false
          }
        },
        "required": ["event"],
        "additionalProperties": false
      },
      {
        "type": "object",
        "description": "Executes a local client-side function.",
        "properties": {
          "functionCall": {
            "$ref": "#/$defs/FunctionCall"
          }
        },
        "required": ["functionCall"],
        "additionalProperties": false
      }
    ]
  }
};

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/v1_0/standard_defs.js
var V10_CHILD_REF_OPTIONS = {
  childRefNames: /* @__PURE__ */ new Set(["ComponentId", "Child", "ChildComponentId"]),
  childListRefNames: /* @__PURE__ */ new Set(["ChildList", "TemplateChildList", "ChildrenItem", "TemplateItem"])
};
var V10_STANDARD_DEFS = {
  "ComponentId": {
    "type": "string",
    "description": "The unique identifier for a component, used for both definitions and references within the same surface."
  },
  "CallId": {
    "type": "string",
    "description": "The unique identifier for a function call."
  },
  "AccessibilityAttributes": {
    "type": "object",
    "description": "Attributes to enhance accessibility when using assistive technologies like screen readers or model understanding.",
    "properties": {
      "label": {
        "$ref": "#/$defs/DynamicString",
        "description": "A short string, typically 1 to 3 words, used by assistive technologies to convey the purpose or intent of an element. For example, an input field might have an accessible label of 'User ID' or a button might be labeled 'Submit'."
      },
      "description": {
        "$ref": "#/$defs/DynamicString",
        "description": "Additional information provided by assistive technologies about an element such as instructions, format requirements, or result of an action. For example, a mute button might have a label of 'Mute' and a description of 'Silences notifications about this conversation'."
      },
      "live": {
        "type": "string",
        "description": "Controls screen reader announcements for dynamic updates (WAI-ARIA aria-live). 'polite' waits for user pause; 'assertive' interrupts immediately for alerts.",
        "enum": ["off", "polite", "assertive"],
        "default": "off"
      },
      "hidden": {
        "$ref": "#/$defs/DynamicBoolean",
        "description": "Hides the element and its children from assistive technologies when true. Default is false."
      }
    },
    "additionalProperties": false
  },
  "Extensions": {
    "type": "object",
    "description": "Optional extension metadata. Keys MUST be Unicode identifiers (UAX #31). Keys starting with 'a2ui_' are reserved for official extensions.",
    "patternProperties": {
      "^[\\p{XID_Start}_][\\p{XID_Continue}]*$": {}
    },
    "additionalProperties": false
  },
  "ComponentCommon": {
    "type": "object",
    "properties": {
      "id": {
        "$ref": "#/$defs/ComponentId"
      },
      "@catalogId": {
        "type": "string",
        "description": "The catalog ID for this component, overriding any surface-level default catalogId."
      },
      "@accessibility": {
        "$ref": "#/$defs/AccessibilityAttributes"
      },
      "@metadata": {
        "type": "object",
        "description": "Optional component-level metadata for vendor extensions.",
        "properties": {
          "extensions": {
            "$ref": "#/$defs/Extensions"
          }
        },
        "additionalProperties": false
      }
    },
    "required": ["id"]
  },
  "Child": {
    "$ref": "#/$defs/ComponentId",
    "description": "A reference to a single child component ID."
  },
  "ChildList": {
    "oneOf": [
      {
        "type": "array",
        "description": "A static list of child component IDs.",
        "items": {
          "$ref": "#/$defs/ComponentId"
        }
      },
      {
        "type": "object",
        "description": "A template for generating a dynamic list of children from a data model list. The `componentId` is the component to use as a template.",
        "properties": {
          "componentId": {
            "$ref": "#/$defs/ComponentId"
          },
          "path": {
            "type": "string",
            "description": "The path to the list of component property objects in the data model."
          }
        },
        "required": ["componentId", "path"],
        "additionalProperties": false
      }
    ]
  },
  "DataBinding": {
    "type": "object",
    "properties": {
      "@path": {
        "type": "string",
        "description": "A JSON Pointer path to a value in the data model."
      }
    },
    "required": ["@path"],
    "additionalProperties": false
  },
  "DynamicValue": {
    "description": "A value that can be a literal, a path, or a function call returning any type.",
    "oneOf": [
      {
        "type": "string"
      },
      {
        "type": "number"
      },
      {
        "type": "boolean"
      },
      {
        "type": "array"
      },
      {
        "type": "object",
        "propertyNames": {
          "not": {
            "pattern": "^@([^@]|$)"
          }
        },
        "not": {
          "anyOf": [
            {
              "required": ["@path"]
            },
            {
              "required": ["@call"]
            }
          ]
        }
      },
      {
        "$ref": "#/$defs/DataBinding"
      },
      {
        "$ref": "#/$defs/FunctionCall"
      }
    ]
  },
  "DynamicString": {
    "description": "Represents a string",
    "oneOf": [
      {
        "type": "string"
      },
      {
        "$ref": "#/$defs/DataBinding"
      },
      {
        "$ref": "#/$defs/FunctionCall"
      }
    ]
  },
  "DynamicNumber": {
    "description": "Represents a value that can be either a literal number, a path to a number in the data model, or a function call returning a number.",
    "oneOf": [
      {
        "type": "number"
      },
      {
        "$ref": "#/$defs/DataBinding"
      },
      {
        "$ref": "#/$defs/FunctionCall"
      }
    ]
  },
  "DynamicBoolean": {
    "description": "A boolean value that can be a literal, a path, or a function call returning a boolean or a validation result object (coerced to its 'valid' boolean).",
    "oneOf": [
      {
        "type": "boolean"
      },
      {
        "$ref": "#/$defs/DataBinding"
      },
      {
        "$ref": "#/$defs/FunctionCall"
      }
    ]
  },
  "DynamicStringList": {
    "description": "Represents a value that can be either a literal array of strings, a path to a string array in the data model, or a function call returning a string array.",
    "oneOf": [
      {
        "type": "array",
        "items": {
          "type": "string"
        }
      },
      {
        "$ref": "#/$defs/DataBinding"
      },
      {
        "$ref": "#/$defs/FunctionCall"
      }
    ]
  },
  "FunctionCommon": {
    "type": "object",
    "description": "Baseline envelope properties common to all function calls. Function-specific argument schemas ('args') are defined individually by each function in the active catalog.",
    "properties": {
      "@call": {
        "type": "string",
        "description": "The name of the function to call."
      },
      "catalogId": {
        "type": "string",
        "description": "The catalog ID for this function, overriding any surface-level default catalogId."
      }
    },
    "required": ["@call"]
  },
  "IndexSystemFunction": {
    "type": "object",
    "description": "Returns the 0-based index of the current item when rendering a dynamic list from a template. This function MUST ONLY be available when evaluating template items within a list context.",
    "properties": {
      "@call": {
        "const": "@index"
      },
      "args": {
        "type": "object",
        "properties": {
          "offset": {
            "$ref": "#/$defs/DynamicNumber",
            "description": "Optional. An offset to add to the 0-based index (e.g., 1 for 1-based indexing). Defaults to 0.",
            "default": 0
          }
        },
        "unevaluatedProperties": false
      }
    },
    "required": ["@call"],
    "unevaluatedProperties": false,
    "returnType": "number"
  },
  "FunctionCall": {
    "type": "object",
    "description": "Invokes a named function, combining common function properties with the catalog function definition.",
    "allOf": [
      {
        "$ref": "#/$defs/FunctionCommon"
      },
      {
        "oneOf": [
          {
            "$ref": "catalog.json#/$defs/anyFunction"
          },
          {
            "$ref": "#/$defs/IndexSystemFunction"
          }
        ]
      }
    ],
    "unevaluatedProperties": false
  },
  "CheckRule": {
    "type": "object",
    "description": "A single validation check rule applied to an input component. The condition function or path evaluates to a structured validation result object or a boolean (which is coerced to a validation result object).",
    "properties": {
      "condition": {
        "description": "Path or function call evaluating to a structured validation result object or a boolean.",
        "oneOf": [
          {
            "$ref": "#/$defs/DataBinding"
          },
          {
            "$ref": "#/$defs/FunctionCall"
          }
        ]
      },
      "message": {
        "type": "string",
        "description": "Optional fallback error message."
      }
    },
    "required": ["condition"],
    "additionalProperties": false
  },
  "Checkable": {
    "type": "object",
    "description": "Properties for components that support renderer-side checks.",
    "properties": {
      "@checks": {
        "type": "array",
        "description": "A list of validation check rules to perform on the component.",
        "items": {
          "$ref": "#/$defs/CheckRule"
        }
      }
    }
  },
  "Action": {
    "description": "Defines an interaction handler that can either trigger an agent-side event or execute a local renderer-side function.",
    "oneOf": [
      {
        "type": "object",
        "description": "Triggers an agent-side event.",
        "properties": {
          "event": {
            "type": "object",
            "description": "The event to dispatch to the agent.",
            "properties": {
              "name": {
                "type": "string",
                "description": "The name of the action to be dispatched to the agent."
              },
              "userMessage": {
                "$ref": "#/$defs/DynamicString",
                "description": "An optional human-readable message describing the action performed by the user, resolved by the renderer and included in the outbound action message."
              },
              "context": {
                "type": "object",
                "description": "A JSON object containing the key-value pairs for the action context. Values can be literals or paths. Use literal values unless the value must be dynamically bound to the data model. Do NOT use paths for static IDs.",
                "additionalProperties": {
                  "$ref": "#/$defs/DynamicValue"
                }
              }
            },
            "required": ["name"],
            "additionalProperties": false
          }
        },
        "required": ["event"],
        "additionalProperties": false
      },
      {
        "type": "object",
        "description": "Executes a renderer or agent-side function.",
        "properties": {
          "functionCall": {
            "$ref": "#/$defs/FunctionCall"
          }
        },
        "required": ["functionCall"],
        "additionalProperties": false
      }
    ]
  },
  "Surface": {
    "title": "Surface Container Component",
    "description": "The reserved canonical container component representing an A2UI surface. The Surface component is immutable and always has 'child': 'root'.",
    "type": "object",
    "allowedParents": [],
    "properties": {
      "component": {
        "const": "Surface"
      },
      "child": {
        "const": "root"
      }
    },
    "additionalProperties": false
  },
  "FunctionResponse": {
    "type": "object",
    "description": "The return response matching a callAgentFunction or callRendererFunction invocation.",
    "properties": {
      "functionCallId": {
        "$ref": "#/$defs/CallId",
        "description": "The unique ID matching the initiating function call."
      },
      "value": {
        "description": "The return value of the function."
      },
      "error": {
        "type": "object",
        "description": "An error object indicating failure of the function execution.",
        "properties": {
          "code": {
            "type": "string"
          },
          "message": {
            "type": "string"
          }
        },
        "required": ["code", "message"],
        "additionalProperties": false
      }
    },
    "required": ["functionCallId"],
    "oneOf": [
      {
        "required": ["value"]
      },
      {
        "required": ["error"]
      }
    ],
    "additionalProperties": false
  }
};

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/catalog/spec_shape.js
var DEFAULT_COMMON_TYPES_URI = "common_types.json";
var STANDARD_DEFS_BY_VERSION = {
  "0.8": V08_STANDARD_DEFS,
  "0.9": V09_STANDARD_DEFS,
  "0.9.1": V09_STANDARD_DEFS,
  "1.0": V10_STANDARD_DEFS
};
function standardDefsForVersion(version) {
  if (version) {
    const key = toCanonicalVersion(version) ?? normalizeVersionString(version);
    if (key in STANDARD_DEFS_BY_VERSION)
      return STANDARD_DEFS_BY_VERSION[key];
    if (isAtLeastVersion(version, "1.0"))
      return V10_STANDARD_DEFS;
  }
  return V09_STANDARD_DEFS;
}
function copyJson2(value) {
  return JSON.parse(JSON.stringify(value));
}
function isObject2(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
var MAX_DISJOINT_DEPTH = 8;
function jsonTypeOf(value) {
  if (value === null)
    return "null";
  if (Array.isArray(value))
    return "array";
  return typeof value;
}
function resolveSchema(schema, resolve, depth) {
  let node = schema;
  for (let hops = 0; isObject2(node) && typeof node["$ref"] === "string"; hops++) {
    if (hops + depth > MAX_DISJOINT_DEPTH)
      return void 0;
    node = resolve(node["$ref"]);
  }
  return isObject2(node) ? node : void 0;
}
function acceptedTypes(schema) {
  const type = schema["type"];
  if (typeof type === "string" || Array.isArray(type)) {
    return new Set([].concat(type).map((t) => t === "integer" ? "number" : String(t)));
  }
  if (Object.hasOwn(schema, "const"))
    return /* @__PURE__ */ new Set([jsonTypeOf(schema["const"])]);
  if (Array.isArray(schema["enum"]))
    return new Set(schema["enum"].map(jsonTypeOf));
  return void 0;
}
function acceptedValues(schema) {
  let values;
  if (Object.hasOwn(schema, "const"))
    values = [schema["const"]];
  else if (Array.isArray(schema["enum"]))
    values = schema["enum"];
  else
    return void 0;
  if (values.some((v) => typeof v === "object" && v !== null))
    return void 0;
  return values.map((v) => JSON.stringify(v));
}
function requiredKeys(schema, resolve, depth) {
  const keys = /* @__PURE__ */ new Set();
  if (Array.isArray(schema["required"])) {
    for (const key of schema["required"])
      keys.add(String(key));
  }
  if (depth < MAX_DISJOINT_DEPTH && Array.isArray(schema["allOf"])) {
    for (const member of schema["allOf"]) {
      const resolved = resolveSchema(member, resolve, depth + 1);
      if (resolved)
        for (const key of requiredKeys(resolved, resolve, depth + 1))
          keys.add(key);
    }
  }
  return keys;
}
function closedKeys(schema) {
  if (schema["additionalProperties"] !== false)
    return void 0;
  if (Object.hasOwn(schema, "patternProperties"))
    return void 0;
  const properties = schema["properties"];
  return new Set(isObject2(properties) ? Object.keys(properties) : []);
}
function propertySchema(schema, key) {
  const properties = schema["properties"];
  return isObject2(properties) ? properties[key] : void 0;
}
function provablyDisjoint(a, b, resolve, depth = 0) {
  if (depth > MAX_DISJOINT_DEPTH)
    return false;
  const left = resolveSchema(a, resolve, depth);
  const right = resolveSchema(b, resolve, depth);
  if (!left || !right)
    return false;
  const leftTypes = acceptedTypes(left);
  const rightTypes = acceptedTypes(right);
  if (leftTypes && rightTypes && ![...leftTypes].some((t) => rightTypes.has(t)))
    return true;
  const leftValues = acceptedValues(left);
  const rightValues = acceptedValues(right);
  if (leftValues && rightValues && !leftValues.some((v) => rightValues.includes(v)))
    return true;
  const objectOnly = (types) => types !== void 0 && types.size === 1 && types.has("object");
  if (!objectOnly(leftTypes) || !objectOnly(rightTypes))
    return false;
  const leftRequired = requiredKeys(left, resolve, depth);
  const rightRequired = requiredKeys(right, resolve, depth);
  const leftClosed = closedKeys(left);
  const rightClosed = closedKeys(right);
  if (leftClosed && [...rightRequired].some((key) => !leftClosed.has(key)))
    return true;
  if (rightClosed && [...leftRequired].some((key) => !rightClosed.has(key)))
    return true;
  return [...leftRequired].some((key) => rightRequired.has(key) && provablyDisjoint(propertySchema(left, key), propertySchema(right, key), resolve, depth + 1));
}
function defOf(schema) {
  return schema._def;
}
var ENVELOPE_PROPERTIES = /* @__PURE__ */ new Set(["id", "component"]);
function isSpecComponentSchema(schema) {
  return collectAnnotation(schema).mixins !== void 0;
}
function isSpecFunctionSchema(schema) {
  return Object.keys(collectAnnotation(schema)).length > 0;
}
function schemaRequiresArgs(schema, defs, visited = /* @__PURE__ */ new Set()) {
  if (!isObject2(schema) || schema["default"] !== void 0)
    return false;
  if (Array.isArray(schema["required"]) && schema["required"].length > 0)
    return true;
  if (typeof schema["minProperties"] === "number" && schema["minProperties"] > 0)
    return true;
  const ref = schema["$ref"];
  if (typeof ref === "string" && defs && ref.startsWith("#/$defs/") && !visited.has(ref)) {
    let target = defs;
    for (const raw of ref.slice("#/$defs/".length).split("/")) {
      const segment = raw.replace(/~1/g, "/").replace(/~0/g, "~");
      target = isObject2(target) && Object.hasOwn(target, segment) ? target[segment] : void 0;
    }
    if (target !== void 0 && schemaRequiresArgs(target, defs, new Set(visited).add(ref))) {
      return true;
    }
  }
  if (Array.isArray(schema["allOf"]) && schema["allOf"].some((sub) => schemaRequiresArgs(sub, defs, visited))) {
    return true;
  }
  if (Array.isArray(schema["oneOf"]) && schema["oneOf"].length > 0 && schema["oneOf"].every((sub) => schemaRequiresArgs(sub, defs, visited))) {
    return true;
  }
  if (Array.isArray(schema["anyOf"]) && schema["anyOf"].length > 0 && schema["anyOf"].every((sub) => schemaRequiresArgs(sub, defs, visited))) {
    return true;
  }
  return false;
}
function collectAnnotation(schema, stopAt) {
  const chain = [];
  const stopAnnotation = stopAt ? getSpecAnnotation(stopAt) : void 0;
  let node = schema;
  while (node && typeof node === "object" && "_def" in node) {
    const annotation = getSpecAnnotation(node);
    if (stopAt !== void 0 && (node === stopAt || annotation && annotation === stopAnnotation)) {
      break;
    }
    if (annotation)
      chain.push(annotation);
    const next = innerSchema(node);
    if (!next)
      break;
    node = next;
  }
  return chain.reduceRight((merged, a) => ({ ...merged, ...a }), {});
}
function innerSchema(schema) {
  const def = defOf(schema);
  switch (def.typeName) {
    case "ZodOptional":
    case "ZodDefault":
    case "ZodCatch":
    case "ZodReadonly":
      return def["innerType"];
    case "ZodEffects":
      return def["schema"];
    case "ZodBranded":
      return def["type"];
    default:
      return void 0;
  }
}
var SpecShaper = class {
  /**
   * @param protocolVersion The catalog's protocol version.
   * @param commonTypesUri How the catalog's document writes the common types
   *     document in references, such as `common_types.json`.
   */
  constructor(protocolVersion, commonTypesUri = DEFAULT_COMMON_TYPES_URI) {
    this.commonTypesUri = commonTypesUri;
    this.standardDefsInCatalog = /* @__PURE__ */ new Map();
    this.isV08 = !isAtLeastVersion(protocolVersion, "0.9");
    this.isV10 = isAtLeastVersion(protocolVersion, "1.0");
    this.standardDefs = standardDefsForVersion(protocolVersion);
  }
  /**
   * Returns the definition a catalog document writes for a component.
   *
   * @param name The component's name.
   * @param schema The component's schema, annotated with its mixins.
   * @param allowedParents The component's allowed parents, if restricted.
   * @param allowedChildren The component's allowed children, if restricted.
   */
  componentSchema(name, schema, allowedParents, allowedChildren) {
    const catalogDefs = /* @__PURE__ */ new Map();
    let result;
    if (this.isV08) {
      result = this.toJson(schema, catalogDefs);
      const properties = result["properties"];
      if (isObject2(properties)) {
        for (const key of ENVELOPE_PROPERTIES)
          delete properties[key];
      }
      if (Array.isArray(result["required"])) {
        const required = result["required"].filter((r) => !ENVELOPE_PROPERTIES.has(r));
        if (required.length > 0)
          result["required"] = required;
        else
          delete result["required"];
      }
    } else {
      const annotation = collectAnnotation(schema);
      const mixins = annotation.mixins ?? [];
      const inherited = new Set(ENVELOPE_PROPERTIES);
      const refs = [];
      for (const mixin of mixins) {
        refs.push({ $ref: this.mixinRef(mixin, catalogDefs) });
        for (const key of this.mixinProperties(mixin))
          inherited.add(key);
      }
      const object = coreSchema(schema);
      const description = plainDescription(schema);
      const own = this.objectSchema(object, annotation, (key) => !inherited.has(key), catalogDefs);
      const properties = { component: { const: name }, ...own["properties"] };
      const required = ["component", ...own["required"] ?? []];
      const inner = { type: "object" };
      if (description !== void 0 && !this.isV10)
        inner["description"] = description;
      inner["properties"] = properties;
      inner["required"] = required;
      result = { type: "object" };
      if (this.isV10) {
        if (description !== void 0)
          result["description"] = description;
        if (refs.length > 0) {
          result["allOf"] = [...refs, inner];
        } else {
          result["properties"] = properties;
          result["required"] = required;
        }
      } else {
        result["allOf"] = [...refs, inner];
        result["unevaluatedProperties"] = false;
      }
    }
    if (allowedParents && allowedParents.length > 0)
      result["allowedParents"] = [...allowedParents];
    if (allowedChildren && allowedChildren.length > 0) {
      result["allowedChildren"] = [...allowedChildren];
    }
    return { schema: result, catalogDefs };
  }
  /**
   * Returns the definition a catalog document writes for a function: the
   * schema of a call to it.
   *
   * @param name The function's name.
   * @param fn The function's API, whose `schema` is its argument model.
   */
  functionSchema(name, fn, defs, catalogDefs) {
    const args = this.toJson(fn.schema, catalogDefs);
    const argsRequired = schemaRequiresArgs(args, defs);
    const result = { type: "object" };
    if (fn.description)
      result["description"] = fn.description;
    if (this.isV10) {
      result["returnType"] = fn.returnType;
      if (fn.allowedCallers)
        result["allowedCallers"] = fn.allowedCallers;
      if (fn.requiresUserActivation)
        result["requiresUserActivation"] = true;
      result["properties"] = { "@call": { const: name }, args };
      result["required"] = argsRequired ? ["@call", "args"] : ["@call"];
      return result;
    }
    if (fn.allowedCallers)
      result["allowedCallers"] = fn.allowedCallers;
    if (fn.requiresUserActivation)
      result["requiresUserActivation"] = true;
    result["properties"] = { call: { const: name }, args, returnType: { const: fn.returnType } };
    result["required"] = argsRequired ? ["call", "args"] : ["call"];
    result["unevaluatedProperties"] = false;
    return result;
  }
  /**
   * Returns the definition a catalog document writes for a model, such as a
   * mixin or a theme.
   *
   * @param schema The model.
   */
  defSchema(schema, catalogDefs) {
    return this.toJson(schema, catalogDefs, true);
  }
  /** Returns the reference a component's definition makes to a mixin. */
  mixinRef(mixin, catalogDefs) {
    if (typeof mixin === "string")
      return `${this.commonTypesUri}#/$defs/${mixin}`;
    const name = collectAnnotation(mixin).defName;
    if (name === void 0) {
      throw new Error("A component mixin model must be named with specDef().");
    }
    catalogDefs.set(name, mixin);
    return `#/$defs/${name}`;
  }
  /** Returns the names of the properties a mixin declares. */
  mixinProperties(mixin) {
    if (typeof mixin !== "string") {
      const core = coreSchema(mixin);
      return defOf(core).typeName === "ZodObject" ? Object.keys(core.shape) : [];
    }
    const names = [];
    const collect = (def, seen) => {
      if (!isObject2(def) || seen.has(def))
        return;
      seen.add(def);
      if (isObject2(def["properties"]))
        names.push(...Object.keys(def["properties"]));
      for (const sub of Array.isArray(def["allOf"]) ? def["allOf"] : []) {
        const ref = isObject2(sub) ? sub["$ref"] : void 0;
        const target = typeof ref === "string" && ref.startsWith("#/$defs/") ? this.standardDefs[ref.substring("#/$defs/".length)] : sub;
        collect(target, seen);
      }
    };
    collect(this.standardDefs[mixin], /* @__PURE__ */ new Set());
    return names;
  }
  /**
   * Returns the JSON Schema a catalog document writes for a Zod schema.
   *
   * @param schema The schema.
   * @param catalogDefs Optional map collecting referenced catalog `$defs` models.
   * @param isDefRoot Whether `schema` is the root of a `$defs` entry being serialized.
   */
  toJson(schema, catalogDefs, isDefRoot = false) {
    const annotation = collectAnnotation(schema);
    const description = schemaDescription(schema);
    const defaultValue = schemaDefault(schema);
    let effectiveAnnotation = annotation;
    let effectiveDefault = defaultValue;
    let core;
    let ownDescription = description;
    if (!isDefRoot && catalogDefs !== void 0 && annotation.defName !== void 0 && annotation.defModel !== void 0) {
      catalogDefs.set(annotation.defName, annotation.defModel);
      core = { $ref: `#/$defs/${annotation.defName}` };
      effectiveAnnotation = collectAnnotation(schema, annotation.defModel);
      const defDesc = schemaDescription(annotation.defModel);
      ownDescription = description !== defDesc ? description : void 0;
      const defDefault = schemaDefault(annotation.defModel);
      effectiveDefault = defaultValue !== defDefault ? defaultValue : void 0;
    } else if (description !== void 0 && description.startsWith("REF:")) {
      const content = description.substring(4);
      const pipe = content.indexOf("|");
      const ref = pipe === -1 ? content : content.substring(0, pipe);
      ownDescription = pipe === -1 ? void 0 : content.substring(pipe + 1);
      core = { $ref: this.refTarget(ref) };
    } else {
      core = this.coreJson(coreSchema(schema), annotation, catalogDefs);
    }
    if (effectiveAnnotation.keywords)
      Object.assign(core, copyJson2(effectiveAnnotation.keywords));
    const result = effectiveAnnotation.allOf ? { allOf: [core, ...effectiveAnnotation.allOf.map((s) => copyJson2(s))] } : core;
    if (ownDescription)
      result["description"] = ownDescription;
    if (effectiveDefault !== void 0)
      result["default"] = effectiveDefault;
    return result;
  }
  /**
   * Returns the standard definition a reference in the catalog document names
   * (`<commonTypesUri>#/$defs/<name>`), or `undefined` for any other
   * reference. A bare `#/$defs/<name>` in the catalog document names one of
   * the catalog's own definitions, which may share a standard definition's
   * name, so it is not followed.
   *
   * The definition is returned with its own references, which are local to
   * the common types document, written as the catalog document writes them,
   * so that they resolve against the same document when followed in turn.
   */
  resolveStandardRef(ref) {
    const prefix = `${this.commonTypesUri}#/$defs/`;
    if (!ref.startsWith(prefix))
      return void 0;
    const name = ref.substring(prefix.length);
    if (name.includes("/") || !Object.hasOwn(this.standardDefs, name))
      return void 0;
    const cached = this.standardDefsInCatalog.get(name);
    if (cached)
      return cached;
    const definition = this.standardDefs[name];
    if (!isObject2(definition))
      return void 0;
    const rewritten = this.withCatalogRefs(definition);
    this.standardDefsInCatalog.set(name, rewritten);
    return rewritten;
  }
  /**
   * Returns a copy of a part of the common types document with its local
   * references written as the catalog document writes them.
   */
  withCatalogRefs(value) {
    if (Array.isArray(value))
      return value.map((item) => this.withCatalogRefs(item));
    if (!isObject2(value))
      return value;
    const result = {};
    for (const [key, item] of Object.entries(value)) {
      result[key] = key === "$ref" && typeof item === "string" ? this.refTarget(item) : this.withCatalogRefs(item);
    }
    return result;
  }
  /** Writes a `REF:` marker's reference as the catalog document does. */
  refTarget(ref) {
    if (!ref.startsWith("#/$defs/"))
      return ref;
    return `${this.commonTypesUri}${ref}`;
  }
  /** Converts the core of a schema, below its wrappers. */
  coreJson(schema, annotation, catalogDefs) {
    const def = defOf(schema);
    switch (def.typeName) {
      case "ZodObject":
        return this.objectSchema(schema, annotation, () => true, catalogDefs);
      case "ZodString":
        return stringSchema(def);
      case "ZodNumber":
        return numberSchema(def);
      case "ZodBoolean":
        return { type: "boolean" };
      case "ZodNull":
        return { type: "null" };
      case "ZodEnum":
        return { type: "string", enum: [...def["values"]] };
      case "ZodLiteral":
        return { const: def["value"] };
      case "ZodAny":
      case "ZodUnknown":
        return {};
      case "ZodNever":
        return { not: {} };
      case "ZodArray": {
        const result = {
          type: "array",
          items: this.toJson(def["type"], catalogDefs)
        };
        const min = def["minLength"];
        const max = def["maxLength"];
        if (min)
          result["minItems"] = min.value;
        if (max)
          result["maxItems"] = max.value;
        return result;
      }
      case "ZodUnion":
      case "ZodDiscriminatedUnion": {
        const options = def["options"];
        const branches = [...options].map((option) => this.toJson(option, catalogDefs));
        const resolve = (ref) => {
          if (ref.startsWith("#/$defs/") && catalogDefs !== void 0) {
            const defName = ref.substring("#/$defs/".length);
            const defModel = catalogDefs.get(defName);
            if (defModel !== void 0)
              return this.defSchema(defModel, catalogDefs);
          }
          return this.resolveStandardRef(ref);
        };
        const disjoint = branches.every((branch, i) => branches.slice(i + 1).every((other) => provablyDisjoint(branch, other, resolve)));
        return { [disjoint ? "oneOf" : "anyOf"]: branches };
      }
      case "ZodRecord":
        return {
          type: "object",
          additionalProperties: this.toJson(def["valueType"], catalogDefs)
        };
      case "ZodLazy":
        return this.toJson(def["getter"](), catalogDefs);
      default:
        return fallbackJson(schema);
    }
  }
  /**
   * Converts an object schema, keeping the properties `keep` accepts. Its
   * `required` list follows the annotation, or else the property order.
   */
  objectSchema(schema, annotation, keep, catalogDefs) {
    var _a2;
    const def = defOf(schema);
    if (def.typeName !== "ZodObject")
      return this.toJson(schema, catalogDefs);
    const shape = schema.shape;
    const properties = {};
    const required = [];
    for (const [key, value] of Object.entries(shape)) {
      if (!keep(key))
        continue;
      properties[key] = this.toJson(value, catalogDefs);
      if (!value.isOptional())
        required.push(key);
    }
    const result = { type: "object", properties };
    const order = (_a2 = annotation.required) == null ? void 0 : _a2.filter((key) => required.includes(key));
    const unordered = required.filter((key) => !(order == null ? void 0 : order.includes(key)));
    if (required.length > 0)
      result["required"] = order ? [...order, ...unordered] : required;
    const unknownKeys = def["unknownKeys"];
    const catchall = def["catchall"];
    const keyword = annotation.closure ?? (unknownKeys === "strict" ? "additionalProperties" : "none");
    if (catchall && defOf(catchall).typeName !== "ZodNever") {
      result[keyword === "none" ? "additionalProperties" : keyword] = this.toJson(catchall, catalogDefs);
    } else if (keyword !== "none") {
      result[keyword] = unknownKeys === "passthrough";
    }
    return result;
  }
};
function coreSchema(schema) {
  let node = schema;
  for (let next = innerSchema(node); next; next = innerSchema(node))
    node = next;
  return node;
}
function schemaDescription(schema) {
  for (let node = schema; node; node = innerSchema(node)) {
    const description = defOf(node).description;
    if (typeof description === "string")
      return description;
  }
  return void 0;
}
function plainDescription(schema) {
  const description = schemaDescription(schema);
  return description !== void 0 && !description.startsWith("REF:") ? description : void 0;
}
function schemaDefault(schema) {
  for (let node = schema; node; node = innerSchema(node)) {
    const def = defOf(node);
    if (def.typeName === "ZodDefault")
      return def["defaultValue"]();
  }
  return void 0;
}
var STRING_FORMATS = {
  email: "email",
  url: "uri",
  uuid: "uuid",
  datetime: "date-time",
  date: "date",
  time: "time"
};
function stringSchema(def) {
  const result = { type: "string" };
  for (const check of def["checks"] ?? []) {
    if (check.kind === "regex")
      result["pattern"] = check["regex"].source;
    else if (check.kind === "min")
      result["minLength"] = check["value"];
    else if (check.kind === "max")
      result["maxLength"] = check["value"];
    else if (check.kind in STRING_FORMATS)
      result["format"] = STRING_FORMATS[check.kind];
  }
  return result;
}
function numberSchema(def) {
  const checks = def["checks"] ?? [];
  const result = {
    type: checks.some((check) => check.kind === "int") ? "integer" : "number"
  };
  for (const check of checks) {
    if (check.kind === "min") {
      result[check["inclusive"] ? "minimum" : "exclusiveMinimum"] = check["value"];
    } else if (check.kind === "max") {
      result[check["inclusive"] ? "maximum" : "exclusiveMaximum"] = check["value"];
    }
  }
  return result;
}
function fallbackJson(schema) {
  const json = zodToJsonSchema(schema, {
    target: "jsonSchema2019-09",
    $refStrategy: "none",
    override: exclusiveUnionOverride
  });
  delete json["$schema"];
  delete json["definitions"];
  delete json["$defs"];
  return json;
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/catalog/schema_serializer.js
var UNION_DEF_NAMES = /* @__PURE__ */ new Set(["anyComponent", "anyFunction"]);
var THEME_DOCUMENT_KEYS = ["theme", "themeSchema", "styles"];
function deepCopyJson(value) {
  if (value === void 0)
    return value;
  return JSON.parse(JSON.stringify(value));
}
function deepFreeze(value) {
  if (typeof value === "object" && value !== null && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const child of Object.values(value))
      deepFreeze(child);
  }
  return value;
}
function frozenJson(value) {
  if (typeof value !== "object" || value === null || Object.isFrozen(value))
    return value;
  return deepFreeze(deepCopyJson(value));
}
function isObject3(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function collectLocalDefNames(node, found) {
  if (Array.isArray(node)) {
    for (const item of node)
      collectLocalDefNames(item, found);
    return;
  }
  if (!isObject3(node))
    return;
  const ref = node.$ref;
  if (typeof ref === "string" && ref.startsWith("#/$defs/")) {
    found.add(ref.slice("#/$defs/".length).split("/")[0].replace(/~1/g, "/").replace(/~0/g, "~"));
  }
  for (const value of Object.values(node))
    collectLocalDefNames(value, found);
}
function reachableDefs(roots, defs) {
  const reached = /* @__PURE__ */ new Set();
  const pending = /* @__PURE__ */ new Set();
  for (const root of roots)
    collectLocalDefNames(root, pending);
  while (pending.size > 0) {
    const [name] = pending;
    pending.delete(name);
    if (reached.has(name))
      continue;
    reached.add(name);
    if (name in defs)
      collectLocalDefNames(defs[name], pending);
  }
  return reached;
}
function entryDefinition(entry, defs) {
  const definition = loadedDefinition(entry);
  if (!isObject3(definition))
    return void 0;
  const available = defs ?? {};
  for (const name of reachableDefs([definition], available)) {
    if (!(name in available) && !UNION_DEF_NAMES.has(name))
      return void 0;
  }
  return definition;
}
function isFunctionListItem(definition) {
  return typeof definition["name"] === "string" && !("properties" in definition);
}
function retainedDefs(defs, before, after, extensionFields) {
  if (!defs)
    return defs;
  const definitions2 = (entries) => entries.map((entry) => entryDefinition(entry, defs) ?? (isAgentFunction(entry) ? entry.jsonSchema : void 0)).filter((d) => d !== void 0);
  const reachedBefore = reachableDefs(definitions2(before), defs);
  const unconditional = Object.keys(defs).filter((name) => !reachedBefore.has(name));
  const reachedAfter = reachableDefs([...definitions2(after), extensionFields, ...unconditional.map((name) => defs[name])], defs);
  const kept = {};
  let dropped = false;
  for (const [name, def] of Object.entries(defs)) {
    if (!reachedBefore.has(name) || reachedAfter.has(name)) {
      kept[name] = def;
    } else {
      dropped = true;
    }
  }
  return dropped ? kept : defs;
}
function rewriteRefMarkers(node, localDefs, commonTypesUri = DEFAULT_COMMON_TYPES_URI) {
  if (Array.isArray(node)) {
    for (const item of node)
      rewriteRefMarkers(item, localDefs, commonTypesUri);
    return;
  }
  if (!isObject3(node))
    return;
  if (typeof node.description === "string" && node.description.startsWith("REF:")) {
    const content = node.description.substring(4);
    const pipeIndex = content.indexOf("|");
    const ref = pipeIndex === -1 ? content : content.substring(0, pipeIndex);
    const desc = pipeIndex === -1 ? "" : content.substring(pipeIndex + 1);
    const savedDefault = node.default;
    for (const key of Object.keys(node))
      delete node[key];
    const pointer = ref.split(/#\/(?:\$defs|definitions)\//)[1];
    const defName = pointer == null ? void 0 : pointer.split("/")[0];
    node.$ref = defName === void 0 ? ref : ref.startsWith("#") && localDefs.has(defName) ? ref : `${commonTypesUri}#/$defs/${pointer}`;
    if (savedDefault !== void 0)
      node.default = savedDefault;
    if (desc)
      node.description = desc;
    return;
  }
  for (const key of ["additionalProperties", "unevaluatedProperties"]) {
    const value = node[key];
    if (isObject3(value) && Object.keys(value).length === 0)
      node[key] = true;
  }
  delete node.$schema;
  for (const value of Object.values(node))
    rewriteRefMarkers(value, localDefs, commonTypesUri);
}
function zodToUnbundledJson(schema, localDefs, commonTypesUri = DEFAULT_COMMON_TYPES_URI) {
  if (!schema || typeof schema !== "object" || !("safeParse" in schema)) {
    return { type: "object", properties: {} };
  }
  const json = zodToJsonSchema(schema, {
    target: "jsonSchema2019-09",
    $refStrategy: "none",
    override: exclusiveUnionOverride
  });
  delete json.definitions;
  delete json.$defs;
  rewriteRefMarkers(json, localDefs, commonTypesUri);
  return json;
}
function closeObjectSchema(json) {
  if (json.type !== "object")
    return;
  const extra = json.unevaluatedProperties ?? json.additionalProperties;
  delete json.additionalProperties;
  json.unevaluatedProperties = typeof extra === "boolean" || isObject3(extra) ? extra : false;
}
function serializeComponentModel(name, comp, localDefs, isAtLeastV10, commonTypesUri = DEFAULT_COMMON_TYPES_URI) {
  const json = zodToUnbundledJson(comp.schema, localDefs, commonTypesUri);
  const { component: _component, id: _id, ...props } = isObject3(json.properties) ? json.properties : {};
  const required = Array.isArray(json.required) ? json.required.filter((r) => r !== "component" && r !== "id") : [];
  const extra = json.unevaluatedProperties ?? json.additionalProperties;
  const closure = isAtLeastV10 ? extra === true ? true : void 0 : typeof extra === "boolean" || isObject3(extra) ? extra : false;
  const result = {
    type: "object",
    properties: { component: { const: name }, ...props },
    required: ["component", ...required],
    ...closure !== void 0 ? { unevaluatedProperties: closure } : {}
  };
  if (comp.allowedParents && comp.allowedParents.length > 0) {
    result.allowedParents = [...comp.allowedParents];
  }
  if (comp.allowedChildren && comp.allowedChildren.length > 0) {
    result.allowedChildren = [...comp.allowedChildren];
  }
  if (comp.metadata !== void 0) {
    result.metadata = deepCopyJson(comp.metadata);
  }
  return result;
}
function serializeFunctionModel(name, fn, localDefs, isAtLeastV10, asListItem, commonTypesUri = DEFAULT_COMMON_TYPES_URI, defs) {
  const args = zodToUnbundledJson(fn.schema, localDefs, commonTypesUri);
  const allowedCallers = isAgentFunction(fn) ? fn.explicitAllowedCallers : fn.allowedCallers;
  const requiresUserActivation = isAgentFunction(fn) ? fn.explicitRequiresUserActivation : fn.requiresUserActivation;
  if (asListItem) {
    return {
      name,
      ...fn.description ? { description: fn.description } : {},
      returnType: fn.returnType,
      parameters: args,
      ...allowedCallers ? { allowedCallers } : {},
      ...requiresUserActivation !== void 0 ? { requiresUserActivation } : {}
    };
  }
  closeObjectSchema(args);
  const argsRequired = schemaRequiresArgs(args, defs);
  const result = { type: "object" };
  if (fn.description)
    result.description = fn.description;
  if (isAtLeastV10) {
    result.returnType = fn.returnType;
    if (allowedCallers)
      result.allowedCallers = allowedCallers;
    if (requiresUserActivation !== void 0) {
      result.requiresUserActivation = requiresUserActivation;
    }
    result.properties = { "@call": { const: name }, args };
    result.required = argsRequired ? ["@call", "args"] : ["@call"];
    return result;
  }
  if (allowedCallers)
    result.allowedCallers = allowedCallers;
  if (requiresUserActivation !== void 0) {
    result.requiresUserActivation = requiresUserActivation;
  }
  result.properties = { call: { const: name }, args, returnType: { const: fn.returnType } };
  result.required = argsRequired ? ["call", "args"] : ["call"];
  result.unevaluatedProperties = false;
  return result;
}
function serializeThemeModel(theme, localDefs, commonTypesUri = DEFAULT_COMMON_TYPES_URI) {
  const json = zodToUnbundledJson(theme, localDefs, commonTypesUri);
  return {
    type: "object",
    properties: isObject3(json.properties) ? json.properties : {},
    ...Array.isArray(json.required) && json.required.length > 0 ? { required: json.required } : {},
    additionalProperties: json.additionalProperties !== void 0 ? json.additionalProperties : true
  };
}
var EMPTY_UNION = { not: {} };
function buildComponentUnion(names) {
  const oneOf = [...names].map((name) => ({ $ref: `#/components/${escapePointer(name)}` }));
  if (oneOf.length === 0)
    return { ...EMPTY_UNION };
  return { oneOf, discriminator: { propertyName: "component" } };
}
function buildFunctionUnion(names) {
  const oneOf = [...names].map((name) => ({ $ref: `#/functions/${escapePointer(name)}` }));
  return oneOf.length === 0 ? { ...EMPTY_UNION } : { oneOf };
}
function escapePointer(token) {
  return token.replace(/~/g, "~0").replace(/\//g, "~1");
}
var documentModels = /* @__PURE__ */ new WeakMap();
function catalogDocumentModel(catalog) {
  let model = documentModels.get(catalog);
  if (!model) {
    model = buildDocumentModel(catalog);
    documentModels.set(catalog, model);
  }
  return model;
}
function buildDocumentModel(catalog) {
  var _a2;
  const shaper = new SpecShaper(catalog.protocolVersion, catalog.commonTypesUri);
  const computedDefs = /* @__PURE__ */ new Map();
  const shapedComponents = /* @__PURE__ */ new Map();
  for (const [name, comp] of catalog.components) {
    if (loadedDefinition(comp) || !isSpecComponentSchema(comp.schema))
      continue;
    const { schema, catalogDefs } = shaper.componentSchema(name, comp.schema, comp.allowedParents, comp.allowedChildren);
    if (comp.metadata !== void 0) {
      schema["metadata"] = deepCopyJson(comp.metadata);
    }
    shapedComponents.set(name, deepFreeze(schema));
    for (const [defName, defModel] of catalogDefs)
      computedDefs.set(defName, defModel);
  }
  for (const defModel of catalog.defModels ?? []) {
    const defName = (_a2 = getSpecAnnotation(defModel)) == null ? void 0 : _a2.defName;
    if (defName === void 0) {
      throw new Error("A catalog definition model must be named with specDef().");
    }
    computedDefs.set(defName, defModel);
  }
  const functions = /* @__PURE__ */ new Map();
  const rawFunctions = /* @__PURE__ */ new Map();
  for (const [name, fn] of catalog.functions) {
    if (!loadedDefinition(fn) && isSpecFunctionSchema(fn.schema)) {
      rawFunctions.set(name, fn);
      shaper.toJson(fn.schema, computedDefs);
    }
  }
  const defs = { ...catalog.defs };
  const serializedDefs = /* @__PURE__ */ new Set();
  while ([...computedDefs.keys()].some((defName) => !serializedDefs.has(defName) && !(defName in defs))) {
    for (const [defName, defModel] of [...computedDefs]) {
      if (serializedDefs.has(defName) || defName in defs)
        continue;
      serializedDefs.add(defName);
      defs[defName] = shaper.defSchema(defModel, computedDefs);
    }
  }
  const extensionFields = { ...catalog.extensionFields };
  if (catalog.themeLocation === "styles" && catalog.themeSchema && !hasAuthoredTheme(catalog)) {
    const theme = shaper.defSchema(catalog.themeSchema);
    extensionFields["styles"] = isObject3(theme["properties"]) ? theme["properties"] : {};
  }
  const components = /* @__PURE__ */ new Map();
  for (const [name, comp] of catalog.components) {
    components.set(name, shapedComponents.get(name) ?? entryDefinition(comp, defs));
  }
  for (const [name, fn] of catalog.functions) {
    const loaded = entryDefinition(fn, defs);
    functions.set(name, loaded ?? (rawFunctions.has(name) ? deepFreeze(shaper.functionSchema(name, fn, defs, computedDefs)) : void 0));
  }
  return {
    components,
    functions,
    defs: deepFreeze(defs),
    extensionFields: deepFreeze(extensionFields)
  };
}
function hasAuthoredTheme(catalog) {
  var _a2;
  return isObject3((_a2 = catalog.defs) == null ? void 0 : _a2["theme"]) || THEME_DOCUMENT_KEYS.some((key) => {
    var _a3;
    return ((_a3 = catalog.extensionFields) == null ? void 0 : _a3[key]) !== void 0;
  });
}
function serializeCatalogDocument(catalog) {
  const isAtLeastV10 = isAtLeastVersion(catalog.protocolVersion, "1.0");
  const model = catalogDocumentModel(catalog);
  const localDefs = new Set(Object.keys(model.defs));
  const doc = {};
  if (catalog.schemaUri !== void 0)
    doc.$schema = catalog.schemaUri;
  if (catalog.schemaId !== void 0)
    doc.$id = catalog.schemaId;
  if (typeof catalog.declaredProtocolVersion === "string") {
    doc.protocolVersion = catalog.declaredProtocolVersion;
  } else if (catalog.declaredProtocolVersion === void 0) {
    doc.protocolVersion = toCanonicalVersion(catalog.protocolVersion) ?? catalog.protocolVersion;
  }
  if (catalog.title !== void 0)
    doc.title = catalog.title;
  if (catalog.description !== void 0)
    doc.description = catalog.description;
  if (catalog.declaresCatalogId !== false)
    doc.catalogId = catalog.id;
  if (catalog.instructions !== void 0)
    doc.instructions = catalog.instructions;
  const commonTypesUri = catalog.commonTypesUri ?? DEFAULT_COMMON_TYPES_URI;
  if (catalog.declaresComponents !== false || catalog.components.size > 0) {
    const components = {};
    for (const [name, comp] of catalog.components) {
      const definition = model.components.get(name);
      components[name] = definition ? deepCopyJson(definition) : serializeComponentModel(name, comp, localDefs, isAtLeastV10, commonTypesUri);
    }
    doc.components = components;
  }
  const functionEntries = [...catalog.functions].filter(([name, fn]) => loadedDefinition(fn) !== void 0 || !name.startsWith("@"));
  const functionNames = functionEntries.map(([name]) => name);
  if (catalog.functionsLayout === "list") {
    doc.functions = functionEntries.map(([name, fn]) => {
      const definition = model.functions.get(name);
      return definition && isFunctionListItem(definition) ? deepCopyJson(definition) : serializeFunctionModel(name, fn, localDefs, isAtLeastV10, true, commonTypesUri, model.defs);
    });
  } else if (catalog.functionsLayout === "map" || functionEntries.length > 0) {
    const functions = {};
    for (const [name, fn] of functionEntries) {
      const definition = model.functions.get(name);
      functions[name] = definition && !isFunctionListItem(definition) ? deepCopyJson(definition) : serializeFunctionModel(name, fn, localDefs, isAtLeastV10, false, commonTypesUri, model.defs);
    }
    doc.functions = functions;
  }
  for (const [key, value] of Object.entries(model.extensionFields)) {
    if (!(key in doc))
      doc[key] = deepCopyJson(value);
  }
  const defs = deepCopyJson({ ...model.defs });
  const themeLocation = catalog.themeLocation ?? (isAtLeastV10 ? void 0 : "defs");
  if (themeLocation === "defs" && catalog.themeSchema && !hasAuthoredTheme(model)) {
    defs.theme = getSpecAnnotation(catalog.themeSchema) ? new SpecShaper(catalog.protocolVersion, catalog.commonTypesUri).defSchema(catalog.themeSchema) : serializeThemeModel(catalog.themeSchema, localDefs, commonTypesUri);
  }
  const unions = catalog.unions ?? {
    anyComponent: isAtLeastV10 || catalog.components.size > 0,
    anyFunction: isAtLeastV10 || functionNames.length > 0
  };
  if (unions.anyComponent && !("anyComponent" in defs)) {
    const savedAnyFunction = defs.anyFunction;
    if (savedAnyFunction !== void 0)
      delete defs.anyFunction;
    defs.anyComponent = buildComponentUnion(catalog.components.keys());
    if (savedAnyFunction !== void 0)
      defs.anyFunction = savedAnyFunction;
  }
  if (unions.anyFunction && !("anyFunction" in defs)) {
    defs.anyFunction = buildFunctionUnion(functionNames);
  }
  if (catalog.defs !== void 0 || Object.keys(defs).length > 0) {
    doc.$defs = defs;
  }
  return doc;
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/catalog/schema_loader.js
var DEFAULT_PROTOCOL_VERSION = "0.9";
function resolveJsonPointer(rootDoc, pointer) {
  if (!pointer.startsWith("#/"))
    return void 0;
  const segments = pointer.slice(2).split("/").map((s) => s.replace(/~1/g, "/").replace(/~0/g, "~"));
  let curr = rootDoc;
  for (const seg of segments) {
    if (curr && typeof curr === "object" && seg in curr) {
      curr = curr[seg];
    } else {
      return void 0;
    }
  }
  return typeof curr === "object" && curr !== null ? curr : void 0;
}
function resolveProtocolRef(ref) {
  const defName = ref.split(/#\/(?:\$defs|definitions)\//)[1];
  return defName && Object.hasOwn(CommonSchemas2, defName) ? CommonSchemas2[defName] : void 0;
}
function convertEnumToZod(values) {
  if (values.length === 0) {
    return external_exports.unknown();
  }
  if (values.every((v) => typeof v === "string")) {
    return external_exports.enum(values);
  }
  if (values.length === 1) {
    return external_exports.literal(values[0]);
  }
  return external_exports.union(values.map((v) => external_exports.literal(v)));
}
function canonicalJsonStringify(val) {
  if (val === null || typeof val !== "object") {
    return JSON.stringify(val);
  }
  if (Array.isArray(val)) {
    return `[${val.map(canonicalJsonStringify).join(",")}]`;
  }
  const keys = Object.keys(val).sort();
  const entries = keys.map((k) => `${JSON.stringify(k)}:${canonicalJsonStringify(val[k])}`);
  return `{${entries.join(",")}}`;
}
function finalizePropertyZod(baseZod, propSchema, rootDoc, visitedPointers, defCache) {
  let result = baseZod;
  if (propSchema.not && typeof propSchema.not === "object") {
    const notSchema = convertPropertyToZod(propSchema.not, rootDoc, new Set(visitedPointers), defCache);
    result = external_exports.preprocess((val, ctx) => {
      if (notSchema.safeParse(val).success) {
        ctx.addIssue({
          code: external_exports.ZodIssueCode.custom,
          message: 'Value matched prohibited "not" schema'
        });
      }
      return val;
    }, result);
  }
  if (propSchema.default !== void 0) {
    result = result.default(propSchema.default);
  }
  if (typeof propSchema.description === "string") {
    result = result.describe(propSchema.description);
  }
  return result;
}
function convertRefToZod(ref, propSchema, rootDoc, visitedPointers, defCache) {
  const resolvedProtocol = resolveProtocolRef(ref);
  if (resolvedProtocol) {
    const defName = ref.split(/#\/(?:\$defs|definitions)\//)[1];
    const desc = typeof propSchema.description === "string" ? `REF:common_types.json#/$defs/${defName}|${propSchema.description}` : resolvedProtocol.description;
    return desc ? resolvedProtocol.describe(desc) : resolvedProtocol;
  }
  if (rootDoc && ref.startsWith("#/")) {
    const localTarget = resolveJsonPointer(rootDoc, ref);
    if (!localTarget) {
      return external_exports.unknown().superRefine((_val, ctx) => {
        ctx.addIssue({
          code: external_exports.ZodIssueCode.custom,
          message: `Unresolvable schema reference: '${ref}'`
        });
      });
    }
    if (visitedPointers.has(ref)) {
      let cached = defCache.get(ref);
      return external_exports.lazy(() => {
        if (!cached) {
          cached = defCache.get(ref) ?? convertPropertyToZod(localTarget, rootDoc, /* @__PURE__ */ new Set([ref]), defCache);
          defCache.set(ref, cached);
        }
        return cached;
      });
    }
    let zodType = defCache.get(ref);
    if (!zodType) {
      const nextVisited = new Set(visitedPointers);
      nextVisited.add(ref);
      zodType = convertPropertyToZod(localTarget, rootDoc, nextVisited, defCache);
      defCache.set(ref, zodType);
    }
    if (typeof propSchema.description === "string") {
      zodType = zodType.describe(propSchema.description);
    }
    return zodType;
  }
  return void 0;
}
function convertUnionToZod(propSchema, rootDoc, visitedPointers, defCache) {
  const isOneOf = Array.isArray(propSchema.oneOf);
  const rawBranches = propSchema.oneOf || propSchema.anyOf;
  const branches = rawBranches.filter((b) => typeof b === "object" && b !== null);
  if (branches.length === 0)
    return void 0;
  const enumBranch = branches.find((b) => Array.isArray(b.enum));
  const hasBinding = branches.some((b) => typeof b.$ref === "string" && b.$ref.includes("DataBinding"));
  const zodBranches = branches.map((b) => convertPropertyToZod(b, rootDoc, new Set(visitedPointers), defCache));
  let unionZod;
  if (zodBranches.length === 1) {
    unionZod = zodBranches[0];
  } else {
    const tuple = [zodBranches[0], zodBranches[1], ...zodBranches.slice(2)];
    unionZod = isOneOf ? exclusiveUnion(tuple) : external_exports.union(tuple);
  }
  if (propSchema.default !== void 0) {
    unionZod = unionZod.default(propSchema.default);
  }
  const desc = (typeof propSchema.description === "string" ? propSchema.description : void 0) || (enumBranch && hasBinding ? "REF:common_types.json#/$defs/DynamicString" : void 0);
  return desc ? unionZod.describe(desc) : unionZod;
}
function convertAllOfPropertyToZod(propSchema, rootDoc, visitedPointers, defCache) {
  const rawBranches = propSchema.allOf;
  const branches = rawBranches.filter((b) => typeof b === "object" && b !== null);
  if (branches.length === 0)
    return void 0;
  if (rootDoc) {
    const subSchemas = collectComponentSubSchemas(propSchema, rootDoc, new Set(visitedPointers), false);
    if (subSchemas.length > 0) {
      const requiredSet = /* @__PURE__ */ new Set();
      for (const s of subSchemas) {
        if (s.kind === "json" && Array.isArray(s.schema.required)) {
          for (const r of s.schema.required) {
            if (typeof r === "string")
              requiredSet.add(r);
          }
        }
      }
      if (Array.isArray(propSchema.required)) {
        for (const r of propSchema.required) {
          if (typeof r === "string")
            requiredSet.add(r);
        }
      }
      const shape = {};
      for (const s of subSchemas) {
        if (s.kind === "zod") {
          Object.assign(shape, s.properties);
          continue;
        }
        const propShape = convertPropertiesToShape(s.schema.properties || {}, requiredSet, false, rootDoc, new Set(visitedPointers), defCache);
        Object.assign(shape, propShape);
      }
      const baseObj = external_exports.object(shape);
      const forbidExtra = propSchema.additionalProperties === false || propSchema.unevaluatedProperties === false || subSchemas.some((s) => s.kind === "json" && (s.schema.additionalProperties === false || s.schema.unevaluatedProperties === false));
      const obj = closeObjectSchema2(baseObj, [
        propSchema,
        ...subSchemas.flatMap((s) => s.kind === "json" && s.schema !== propSchema ? [s.schema] : [])
      ], forbidExtra, rootDoc, visitedPointers, defCache);
      return finalizePropertyZod(obj, propSchema, rootDoc, visitedPointers, defCache);
    }
  }
  const zodBranches = branches.map((b) => convertPropertyToZod(b, rootDoc, new Set(visitedPointers), defCache));
  let intersected = zodBranches[0];
  for (let i = 1; i < zodBranches.length; i++) {
    intersected = intersected.and(zodBranches[i]);
  }
  return finalizePropertyZod(intersected, propSchema, rootDoc, visitedPointers, defCache);
}
function convertPropertyToZod(propSchema, rootDoc, visitedPointers = /* @__PURE__ */ new Set(), defCache = /* @__PURE__ */ new Map()) {
  if (!propSchema || typeof propSchema !== "object") {
    return external_exports.unknown();
  }
  if (propSchema instanceof external_exports.ZodType) {
    return propSchema;
  }
  if (propSchema.$ref && typeof propSchema.$ref === "string") {
    const resolvedRef = convertRefToZod(propSchema.$ref, propSchema, rootDoc, visitedPointers, defCache);
    if (resolvedRef)
      return resolvedRef;
  }
  if (Array.isArray(propSchema.oneOf) || Array.isArray(propSchema.anyOf)) {
    const resolvedUnion = convertUnionToZod(propSchema, rootDoc, visitedPointers, defCache);
    if (resolvedUnion)
      return resolvedUnion;
  }
  if (Array.isArray(propSchema.allOf) && propSchema.allOf.length > 0) {
    const resolvedAllOf = convertAllOfPropertyToZod(propSchema, rootDoc, visitedPointers, defCache);
    if (resolvedAllOf)
      return resolvedAllOf;
  }
  if (propSchema.const !== void 0) {
    const constZod = external_exports.literal(propSchema.const);
    return finalizePropertyZod(constZod, propSchema, rootDoc, visitedPointers, defCache);
  }
  if (Array.isArray(propSchema.enum) && propSchema.enum.length > 0) {
    const enumZod = convertEnumToZod(propSchema.enum);
    return finalizePropertyZod(enumZod, propSchema, rootDoc, visitedPointers, defCache);
  }
  if (propSchema.type === "array") {
    const itemSchema = propSchema.items && typeof propSchema.items === "object" ? convertPropertyToZod(propSchema.items, rootDoc, new Set(visitedPointers), defCache) : external_exports.unknown();
    let arr = external_exports.array(itemSchema);
    if (typeof propSchema.minItems === "number") {
      arr = arr.min(propSchema.minItems);
    }
    if (typeof propSchema.maxItems === "number") {
      arr = arr.max(propSchema.maxItems);
    }
    if (propSchema.uniqueItems === true) {
      arr = arr.refine((items) => new Set(items.map(canonicalJsonStringify)).size === items.length, { message: "Array items must be unique" });
    }
    return finalizePropertyZod(arr, propSchema, rootDoc, visitedPointers, defCache);
  }
  switch (propSchema.type) {
    case "string": {
      let s = external_exports.string();
      if (typeof propSchema.minLength === "number") {
        s = s.min(propSchema.minLength);
      }
      if (typeof propSchema.maxLength === "number") {
        s = s.max(propSchema.maxLength);
      }
      if (typeof propSchema.pattern === "string") {
        try {
          s = s.regex(new RegExp(propSchema.pattern, "u"));
        } catch {
        }
      }
      if (propSchema.format === "uri") {
        return finalizePropertyZod(s.refine((v) => v.trim().length > 0 && !/\s/.test(v.trim()), "Invalid URI"), propSchema, rootDoc, visitedPointers, defCache);
      }
      return finalizePropertyZod(s, propSchema, rootDoc, visitedPointers, defCache);
    }
    case "integer":
    case "number": {
      let n = propSchema.type === "integer" ? external_exports.number().int() : external_exports.number();
      if (typeof propSchema.minimum === "number") {
        n = n.min(propSchema.minimum);
      }
      if (typeof propSchema.maximum === "number") {
        n = n.max(propSchema.maximum);
      }
      if (typeof propSchema.exclusiveMinimum === "number") {
        n = n.gt(propSchema.exclusiveMinimum);
      }
      if (typeof propSchema.exclusiveMaximum === "number") {
        n = n.lt(propSchema.exclusiveMaximum);
      }
      if (typeof propSchema.multipleOf === "number") {
        n = n.multipleOf(propSchema.multipleOf);
      }
      return finalizePropertyZod(n, propSchema, rootDoc, visitedPointers, defCache);
    }
    case "boolean": {
      return finalizePropertyZod(external_exports.boolean(), propSchema, rootDoc, visitedPointers, defCache);
    }
    case "object": {
      const props = propSchema.properties;
      const hasPatterns = typeof propSchema.patternProperties === "object" && propSchema.patternProperties !== null;
      let obj;
      if (typeof props === "object" && props !== null || hasPatterns) {
        const required = Array.isArray(propSchema.required) ? new Set(propSchema.required.filter((r) => typeof r === "string")) : /* @__PURE__ */ new Set();
        const baseObj = external_exports.object(convertPropertiesToShape(props ?? {}, required, false, rootDoc, visitedPointers, defCache));
        const forbidExtra = propSchema.additionalProperties === false || propSchema.unevaluatedProperties === false;
        obj = closeObjectSchema2(baseObj, [propSchema], forbidExtra, rootDoc, visitedPointers, defCache);
      } else {
        obj = external_exports.record(external_exports.unknown());
      }
      return finalizePropertyZod(obj, propSchema, rootDoc, visitedPointers, defCache);
    }
    default: {
      return finalizePropertyZod(external_exports.unknown(), propSchema, rootDoc, visitedPointers, defCache);
    }
  }
}
function isEnvelopeField(propName) {
  return propName === "id" || propName === "component" || propName === "@catalogId";
}
function isInlineStandardMixinProperty(properties, propName, propSchema) {
  if (!Object.hasOwn(properties, "id") || !isPlainObject3(propSchema))
    return false;
  switch (propName) {
    case "catalogId":
      return propSchema.type === "string";
    case "metadata": {
      const metadataProps = propSchema.properties;
      if (propSchema.type !== "object" || !isPlainObject3(metadataProps))
        return false;
      const keys = Object.keys(metadataProps);
      return keys.length === 1 && keys[0] === "extensions";
    }
    default:
      return false;
  }
}
function convertPropertiesToShape(properties, requiredSet, omitEnvelopeFields = false, rootDoc, visitedPointers, defCache = /* @__PURE__ */ new Map()) {
  const shape = {};
  for (const [propName, propSchema] of Object.entries(properties)) {
    if (omitEnvelopeFields && isEnvelopeField(propName)) {
      continue;
    }
    const zodField = convertPropertyToZod(typeof propSchema === "object" && propSchema !== null ? propSchema : {}, rootDoc, visitedPointers ? new Set(visitedPointers) : /* @__PURE__ */ new Set(), defCache);
    if (!requiredSet.has(propName)) {
      shape[propName] = zodField instanceof external_exports.ZodDefault ? zodField : zodField.optional();
      continue;
    }
    if (zodField.safeParse(void 0).success) {
      shape[propName] = external_exports.preprocess((value, ctx) => {
        if (value === void 0) {
          ctx.addIssue({ code: external_exports.ZodIssueCode.custom, message: "Required" });
        }
        return value;
      }, zodField);
    } else {
      shape[propName] = zodField;
    }
  }
  for (const [propName, propSchema] of Object.entries(properties)) {
    if (Object.hasOwn(shape, propName) && isInlineStandardMixinProperty(properties, propName, propSchema)) {
      markStandardMixinSchema(shape[propName]);
    }
  }
  return shape;
}
function closeObjectSchema2(obj, pieces, forbidExtra, rootDoc, visitedPointers, defCache = /* @__PURE__ */ new Map()) {
  const patterns = [];
  for (const piece of new Set(pieces)) {
    const raw = piece.patternProperties;
    if (!raw || typeof raw !== "object" || Array.isArray(raw))
      continue;
    for (const [pattern, patternSchema] of Object.entries(raw)) {
      let regex;
      try {
        regex = new RegExp(pattern, "u");
      } catch {
        continue;
      }
      patterns.push({
        regex,
        schema: convertPropertyToZod(typeof patternSchema === "object" && patternSchema !== null ? patternSchema : {}, rootDoc, visitedPointers ? new Set(visitedPointers) : /* @__PURE__ */ new Set(), defCache)
      });
    }
  }
  if (patterns.length === 0) {
    return forbidExtra ? obj.strict() : obj.passthrough();
  }
  const declared = new Set(Object.keys(obj.shape));
  return obj.passthrough().superRefine((value, ctx) => {
    const unrecognized = [];
    for (const [key, entry] of Object.entries(value)) {
      if (declared.has(key))
        continue;
      let matched = false;
      for (const { regex, schema } of patterns) {
        if (!regex.test(key))
          continue;
        matched = true;
        const result = schema.safeParse(entry);
        if (!result.success) {
          for (const issue of result.error.issues) {
            ctx.addIssue({
              code: external_exports.ZodIssueCode.custom,
              message: issue.message,
              path: [key, ...issue.path]
            });
          }
        }
      }
      if (!matched && forbidExtra)
        unrecognized.push(key);
    }
    if (unrecognized.length > 0) {
      ctx.addIssue({ code: external_exports.ZodIssueCode.unrecognized_keys, keys: unrecognized });
    }
  });
}
function componentCommonMixinProperties(isAtLeastV10) {
  const properties = {};
  for (const [key, schema] of Object.entries(ComponentCommonSchema2.shape)) {
    if (!isAtLeastV10 && key.startsWith("@"))
      continue;
    const bareKey = key.replace(/^@/, "");
    if (bareKey === "id" || bareKey === "catalogId")
      continue;
    if (bareKey === "metadata" && !isAtLeastV10)
      continue;
    properties[key] = markStandardMixinSchema(schema);
  }
  return properties;
}
function collectComponentSubSchemas(schema, rootDoc, visitedPointers = /* @__PURE__ */ new Set(), isAtLeastV10 = false) {
  if (!schema || typeof schema !== "object")
    return [];
  const mixins = [];
  const local = [];
  const inline = [];
  if (Array.isArray(schema.allOf)) {
    for (const sub of schema.allOf) {
      if (!sub || typeof sub !== "object")
        continue;
      if (typeof sub.$ref === "string") {
        const ref = sub.$ref;
        if (ref.includes("common_types.json") && ref.includes("ComponentCommon")) {
          mixins.push({ kind: "zod", properties: componentCommonMixinProperties(isAtLeastV10) });
        } else if (ref.startsWith("#/")) {
          if (!visitedPointers.has(ref)) {
            visitedPointers.add(ref);
            const target = resolveJsonPointer(rootDoc, ref);
            if (target) {
              local.push(...collectComponentSubSchemas(target, rootDoc, visitedPointers, isAtLeastV10));
            }
          }
        } else {
          const mirror = resolveProtocolRef(ref);
          if (mirror instanceof external_exports.ZodObject) {
            const properties = {};
            for (const [key, prop] of Object.entries(mirror.shape)) {
              if (!isAtLeastV10 && key.startsWith("@"))
                continue;
              properties[key] = markStandardMixinSchema(prop);
            }
            mixins.push({ kind: "zod", properties });
          }
        }
      } else {
        inline.push(...collectComponentSubSchemas(sub, rootDoc, visitedPointers, isAtLeastV10));
      }
    }
  }
  const result = [...mixins, ...local, ...inline];
  if (schema.properties) {
    result.push({ kind: "json", schema });
  }
  return result;
}
function convertComponentJsonSchemaToZod(rawSchema, rootDoc, omitEnvelopeFields = true, defCache = /* @__PURE__ */ new Map(), isAtLeastV10 = false) {
  const shape = {};
  const schemasToMerge = collectComponentSubSchemas(rawSchema, rootDoc, void 0, isAtLeastV10);
  const requiredSet = /* @__PURE__ */ new Set();
  for (const s of schemasToMerge) {
    if (s.kind === "json" && Array.isArray(s.schema.required)) {
      s.schema.required.forEach((r) => {
        if (typeof r === "string")
          requiredSet.add(r);
      });
    }
  }
  for (const s of schemasToMerge) {
    if (s.kind === "zod") {
      for (const [propName, propSchema] of Object.entries(s.properties)) {
        if (omitEnvelopeFields && isEnvelopeField(propName)) {
          continue;
        }
        shape[propName] = propSchema;
      }
      continue;
    }
    const propShape = convertPropertiesToShape(s.schema.properties || {}, requiredSet, omitEnvelopeFields, rootDoc, void 0, defCache);
    Object.assign(shape, propShape);
  }
  const obj = external_exports.object(shape);
  const allowExtra = rawSchema.unevaluatedProperties === true || typeof rawSchema.unevaluatedProperties === "object" && rawSchema.unevaluatedProperties !== null || rawSchema.additionalProperties === true || typeof rawSchema.additionalProperties === "object" && rawSchema.additionalProperties !== null;
  return allowExtra ? obj.passthrough() : obj.strict();
}
function isShorthandParameterMap(schema) {
  if (!schema || typeof schema !== "object" || Array.isArray(schema)) {
    return false;
  }
  const s = schema;
  return Object.keys(s).length > 0 && s.properties === void 0 && typeof s.type !== "string" && !("$ref" in s) && !("allOf" in s) && !("oneOf" in s) && !("anyOf" in s) && !("not" in s) && Object.values(s).every((v) => v !== null && (typeof v === "object" || typeof v === "boolean"));
}
function isExplicitlyOpen(schema) {
  return schema.unevaluatedProperties === true || typeof schema.unevaluatedProperties === "object" && schema.unevaluatedProperties !== null || schema.additionalProperties === true || typeof schema.additionalProperties === "object" && schema.additionalProperties !== null;
}
function collectArgSubSchemas(schema, rootDoc, visited = /* @__PURE__ */ new Set()) {
  const result = {
    schemas: [],
    hasUnresolvable: false
  };
  if (!schema || typeof schema !== "object" || Array.isArray(schema)) {
    return result;
  }
  if (isShorthandParameterMap(schema)) {
    result.schemas.push({
      type: "object",
      properties: schema
    });
    return result;
  }
  if (typeof schema.$ref === "string") {
    const ref = schema.$ref;
    if (ref.startsWith("#/")) {
      if (!rootDoc) {
        result.hasUnresolvable = true;
      } else if (!visited.has(ref)) {
        visited.add(ref);
        const target = resolveJsonPointer(rootDoc, ref);
        if (target) {
          const sub = collectArgSubSchemas(target, rootDoc, visited);
          result.schemas.push(...sub.schemas);
          if (sub.hasUnresolvable) {
            result.hasUnresolvable = true;
          }
        } else {
          result.hasUnresolvable = true;
        }
      }
    } else {
      result.hasUnresolvable = true;
    }
  }
  if (Array.isArray(schema.allOf)) {
    for (const sub of schema.allOf) {
      if (sub && typeof sub === "object" && !Array.isArray(sub)) {
        const subResult = collectArgSubSchemas(sub, rootDoc, visited);
        result.schemas.push(...subResult.schemas);
        if (subResult.hasUnresolvable) {
          result.hasUnresolvable = true;
        }
      }
    }
  }
  const requiredDisjunction = extractRequiredDisjunction(schema.anyOf);
  if (Array.isArray(schema.anyOf) && !requiredDisjunction || Array.isArray(schema.oneOf)) {
    result.hasUnresolvable = true;
  }
  if (schema.properties || schema.required || requiredDisjunction || schema.patternProperties || schema.additionalProperties !== void 0 || schema.unevaluatedProperties !== void 0) {
    result.schemas.push(schema);
  }
  return result;
}
function extractRequiredDisjunction(branches) {
  if (!Array.isArray(branches) || branches.length === 0)
    return void 0;
  const groups = [];
  for (const branch of branches) {
    if (!isPlainObject3(branch))
      return void 0;
    const keys = Object.keys(branch);
    if (keys.length !== 1 || keys[0] !== "required" || !Array.isArray(branch.required)) {
      return void 0;
    }
    const req = branch.required.filter((r) => typeof r === "string");
    if (req.length === 0 || req.length !== branch.required.length)
      return void 0;
    groups.push(req);
  }
  return groups;
}
function convertFunctionArgsJsonSchemaToZod(rawSchema, rootDoc, defCache = /* @__PURE__ */ new Map()) {
  const collected = collectArgSubSchemas(rawSchema, rootDoc);
  const requiredSet = /* @__PURE__ */ new Set();
  for (const s of collected.schemas) {
    if (Array.isArray(s.required)) {
      for (const r of s.required) {
        if (typeof r === "string") {
          requiredSet.add(r);
        }
      }
    }
  }
  const shape = {};
  for (const s of collected.schemas) {
    if (s.properties && typeof s.properties === "object" && !Array.isArray(s.properties)) {
      const propShape = convertPropertiesToShape(s.properties, requiredSet, false, rootDoc, void 0, defCache);
      Object.assign(shape, propShape);
    }
  }
  const obj = external_exports.object(shape);
  const allowExtra = collected.hasUnresolvable || collected.schemas.some(isExplicitlyOpen) || isExplicitlyOpen(rawSchema);
  const allSchemas = [rawSchema, ...collected.schemas.filter((s) => s !== rawSchema)];
  let closed = closeObjectSchema2(obj, allSchemas, !allowExtra, rootDoc, void 0, defCache);
  for (const s of allSchemas) {
    const groups = extractRequiredDisjunction(s.anyOf);
    if (groups) {
      const label = groups.map((g) => g.map((k) => `'${k}'`).join("+")).join(", ");
      closed = closed.refine((args) => isPlainObject3(args) && groups.some((group) => group.every((key) => args[key] !== void 0)), { message: `At least one of ${label} must be provided.` });
    }
  }
  return closed;
}
function isZodSchema(value) {
  return typeof value === "object" && value !== null && typeof value.safeParse === "function";
}
function getDeclaredSchemaKeys(schema) {
  const keys = /* @__PURE__ */ new Set();
  const visit = (node) => {
    const def = node == null ? void 0 : node._def;
    switch (def == null ? void 0 : def.typeName) {
      case "ZodObject": {
        const shape = typeof node.shape === "function" ? node.shape() : node.shape;
        if (shape && typeof shape === "object") {
          for (const key of Object.keys(shape))
            keys.add(key);
        }
        return;
      }
      case "ZodEffects":
        visit(def.schema);
        return;
      case "ZodOptional":
      case "ZodNullable":
      case "ZodDefault":
      case "ZodCatch":
      case "ZodReadonly":
        visit(def.innerType);
        return;
      case "ZodBranded":
        visit(def.type);
        return;
      case "ZodPipeline":
        visit(def.in);
        visit(def.out);
        return;
      case "ZodIntersection":
        visit(def.left);
        visit(def.right);
        return;
      case "ZodUnion":
      case "ZodDiscriminatedUnion":
        for (const option of def.options)
          visit(option);
        return;
      default:
        return;
    }
  };
  visit(schema);
  return keys;
}
function functionParameterNames(schema, rootDoc) {
  if (!schema || typeof schema !== "object" || Array.isArray(schema)) {
    return [];
  }
  const s = schema;
  const names = [];
  const visited = /* @__PURE__ */ new Set();
  const extractProperties = (node) => {
    if (!node || typeof node !== "object" || Array.isArray(node))
      return;
    const n = node;
    if (typeof n.$ref === "string" && rootDoc && n.$ref.startsWith("#/")) {
      if (!visited.has(n.$ref)) {
        visited.add(n.$ref);
        const target = resolveJsonPointer(rootDoc, n.$ref);
        if (target) {
          extractProperties(target);
        }
      }
    }
    if (n.properties && typeof n.properties === "object" && n.properties !== null && !Array.isArray(n.properties)) {
      names.push(...Object.keys(n.properties));
    }
    for (const combinator of [n.allOf, n.anyOf, n.oneOf]) {
      if (Array.isArray(combinator)) {
        for (const member of combinator) {
          extractProperties(member);
        }
      }
    }
  };
  if (s.properties && typeof s.properties === "object" && s.properties !== null && !Array.isArray(s.properties) || Array.isArray(s.allOf) || Array.isArray(s.anyOf) || Array.isArray(s.oneOf) || typeof s.$ref === "string") {
    extractProperties(s);
    return names;
  }
  if (isShorthandParameterMap(s)) {
    return Object.keys(s);
  }
  return [];
}
function parseFunctionDefinitions(rawFunctions, rootDoc, permittedNames, atLeastV10 = false) {
  const result = [];
  if (!rawFunctions)
    return result;
  const defCache = /* @__PURE__ */ new Map();
  const assertFunctionIdentifiers = (name, paramNames) => {
    if (!atLeastV10)
      return;
    assertUax31Identifier(name, `function identifier: '${name}'`);
    for (const argName of paramNames) {
      assertUax31Identifier(argName, `argument identifier: '${argName}' in function '${name}'`);
    }
  };
  const assertUserActivationCallers = (entry) => {
    if (!atLeastV10)
      return;
    if (entry.requiresUserActivation === true && entry.allowedCallers !== void 0 && entry.allowedCallers !== "rendererOnly") {
      throw new A2uiCatalogError(`Function '${entry.name}' declares requiresUserActivation=true with allowedCallers='${entry.allowedCallers}'; requiresUserActivation=true requires allowedCallers='rendererOnly'.`);
    }
  };
  if (Array.isArray(rawFunctions)) {
    for (const fn of rawFunctions) {
      if (fn && typeof fn === "object" && typeof fn.name === "string") {
        const paramNames = functionParameterNames(fn.parameters, rootDoc);
        assertFunctionIdentifiers(fn.name, paramNames);
        const entry = new JsonFunctionApi(fn.name, fn, (definition) => definition["parameters"] && typeof definition["parameters"] === "object" ? convertFunctionArgsJsonSchemaToZod(definition["parameters"], rootDoc, defCache) : external_exports.record(external_exports.unknown()));
        assertUserActivationCallers(entry);
        if (permittedNames && !permittedNames.has(fn.name)) {
          continue;
        }
        result.push(entry);
      }
    }
    return result;
  }
  if (typeof rawFunctions === "object" && rawFunctions !== null) {
    for (const [name, defn] of Object.entries(rawFunctions)) {
      const rawDefn = defn && typeof defn === "object" ? defn : {};
      const argsSchema = functionArgsSchema(rawDefn);
      const paramNames = functionParameterNames(argsSchema, rootDoc);
      assertFunctionIdentifiers(name, paramNames);
      if (!defn || typeof defn !== "object")
        continue;
      const entry = new JsonFunctionApi(name, defn, (definition) => {
        const argsSchema2 = functionArgsSchema(definition);
        return argsSchema2 ? convertFunctionArgsJsonSchemaToZod(argsSchema2, rootDoc, defCache) : external_exports.record(external_exports.unknown());
      });
      assertUserActivationCallers(entry);
      if (permittedNames && !permittedNames.has(name)) {
        continue;
      }
      result.push(entry);
    }
  }
  return result;
}
function functionArgsSchema(d) {
  let props = d.properties && typeof d.properties === "object" && d.properties !== null && !Array.isArray(d.properties) ? d.properties : void 0;
  if (!(props == null ? void 0 : props.args) && Array.isArray(d.allOf)) {
    for (const member of d.allOf) {
      if (member && typeof member === "object" && !Array.isArray(member) && member.properties && typeof member.properties === "object" && member.properties !== null && !Array.isArray(member.properties)) {
        props = {
          ...props,
          ...member.properties
        };
      }
    }
  }
  let argsSchema = (props == null ? void 0 : props.args) ?? d.args ?? d.parameters;
  if (!argsSchema && props && !("call" in props) && !("@call" in props) && !("function" in props)) {
    argsSchema = d;
  } else if (isShorthandParameterMap(argsSchema)) {
    argsSchema = {
      type: "object",
      properties: argsSchema,
      required: d.required,
      additionalProperties: d.additionalProperties
    };
  }
  return argsSchema && typeof argsSchema === "object" && !Array.isArray(argsSchema) ? argsSchema : void 0;
}
function extractPermittedNames(oneOf, prefix) {
  if (!Array.isArray(oneOf))
    return void 0;
  const permitted = /* @__PURE__ */ new Set();
  for (const item of oneOf) {
    if (typeof (item == null ? void 0 : item.$ref) === "string" && item.$ref.startsWith(prefix)) {
      const rawName = item.$ref.slice(prefix.length);
      const unescapedName = rawName.replace(/~([01])/g, (_, p1) => p1 === "1" ? "/" : "~");
      permitted.add(unescapedName);
    }
  }
  return permitted;
}
function parseCatalogComponents(componentsMap, catalogSchema, atLeastV10, permittedNames) {
  const components = [];
  const defCache = /* @__PURE__ */ new Map();
  for (const [name, rawCompSchema] of Object.entries(componentsMap)) {
    const rawComp = rawCompSchema || {};
    if (atLeastV10) {
      assertUax31Identifier(name, `component identifier: '${name}'`);
      const props = rawComp.properties;
      if (props && typeof props === "object") {
        for (const propName of Object.keys(props)) {
          if (AT_COMPONENT_MIXIN_KEYS.has(propName))
            continue;
          assertUax31Identifier(propName, `property identifier: '${propName}' in component '${name}'`);
        }
      }
      const rawMeta = rawComp.metadata;
      if (rawMeta !== void 0) {
        try {
          validateMetadata(rawMeta);
        } catch (err) {
          throw new A2uiCatalogError(err instanceof Error ? err.message : String(err));
        }
      }
    }
    if (permittedNames && !permittedNames.has(name)) {
      continue;
    }
    components.push(new JsonComponentApi(name, rawComp, (definition) => convertComponentJsonSchemaToZod(definition, catalogSchema, true, defCache, atLeastV10)));
  }
  return components;
}
function parseThemeSchema(catalogSchema, defs) {
  const rawTheme = catalogSchema.theme ?? catalogSchema.themeSchema ?? catalogSchema.styles ?? (defs == null ? void 0 : defs.theme);
  if (rawTheme && typeof rawTheme === "object") {
    const rawThemeObj = rawTheme;
    const normalizedThemeSchema = "properties" in rawThemeObj || "allOf" in rawThemeObj || rawThemeObj.type === "object" ? rawThemeObj : { type: "object", properties: rawThemeObj };
    const themeZod = convertComponentJsonSchemaToZod(normalizedThemeSchema, catalogSchema, false);
    const closed = normalizedThemeSchema.additionalProperties === false || normalizedThemeSchema.unevaluatedProperties === false;
    return closed ? themeZod : themeZod.passthrough();
  }
  return void 0;
}
function isSupportedV10Ref(ref) {
  if (ref.startsWith("#"))
    return true;
  const hashIndex = ref.indexOf("#");
  const documentPart = hashIndex === -1 ? ref : ref.slice(0, hashIndex);
  if (documentPart === "catalog.json")
    return true;
  return documentPart.split("/").pop() === "common_types.json";
}
function escapeJsonPointerToken(token) {
  return token.replace(/~/g, "~0").replace(/\//g, "~1");
}
function assertSupportedV10Refs(node, pointer) {
  if (Array.isArray(node)) {
    node.forEach((item, index) => assertSupportedV10Refs(item, `${pointer}/${index}`));
    return;
  }
  if (!isPlainObject3(node))
    return;
  for (const [key, value] of Object.entries(node)) {
    const childPointer = `${pointer}/${escapeJsonPointerToken(key)}`;
    if (key === "$ref" && typeof value === "string" && !isSupportedV10Ref(value)) {
      throw new A2uiCatalogError(`Unsupported external $ref '${value}' at ${childPointer}: a v1.0 catalog may only reference its own components and functions (#/...) or common_types.json.`);
    }
    assertSupportedV10Refs(value, childPointer);
  }
}
function parseCatalogSchema(inputSchema, protocolVersion, catalogIdOverride) {
  const catalogSchema = deepCopyJson(inputSchema);
  const catalogId = catalogIdOverride ?? catalogSchema.catalogId ?? catalogSchema.$id ?? catalogSchema.id;
  if (!catalogId || typeof catalogId !== "string") {
    throw new Error("Catalog ID must be specified via catalog metadata ('catalogId' or '$id').");
  }
  const defs = catalogSchema.$defs;
  const anyComp = defs == null ? void 0 : defs.anyComponent;
  const permittedNames = extractPermittedNames(anyComp == null ? void 0 : anyComp.oneOf, "#/components/");
  const resolvedVersion = protocolVersion ?? catalogSchema.protocolVersion ?? DEFAULT_PROTOCOL_VERSION;
  const atLeastV10 = isAtLeastVersion(resolvedVersion, "1.0");
  if (atLeastV10) {
    assertSupportedV10Refs(catalogSchema, "");
  }
  const componentsMap = catalogSchema.components ?? {};
  const components = parseCatalogComponents(componentsMap, catalogSchema, atLeastV10, permittedNames);
  const anyFunc = defs == null ? void 0 : defs.anyFunction;
  const permittedFunctionNames = extractPermittedNames(anyFunc == null ? void 0 : anyFunc.oneOf, "#/functions/");
  const functions = parseFunctionDefinitions(catalogSchema.functions, catalogSchema, permittedFunctionNames, atLeastV10);
  const themeSchema = parseThemeSchema(catalogSchema, defs);
  deepFreeze(catalogSchema);
  return {
    id: catalogId,
    protocolVersion: resolvedVersion,
    components,
    functions,
    themeSchema,
    ...readDocumentFields(catalogSchema, components, functions)
  };
}
var DOCUMENT_STRING_FIELDS = {
  "$schema": "schemaUri",
  "$id": "schemaId",
  "title": "title",
  "description": "description",
  "instructions": "instructions"
};
var DOCUMENT_STRUCTURE_FIELDS = /* @__PURE__ */ new Set(["protocolVersion", "catalogId", "components"]);
function isPlainObject3(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function isComputedUnion(actual, computed2) {
  return canonicalJsonStringify(actual) === canonicalJsonStringify(computed2);
}
function readDocumentFields(document, components, functions) {
  const fields = {};
  const extensionFields = {};
  for (const [key, value] of Object.entries(document)) {
    if (key in DOCUMENT_STRING_FIELDS && typeof value === "string") {
      fields[DOCUMENT_STRING_FIELDS[key]] = value;
    } else if (key === "protocolVersion" && typeof value === "string") {
      fields.declaredProtocolVersion = value;
    } else if (key === "functions" && (Array.isArray(value) || isPlainObject3(value))) {
      fields.functionsLayout = Array.isArray(value) ? "list" : "map";
    } else if (key === "$defs" && isPlainObject3(value)) {
      const anyComponent = isComputedUnion(value["anyComponent"], buildComponentUnion(components.map((c) => c.name)));
      const anyFunction = isComputedUnion(value["anyFunction"], buildFunctionUnion(functions.map((f) => f.name)));
      fields.unions = { anyComponent, anyFunction };
      const defs = {};
      for (const [name, def] of Object.entries(value)) {
        if (name === "anyComponent" && anyComponent || name === "anyFunction" && anyFunction) {
          continue;
        }
        defs[name] = def;
      }
      fields.defs = Object.freeze(defs);
    } else if (!DOCUMENT_STRUCTURE_FIELDS.has(key) || key === "components" && !isPlainObject3(value)) {
      extensionFields[key] = value;
    }
  }
  fields.declaredProtocolVersion ?? (fields.declaredProtocolVersion = null);
  fields.declaresCatalogId = typeof document["catalogId"] === "string";
  fields.declaresComponents = isPlainObject3(document["components"]);
  fields.unions ?? (fields.unions = { anyComponent: false, anyFunction: false });
  if (Object.keys(extensionFields).length > 0) {
    fields.extensionFields = Object.freeze(extensionFields);
  }
  return fields;
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/catalog/agent_function.js
var _a;
var FROM_API = Symbol("AgentFunction.fromApi");
var BOUND_DEFS = Symbol("AgentFunction.boundDefs");
var AgentFunction = class _AgentFunction {
  /**
   * Initializes a new `rendererOnly` agent function.
   *
   * @param init The function's name, handler and signature.
   * @throws {TypeError} If `handler` is not callable.
   */
  constructor(init) {
    this[_a] = true;
    if (typeof (init == null ? void 0 : init.handler) !== "function") {
      throw new TypeError(`Agent function '${(init == null ? void 0 : init.name) ?? ""}' requires a callable handler.`);
    }
    const fromApi = init[FROM_API];
    const bound = init[BOUND_DEFS];
    this.name = init.name;
    this.returnType = init.returnType ?? "any";
    this.schema = bound ? bound.resolvedSchema : resolveAgentFunctionSchema(init.schema);
    if (init.schema !== void 0 && !isZodSchema(init.schema)) {
      this.jsonSchema = init.schema;
      this.declaredParameterNames = bound ? bound.declaredParameterNames : functionParameterNames(init.schema, init.schema);
    }
    this.boundCatalogDefs = bound == null ? void 0 : bound.catalogDefs;
    this.handler = init.handler;
    this.explicitAllowedCallers = fromApi == null ? void 0 : fromApi.allowedCallers;
    this.allowedCallers = (fromApi == null ? void 0 : fromApi.allowedCallers) ?? "rendererOnly";
    this.explicitRequiresUserActivation = init.requiresUserActivation;
    this.requiresUserActivation = init.requiresUserActivation ?? false;
    this.description = init.description;
    this.declaration = fromApi == null ? void 0 : fromApi.declaration;
  }
  /**
   * Binds an agent-side `handler` to a function a catalog declares (for
   * example, an entry from `Catalog.fromJson(doc).functions`).
   *
   * Keeps the declaration's signature, `allowedCallers` and JSON Schema
   * definition, so `Catalog.toJson()` continues to emit the authored catalog
   * document unchanged, and records `declaration` so
   * `catalog.copyWith({agentFunctions: [...]})` replaces the declaration in
   * place. That catalog must declare `api`.
   *
   * @param api Existing schema-only function declaration.
   * @param handler Agent-side execution callback.
   * @return A new `AgentFunction` wrapping `api`.
   * @throws {TypeError} If `api` is already an `AgentFunction` or `handler` is not callable.
   * @throws {A2uiCatalogError} If `api` is `agentOnly`, which a renderer
   *   never calls, or requires user activation without being `rendererOnly`.
   */
  static fromApi(api, handler) {
    if (isAgentFunction(api)) {
      throw new TypeError(`Function '${api.name}' is already an agent function.`);
    }
    if (api.allowedCallers === "agentOnly") {
      throw new A2uiCatalogError(`Function '${api.name}' is agentOnly, so a renderer never calls it and it can't be an agent function.`);
    }
    if (api.requiresUserActivation === true && api.allowedCallers !== void 0 && api.allowedCallers !== "rendererOnly") {
      throw new A2uiCatalogError(`Function '${api.name}' requires user activation, so its allowedCallers must be rendererOnly, not ${api.allowedCallers}.`);
    }
    const init = {
      name: api.name,
      returnType: api.returnType,
      schema: api.schema,
      handler,
      requiresUserActivation: api.requiresUserActivation,
      description: api.description,
      [FROM_API]: { declaration: api, allowedCallers: api.allowedCallers }
    };
    const fn = new _AgentFunction(init);
    copyLoadedDefinition(api, fn);
    return fn;
  }
  /**
   * Returns a copy of this agent function bound to a different handler, with
   * the same name, signature, `allowedCallers` and description: for example,
   * to swap in a test double, or a handler for one session. One built with
   * `fromApi` is rebuilt from the same declaration, so it still replaces that
   * declaration in its catalog.
   *
   * @param handler The new agent-side execution callback.
   * @return A new `AgentFunction`.
   * @throws {TypeError} If `handler` is not callable.
   */
  withHandler(handler) {
    if (this.declaration !== void 0) {
      return _AgentFunction.fromApi(this.declaration, handler);
    }
    return new _AgentFunction({
      name: this.name,
      returnType: this.returnType,
      schema: this.jsonSchema ?? this.schema,
      handler,
      requiresUserActivation: this.explicitRequiresUserActivation,
      description: this.description
    });
  }
};
_a = AGENT_FUNCTION_BRAND;
function resolveAgentFunctionSchema(schema) {
  if (schema === void 0) {
    return external_exports.record(external_exports.unknown());
  }
  if (isZodSchema(schema)) {
    return schema;
  }
  if (typeof schema === "object" && schema !== null && !Array.isArray(schema)) {
    if (Object.keys(schema).length === 0) {
      return external_exports.record(external_exports.unknown());
    }
    return convertFunctionArgsJsonSchemaToZod(schema, schema);
  }
  return external_exports.record(external_exports.unknown());
}
function isPlainDefsMap(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function referencesCatalogDefs(jsonSchema, catalogDefs) {
  const localDefs = isPlainDefsMap(jsonSchema.$defs) ? jsonSchema.$defs : void 0;
  const visited = /* @__PURE__ */ new Set();
  const scan = (node) => {
    if (typeof node !== "object" || node === null || visited.has(node))
      return false;
    visited.add(node);
    if (Array.isArray(node)) {
      return node.some(scan);
    }
    const obj = node;
    if (typeof obj.$ref === "string" && obj.$ref.startsWith("#/$defs/")) {
      const defName = obj.$ref.slice("#/$defs/".length).split("/")[0].replace(/~1/g, "/").replace(/~0/g, "~");
      if (defName in catalogDefs && !(localDefs && defName in localDefs)) {
        return true;
      }
    }
    for (const value of Object.values(obj)) {
      if (scan(value))
        return true;
    }
    return false;
  };
  return scan(jsonSchema);
}
function bindAgentFunctionDefs(fn, catalogDefs) {
  const jsonSchema = fn.jsonSchema;
  if (jsonSchema === void 0 || fn.boundCatalogDefs === catalogDefs) {
    return fn;
  }
  const hasCatalogRefs = catalogDefs !== void 0 && Object.keys(catalogDefs).length > 0 && referencesCatalogDefs(jsonSchema, catalogDefs);
  if (!hasCatalogRefs && fn.boundCatalogDefs === void 0) {
    return fn;
  }
  const localDefs = isPlainDefsMap(jsonSchema.$defs) ? jsonSchema.$defs : void 0;
  const rootDoc = hasCatalogRefs ? {
    ...jsonSchema,
    $defs: { ...catalogDefs, ...localDefs }
  } : { ...jsonSchema };
  const resolvedSchema = Object.keys(jsonSchema).length === 0 ? external_exports.record(external_exports.unknown()) : convertFunctionArgsJsonSchemaToZod(jsonSchema, rootDoc);
  const declaredParameterNames = functionParameterNames(jsonSchema, rootDoc);
  const init = {
    name: fn.name,
    returnType: fn.returnType,
    schema: jsonSchema,
    handler: fn.handler,
    requiresUserActivation: fn.explicitRequiresUserActivation,
    description: fn.description,
    ...fn.declaration !== void 0 ? {
      [FROM_API]: {
        declaration: fn.declaration,
        allowedCallers: fn.explicitAllowedCallers
      }
    } : {},
    [BOUND_DEFS]: {
      catalogDefs: hasCatalogRefs ? catalogDefs : void 0,
      resolvedSchema,
      declaredParameterNames
    }
  };
  const bound = new AgentFunction(init);
  copyLoadedDefinition(fn, bound);
  return bound;
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/catalog/schema_generator.js
function getStandardDefsForCatalog(catalog, options) {
  if (options == null ? void 0 : options.standardDefs) {
    return options.standardDefs;
  }
  return standardDefsForVersion((options == null ? void 0 : options.protocolVersion) ?? catalog.protocolVersion);
}
var EXTERNAL_DEF_REF = /^[^#]+#\/(?:\$defs|definitions)\/([^/]+)(\/.*)?$/;
function localizeExternalDefRef(ref) {
  const match = EXTERNAL_DEF_REF.exec(ref);
  if (match)
    return `#/$defs/${match[1]}${match[2] ?? ""}`;
  return `#/$defs/${ref.split("/").pop()}`;
}
function localDefName(ref) {
  if (!ref.startsWith("#/$defs/"))
    return void 0;
  return ref.substring("#/$defs/".length).split("/")[0].replace(/~1/g, "/").replace(/~0/g, "~");
}
function transformRefDescriptionNode(obj) {
  if (typeof obj.description !== "string" || !obj.description.startsWith("REF:")) {
    return false;
  }
  const content = obj.description.substring(4);
  const pipeIndex = content.indexOf("|");
  const ref = pipeIndex === -1 ? content : content.substring(0, pipeIndex);
  const desc = pipeIndex === -1 ? "" : content.substring(pipeIndex + 1);
  const savedDefault = obj.default;
  for (const key of Object.keys(obj)) {
    delete obj[key];
  }
  obj["$ref"] = ref.startsWith("#") ? ref : localizeExternalDefRef(ref);
  if (savedDefault !== void 0) {
    obj["default"] = savedDefault;
  }
  if (desc) {
    obj["description"] = desc;
  }
  return true;
}
function cleanSchemaProperties(obj, options = {}) {
  if (Array.isArray(obj.allOf)) {
    const members = obj.allOf.filter((m) => !(typeof m === "object" && m !== null && Object.keys(m).length === 0));
    const only = members.length === 1 ? members[0] : void 0;
    if (typeof only === "object" && only !== null && !Array.isArray(only) && Object.keys(only).every((key) => !(key in obj) || key === "allOf")) {
      delete obj.allOf;
      Object.assign(obj, only);
    } else if (members.length === 0) {
      delete obj.allOf;
    } else {
      obj.allOf = members;
    }
  }
  if (options.stripAdditionalProperties) {
    delete obj["additionalProperties"];
    delete obj["unevaluatedProperties"];
  } else {
    if (obj.additionalProperties && typeof obj.additionalProperties === "object" && Object.keys(obj.additionalProperties).length === 0) {
      obj.additionalProperties = true;
    }
    if (obj.unevaluatedProperties && typeof obj.unevaluatedProperties === "object" && Object.keys(obj.unevaluatedProperties).length === 0) {
      obj.unevaluatedProperties = true;
    }
  }
  if ("$schema" in obj) {
    delete obj["$schema"];
  }
}
function cleanSchemaNode(node, visited = /* @__PURE__ */ new Set(), options = {}) {
  if (typeof node !== "object" || node === null)
    return;
  if (visited.has(node))
    return;
  visited.add(node);
  if (Array.isArray(node)) {
    for (const item of node) {
      cleanSchemaNode(item, visited, options);
    }
    return;
  }
  const obj = node;
  if (transformRefDescriptionNode(obj)) {
    return;
  }
  cleanSchemaProperties(obj, options);
  for (const key of Object.keys(obj)) {
    cleanSchemaNode(obj[key], visited, options);
  }
}
function isJsonObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
var REF_ANNOTATION_KEYWORDS = /* @__PURE__ */ new Set([
  "description",
  "title",
  "default",
  "deprecated",
  "readOnly",
  "writeOnly",
  "examples"
]);
var COMPONENT_ENVELOPE_KEYS = /* @__PURE__ */ new Set(["id", "component", "catalogId", "@catalogId"]);
var standardMixinPieces = /* @__PURE__ */ new WeakSet();
var GENERATED_DEF_NAMES = /* @__PURE__ */ new Set(["anyComponent", "anyFunction", "theme"]);
var COMMON_TYPE_REF = /^(?:([^#]*common_types\.json))?#\/\$defs\/([^/]+)(\/.*)?$/;
var STANDARD_MIXIN_REF = /\/(ComponentCommon|Checkable)$/;
function localizeStandardRef(node, name, standardDefs, pointer = "") {
  node["$ref"] = `#/$defs/${name}${pointer}`;
  if (pointer || node["description"] !== void 0)
    return;
  const definition = standardDefs[name];
  if (isJsonObject(definition) && typeof definition["description"] === "string") {
    node["description"] = definition["description"];
  }
}
function restoreSourceRefs(node, standardDefs, annotationsOnly) {
  if (Array.isArray(node)) {
    for (const item of node)
      restoreSourceRefs(item, standardDefs, annotationsOnly);
    return;
  }
  if (!isJsonObject(node))
    return;
  const ref = node["$ref"];
  const match = typeof ref === "string" ? COMMON_TYPE_REF.exec(ref) : null;
  if (match) {
    const [, document, name, pointer] = match;
    if (document !== void 0 || name in standardDefs) {
      if (annotationsOnly) {
        for (const key of Object.keys(node)) {
          if (key !== "$ref" && !REF_ANNOTATION_KEYWORDS.has(key))
            delete node[key];
        }
        localizeStandardRef(node, name, standardDefs, pointer);
        return;
      }
      localizeStandardRef(node, name, standardDefs, pointer);
    }
  }
  for (const value of Object.values(node)) {
    restoreSourceRefs(value, standardDefs, annotationsOnly);
  }
}
function resolveLocalPointer(rootDoc, pointer) {
  if (!pointer.startsWith("#/"))
    return void 0;
  let current = rootDoc;
  for (const raw of pointer.substring(2).split("/")) {
    const segment = raw.replace(/~([01])/g, (_, p1) => p1 === "1" ? "/" : "~");
    if (!isJsonObject(current) || !(segment in current))
      return void 0;
    current = current[segment];
  }
  return current;
}
function collectSourceSubSchemas(schema, context, visited) {
  var _a2;
  const inline = [];
  const local = [];
  const mixins = [];
  for (const sub of Array.isArray(schema["allOf"]) ? schema["allOf"] : []) {
    if (!isJsonObject(sub))
      continue;
    const ref = sub["$ref"];
    if (typeof ref !== "string") {
      inline.push(...collectSourceSubSchemas(sub, context, visited));
      continue;
    }
    const mixinName = (_a2 = STANDARD_MIXIN_REF.exec(ref)) == null ? void 0 : _a2[1];
    const target = ref.startsWith("#/") ? resolveLocalPointer(context.rootDoc, ref) : void 0;
    if (mixinName === void 0 && isJsonObject(target)) {
      if (!visited.has(ref)) {
        visited.add(ref);
        local.push(...collectSourceSubSchemas(target, context, visited));
      }
      continue;
    }
    const external = EXTERNAL_DEF_REF.exec(ref);
    const name = mixinName ?? (external && !external[2] ? external[1] : void 0);
    const mixin = name !== void 0 ? context.standardDefs[name] : void 0;
    if (isJsonObject(mixin) && isJsonObject(mixin["properties"])) {
      const piece = {
        properties: deepCopyJson(mixin["properties"]),
        ...Array.isArray(mixin["required"]) ? { required: mixin["required"] } : {}
      };
      standardMixinPieces.add(piece);
      mixins.push(piece);
    }
  }
  const pieces = [...mixins, ...local, ...inline];
  if ("properties" in schema || "description" in schema)
    pieces.push(schema);
  return pieces;
}
function sourceComponentSchema(source, context) {
  const pieces = collectSourceSubSchemas(source, context, /* @__PURE__ */ new Set());
  let description;
  const props = {};
  const ownEnvelopeKeys = /* @__PURE__ */ new Set();
  const required = /* @__PURE__ */ new Set();
  for (const piece of pieces) {
    if (typeof piece["description"] === "string")
      description = piece["description"];
    if (isJsonObject(piece["properties"])) {
      Object.assign(props, piece["properties"]);
      if (!standardMixinPieces.has(piece)) {
        for (const name of Object.keys(piece["properties"]))
          ownEnvelopeKeys.add(name);
      }
    }
    if (Array.isArray(piece["required"])) {
      for (const name of piece["required"]) {
        if (typeof name === "string")
          required.add(name);
      }
    }
  }
  const isEnvelopeKey = (name) => COMPONENT_ENVELOPE_KEYS.has(name) && !(name === "catalogId" && ownEnvelopeKeys.has(name));
  const copied = {};
  for (const [name, schema] of Object.entries(props)) {
    if (isEnvelopeKey(name))
      continue;
    const copy = deepCopyJson(schema);
    restoreSourceRefs(copy, context.standardDefs, true);
    copied[name] = copy;
  }
  return {
    props: copied,
    required: [...required].filter((name) => !isEnvelopeKey(name)).sort(),
    ...description !== void 0 ? { description } : {}
  };
}
function authoredFunctionArgs(name, context) {
  const source = context.model.functions.get(name);
  if (!source)
    return void 0;
  const props = isJsonObject(source.properties) ? source.properties : void 0;
  const explicit = (props == null ? void 0 : props.args) ?? source.args ?? source.parameters;
  if (explicit !== void 0) {
    if (!isJsonObject(explicit))
      return {};
    if (isShorthandParameterMap(explicit)) {
      return {
        type: "object",
        properties: explicit,
        ...source.required !== void 0 ? { required: source.required } : {},
        ...source.additionalProperties !== void 0 ? { additionalProperties: source.additionalProperties } : {}
      };
    }
    return explicit;
  }
  const isCallSchema = props && ("call" in props || "@call" in props || "function" in props);
  if (!props || isCallSchema)
    return {};
  const { description: _description, title: _title, name: _name, returnType: _returnType, allowedCallers: _allowedCallers, requiresUserActivation: _requiresUserActivation, ...args } = source;
  return args;
}
function authoredTheme(model) {
  const theme = THEME_DOCUMENT_KEYS.map((key) => model.extensionFields[key]).find((value) => value !== void 0) ?? model.defs["theme"];
  if (!isJsonObject(theme))
    return void 0;
  return "properties" in theme || "allOf" in theme || theme.type === "object" ? theme : { type: "object", properties: theme };
}
function isV08Catalog(catalog) {
  const version = toCanonicalVersion(catalog.protocolVersion) ?? catalog.protocolVersion;
  return version === "0.8" || catalog.id.includes("v0_8") || catalog.id.includes("v0.8");
}
function processTheme(catalog, defs, generated, context) {
  if (!catalog.themeSchema)
    return;
  const isV08 = isV08Catalog(catalog);
  const authored = authoredTheme(context.model);
  if (authored) {
    const theme = deepCopyJson({ ...authored });
    if (!isV08 && theme["additionalProperties"] === void 0 && theme["unevaluatedProperties"] === void 0) {
      theme["additionalProperties"] = true;
    }
    defs["theme"] = theme;
    return;
  }
  const themeRaw = zodToJsonSchema(catalog.themeSchema, {
    target: "jsonSchema2019-09",
    $refStrategy: "none",
    override: exclusiveUnionOverride
  });
  cleanSchemaNode(themeRaw);
  mergeGeneratedDefs(themeRaw, defs, generated);
  const closed = themeRaw.additionalProperties === false;
  const themeObj = {
    type: "object",
    ...typeof themeRaw.description === "string" && !themeRaw.description.startsWith("REF:") ? { description: themeRaw.description } : {},
    properties: themeRaw.properties || {},
    ...Array.isArray(themeRaw.required) && themeRaw.required.length > 0 ? { required: themeRaw.required } : {},
    ...closed ? { additionalProperties: false } : isV08 ? {} : {
      additionalProperties: themeRaw.additionalProperties !== void 0 ? themeRaw.additionalProperties : true
    }
  };
  generated.push(themeObj);
  defs["theme"] = themeObj;
}
function mergeGeneratedDefs(raw, defs, generated) {
  const nested = isJsonObject(raw.definitions) ? raw.definitions : isJsonObject(raw.$defs) ? raw.$defs : void 0;
  delete raw.definitions;
  delete raw.$defs;
  if (!nested)
    return;
  Object.assign(defs, nested);
  generated.push(nested);
}
function extractZodComponentSchema(comp, defs, generated) {
  if (!comp.schema || typeof comp.schema !== "object" || !("safeParse" in comp.schema)) {
    return { props: {}, reqList: [], additionalProps: void 0 };
  }
  const rawZod = zodToJsonSchema(comp.schema, {
    target: "jsonSchema2019-09",
    $refStrategy: "none",
    override: exclusiveUnionOverride
  });
  cleanSchemaNode(rawZod);
  mergeGeneratedDefs(rawZod, defs, generated);
  const props = rawZod.properties || {};
  const reqList = Array.isArray(rawZod.required) ? rawZod.required.filter((r) => r !== "component" && r !== "id") : [];
  const rawExtra = rawZod.unevaluatedProperties ?? rawZod.additionalProperties;
  const additionalProps = typeof rawExtra === "boolean" || isJsonObject(rawExtra) ? rawExtra : void 0;
  return { props, reqList, additionalProps };
}
function zodComponentDescription(comp) {
  var _a2;
  const zodDescription = (_a2 = comp.schema) == null ? void 0 : _a2.description;
  return typeof zodDescription === "string" && !zodDescription.startsWith("REF:") ? zodDescription : void 0;
}
function authoredClosure(source) {
  return source["unevaluatedProperties"] ?? source["additionalProperties"];
}
function processSingleComponent(name, comp, defs, generated, context, options) {
  let props;
  let reqList;
  let description;
  let closure;
  const source = context.model.components.get(name);
  if (source) {
    ({ props, required: reqList, description } = sourceComponentSchema(source, context));
    closure = authoredClosure(source) ?? (context.isV10 ? void 0 : false);
  } else {
    const extracted = extractZodComponentSchema(comp, defs, generated);
    const { component: _ignoredComp, id: _ignoredId, ...sanitized } = extracted.props;
    generated.push(sanitized);
    props = sanitized;
    reqList = extracted.reqList;
    description = zodComponentDescription(comp);
    closure = context.isV10 ? extracted.additionalProps === true ? true : void 0 : extracted.additionalProps ?? false;
  }
  const id = {};
  localizeStandardRef(id, "ComponentId", context.standardDefs);
  const innerProperties = { id, ...props, component: { const: name } };
  const innerRequired = ["id", ...reqList, "component"];
  const closureEntry = closure !== void 0 ? { unevaluatedProperties: closure } : {};
  let compSchemaObj;
  if (options == null ? void 0 : options.componentEnvelopeRef) {
    compSchemaObj = {
      ...description !== void 0 ? { description } : {},
      allOf: [
        { $ref: options.componentEnvelopeRef },
        {
          type: "object",
          properties: innerProperties,
          required: innerRequired
        }
      ],
      ...closureEntry
    };
  } else {
    compSchemaObj = {
      type: "object",
      ...description !== void 0 ? { description } : {},
      properties: innerProperties,
      required: innerRequired,
      ...closureEntry
    };
  }
  if (comp.allowedParents && comp.allowedParents.length > 0) {
    compSchemaObj["allowedParents"] = comp.allowedParents;
  }
  if (comp.allowedChildren && comp.allowedChildren.length > 0) {
    compSchemaObj["allowedChildren"] = comp.allowedChildren;
  }
  return compSchemaObj;
}
function processComponents(catalog, schema, defs, generated, context, options) {
  if (catalog.components.size === 0) {
    schema["components"] = {};
    return;
  }
  const componentsMap = {};
  for (const [name, comp] of catalog.components.entries()) {
    componentsMap[name] = processSingleComponent(name, comp, defs, generated, context, options);
  }
  schema["components"] = componentsMap;
  defs["anyComponent"] = {
    oneOf: Array.from(catalog.components.keys()).map((name) => ({
      $ref: `#/components/${name}`
    })),
    discriminator: {
      propertyName: "component"
    }
  };
}
function buildFunctionArgsSchema(name, fn, defs, generated, context) {
  let paramSchemaObj;
  const authored = authoredFunctionArgs(name, context);
  if (authored) {
    paramSchemaObj = deepCopyJson(authored);
    restoreSourceRefs(paramSchemaObj, context.standardDefs, false);
  } else if (fn.schema && typeof fn.schema === "object" && "safeParse" in fn.schema) {
    const rawZod = zodToJsonSchema(fn.schema, {
      target: "jsonSchema2019-09",
      $refStrategy: "none",
      override: exclusiveUnionOverride
    });
    cleanSchemaNode(rawZod);
    mergeGeneratedDefs(rawZod, defs, generated);
    generated.push(rawZod);
    paramSchemaObj = rawZod;
  } else {
    paramSchemaObj = { type: "object", properties: {} };
  }
  if (paramSchemaObj.type === "object") {
    const additional = paramSchemaObj.additionalProperties;
    delete paramSchemaObj.additionalProperties;
    paramSchemaObj.unevaluatedProperties = paramSchemaObj.unevaluatedProperties ?? additional ?? false;
  }
  return paramSchemaObj;
}
function processSingleFunction(name, fn, defs, generated, context) {
  const argsSchema = buildFunctionArgsSchema(name, fn, defs, generated, context);
  const hasRequiredArgs = schemaRequiresArgs(argsSchema, { ...context.defs, ...defs });
  const callKey = context.isV10 ? "@call" : "call";
  const required = hasRequiredArgs ? [callKey, "args"] : [callKey];
  if (context.isV10) {
    return {
      type: "object",
      ...fn.description ? { description: fn.description } : {},
      returnType: fn.returnType,
      ...fn.allowedCallers !== void 0 ? { allowedCallers: fn.allowedCallers } : {},
      ...fn.requiresUserActivation !== void 0 ? { requiresUserActivation: fn.requiresUserActivation } : {},
      properties: {
        "@call": { const: name },
        args: argsSchema
      },
      required
    };
  }
  return {
    type: "object",
    ...fn.description ? { description: fn.description } : {},
    properties: {
      call: { const: name },
      args: argsSchema,
      returnType: { const: fn.returnType }
    },
    required,
    unevaluatedProperties: false
  };
}
function processFunctions(catalog, schema, defs, generated, context) {
  const names = Array.from(catalog.functions.keys()).filter((name) => !name.startsWith("@"));
  if (names.length === 0)
    return;
  const functionsMap = {};
  for (const name of names) {
    functionsMap[name] = processSingleFunction(name, catalog.functions.get(name), defs, generated, context);
  }
  schema["functions"] = functionsMap;
  defs["anyFunction"] = {
    oneOf: names.map((name) => ({
      $ref: `#/functions/${name}`
    }))
  };
}
var MIRROR_REF_DESCRIPTIONS = new Map(Object.values(CommonSchemas2).flatMap((mirror) => {
  const description = mirror.description;
  if (typeof description !== "string" || !description.startsWith("REF:"))
    return [];
  const content = description.substring(4);
  const pipeIndex = content.indexOf("|");
  if (pipeIndex === -1)
    return [];
  const name = content.substring(0, pipeIndex).split("/").pop();
  return [[name, content.substring(pipeIndex + 1)]];
}));
function localizeRefs(node, keep, visited = /* @__PURE__ */ new Set()) {
  if (typeof node !== "object" || node === null || visited.has(node))
    return;
  visited.add(node);
  if (Array.isArray(node)) {
    for (const item of node)
      localizeRefs(item, keep, visited);
    return;
  }
  const obj = node;
  const ref = obj["$ref"];
  if (typeof ref === "string" && !ref.startsWith("#") && ref !== keep) {
    if (!EXTERNAL_DEF_REF.test(ref)) {
      throw new Error(`Cannot bundle the external schema reference '${ref}'.`);
    }
    obj["$ref"] = localizeExternalDefRef(ref);
  }
  for (const value of Object.values(obj))
    localizeRefs(value, keep, visited);
}
function describeStandardRefs(node, standardDefs, visited = /* @__PURE__ */ new Set()) {
  if (typeof node !== "object" || node === null || visited.has(node))
    return;
  visited.add(node);
  if (Array.isArray(node)) {
    for (const item of node)
      describeStandardRefs(item, standardDefs, visited);
    return;
  }
  const obj = node;
  const ref = obj["$ref"];
  if (typeof ref === "string" && ref.startsWith("#/$defs/")) {
    const name = ref.substring("#/$defs/".length);
    const definition = name.includes("/") ? void 0 : standardDefs[name];
    const inherited = obj["description"] === void 0 || obj["description"] === MIRROR_REF_DESCRIPTIONS.get(name);
    if (definition && inherited) {
      if (typeof definition["description"] === "string") {
        obj["description"] = definition["description"];
      } else {
        delete obj["description"];
      }
    }
  }
  for (const value of Object.values(obj))
    describeStandardRefs(value, standardDefs, visited);
}
function collectReferencedDefs(node, referenced, visited = /* @__PURE__ */ new Set()) {
  if (typeof node !== "object" || node === null)
    return;
  if (visited.has(node))
    return;
  visited.add(node);
  if (typeof node["$ref"] === "string") {
    const name = localDefName(node["$ref"]);
    if (name !== void 0)
      referenced.add(name);
  }
  if (Array.isArray(node)) {
    for (const item of node) {
      collectReferencedDefs(item, referenced, visited);
    }
  } else {
    for (const val of Object.values(node)) {
      collectReferencedDefs(val, referenced, visited);
    }
  }
}
function generateValidationSchema(catalog, options) {
  const schema = {
    $schema: "https://json-schema.org/draft/2020-12/schema",
    // The declared version, in the bare semantic version form
    // catalog_definition.json requires: `v0.9.1` becomes `0.9.1`.
    ...typeof catalog.declaredProtocolVersion === "string" ? { protocolVersion: catalog.declaredProtocolVersion.trim().replace(/^[vV](?=\d)/, "") } : {},
    catalogId: catalog.id
  };
  if (catalog.instructions) {
    schema["instructions"] = catalog.instructions;
  }
  const standardDefs = getStandardDefsForCatalog(catalog, options);
  const version = (options == null ? void 0 : options.protocolVersion) ?? catalog.protocolVersion;
  const model = catalogDocumentModel(catalog);
  const authoredDefs = model.defs;
  const context = {
    standardDefs,
    model,
    defs: authoredDefs,
    rootDoc: { $defs: authoredDefs },
    isV10: Boolean(version) && isAtLeastVersion(version, "1.0")
  };
  const defs = {};
  const generated = [];
  processTheme(catalog, defs, generated, context);
  processComponents(catalog, schema, defs, generated, context, options);
  processFunctions(catalog, schema, defs, generated, context);
  localizeRefs(schema, options == null ? void 0 : options.componentEnvelopeRef);
  localizeRefs(defs);
  for (const node of generated)
    describeStandardRefs(node, standardDefs);
  let defsCountBefore;
  do {
    defsCountBefore = Object.keys(defs).length;
    const referenced = /* @__PURE__ */ new Set();
    collectReferencedDefs(schema, referenced);
    collectReferencedDefs(defs, referenced);
    if (referenced.has("DynamicString") || referenced.has("DynamicNumber") || referenced.has("DynamicBoolean") || referenced.has("DynamicValue")) {
      referenced.add("DataBinding");
      referenced.add("FunctionCall");
    }
    for (const refName of referenced) {
      if (refName in defs)
        continue;
      if (refName in standardDefs) {
        const copied = deepCopyJson(standardDefs[refName]);
        localizeRefs(copied);
        defs[refName] = copied;
      } else if (!GENERATED_DEF_NAMES.has(refName) && refName in authoredDefs) {
        const copied = deepCopyJson(authoredDefs[refName]);
        restoreSourceRefs(copied, standardDefs, false);
        localizeRefs(copied);
        defs[refName] = copied;
      }
    }
    if (referenced.has("anyFunction") && !("anyFunction" in defs)) {
      defs["anyFunction"] = { not: {} };
    }
  } while (Object.keys(defs).length > defsCountBefore);
  if (Object.keys(defs).length > 0) {
    schema["$defs"] = defs;
  }
  return schema;
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/resolution/ref-fields.js
function extractRefDefName(ref) {
  if (!ref)
    return "";
  const hashIdx = ref.lastIndexOf("#");
  const target = hashIdx !== -1 ? ref.slice(hashIdx + 1) : ref;
  const segments = target.split("/").filter(Boolean);
  return segments.pop() ?? "";
}
var DEFAULT_SINGLE_CHILD_DEF_NAMES = /* @__PURE__ */ new Set([
  "ComponentId",
  "Child",
  "ChildComponentId"
]);
var DEFAULT_CHILD_LIST_DEF_NAMES = /* @__PURE__ */ new Set([
  "ChildList",
  "TemplateChildList",
  "ChildrenItem",
  "TemplateItem"
]);
var EMPTY_REF_FIELDS = /* @__PURE__ */ new Map();
var DEFAULT_OPTIONS_CACHE_KEY = {};
var refFieldsCache = /* @__PURE__ */ new WeakMap();
function isCombinatorInheritedDescription(schema, desc) {
  var _a2, _b, _c, _d;
  const typeName = (_a2 = schema == null ? void 0 : schema._def) == null ? void 0 : _a2.typeName;
  if (typeName === "ZodUnion") {
    const first2 = (_b = getUnionOptions(schema)) == null ? void 0 : _b[0];
    return Boolean(first2 && (first2.description === desc || ((_c = first2._def) == null ? void 0 : _c.description) === desc));
  }
  if (typeName === "ZodIntersection") {
    const left = schema._def.left;
    return Boolean(left && (left.description === desc || ((_d = left._def) == null ? void 0 : _d.description) === desc));
  }
  return false;
}
function unwrapZodField(schema) {
  const descriptions = [];
  const refDefNames = /* @__PURE__ */ new Set();
  const bareDefNames = /* @__PURE__ */ new Set();
  const refs = /* @__PURE__ */ new Set();
  const traversed = /* @__PURE__ */ new Set();
  const visitedGetters = /* @__PURE__ */ new Set();
  let firstRefDefName = "";
  let hasTransform = false;
  let current = schema;
  while (current && typeof current === "object" && current._def) {
    if (traversed.has(current)) {
      break;
    }
    traversed.add(current);
    if (current.description && !isCombinatorInheritedDescription(current, current.description)) {
      descriptions.push(current.description);
      const parsedRef = collectRefDefName(current.description, refDefNames, bareDefNames);
      if (!firstRefDefName && parsedRef) {
        firstRefDefName = parsedRef;
      }
    }
    const defDescription = current._def.description;
    if (defDescription && defDescription !== current.description && !isCombinatorInheritedDescription(current, defDescription)) {
      descriptions.push(defDescription);
      const parsedRef = collectRefDefName(defDescription, refDefNames, bareDefNames);
      if (!firstRefDefName && parsedRef) {
        firstRefDefName = parsedRef;
      }
    }
    const ref = childRefKindOf(current);
    if (ref) {
      refs.add(ref);
    }
    const typeName = current._def.typeName;
    if (typeName === "ZodOptional" || typeName === "ZodNullable" || typeName === "ZodDefault" || typeName === "ZodReadonly" || typeName === "ZodCatch") {
      current = current._def.innerType;
    } else if (typeName === "ZodEffects") {
      const effectDef = current._def.effect;
      if ((effectDef == null ? void 0 : effectDef.type) === "transform" || (effectDef == null ? void 0 : effectDef.type) === "preprocess") {
        hasTransform = true;
      }
      current = current._def.schema;
    } else if (typeName === "ZodBranded") {
      current = current._def.type;
    } else if (typeName === "ZodLazy") {
      const getter = current._def.getter;
      if (visitedGetters.has(getter)) {
        break;
      }
      visitedGetters.add(getter);
      current = getter();
    } else {
      break;
    }
  }
  return {
    schema: current,
    descriptions,
    firstRefDefName,
    refDefNames,
    bareDefNames,
    refs,
    traversed,
    hasTransform
  };
}
function getUnionOptions(schema) {
  var _a2;
  const typeName = (_a2 = schema == null ? void 0 : schema._def) == null ? void 0 : _a2.typeName;
  if (typeName !== "ZodUnion" && typeName !== "ZodDiscriminatedUnion") {
    return void 0;
  }
  const rawOptions = schema._def.options;
  if (!rawOptions) {
    return void 0;
  }
  return Array.isArray(rawOptions) ? rawOptions : Array.from(rawOptions.values());
}
function isTemplateRefObject(schema) {
  var _a2;
  if (((_a2 = schema == null ? void 0 : schema._def) == null ? void 0 : _a2.typeName) !== "ZodObject") {
    return false;
  }
  const shape = schema.shape;
  return Boolean(Object.hasOwn(shape, "componentId") && (Object.hasOwn(shape, "path") || Object.hasOwn(shape, "dataBinding")) || Object.hasOwn(shape, "explicitList") || Object.hasOwn(shape, "template"));
}
function canSchemaHoldSingleRef(schema, options) {
  return canHoldSingleRef(unwrapZodField(schema), /* @__PURE__ */ new Set(), options);
}
function canSchemaHoldListRef(schema, options) {
  return canHoldListRef(unwrapZodField(schema), /* @__PURE__ */ new Set(), options);
}
function isSingleChildPropertySchema(key, schema, options) {
  var _a2;
  return ((_a2 = classifyProperty(key, schema, /* @__PURE__ */ new Set(), options)) == null ? void 0 : _a2.kind) === "single";
}
function canSchemaHoldObjectOrArray(schema) {
  var _a2, _b;
  const field = unwrapZodField(schema);
  return canHoldObjectElement(field, /* @__PURE__ */ new Set()) || canHoldNestedRef(field, /* @__PURE__ */ new Set()) || ((_b = (_a2 = field.schema) == null ? void 0 : _a2._def) == null ? void 0 : _b.typeName) === "ZodArray";
}
function extractRefFields(schema, options) {
  if (!schema) {
    return EMPTY_REF_FIELDS;
  }
  const cacheKey = options ?? DEFAULT_OPTIONS_CACHE_KEY;
  let schemaCache = refFieldsCache.get(cacheKey);
  if (schemaCache) {
    const cached = schemaCache.get(schema);
    if (cached) {
      return cached;
    }
  } else {
    schemaCache = /* @__PURE__ */ new WeakMap();
    refFieldsCache.set(cacheKey, schemaCache);
  }
  const analysis = analyzeSchema(schema, /* @__PURE__ */ new Set(), options);
  const fields = analysis.fields;
  if (analysis.isEmptyObject && !analysis.declaredKeys.has("child") || analysis.openChildFallback) {
    mergeRefKind(fields, "child", { kind: "single" });
  }
  if (analysis.isEmptyObject && !analysis.declaredKeys.has("children") || analysis.openChildrenFallback) {
    mergeRefKind(fields, "children", { kind: "list" });
  }
  const result = fields.size === 0 ? EMPTY_REF_FIELDS : fields;
  schemaCache.set(schema, result);
  return result;
}
function emptyAnalysis() {
  return {
    fields: /* @__PURE__ */ new Map(),
    declaredKeys: /* @__PURE__ */ new Set(),
    compatibleSingleKeys: /* @__PURE__ */ new Set(),
    compatibleListKeys: /* @__PURE__ */ new Set(),
    compatibleNestedKeys: /* @__PURE__ */ new Set(),
    nestedElementAnalyses: /* @__PURE__ */ new Map(),
    constrainsUnknownKeys: true,
    isEmptyObject: false,
    openSingle: false,
    openList: false,
    openChildFallback: false,
    openChildrenFallback: false
  };
}
function canPipelineStagePassKey(key, kind, stage) {
  if (stage.declaredKeys.has(key)) {
    return true;
  }
  return kind.kind === "single" ? stage.openSingle : stage.openList;
}
function analyzeSchema(schema, visited, options) {
  var _a2, _b;
  const unwrapped = unwrapZodField(schema);
  for (const s of unwrapped.traversed) {
    if (visited.has(s)) {
      return emptyAnalysis();
    }
  }
  for (const s of unwrapped.traversed) {
    visited.add(s);
  }
  const typeName = (_b = (_a2 = unwrapped.schema) == null ? void 0 : _a2._def) == null ? void 0 : _b.typeName;
  switch (typeName) {
    case "ZodObject": {
      const objSchema = unwrapped.schema;
      const shape = objSchema.shape;
      const fields = /* @__PURE__ */ new Map();
      const declaredKeys = new Set(Object.keys(shape));
      const compatibleSingleKeys = /* @__PURE__ */ new Set();
      const compatibleListKeys = /* @__PURE__ */ new Set();
      const compatibleNestedKeys = /* @__PURE__ */ new Set();
      const nestedElementAnalyses = /* @__PURE__ */ new Map();
      for (const [key, value] of Object.entries(shape)) {
        const kind = classifyProperty(key, value, visited, options);
        if (kind) {
          fields.set(key, kind);
        }
        const propField = unwrapZodField(value);
        if (canHoldSingleRef(propField, new Set(visited), options, true)) {
          compatibleSingleKeys.add(key);
        }
        if (canHoldListRef(propField, new Set(visited), options, true)) {
          compatibleListKeys.add(key);
        }
        if (canHoldNestedRef(propField, new Set(visited))) {
          compatibleNestedKeys.add(key);
          const elemAnalysis = extractNestedElementAnalysis(propField, new Set(visited), options);
          if (elemAnalysis) {
            nestedElementAnalyses.set(key, elemAnalysis);
          }
        }
      }
      const def = objSchema._def;
      const unknownKeys = def["unknownKeys"];
      const catchall = def["catchall"];
      let openSingle = false;
      let openList = false;
      let openChildFallback = false;
      let openChildrenFallback = false;
      let constrainsUnknownKeys = false;
      if (unknownKeys === "passthrough") {
        openSingle = true;
        openList = true;
        openChildFallback = !declaredKeys.has("child");
        openChildrenFallback = !declaredKeys.has("children");
      } else if (catchall && catchall._def.typeName !== "ZodNever") {
        const catchallField = unwrapZodField(catchall);
        openSingle = canHoldSingleRef(catchallField, new Set(visited), options, true);
        openList = canHoldListRef(catchallField, new Set(visited), options, true);
        openChildFallback = !declaredKeys.has("child") && canHoldSingleRef(catchallField, new Set(visited), options, false);
        openChildrenFallback = !declaredKeys.has("children") && canHoldListRef(catchallField, new Set(visited), options, false);
        constrainsUnknownKeys = true;
      } else if (unknownKeys === "strict") {
        constrainsUnknownKeys = true;
      }
      return {
        fields,
        declaredKeys,
        compatibleSingleKeys,
        compatibleListKeys,
        compatibleNestedKeys,
        nestedElementAnalyses,
        constrainsUnknownKeys,
        isEmptyObject: declaredKeys.size === 0 && !constrainsUnknownKeys && !openSingle && !openList,
        openSingle,
        openList,
        openChildFallback,
        openChildrenFallback
      };
    }
    case "ZodRecord": {
      const valueType = unwrapped.schema._def["valueType"];
      let openSingle = true;
      let openList = true;
      let openChildFallback = true;
      let openChildrenFallback = true;
      if (valueType) {
        const valueField = unwrapZodField(valueType);
        openSingle = canHoldSingleRef(valueField, new Set(visited), options, true);
        openList = canHoldListRef(valueField, new Set(visited), options, true);
        openChildFallback = canHoldSingleRef(valueField, new Set(visited), options, false);
        openChildrenFallback = canHoldListRef(valueField, new Set(visited), options, false);
      }
      return {
        fields: /* @__PURE__ */ new Map(),
        declaredKeys: /* @__PURE__ */ new Set(),
        compatibleSingleKeys: /* @__PURE__ */ new Set(),
        compatibleListKeys: /* @__PURE__ */ new Set(),
        compatibleNestedKeys: /* @__PURE__ */ new Set(),
        nestedElementAnalyses: /* @__PURE__ */ new Map(),
        constrainsUnknownKeys: true,
        isEmptyObject: false,
        openSingle,
        openList,
        openChildFallback,
        openChildrenFallback
      };
    }
    case "ZodAny":
    case "ZodUnknown":
      return {
        fields: /* @__PURE__ */ new Map(),
        declaredKeys: /* @__PURE__ */ new Set(),
        compatibleSingleKeys: /* @__PURE__ */ new Set(),
        compatibleListKeys: /* @__PURE__ */ new Set(),
        compatibleNestedKeys: /* @__PURE__ */ new Set(),
        nestedElementAnalyses: /* @__PURE__ */ new Map(),
        constrainsUnknownKeys: false,
        isEmptyObject: false,
        openSingle: true,
        openList: true,
        openChildFallback: true,
        openChildrenFallback: true
      };
    case "ZodIntersection": {
      const def = unwrapped.schema._def;
      const left = analyzeSchema(def.left, new Set(visited), options);
      const right = analyzeSchema(def.right, new Set(visited), options);
      return intersectAnalyses(left, right);
    }
    case "ZodPipeline": {
      const def = unwrapped.schema._def;
      const left = analyzeSchema(def["in"], new Set(visited), options);
      const right = analyzeSchema(def["out"], new Set(visited), options);
      return pipeAnalyses(left, right);
    }
    case "ZodUnion":
    case "ZodDiscriminatedUnion": {
      const unionOptions = getUnionOptions(unwrapped.schema) ?? [];
      const subs = unionOptions.map((option) => analyzeSchema(option, new Set(visited), options));
      return unionAnalyses(subs);
    }
    default:
      return emptyAnalysis();
  }
}
function unionAnalyses(subs) {
  const fields = /* @__PURE__ */ new Map();
  const declaredKeys = /* @__PURE__ */ new Set();
  const compatibleSingleKeys = /* @__PURE__ */ new Set();
  const compatibleListKeys = /* @__PURE__ */ new Set();
  const compatibleNestedKeys = /* @__PURE__ */ new Set();
  let allEmpty = subs.length > 0;
  let allConstrainUnknown = subs.length > 0;
  let openSingle = false;
  let openList = false;
  let openChildFallback = false;
  let openChildrenFallback = false;
  for (const sub of subs) {
    for (const [key, kind] of sub.fields) {
      mergeRefKind(fields, key, kind);
    }
    for (const key of sub.declaredKeys) {
      declaredKeys.add(key);
    }
    allEmpty = allEmpty && sub.isEmptyObject;
    allConstrainUnknown = allConstrainUnknown && sub.constrainsUnknownKeys;
    openSingle = openSingle || sub.openSingle;
    openList = openList || sub.openList;
    openChildFallback = openChildFallback || sub.openChildFallback;
    openChildrenFallback = openChildrenFallback || sub.openChildrenFallback;
  }
  for (const key of declaredKeys) {
    if (subs.some((sub) => isRefCompatibleWithSide(key, { kind: "single" }, sub))) {
      compatibleSingleKeys.add(key);
    }
    if (subs.some((sub) => isRefCompatibleWithSide(key, { kind: "list" }, sub))) {
      compatibleListKeys.add(key);
    }
    if (subs.some((sub) => isRefCompatibleWithSide(key, { kind: "nested", keys: /* @__PURE__ */ new Set() }, sub))) {
      compatibleNestedKeys.add(key);
    }
  }
  return {
    fields,
    declaredKeys,
    compatibleSingleKeys,
    compatibleListKeys,
    compatibleNestedKeys,
    nestedElementAnalyses: /* @__PURE__ */ new Map(),
    constrainsUnknownKeys: allConstrainUnknown,
    isEmptyObject: allEmpty,
    openSingle,
    openList,
    openChildFallback,
    openChildrenFallback
  };
}
function pipeAnalyses(left, right) {
  const piped = intersectAnalyses(left, right, true);
  for (const [key, kind] of [...piped.fields]) {
    if (!canPipelineStagePassKey(key, kind, left) || !canPipelineStagePassKey(key, kind, right)) {
      piped.fields.delete(key);
    }
  }
  for (const key of [...piped.compatibleSingleKeys]) {
    if (!canPipelineStagePassKey(key, { kind: "single" }, left) || !canPipelineStagePassKey(key, { kind: "single" }, right)) {
      piped.compatibleSingleKeys.delete(key);
    }
  }
  for (const key of [...piped.compatibleListKeys]) {
    if (!canPipelineStagePassKey(key, { kind: "list" }, left) || !canPipelineStagePassKey(key, { kind: "list" }, right)) {
      piped.compatibleListKeys.delete(key);
    }
  }
  for (const key of [...piped.compatibleNestedKeys]) {
    const dummyNested = { kind: "nested", keys: /* @__PURE__ */ new Set() };
    if (!canPipelineStagePassKey(key, dummyNested, left) || !canPipelineStagePassKey(key, dummyNested, right)) {
      piped.compatibleNestedKeys.delete(key);
      piped.nestedElementAnalyses.delete(key);
    }
  }
  piped.openSingle = !piped.isEmptyObject && left.openSingle && right.openSingle;
  piped.openList = !piped.isEmptyObject && left.openList && right.openList;
  piped.openChildFallback = !piped.isEmptyObject && left.openChildFallback && right.openChildFallback;
  piped.openChildrenFallback = !piped.isEmptyObject && left.openChildrenFallback && right.openChildrenFallback;
  return piped;
}
function intersectAnalyses(left, right, isPipeline = false) {
  const fields = /* @__PURE__ */ new Map();
  for (const [key, kind] of left.fields) {
    mergeCompatibleField(fields, key, kind, left, right, isPipeline);
  }
  for (const [key, kind] of right.fields) {
    mergeCompatibleField(fields, key, kind, right, left, isPipeline);
  }
  const declaredKeys = /* @__PURE__ */ new Set([...left.declaredKeys, ...right.declaredKeys]);
  const compatibleSingleKeys = /* @__PURE__ */ new Set();
  const compatibleListKeys = /* @__PURE__ */ new Set();
  const compatibleNestedKeys = /* @__PURE__ */ new Set();
  const nestedElementAnalyses = /* @__PURE__ */ new Map();
  for (const key of declaredKeys) {
    if (isRefCompatibleWithSide(key, { kind: "single" }, left) && isRefCompatibleWithSide(key, { kind: "single" }, right)) {
      compatibleSingleKeys.add(key);
    }
    if (isRefCompatibleWithSide(key, { kind: "list" }, left) && isRefCompatibleWithSide(key, { kind: "list" }, right)) {
      compatibleListKeys.add(key);
    }
    if (isRefCompatibleWithSide(key, { kind: "nested", keys: /* @__PURE__ */ new Set() }, left) && isRefCompatibleWithSide(key, { kind: "nested", keys: /* @__PURE__ */ new Set() }, right)) {
      compatibleNestedKeys.add(key);
      const leftElem = left.nestedElementAnalyses.get(key);
      const rightElem = right.nestedElementAnalyses.get(key);
      if (leftElem && rightElem) {
        nestedElementAnalyses.set(key, isPipeline ? pipeAnalyses(leftElem, rightElem) : intersectAnalyses(leftElem, rightElem));
      } else if (leftElem || rightElem) {
        nestedElementAnalyses.set(key, leftElem ?? rightElem);
      }
    }
  }
  const constrainsUnknownKeys = left.constrainsUnknownKeys || right.constrainsUnknownKeys;
  const isEmptyObject = !constrainsUnknownKeys && left.isEmptyObject && right.isEmptyObject;
  const openSingle = !isEmptyObject && (left.openSingle || right.openSingle) && (left.openSingle || !left.constrainsUnknownKeys) && (right.openSingle || !right.constrainsUnknownKeys);
  const openList = !isEmptyObject && (left.openList || right.openList) && (left.openList || !left.constrainsUnknownKeys) && (right.openList || !right.constrainsUnknownKeys);
  const openChildFallback = !isEmptyObject && !declaredKeys.has("child") && (left.openChildFallback || right.openChildFallback) && (left.openChildFallback || !left.constrainsUnknownKeys) && (right.openChildFallback || !right.constrainsUnknownKeys);
  const openChildrenFallback = !isEmptyObject && !declaredKeys.has("children") && (left.openChildrenFallback || right.openChildrenFallback) && (left.openChildrenFallback || !left.constrainsUnknownKeys) && (right.openChildrenFallback || !right.constrainsUnknownKeys);
  return {
    fields,
    declaredKeys,
    compatibleSingleKeys,
    compatibleListKeys,
    compatibleNestedKeys,
    nestedElementAnalyses,
    constrainsUnknownKeys,
    isEmptyObject,
    openSingle,
    openList,
    openChildFallback,
    openChildrenFallback
  };
}
function filterNestedSubKeys(keys, ownElem, otherElem, isPipeline = false) {
  const filteredKeys = /* @__PURE__ */ new Set();
  for (const subKey of keys) {
    const singleOk = (!ownElem || isRefCompatibleWithSide(subKey, { kind: "single" }, ownElem) && (!isPipeline || canPipelineStagePassKey(subKey, { kind: "single" }, ownElem))) && (!otherElem || isRefCompatibleWithSide(subKey, { kind: "single" }, otherElem) && (!isPipeline || canPipelineStagePassKey(subKey, { kind: "single" }, otherElem)));
    const listOk = (!ownElem || isRefCompatibleWithSide(subKey, { kind: "list" }, ownElem) && (!isPipeline || canPipelineStagePassKey(subKey, { kind: "list" }, ownElem))) && (!otherElem || isRefCompatibleWithSide(subKey, { kind: "list" }, otherElem) && (!isPipeline || canPipelineStagePassKey(subKey, { kind: "list" }, otherElem)));
    if (singleOk || listOk) {
      filteredKeys.add(subKey);
    }
  }
  return filteredKeys;
}
function mergeCompatibleField(target, key, kind, source, other, isPipeline = false) {
  if (kind.kind === "nested") {
    if (!isRefCompatibleWithSide(key, kind, other)) {
      if (source.compatibleListKeys.has(key) && isRefCompatibleWithSide(key, { kind: "list" }, other)) {
        mergeRefKind(target, key, { kind: "list" });
      } else if (source.compatibleSingleKeys.has(key) && isRefCompatibleWithSide(key, { kind: "single" }, other)) {
        mergeRefKind(target, key, { kind: "single" });
      }
      return;
    }
    const otherElem = other.nestedElementAnalyses.get(key);
    if (!otherElem && !isPipeline) {
      mergeRefKind(target, key, kind);
      return;
    }
    const filteredKeys = filterNestedSubKeys(kind.keys, source.nestedElementAnalyses.get(key), otherElem, isPipeline);
    if (filteredKeys.size > 0) {
      mergeRefKind(target, key, { kind: "nested", keys: filteredKeys });
    } else if (source.compatibleListKeys.has(key) && isRefCompatibleWithSide(key, { kind: "list" }, other)) {
      mergeRefKind(target, key, { kind: "list" });
    } else if (source.compatibleSingleKeys.has(key) && isRefCompatibleWithSide(key, { kind: "single" }, other)) {
      mergeRefKind(target, key, { kind: "single" });
    }
    return;
  }
  if (isRefCompatibleWithSide(key, kind, other)) {
    mergeRefKind(target, key, kind);
    return;
  }
  if (kind.kind === "list" && source.compatibleSingleKeys.has(key) && isRefCompatibleWithSide(key, { kind: "single" }, other)) {
    mergeRefKind(target, key, { kind: "single" });
  }
}
function isRefCompatibleWithSide(key, kind, other) {
  if (other.declaredKeys.has(key)) {
    if (kind.kind === "single") {
      return other.compatibleSingleKeys.has(key);
    }
    if (kind.kind === "list") {
      return other.compatibleListKeys.has(key);
    }
    return other.compatibleNestedKeys.has(key);
  }
  if (other.constrainsUnknownKeys) {
    if (kind.kind === "single") {
      return other.openSingle;
    }
    if (kind.kind === "list") {
      return other.openList;
    }
    return other.openList;
  }
  return true;
}
function mergeRefKind(target, key, incoming) {
  const existing = target.get(key);
  if (!existing) {
    target.set(key, incoming);
    return;
  }
  if (existing.kind === "single" && (incoming.kind === "list" || incoming.kind === "nested") || existing.kind === "list" && incoming.kind === "nested") {
    target.set(key, incoming);
    return;
  }
  if (existing.kind === "nested" && incoming.kind === "nested") {
    target.set(key, {
      kind: "nested",
      keys: /* @__PURE__ */ new Set([...existing.keys, ...incoming.keys])
    });
  }
}
function classifyProperty(key, value, visited, options) {
  var _a2;
  const explicitKind = classifyExplicitProperty(value, visited, options);
  if (explicitKind) {
    return explicitKind;
  }
  const field = unwrapZodField(value);
  const isSingleChildKey = key === "child" || Boolean((_a2 = options == null ? void 0 : options.childPropertyNames) == null ? void 0 : _a2.has(key));
  if (isSingleChildKey && canHoldSingleRef(field, new Set(visited), options)) {
    return { kind: "single" };
  }
  if (key === "children" && canHoldListRef(field, new Set(visited), options)) {
    return { kind: "list" };
  }
  return void 0;
}
function classifyExplicitProperty(value, visited, options) {
  var _a2, _b;
  const field = unwrapZodField(value);
  for (const s of field.traversed) {
    if (visited.has(s)) {
      return void 0;
    }
  }
  const nextVisited = new Set(visited);
  for (const s of field.traversed) {
    nextVisited.add(s);
  }
  const typeName = (_b = (_a2 = field.schema) == null ? void 0 : _a2._def) == null ? void 0 : _b.typeName;
  if (typeName === "ZodIntersection") {
    const def = field.schema._def;
    return classifyIntersectedProperty(def.left, def.right, nextVisited, options, field, false);
  }
  const unionOptions = getUnionOptions(field.schema);
  if (unionOptions) {
    const merged = /* @__PURE__ */ new Map();
    const unionKind = classifyExplicitUnionOptions(unionOptions, nextVisited, options);
    if (unionKind) {
      mergeRefKind(merged, "prop", unionKind);
    }
    if (marksChildList(field, options) || isChildListUnion(field.schema)) {
      mergeRefKind(merged, "prop", { kind: "list" });
    } else if (marksComponentId(field, options)) {
      mergeRefKind(merged, "prop", { kind: "single" });
    }
    return merged.get("prop");
  }
  if (marksChildList(field, options) || isTemplateRefObject(field.schema)) {
    return { kind: "list" };
  }
  if (marksComponentId(field, options)) {
    return { kind: "single" };
  }
  if (typeName === "ZodArray") {
    const rawElement = field.schema._def.type;
    const elementAnalysis = analyzeSchema(rawElement, new Set(nextVisited), options);
    const subKeys = /* @__PURE__ */ new Set();
    for (const [subKey, subKind] of elementAnalysis.fields) {
      if (subKind.kind === "single" || subKind.kind === "list") {
        subKeys.add(subKey);
      }
    }
    if (subKeys.size > 0) {
      return { kind: "nested", keys: subKeys };
    }
    const elementKind = classifyExplicitProperty(rawElement, nextVisited, options);
    if ((elementKind == null ? void 0 : elementKind.kind) === "single" || (elementKind == null ? void 0 : elementKind.kind) === "list") {
      return { kind: "list" };
    }
    return void 0;
  }
  if (typeName === "ZodPipeline") {
    const def = field.schema._def;
    const pipeIn = def["in"];
    const pipeOut = def["out"];
    const inField = unwrapZodField(pipeIn);
    if (inField.hasTransform) {
      const inKind = classifyExplicitProperty(pipeIn, new Set(nextVisited), options);
      if (inKind) {
        if (inKind.kind === "nested") {
          const outField = unwrapZodField(pipeOut);
          if (canHoldNestedRef(outField, new Set(nextVisited))) {
            const ownElem = extractNestedElementAnalysis(inField, new Set(nextVisited), options);
            const outElem = extractNestedElementAnalysis(outField, new Set(nextVisited), options);
            const filteredKeys = filterNestedSubKeys(inKind.keys, ownElem, outElem, true);
            return filteredKeys.size > 0 ? { kind: "nested", keys: filteredKeys } : void 0;
          }
        }
        return inKind;
      }
      const outKind = classifyExplicitProperty(pipeOut, new Set(nextVisited), options);
      if (outKind && canHoldRefKind(outKind, inField, new Set(nextVisited), options)) {
        return outKind;
      }
      return void 0;
    }
    return classifyIntersectedProperty(pipeIn, pipeOut, nextVisited, options, field, true);
  }
  return void 0;
}
function extractNestedElementAnalysis(field, visited, options) {
  var _a2, _b;
  for (const s of field.traversed) {
    if (visited.has(s)) {
      return void 0;
    }
  }
  const nextVisited = new Set(visited);
  for (const s of field.traversed) {
    nextVisited.add(s);
  }
  const unionOptions = getUnionOptions(field.schema);
  if (unionOptions) {
    const nestedBranches = unionOptions.filter((opt) => canHoldNestedRef(unwrapZodField(opt), new Set(nextVisited)));
    if (nestedBranches.length === 0) {
      return emptyAnalysis();
    }
    const branchAnalyses = [];
    for (const opt of nestedBranches) {
      const elem = extractNestedElementAnalysis(unwrapZodField(opt), new Set(nextVisited), options);
      if (!elem) {
        return void 0;
      }
      branchAnalyses.push(elem);
    }
    return unionAnalyses(branchAnalyses);
  }
  const typeName = (_b = (_a2 = field.schema) == null ? void 0 : _a2._def) == null ? void 0 : _b.typeName;
  switch (typeName) {
    case "ZodAny":
    case "ZodUnknown":
      return void 0;
    case "ZodArray":
      return analyzeSchema(field.schema._def.type, new Set(nextVisited), options);
    case "ZodIntersection": {
      const def = field.schema._def;
      const leftElem = extractNestedElementAnalysis(unwrapZodField(def.left), new Set(nextVisited), options);
      const rightElem = extractNestedElementAnalysis(unwrapZodField(def.right), new Set(nextVisited), options);
      return leftElem && rightElem ? intersectAnalyses(leftElem, rightElem) : leftElem ?? rightElem;
    }
    case "ZodPipeline": {
      const def = field.schema._def;
      const inElem = extractNestedElementAnalysis(unwrapZodField(def["in"]), new Set(nextVisited), options);
      const outElem = extractNestedElementAnalysis(unwrapZodField(def["out"]), new Set(nextVisited), options);
      return inElem && outElem ? pipeAnalyses(inElem, outElem) : inElem ?? outElem;
    }
    default:
      return emptyAnalysis();
  }
}
function classifyIntersectedProperty(leftRaw, rightRaw, visited, options, outerField, isPipeline = false) {
  const leftField = unwrapZodField(leftRaw);
  const rightField = unwrapZodField(rightRaw);
  const leftKind = classifyExplicitProperty(leftRaw, new Set(visited), options);
  const rightKind = classifyExplicitProperty(rightRaw, new Set(visited), options);
  const merged = /* @__PURE__ */ new Map();
  if (outerField) {
    if (marksChildList(outerField, options) && canHoldListRef(leftField, new Set(visited), options, true) && canHoldListRef(rightField, new Set(visited), options, true)) {
      mergeRefKind(merged, "prop", { kind: "list" });
    } else if (marksComponentId(outerField, options) && canHoldSingleRef(leftField, new Set(visited), options, true) && canHoldSingleRef(rightField, new Set(visited), options, true)) {
      mergeRefKind(merged, "prop", { kind: "single" });
    }
  }
  const mergeSide = (sideKind, ownField, otherField) => {
    if (!sideKind)
      return;
    if (canHoldRefKind(sideKind, otherField, new Set(visited), options)) {
      if (sideKind.kind === "nested") {
        const ownElem = extractNestedElementAnalysis(ownField, new Set(visited), options);
        const otherElem = extractNestedElementAnalysis(otherField, new Set(visited), options);
        const filteredKeys = filterNestedSubKeys(sideKind.keys, ownElem, otherElem, isPipeline);
        if (filteredKeys.size > 0) {
          mergeRefKind(merged, "prop", { kind: "nested", keys: filteredKeys });
          return;
        }
      } else {
        mergeRefKind(merged, "prop", sideKind);
        return;
      }
    }
    if (sideKind.kind === "nested" && canHoldListRef(ownField, new Set(visited), options, true) && canHoldListRef(otherField, new Set(visited), options, true)) {
      mergeRefKind(merged, "prop", { kind: "list" });
    } else if ((sideKind.kind === "list" || sideKind.kind === "nested") && canHoldSingleRef(ownField, new Set(visited), options, true) && canHoldSingleRef(otherField, new Set(visited), options, true)) {
      mergeRefKind(merged, "prop", { kind: "single" });
    }
  };
  mergeSide(leftKind, leftField, rightField);
  mergeSide(rightKind, rightField, leftField);
  return merged.get("prop");
}
function canHoldRefKind(kind, field, visited, options) {
  if (kind.kind === "single") {
    return canHoldSingleRef(field, visited, options, true);
  }
  if (kind.kind === "list") {
    return canHoldListRef(field, visited, options, true);
  }
  return canHoldNestedRef(field, visited);
}
function classifyExplicitUnionOptions(unionOptions, visited, options) {
  const merged = /* @__PURE__ */ new Map();
  for (const option of unionOptions) {
    const optKind = classifyExplicitProperty(option, new Set(visited), options);
    if (optKind) {
      mergeRefKind(merged, "prop", optKind);
    }
  }
  return merged.get("prop");
}
function collectRefDefName(description, refDefNames, bareDefNames) {
  if (!description) {
    return "";
  }
  if (description.startsWith("REF:")) {
    const defName = extractRefDefName(description.slice(4).split("|")[0]);
    if (defName) {
      refDefNames.add(defName);
    }
    return defName;
  }
  const refTarget = extractRefDefName(description.split("|")[0]);
  if (refTarget) {
    bareDefNames.add(refTarget);
  }
  const trimmed = description.trim();
  if (trimmed) {
    bareDefNames.add(trimmed);
  }
  return "";
}
function marksComponentId(field, options) {
  if (field.refs.has("component-id")) {
    return true;
  }
  const singleNames = (options == null ? void 0 : options.childRefNames) ?? DEFAULT_SINGLE_CHILD_DEF_NAMES;
  for (const name of singleNames) {
    if (field.refDefNames.has(name) || field.bareDefNames.has(name)) {
      return true;
    }
  }
  return false;
}
function marksChildList(field, options) {
  if (field.refs.has("child-list")) {
    return true;
  }
  const listNames = (options == null ? void 0 : options.childListRefNames) ?? DEFAULT_CHILD_LIST_DEF_NAMES;
  for (const name of listNames) {
    if (field.refDefNames.has(name) || field.bareDefNames.has(name)) {
      return true;
    }
  }
  return false;
}
function hasNonChildRefMarker(field, options) {
  if (field.refDefNames.size === 0) {
    return false;
  }
  return !marksComponentId(field, options) && !marksChildList(field, options);
}
function isDynamicBindingObject(schema) {
  var _a2;
  if (((_a2 = schema == null ? void 0 : schema._def) == null ? void 0 : _a2.typeName) !== "ZodObject" || isTemplateRefObject(schema)) {
    return false;
  }
  const shape = schema.shape;
  return Object.hasOwn(shape, "path") || Object.hasOwn(shape, "@path") || Object.hasOwn(shape, "call") || Object.hasOwn(shape, "@call");
}
function isDynamicValueUnion(unionOptions, options) {
  let hasExplicitChildMarker = false;
  let hasDynamicBranch = false;
  const visited = /* @__PURE__ */ new Set();
  const visit = (opts) => {
    var _a2, _b;
    for (const opt of opts) {
      const unwrapped = unwrapZodField(opt);
      let seen = false;
      for (const s of unwrapped.traversed) {
        if (visited.has(s)) {
          seen = true;
          break;
        }
      }
      if (seen) {
        continue;
      }
      for (const s of unwrapped.traversed) {
        visited.add(s);
      }
      if (marksComponentId(unwrapped, options) || marksChildList(unwrapped, options)) {
        hasExplicitChildMarker = true;
        return;
      }
      if (hasNonChildRefMarker(unwrapped, options) || isDynamicBindingObject(unwrapped.schema)) {
        hasDynamicBranch = true;
      }
      const nestedOptions = getUnionOptions(unwrapped.schema);
      if (nestedOptions) {
        visit(nestedOptions);
        if (hasExplicitChildMarker) {
          return;
        }
      } else if (((_b = (_a2 = unwrapped.schema) == null ? void 0 : _a2._def) == null ? void 0 : _b.typeName) === "ZodPipeline") {
        const def = unwrapped.schema._def;
        const inField = unwrapZodField(def["in"]);
        visit([def["in"]]);
        if (hasExplicitChildMarker) {
          return;
        }
        if (!inField.hasTransform && (canHoldObjectElement(inField, /* @__PURE__ */ new Set()) || canHoldSingleRef(inField, /* @__PURE__ */ new Set(), options, true) || canHoldListRef(inField, /* @__PURE__ */ new Set(), options, true))) {
          visit([def["out"]]);
          if (hasExplicitChildMarker) {
            return;
          }
        }
      }
    }
  };
  visit(unionOptions);
  return hasDynamicBranch && !hasExplicitChildMarker;
}
function canHoldSingleRef(field, visited = /* @__PURE__ */ new Set(), options, allowDynamicValue = false) {
  var _a2, _b;
  for (const s of field.traversed) {
    if (visited.has(s)) {
      return false;
    }
  }
  for (const s of field.traversed) {
    visited.add(s);
  }
  const typeName = (_b = (_a2 = field.schema) == null ? void 0 : _a2._def) == null ? void 0 : _b.typeName;
  if (typeName === "ZodIntersection") {
    const def = field.schema._def;
    return canHoldSingleRef(unwrapZodField(def.left), new Set(visited), options, allowDynamicValue) && canHoldSingleRef(unwrapZodField(def.right), new Set(visited), options, allowDynamicValue);
  }
  if (marksComponentId(field, options)) {
    return true;
  }
  if (!allowDynamicValue && hasNonChildRefMarker(field, options)) {
    return false;
  }
  const unionOptions = getUnionOptions(field.schema);
  if (unionOptions) {
    if (!allowDynamicValue && isDynamicValueUnion(unionOptions, options)) {
      return false;
    }
    return unionOptions.some((option) => canHoldSingleRef(unwrapZodField(option), new Set(visited), options, allowDynamicValue));
  }
  if (marksChildList(field, options)) {
    return false;
  }
  switch (typeName) {
    case "ZodString":
    case "ZodAny":
    case "ZodUnknown":
      return true;
    case "ZodPipeline": {
      const def = field.schema._def;
      const inField = unwrapZodField(def["in"]);
      if (inField.hasTransform) {
        return canHoldSingleRef(inField, new Set(visited), options, allowDynamicValue);
      }
      return canHoldSingleRef(inField, new Set(visited), options, allowDynamicValue) && canHoldSingleRef(unwrapZodField(def["out"]), new Set(visited), options, allowDynamicValue);
    }
    default:
      return false;
  }
}
function canHoldListRef(field, visited = /* @__PURE__ */ new Set(), options, allowDynamicValue = false) {
  var _a2, _b;
  for (const s of field.traversed) {
    if (visited.has(s)) {
      return false;
    }
  }
  for (const s of field.traversed) {
    visited.add(s);
  }
  const typeName = (_b = (_a2 = field.schema) == null ? void 0 : _a2._def) == null ? void 0 : _b.typeName;
  if (typeName === "ZodIntersection") {
    const def = field.schema._def;
    return canHoldListRef(unwrapZodField(def.left), new Set(visited), options, allowDynamicValue) && canHoldListRef(unwrapZodField(def.right), new Set(visited), options, allowDynamicValue);
  }
  if (marksChildList(field, options) || isChildListUnion(field.schema)) {
    return true;
  }
  if (!allowDynamicValue && hasNonChildRefMarker(field, options)) {
    return false;
  }
  const unionOptions = getUnionOptions(field.schema);
  if (unionOptions) {
    if (!allowDynamicValue && isDynamicValueUnion(unionOptions, options)) {
      return false;
    }
    return unionOptions.some((option) => canHoldListRef(unwrapZodField(option), new Set(visited), options, allowDynamicValue));
  }
  if (marksComponentId(field, options)) {
    return false;
  }
  switch (typeName) {
    case "ZodAny":
    case "ZodUnknown":
      return true;
    case "ZodArray": {
      const element = unwrapZodField(field.schema._def.type);
      return canHoldSingleRef(element, new Set(visited), options, allowDynamicValue) || isTemplateRefObject(element.schema);
    }
    case "ZodObject":
      return isTemplateRefObject(field.schema);
    case "ZodPipeline": {
      const def = field.schema._def;
      const inField = unwrapZodField(def["in"]);
      if (inField.hasTransform) {
        return canHoldListRef(inField, new Set(visited), options, allowDynamicValue);
      }
      return canHoldListRef(inField, new Set(visited), options, allowDynamicValue) && canHoldListRef(unwrapZodField(def["out"]), new Set(visited), options, allowDynamicValue);
    }
    default:
      return false;
  }
}
function canHoldNestedRef(field, visited = /* @__PURE__ */ new Set()) {
  var _a2, _b;
  for (const s of field.traversed) {
    if (visited.has(s)) {
      return false;
    }
  }
  for (const s of field.traversed) {
    visited.add(s);
  }
  const unionOptions = getUnionOptions(field.schema);
  if (unionOptions) {
    return unionOptions.some((option) => canHoldNestedRef(unwrapZodField(option), new Set(visited)));
  }
  const typeName = (_b = (_a2 = field.schema) == null ? void 0 : _a2._def) == null ? void 0 : _b.typeName;
  switch (typeName) {
    case "ZodAny":
    case "ZodUnknown":
      return true;
    case "ZodArray":
      return canHoldObjectElement(unwrapZodField(field.schema._def.type), new Set(visited));
    case "ZodIntersection": {
      const def = field.schema._def;
      return canHoldNestedRef(unwrapZodField(def.left), new Set(visited)) && canHoldNestedRef(unwrapZodField(def.right), new Set(visited));
    }
    case "ZodPipeline": {
      const def = field.schema._def;
      const inField = unwrapZodField(def["in"]);
      if (inField.hasTransform) {
        return canHoldNestedRef(inField, new Set(visited));
      }
      return canHoldNestedRef(inField, new Set(visited)) && canHoldNestedRef(unwrapZodField(def["out"]), new Set(visited));
    }
    default:
      return false;
  }
}
function canHoldObjectElement(field, visited) {
  var _a2, _b;
  for (const s of field.traversed) {
    if (visited.has(s)) {
      return false;
    }
  }
  for (const s of field.traversed) {
    visited.add(s);
  }
  const unionOptions = getUnionOptions(field.schema);
  if (unionOptions) {
    return unionOptions.some((option) => canHoldObjectElement(unwrapZodField(option), new Set(visited)));
  }
  const typeName = (_b = (_a2 = field.schema) == null ? void 0 : _a2._def) == null ? void 0 : _b.typeName;
  switch (typeName) {
    case "ZodObject":
    case "ZodRecord":
    case "ZodAny":
    case "ZodUnknown":
      return true;
    case "ZodIntersection": {
      const def = field.schema._def;
      return canHoldObjectElement(unwrapZodField(def.left), new Set(visited)) && canHoldObjectElement(unwrapZodField(def.right), new Set(visited));
    }
    case "ZodPipeline": {
      const def = field.schema._def;
      const inField = unwrapZodField(def["in"]);
      if (inField.hasTransform) {
        return canHoldObjectElement(inField, new Set(visited));
      }
      return canHoldObjectElement(inField, new Set(visited)) && canHoldObjectElement(unwrapZodField(def["out"]), new Set(visited));
    }
    default:
      return false;
  }
}
function isChildListUnion(schema, visited = /* @__PURE__ */ new Set()) {
  var _a2, _b;
  const options = getUnionOptions(schema);
  if (!options) {
    return false;
  }
  for (const o of options) {
    const unwrapped = unwrapZodField(o);
    let seen = false;
    for (const s of unwrapped.traversed) {
      if (visited.has(s)) {
        seen = true;
        break;
      }
    }
    if (seen) {
      continue;
    }
    const nextVisited = new Set(visited);
    for (const s of unwrapped.traversed) {
      nextVisited.add(s);
    }
    if (isTemplateRefObject(unwrapped.schema)) {
      return true;
    }
    if (isChildListUnion(unwrapped.schema, nextVisited)) {
      return true;
    }
    if (((_b = (_a2 = unwrapped.schema) == null ? void 0 : _a2._def) == null ? void 0 : _b.typeName) === "ZodPipeline") {
      const def = unwrapped.schema._def;
      const inField = unwrapZodField(def["in"]);
      if (!inField.hasTransform && canHoldListRef(inField, new Set(nextVisited)) && (isTemplateRefObject(unwrapZodField(def["out"]).schema) || isChildListUnion(unwrapZodField(def["out"]).schema, nextVisited))) {
        return true;
      }
    }
  }
  return false;
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/catalog/reference-map.js
function checkDirectJsonRef(ref, options) {
  if (!ref)
    return null;
  const defName = extractRefDefName(ref);
  const childListNames = options.childListRefNames;
  const childNames = options.childRefNames;
  if (childListNames.has(defName)) {
    return { isChild: false, isChildList: true };
  }
  if (childNames.has(defName)) {
    return { isChild: true, isChildList: false };
  }
  return null;
}
function checkCombinerList(list, options) {
  let hasChild = false;
  for (const sub of list) {
    if (typeof sub !== "object" || sub === null)
      continue;
    const subRes = checkJsonSchemaRef(sub, options);
    if (subRes.isChildList)
      return { isChild: false, isChildList: true };
    if (subRes.isChild)
      hasChild = true;
  }
  return hasChild ? { isChild: true, isChildList: false } : null;
}
function checkCombinerRefs(schema, options) {
  let hasChild = false;
  for (const combiner of ["oneOf", "anyOf", "allOf"]) {
    const list = schema[combiner];
    if (!Array.isArray(list))
      continue;
    const res = checkCombinerList(list, options);
    if (res == null ? void 0 : res.isChildList)
      return res;
    if (res == null ? void 0 : res.isChild)
      hasChild = true;
  }
  return hasChild ? { isChild: true, isChildList: false } : null;
}
function checkJsonSchemaRef(schema, options) {
  const ref = typeof schema.$ref === "string" ? schema.$ref : "";
  const directMatch = checkDirectJsonRef(ref, options);
  if (directMatch)
    return directMatch;
  if (schema.type === "array" && typeof schema.items === "object" && schema.items !== null) {
    const itemsRes = checkJsonSchemaRef(schema.items, options);
    if (itemsRes.isChild || itemsRes.isChildList) {
      return { isChild: false, isChildList: true };
    }
  }
  const combinerMatch = checkCombinerRefs(schema, options);
  if (combinerMatch)
    return combinerMatch;
  const props = typeof schema.properties === "object" && schema.properties !== null ? schema.properties : void 0;
  if (schema.type === "object" && props && (Object.hasOwn(props, "componentId") && (Object.hasOwn(props, "path") || Object.hasOwn(props, "dataBinding")) || Object.hasOwn(props, "explicitList") || Object.hasOwn(props, "template"))) {
    return { isChild: false, isChildList: true };
  }
  return { isChild: false, isChildList: false };
}
function analyzeUnionOptions(options, analysisOptions, path) {
  let hasChildRef = false;
  for (const opt of options) {
    const optRes = analyzeChildRefSchemaOnPath(opt, analysisOptions, path);
    if (optRes.isChildList) {
      return { isChild: false, isChildList: true };
    }
    if (optRes.isChild) {
      hasChildRef = true;
    }
  }
  if (hasChildRef) {
    return { isChild: true, isChildList: false };
  }
  return { isChild: false, isChildList: false };
}
function isChildListDescription(desc, childListNames) {
  if (!desc)
    return false;
  if (desc.startsWith("REF:")) {
    const refTarget2 = extractRefDefName(desc.substring(4).split("|")[0]);
    if (childListNames.has(refTarget2))
      return true;
  }
  const refTarget = extractRefDefName(desc.split("|")[0]);
  if (refTarget && childListNames.has(refTarget)) {
    return true;
  }
  const trimmed = desc.trim();
  if (childListNames.has(trimmed)) {
    return true;
  }
  return false;
}
function isChildDescription(desc, childNames) {
  if (!desc)
    return false;
  if (desc.startsWith("REF:")) {
    const refTarget2 = extractRefDefName(desc.substring(4).split("|")[0]);
    if (childNames.has(refTarget2))
      return true;
  }
  const refTarget = extractRefDefName(desc.split("|")[0]);
  if (refTarget && childNames.has(refTarget)) {
    return true;
  }
  const trimmed = desc.trim();
  if (childNames.has(trimmed)) {
    return true;
  }
  return false;
}
function checkDescriptionChildRef(descriptions, options) {
  const childListNames = options.childListRefNames;
  const childNames = options.childRefNames;
  for (const desc of descriptions) {
    if (isChildListDescription(desc, childListNames)) {
      return { isChild: false, isChildList: true };
    }
    if (isChildDescription(desc, childNames)) {
      return { isChild: true, isChildList: false };
    }
  }
  return null;
}
function analyzeZodArray(elem, options, path) {
  const elemRes = analyzeChildRefSchemaOnPath(elem, options, path);
  if (elemRes.isChild || elemRes.isChildList) {
    return { isChild: false, isChildList: true };
  }
  return { isChild: false, isChildList: false };
}
function analyzeIntersectedSchemas(left, right, options, path, outerMatch) {
  const leftRes = analyzeChildRefSchemaOnPath(left, options, path);
  const rightRes = analyzeChildRefSchemaOnPath(right, options, path);
  const isList = Boolean(outerMatch == null ? void 0 : outerMatch.isChildList) && canSchemaHoldListRef(left, options) && canSchemaHoldListRef(right, options) || leftRes.isChildList && canSchemaHoldListRef(right, options) || rightRes.isChildList && canSchemaHoldListRef(left, options);
  if (isList) {
    return { isChild: false, isChildList: true };
  }
  const isSingle = Boolean(outerMatch == null ? void 0 : outerMatch.isChild) && canSchemaHoldSingleRef(left, options) && canSchemaHoldSingleRef(right, options) || leftRes.isChild && canSchemaHoldSingleRef(right, options) || rightRes.isChild && canSchemaHoldSingleRef(left, options) || leftRes.isChildList && canSchemaHoldSingleRef(left, options) && canSchemaHoldSingleRef(right, options) || rightRes.isChildList && canSchemaHoldSingleRef(right, options) && canSchemaHoldSingleRef(left, options);
  if (isSingle) {
    return { isChild: true, isChildList: false };
  }
  return { isChild: false, isChildList: false };
}
function analyzeChildRefSchema(schema, options) {
  return analyzeChildRefSchemaOnPath(schema, options, /* @__PURE__ */ new Set());
}
function analyzeChildRefSchemaOnPath(schema, options, path) {
  if (!schema || typeof schema !== "object") {
    return { isChild: false, isChildList: false };
  }
  if (path.has(schema)) {
    return { isChild: false, isChildList: false };
  }
  path.add(schema);
  try {
    return analyzeSchemaNode(schema, options, path);
  } finally {
    path.delete(schema);
  }
}
function analyzeSchemaNode(schema, options, path) {
  if (!("_def" in schema) || !schema._def) {
    return checkJsonSchemaRef(schema, options);
  }
  const field = unwrapZodField(schema);
  for (const s of field.traversed) {
    if (s !== schema && path.has(s)) {
      return { isChild: false, isChildList: false };
    }
  }
  const explicitMatch = field.refs.has("child-list") ? { isChild: false, isChildList: true } : field.refs.has("component-id") ? { isChild: true, isChildList: false } : checkDescriptionChildRef(field.descriptions, options);
  const current = field.schema;
  if (!(current == null ? void 0 : current._def)) {
    return explicitMatch ?? { isChild: false, isChildList: false };
  }
  if (current !== schema && path.has(current)) {
    return { isChild: false, isChildList: false };
  }
  const nextPath = new Set(path);
  for (const s of field.traversed) {
    nextPath.add(s);
  }
  nextPath.add(current);
  const typeName = current._def.typeName;
  if (typeName === "ZodIntersection") {
    const def = current._def;
    return analyzeIntersectedSchemas(def.left, def.right, options, nextPath, explicitMatch);
  }
  if (explicitMatch == null ? void 0 : explicitMatch.isChildList) {
    return explicitMatch;
  }
  const unionOptions = getUnionOptions(current);
  if (unionOptions) {
    const unionRes = analyzeUnionOptions(unionOptions, options, nextPath);
    if (unionRes.isChildList) {
      return unionRes;
    }
    if (unionRes.isChild || (explicitMatch == null ? void 0 : explicitMatch.isChild)) {
      return { isChild: true, isChildList: false };
    }
    return { isChild: false, isChildList: false };
  }
  if (explicitMatch) {
    return explicitMatch;
  }
  if (typeName === "ZodArray") {
    return analyzeZodArray(current._def.type, options, nextPath);
  }
  if (typeName === "ZodPipeline") {
    const def = current._def;
    const pipeIn = def["in"];
    const pipeOut = def["out"];
    const inField = unwrapZodField(pipeIn);
    if (inField.hasTransform) {
      const inRes = analyzeChildRefSchemaOnPath(pipeIn, options, nextPath);
      if (inRes.isChild || inRes.isChildList) {
        return inRes;
      }
      const outRes = analyzeChildRefSchemaOnPath(pipeOut, options, nextPath);
      if (outRes.isChildList && canSchemaHoldListRef(pipeIn, options)) {
        return { isChild: false, isChildList: true };
      }
      if (outRes.isChild && canSchemaHoldSingleRef(pipeIn, options)) {
        return { isChild: true, isChildList: false };
      }
      return { isChild: false, isChildList: false };
    }
    return analyzeIntersectedSchemas(pipeIn, pipeOut, options, nextPath);
  }
  if (isTemplateRefObject(current)) {
    return { isChild: false, isChildList: true };
  }
  return { isChild: false, isChildList: false };
}
function isChildSchema(schema, options) {
  return analyzeChildRefSchema(schema, options).isChild;
}
function isChildListSchema(schema, options) {
  return analyzeChildRefSchema(schema, options).isChildList;
}
function isChildOrChildListSchema(schema, options) {
  const res = analyzeChildRefSchema(schema, options);
  return res.isChild || res.isChildList;
}
function addNestedRef(acc, key, subKey) {
  const existing = acc.nestedRefs[key];
  if (existing) {
    existing.add(subKey);
    return;
  }
  acc.nestedRefs[key] = /* @__PURE__ */ new Set([subKey]);
}
function collectRawArrayItemProperties(propSchema) {
  if (typeof propSchema !== "object" || propSchema === null)
    return [];
  const result = [];
  const schema = propSchema;
  if (schema["type"] === "array" || Object.hasOwn(schema, "items")) {
    const items = schema["items"];
    if (typeof items === "object" && items !== null) {
      const itemProps = items["properties"];
      if (typeof itemProps === "object" && itemProps !== null) {
        result.push(itemProps);
      }
    }
  }
  for (const combiner of ["oneOf", "anyOf", "allOf"]) {
    const list = schema[combiner];
    if (!Array.isArray(list))
      continue;
    for (const sub of list) {
      result.push(...collectRawArrayItemProperties(sub));
    }
  }
  return result;
}
function canRawSchemaHoldString(raw) {
  if (raw === true)
    return true;
  if (typeof raw !== "object" || raw === null)
    return false;
  const obj = raw;
  return obj["type"] === void 0 || obj["type"] === "string";
}
function canRawSchemaHoldStringArray(raw) {
  if (raw === true)
    return true;
  if (typeof raw !== "object" || raw === null)
    return false;
  const obj = raw;
  if (obj["type"] === void 0)
    return true;
  if (obj["type"] !== "array")
    return false;
  return obj["items"] === void 0 || canRawSchemaHoldString(obj["items"]);
}
function inspectRawProperties(properties, acc, options) {
  var _a2, _b;
  for (const [key, propSchema] of Object.entries(properties)) {
    const itemPropsList = collectRawArrayItemProperties(propSchema);
    let foundNestedSubKey = false;
    for (const itemProps of itemPropsList) {
      for (const [subKey, subSchema] of Object.entries(itemProps)) {
        const subRes = analyzeChildRefSchema(subSchema, options);
        const isSingleSubKey = subKey === "child" || Boolean((_a2 = options.childPropertyNames) == null ? void 0 : _a2.has(subKey));
        if (subRes.isChild || subRes.isChildList || isSingleSubKey && typeof subSchema === "object" && subSchema !== null && subSchema["type"] === "string") {
          acc.listRefs.add(key);
          addNestedRef(acc, key, subKey);
          foundNestedSubKey = true;
        }
      }
    }
    if (foundNestedSubKey) {
      continue;
    }
    const res = analyzeChildRefSchema(propSchema, options);
    if (res.isChildList) {
      acc.listRefs.add(key);
      continue;
    }
    if (res.isChild) {
      acc.singleRefs.add(key);
      continue;
    }
    const isSingleChildKey = key === "child" || Boolean((_b = options.childPropertyNames) == null ? void 0 : _b.has(key));
    if (isSingleChildKey && typeof propSchema === "object" && propSchema !== null && propSchema["type"] === "string") {
      acc.singleRefs.add(key);
      continue;
    }
    if (key === "children" && typeof propSchema === "object" && propSchema !== null && propSchema["type"] === "array" && canRawSchemaHoldStringArray(propSchema)) {
      acc.listRefs.add(key);
    }
  }
}
function inspectComponentSchema(schema, acc, options) {
  if (!schema || typeof schema !== "object")
    return;
  if (schema._def) {
    const refFields = extractRefFields(schema, options);
    for (const [key, refKind] of refFields) {
      if (refKind.kind === "single") {
        acc.singleRefs.add(key);
      } else if (refKind.kind === "list") {
        acc.listRefs.add(key);
      } else if (refKind.kind === "nested") {
        acc.listRefs.add(key);
        for (const subKey of refKind.keys) {
          addNestedRef(acc, key, subKey);
        }
      }
    }
    return;
  }
  const rawSchema = schema;
  const rawProps = typeof rawSchema["properties"] === "object" && rawSchema["properties"] !== null ? rawSchema["properties"] : void 0;
  if (rawProps) {
    inspectRawProperties(rawProps, acc, options);
  }
  for (const combiner of ["allOf", "oneOf", "anyOf"]) {
    const list = rawSchema[combiner];
    if (!Array.isArray(list))
      continue;
    for (const sub of list) {
      inspectComponentSchema(sub, acc, options);
    }
  }
  const extraRule = rawSchema["additionalProperties"] ?? rawSchema["unevaluatedProperties"];
  if (canRawSchemaHoldString(extraRule) && (!rawProps || !Object.hasOwn(rawProps, "child"))) {
    acc.singleRefs.add("child");
  }
  if (canRawSchemaHoldStringArray(extraRule) && (!rawProps || !Object.hasOwn(rawProps, "children"))) {
    acc.listRefs.add("children");
  }
}
function buildComponentRefMap(catalogOrComponents, options) {
  var _a2;
  const refMap = {};
  const maybeCatalog = catalogOrComponents;
  const componentApis = typeof ((_a2 = maybeCatalog == null ? void 0 : maybeCatalog.components) == null ? void 0 : _a2.values) === "function" ? Array.from(maybeCatalog.components.values()) : Array.isArray(catalogOrComponents) ? catalogOrComponents : Array.from(catalogOrComponents.values());
  for (const compApi of componentApis) {
    const acc = {
      singleRefs: /* @__PURE__ */ new Set(),
      listRefs: /* @__PURE__ */ new Set(),
      nestedRefs: {}
    };
    inspectComponentSchema(compApi.schema, acc, options);
    refMap[compApi.name] = {
      singleRefs: acc.singleRefs,
      listRefs: acc.listRefs,
      nestedRefs: acc.nestedRefs
    };
  }
  return refMap;
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/catalog/validation_result_coercion.js
var DYNAMIC_BOOLEAN_REF = /^REF:[^|#]*#\/\$defs\/DynamicBoolean(?:\||$)/;
function validityOf(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return void 0;
  }
  const valid = value.valid;
  return typeof valid === "boolean" ? valid : void 0;
}
function coerceDynamicBoolean(value) {
  if (typeof value === "boolean") {
    return value;
  }
  const valid = validityOf(value);
  if (valid !== void 0) {
    return valid;
  }
  if (typeof value === "string") {
    return value.toLowerCase() === "true";
  }
  if (typeof value === "number") {
    return value !== 0 && !Number.isNaN(value);
  }
  return false;
}
function innerSchema2(schema) {
  var _a2;
  const def = schema._def;
  switch (def.typeName) {
    case "ZodOptional":
    case "ZodNullable":
    case "ZodDefault":
    case "ZodCatch":
    case "ZodBranded":
    case "ZodReadonly":
      return def.innerType;
    case "ZodEffects":
      return def.schema;
    case "ZodLazy":
      return (_a2 = def.getter) == null ? void 0 : _a2.call(def);
    default:
      return void 0;
  }
}
function isDynamicBooleanSchema(schema) {
  let current = schema;
  while (current) {
    if (typeof current.description === "string" && DYNAMIC_BOOLEAN_REF.test(current.description)) {
      return true;
    }
    current = innerSchema2(current);
  }
  return false;
}
function unwrap(schema) {
  let current = schema;
  for (let inner = innerSchema2(current); inner; inner = innerSchema2(current)) {
    current = inner;
  }
  return current;
}
function isPlainObject4(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function coerceDynamicBooleans(schema, value) {
  if (isDynamicBooleanSchema(schema)) {
    return coerceDynamicBoolean(value);
  }
  if (typeof value !== "object" || value === null) {
    return value;
  }
  const core = unwrap(schema);
  const def = core._def;
  if (def.typeName === "ZodArray" && Array.isArray(value) && def.type) {
    const itemSchema = def.type;
    let changed = false;
    const items = value.map((item) => {
      const coerced = coerceDynamicBooleans(itemSchema, item);
      changed || (changed = coerced !== item);
      return coerced;
    });
    return changed ? items : value;
  }
  if (def.typeName === "ZodObject" && isPlainObject4(value)) {
    const shape = core.shape;
    let changed = false;
    const result = {};
    for (const [key, item] of Object.entries(value)) {
      const propertySchema3 = shape[key];
      const coerced = propertySchema3 ? coerceDynamicBooleans(propertySchema3, item) : item;
      changed || (changed = coerced !== item);
      result[key] = coerced;
    }
    return changed ? result : value;
  }
  return value;
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/catalog/types.js
var runtimeArgumentSchemas = /* @__PURE__ */ new WeakMap();
function registerRuntimeArgumentSchema(fn, runtimeSchema) {
  runtimeArgumentSchemas.set(fn, runtimeSchema);
}
function getRuntimeArgumentSchema(fn) {
  return runtimeArgumentSchemas.get(fn) ?? fn.schema;
}
function createFunctionImplementation(api, execute) {
  return {
    name: api.name,
    returnType: api.returnType,
    schema: api.schema,
    allowedCallers: api.allowedCallers,
    requiresUserActivation: api.requiresUserActivation,
    description: api.description,
    execute
  };
}
var Catalog = class _Catalog {
  /**
   * Self-contained JSON Schema for validating payloads against this catalog.
   *
   * Built from the catalog's model and memoized: from the definition of each
   * entry `toJson` writes, or, for an entry defined in code without
   * specification annotations, from its Zod schema. Common
   * types references are localized and the referenced standard definitions
   * for the catalog's protocol version, and any of the catalog's `defs` an
   * entry references, are bundled into `$defs`, together with the component
   * envelope and the `anyComponent`/`anyFunction` unions. Use `toJson` for the
   * catalog document itself.
   *
   * Each read returns a fresh copy that the caller may modify.
   */
  get validationSchema() {
    if (!this.cachedValidationSchema) {
      this.cachedValidationSchema = generateValidationSchema(this);
    }
    return deepCopyJson(this.cachedValidationSchema);
  }
  /**
   * Dynamically reconstructs and memoizes the unified standard A2UI catalog JSON Schema document.
   *
   * @deprecated Use `validationSchema` for the bundled schema or `toJson` for
   *   the catalog document.
   */
  get catalogSchema() {
    return this.validationSchema;
  }
  /**
   * Returns the unbundled catalog document for this catalog, assembled from
   * its model and memoized.
   *
   * The document-level fields come from the catalog (`CatalogDocumentOptions`).
   * An entry `fromJson` loaded is written as its definition, with references
   * kept as written, unless it references a local definition the catalog
   * lacks. An entry defined in code whose schema is a specification model is
   * computed from its model in the layout of the catalog's protocol version,
   * with its mixins and the `defModels` written to `$defs`; any other entry
   * is generated from its Zod schema. Common types references are written
   * against `commonTypesUri`. The `anyComponent` and `anyFunction` unions are
   * computed from the entries. So for a catalog loaded with `fromJson`, the
   * result equals the loaded document (minus any entries that the document's
   * `anyComponent.oneOf` or `anyFunction.oneOf` unions omit, which `fromJson`
   * filters out on load), and for a built-in basic catalog, the published
   * document.
   *
   * @return A fresh document that the caller may modify.
   */
  toJson() {
    if (!this.cachedDocument) {
      this.cachedDocument = serializeCatalogDocument(this);
    }
    return deepCopyJson(this.cachedDocument);
  }
  /**
   * Returns a catalog with this catalog's ID, version, theme and
   * document-level fields, and the given entries instead of its own.
   *
   * Definitions of `defs` that only entries left out referenced are dropped,
   * so `toJson` of the result does not carry, say, the mixin of a pruned
   * component. Catalog transformers use it to derive a catalog.
   *
   * @param components The components of the new catalog.
   * @param functions The functions of the new catalog.
   * @return A new catalog.
   */
  withEntries(components, functions) {
    return this.rebuild(components, functions, {
      id: this.id,
      schemaId: this.schemaId,
      title: this.title,
      description: this.description,
      instructions: this.instructions
    });
  }
  /**
   * Returns a shallow copy of this catalog with the specified fields or
   * entries replaced.
   *
   * When `agentFunctions` is provided and `functions` is omitted, any existing
   * `AgentFunction` entries in this catalog are first restored to their
   * original `declaration` (or dropped when they had no `declaration`) before
   * the new `agentFunctions` are merged in.
   *
   * @param options Fields and entries to override on the copied catalog.
   * @return A new `Catalog` instance.
   * @throws {A2uiCatalogError} If an agent function's JSON Schema has a local
   *   `$defs` entry that the catalog's `$defs`, or another agent function's,
   *   defines differently.
   */
  copyWith(options = {}) {
    const nextComponents = options.components !== void 0 ? [...options.components] : [...this.components.values()];
    let baseFunctions;
    if (options.functions !== void 0) {
      baseFunctions = [...options.functions];
    } else if (options.agentFunctions !== void 0) {
      baseFunctions = [];
      for (const fn of this.functions.values()) {
        if (isAgentFunction(fn)) {
          if (fn.declaration !== void 0) {
            baseFunctions.push(fn.declaration);
          }
        } else {
          baseFunctions.push(fn);
        }
      }
    } else {
      baseFunctions = [...this.functions.values()];
    }
    const nextId = options.catalogId ?? this.id;
    const mergedFunctions = mergeAgentFunctions(nextId, baseFunctions, options.agentFunctions);
    return this.rebuild(nextComponents, mergedFunctions, {
      id: nextId,
      protocolVersion: options.protocolVersion ?? this.protocolVersion,
      themeSchema: options.themeSchema ?? this.themeSchema,
      schemaId: this.schemaId,
      title: this.title,
      description: this.description,
      instructions: options.instructions ?? this.instructions
    });
  }
  /**
   * Returns a new catalog, under its own ID, built from entries of this one
   * and new entries.
   *
   * In `components` and `functions`, a name keeps this catalog's entry of
   * that name, and an entry adds it, or replaces this catalog's entry of the
   * same name. Leaving either list out keeps all of this catalog's entries of
   * that kind. The new catalog keeps this catalog's version, theme and the
   * document-level fields that describe its layout, and drops `defs` that only
   * entries left out referenced, as `withEntries` does.
   *
   * It does not keep this catalog's `$id`, title, description or
   * instructions, which describe this catalog: instructions often name its
   * ID and its components in their examples, so they would teach a model to
   * write messages for the wrong catalog.
   *
   * @return A new catalog.
   * @throws {A2uiCatalogError} If a name is not an entry of this catalog.
   */
  derive(options) {
    const pick = (kind, own, wanted) => {
      if (wanted === void 0)
        return [...own.values()];
      return wanted.map((item) => {
        if (typeof item !== "string")
          return item;
        const entry = own.get(item);
        if (!entry) {
          throw new A2uiCatalogError(`Catalog '${this.id}' has no ${kind} '${item}' to derive catalog '${options.catalogId}' from.`);
        }
        return entry;
      });
    };
    return this.rebuild(pick("component", this.components, options.components), pick("function", this.functions, options.functions), { id: options.catalogId, instructions: options.instructions });
  }
  /**
   * Builds a catalog with this catalog's version, theme and layout, the given
   * entries and the given fields that describe the catalog.
   */
  rebuild(components, functions, described) {
    const componentsChanged = components.length !== this.components.size || components.some((c) => this.components.get(c.name) !== c);
    const functionsChanged = functions.length !== this.functions.size || functions.some((f) => this.functions.get(f.name) !== f);
    let baseDefs = this.defs;
    if (baseDefs && (componentsChanged || functionsChanged)) {
      const copy = { ...baseDefs };
      if (componentsChanged)
        delete copy["anyComponent"];
      if (functionsChanged)
        delete copy["anyFunction"];
      baseDefs = copy;
    }
    const unions = this.unions ? {
      anyComponent: this.unions.anyComponent || componentsChanged,
      anyFunction: this.unions.anyFunction || functionsChanged
    } : void 0;
    return new _Catalog(described.id, described.protocolVersion ?? this.protocolVersion, components, functions, {
      themeSchema: described.themeSchema ?? this.themeSchema,
      instructions: described.instructions,
      schemaUri: this.schemaUri,
      schemaId: described.schemaId,
      title: described.title,
      description: described.description,
      declaredProtocolVersion: this.declaredProtocolVersion,
      declaresCatalogId: this.declaresCatalogId,
      declaresComponents: this.declaresComponents,
      functionsLayout: this.functionsLayout,
      unions,
      defs: retainedDefs(baseDefs, [...this.components.values(), ...this.functions.values()], [...components, ...functions], this.extensionFields),
      extensionFields: this.extensionFields,
      commonTypesUri: this.commonTypesUri,
      themeLocation: this.themeLocation,
      defModels: this.defModels
    });
  }
  /**
   * Lazily computed component reference map for child reference extraction and topology validation.
   */
  get componentRefMap() {
    if (!this._componentRefMap) {
      const options = isAtLeastVersion(this.protocolVersion, "1.0") ? V10_CHILD_REF_OPTIONS : isAtLeastVersion(this.protocolVersion, "0.9") ? V09_CHILD_REF_OPTIONS : V08_CHILD_REF_OPTIONS;
      this._componentRefMap = buildComponentRefMap(this, options);
    }
    return this._componentRefMap;
  }
  constructor(id, protocolVersionOrComponents, componentsOrFunctions, functionsOrThemeSchemaOrOptions, themeSchemaOrOptionsOrInstructions, instructions) {
    let protocolVersion;
    let components;
    let functions;
    let themeSchemaOrOptions;
    let resolvedInstructions;
    if (typeof protocolVersionOrComponents !== "string") {
      protocolVersion = "0.9";
      components = protocolVersionOrComponents ?? [];
      functions = componentsOrFunctions ?? [];
      themeSchemaOrOptions = functionsOrThemeSchemaOrOptions;
      resolvedInstructions = themeSchemaOrOptionsOrInstructions;
    } else {
      protocolVersion = protocolVersionOrComponents;
      components = componentsOrFunctions ?? [];
      functions = functionsOrThemeSchemaOrOptions ?? [];
      themeSchemaOrOptions = themeSchemaOrOptionsOrInstructions;
      resolvedInstructions = instructions;
    }
    if (!protocolVersion) {
      throw new A2uiCatalogError("protocolVersion must be provided.");
    }
    this.id = id;
    this.protocolVersion = protocolVersion;
    const compMap = /* @__PURE__ */ new Map();
    for (const comp of components) {
      compMap.set(comp.name, comp);
    }
    this.components = compMap;
    const options = isZodSchema(themeSchemaOrOptions) ? { themeSchema: themeSchemaOrOptions } : themeSchemaOrOptions ?? {};
    const defs = frozenJson(options.defs);
    if (functions.some(isAgentFunction)) {
      assertUniqueFunctionNames(this.id, functions);
    }
    const funcMap = /* @__PURE__ */ new Map();
    const agentFuncMap = /* @__PURE__ */ new Map();
    const rendererFuncMap = /* @__PURE__ */ new Map();
    for (const fn of functions) {
      if (isAgentFunction(fn)) {
        const boundFn = bindAgentFunctionDefs(fn, defs);
        funcMap.set(fn.name, boundFn);
        agentFuncMap.set(fn.name, boundFn);
      } else {
        funcMap.set(fn.name, fn);
        rendererFuncMap.set(fn.name, fn);
      }
    }
    if (agentFuncMap.size > 0) {
      if (!isAtLeastVersion(this.protocolVersion, SpecVersion.V1_0)) {
        throw new A2uiCatalogError(`Catalog '${this.id}' targets protocol version ${this.protocolVersion}, but agent functions need v1.0 or later.`);
      }
      assertAgentFunctionDefsAgree(defs, agentFuncMap.values());
      for (const [name, agentFn] of agentFuncMap) {
        assertUax31Identifier(name, `function identifier: '${name}'`);
        const argNames = /* @__PURE__ */ new Set([
          ...getDeclaredSchemaKeys(agentFn.schema),
          ...agentFn.declaredParameterNames ?? []
        ]);
        for (const argName of argNames) {
          assertUax31Identifier(argName, `argument identifier: '${argName}' in function '${name}'`);
        }
      }
    }
    this.functions = funcMap;
    this.agentFunctions = agentFuncMap;
    this.rendererFunctions = rendererFuncMap;
    this.themeSchema = options.themeSchema;
    this.instructions = options.instructions ?? resolvedInstructions;
    this.schemaUri = options.schemaUri;
    this.schemaId = options.schemaId;
    this.title = options.title;
    this.description = options.description;
    this.declaredProtocolVersion = options.declaredProtocolVersion;
    this.declaresCatalogId = options.declaresCatalogId ?? true;
    this.declaresComponents = options.declaresComponents ?? true;
    this.functionsLayout = options.functionsLayout;
    this.unions = options.unions ? Object.freeze({ ...options.unions }) : void 0;
    this.defs = defs;
    this.extensionFields = frozenJson(options.extensionFields);
    this.commonTypesUri = options.commonTypesUri;
    this.themeLocation = options.themeLocation;
    this.defModels = options.defModels ? Object.freeze([...options.defModels]) : void 0;
    this.invoker = createCatalogInvoker(this.id, this.protocolVersion, this.functions, this);
  }
  /**
   * Constructs a schema-only Catalog from an authored A2UI catalog document.
   *
   * Each entry is a `JsonComponentApi` or `JsonFunctionApi` whose model is
   * its definition as written, from which its Zod schema is derived on first
   * use, and the catalog keeps the document-level fields, so `toJson` returns
   * the document unchanged.
   *
   * @param json Raw catalog document or client capabilities inline catalog.
   * @param protocolVersion Protocol version of the catalog. When given, it
   *   takes precedence over the `protocolVersion` the document declares: it
   *   becomes the catalog's `protocolVersion` and selects the version's
   *   loading rules, while `toJson` still writes the version the document
   *   declares. When omitted, the document's version applies, and for a
   *   document that declares none, such as those published before v1.0,
   *   `DEFAULT_PROTOCOL_VERSION`.
   * @param catalogId Catalog ID to use instead of the one the document
   *   declares, or for a document that declares none, such as the v0.8 basic
   *   catalog. It becomes the catalog's `id`, and replaces the document's own
   *   `catalogId` in `toJson`; a document that declares none still has none
   *   in `toJson`.
   * @return A new Catalog populated with component and function schemas.
   * @throws {Error} If the catalog ID is missing or not a string.
   * @throws {A2uiCatalogError} If a v1.0 catalog has a `$ref` to a document
   *   other than itself or `common_types.json`, such as another catalog. Such
   *   a reference is never fetched.
   */
  static fromJson(json, protocolVersion, catalogId) {
    const { id, protocolVersion: resolvedVersion, components, functions, ...options } = parseCatalogSchema(json, protocolVersion, catalogId);
    return new _Catalog(id, resolvedVersion, components, functions, options);
  }
  /**
   * Constructs a schema-only Catalog directly from a raw A2UI catalog schema.
   *
   * @deprecated Use `Catalog.fromJson` instead.
   * @param catalogSchema Raw catalog schema or client capabilities payload object.
   * @param protocolVersion Protocol version of the catalog, which takes
   *   precedence over the one the schema declares, as in `fromJson`.
   * @return A new Catalog populated with component and function schemas.
   * @throws {Error} If the catalog ID is missing or not a string.
   */
  static fromSchema(catalogSchema, protocolVersion) {
    return _Catalog.fromJson(catalogSchema, protocolVersion);
  }
};
function assertUniqueFunctionNames(catalogId, functions) {
  const seen = /* @__PURE__ */ new Set();
  for (const fn of functions) {
    if (seen.has(fn.name)) {
      throw new A2uiCatalogError(`Catalog '${catalogId}' already has a function named '${fn.name}'.`);
    }
    seen.add(fn.name);
  }
}
function assertAgentFunctionDefsAgree(catalogDefs, agentFunctions) {
  var _a2;
  const seen = /* @__PURE__ */ new Map();
  for (const [name, definition] of Object.entries(catalogDefs ?? {})) {
    seen.set(name, { definition });
  }
  for (const agentFn of agentFunctions) {
    const localDefs = (_a2 = agentFn.jsonSchema) == null ? void 0 : _a2["$defs"];
    if (typeof localDefs !== "object" || localDefs === null || Array.isArray(localDefs)) {
      continue;
    }
    for (const [defName, definition] of Object.entries(localDefs)) {
      const previous = seen.get(defName);
      if (previous === void 0) {
        seen.set(defName, { definition, owner: agentFn.name });
        continue;
      }
      if (!jsonValueEquals(previous.definition, definition)) {
        const other = previous.owner === void 0 ? "the catalog" : `agent function '${previous.owner}'`;
        throw new A2uiCatalogError(`Agent function '${agentFn.name}' defines $defs '${defName}' differently from ${other}.`);
      }
    }
  }
}
function mergeAgentFunctions(catalogId, functions, agentFunctions) {
  if (agentFunctions === void 0) {
    return [...functions];
  }
  const merged = [...functions];
  const indexByName = /* @__PURE__ */ new Map();
  for (let i = 0; i < merged.length; i++) {
    indexByName.set(merged[i].name, i);
  }
  const seenAgentNames = /* @__PURE__ */ new Set();
  for (const agentFn of agentFunctions) {
    if (!isAgentFunction(agentFn)) {
      throw new A2uiCatalogError(`Catalog '${catalogId}' agentFunctions entry '${String((agentFn == null ? void 0 : agentFn.name) ?? agentFn)}' is not an \`AgentFunction\`.`);
    }
    if (seenAgentNames.has(agentFn.name)) {
      throw new A2uiCatalogError(`agentFunctions lists '${agentFn.name}' more than once; give each agent function its own name.`);
    }
    seenAgentNames.add(agentFn.name);
    const existingIndex = indexByName.get(agentFn.name);
    if (agentFn.declaration !== void 0) {
      if (existingIndex === void 0) {
        throw new A2uiCatalogError(`Catalog '${catalogId}' has no function named '${agentFn.name}' for AgentFunction.fromApi to bind; build an agent function the catalog doesn't declare with new AgentFunction(...).`);
      }
      if (merged[existingIndex] !== agentFn.declaration) {
        throw new A2uiCatalogError(`Agent function '${agentFn.name}' was built with AgentFunction.fromApi from a different declaration than the one in catalog '${catalogId}' (for example, from a reloaded or copied catalog); build it from this catalog's entry: AgentFunction.fromApi(catalog.functions.get('${agentFn.name}')!, handler).`);
      }
      merged[existingIndex] = agentFn;
    } else if (existingIndex === void 0) {
      indexByName.set(agentFn.name, merged.length);
      merged.push(agentFn);
    } else {
      throw new A2uiCatalogError(`Catalog '${catalogId}' already has a function named '${agentFn.name}', so an agent function can't use that name: a renderer that implements the other function would run it instead of calling the agent. Give the agent function its own name, or bind a handler to the declared function with AgentFunction.fromApi(catalog.functions.get('${agentFn.name}')!, handler).`);
    }
  }
  return merged;
}
function createCatalogInvoker(catalogId, protocolVersion, functions, catalog) {
  const atLeastV10 = isAtLeastVersion(protocolVersion, SpecVersion.V1_0);
  return (name, rawArgs, ctx, abortSignal) => {
    const fn = functions.get(name) ?? (atLeastV10 && name === "@index" ? IndexImplementation : void 0);
    const execute = fn == null ? void 0 : fn.execute;
    if (typeof execute !== "function") {
      const surface = atLeastV10 && !name.startsWith("@") && ctx && allowsAgentRouting(ctx) ? ctx.surface : void 0;
      if (surface == null ? void 0 : surface.agentFunctionCaller) {
        return routeToAgent(surface, catalogId, name, fn, rawArgs, ctx, abortSignal);
      }
    }
    if (!fn) {
      throw new A2uiExpressionError(`Function not found in catalog '${catalogId}': ${name}`, name);
    }
    assertCallerBoundary(fn, ctx);
    assertUserActivation(fn, ctx);
    if (typeof execute !== "function") {
      throw new A2uiExpressionError(`Function '${name}' in catalog '${catalogId}' is schema-only and has no implementation.`, name);
    }
    const callCtx = atLeastV10 && !name.startsWith("@") && catalogId && ctx instanceof DataContext ? withActiveCallCatalogId(ctx, catalogId, catalog) : ctx;
    return whenArgumentsSettle(rawArgs, abortSignal, (resolvedArgs) => {
      try {
        const runtimeSchema = getRuntimeArgumentSchema(fn);
        const args = coerceDynamicBooleans(runtimeSchema, resolvedArgs);
        const safeArgs = runtimeSchema.parse(args);
        return execute.call(fn, safeArgs, callCtx, abortSignal);
      } catch (e) {
        if ((e == null ? void 0 : e.name) === "ZodError" || e instanceof external_exports.ZodError) {
          throw new A2uiExpressionError(`Validation failed for function '${name}': ${e.message}`, name, e.errors ?? e.issues);
        }
        throw e;
      }
    });
  };
}
function whenArgumentsSettle(rawArgs, abortSignal, run) {
  const settledArgs = settleDeep(rawArgs);
  if (!isThenable(settledArgs)) {
    return findFailedArgument(settledArgs) ?? run(settledArgs);
  }
  return Promise.resolve(settledArgs).then((resolvedArgs) => findFailedArgument(resolvedArgs) ?? ((abortSignal == null ? void 0 : abortSignal.aborted) ? void 0 : run(resolvedArgs)));
}
function routeToAgent(surface, catalogId, name, fn, rawArgs, ctx, abortSignal) {
  if (fn) {
    assertCallerBoundary(fn, ctx);
    assertUserActivation(fn, ctx);
  }
  const bypassCache = Boolean(ctx.isActionExecution);
  return whenArgumentsSettle(rawArgs, abortSignal, (resolvedArgs) => {
    let args = resolvedArgs ?? {};
    if (fn) {
      args = coerceDynamicBooleans(fn.schema, args);
      const parsed = fn.schema.safeParse(args);
      if (!parsed.success) {
        throw new A2uiExpressionError(`Validation failed for function '${name}': ${parsed.error.message}`, name, parsed.error.errors);
      }
      args = parsed.data;
    }
    return surface.callAgentFunction({ "@call": name, catalogId, args }, { abortSignal, bypassCache });
  });
}
function assertFunctionPermissions(fn, ctx) {
  assertCallerBoundary(fn, ctx);
  assertUserActivation(fn, ctx);
}
function assertCallerBoundary(fn, ctx) {
  var _a2;
  if ((_a2 = fn.name) == null ? void 0 : _a2.startsWith("@"))
    return;
  const boundary = fn.allowedCallers ?? "rendererOnly";
  if (ctx instanceof DataContext && isAgentCaller(ctx)) {
    if (boundary !== "rendererOrAgent" && boundary !== "agentOnly") {
      throw new A2uiExpressionError(`Function '${fn.name}' cannot be called by agent (allowedCallers is ${boundary}).`, fn.name, { invalidFunctionCall: true });
    }
    return;
  }
  if (boundary === "agentOnly") {
    throw new A2uiExpressionError(`Function '${fn.name}' cannot be called by renderer (allowedCallers is agentOnly).`, fn.name);
  }
}
function assertUserActivation(fn, ctx) {
  var _a2;
  if (!fn.requiresUserActivation)
    return;
  const isAgent = Boolean(ctx instanceof DataContext && isAgentCaller(ctx));
  const isPassive = !isAgent && Boolean(ctx == null ? void 0 : ctx.isPassiveEvaluation);
  const isActivated = Boolean(ctx == null ? void 0 : ctx.isUserActivated);
  const browserUnactivated = !isActivated && typeof navigator !== "undefined" && !(((_a2 = navigator.userActivation) == null ? void 0 : _a2.isActive) ?? true);
  if (isPassive || isAgent && !isActivated || browserUnactivated) {
    throw new A2uiExpressionError(`Function '${fn.name}' requires user activation and cannot be evaluated without an active user gesture.`, fn.name, isAgent ? { invalidFunctionCall: true } : void 0);
  }
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/v1_0/functions/system_functions.js
var IndexApi = {
  /** Name of the system function. */
  name: "@index",
  /** Declared return type for catalog type checking. */
  returnType: "number",
  /** Scope of callers permitted to invoke this function. */
  allowedCallers: "rendererOnly",
  /**
   * Zod schema validating function arguments.
   *
   * `offset` is a DynamicNumber, so a payload may bind it to a path or a
   * nested call. Once resolved, the value is coerced to a number.
   */
  schema: external_exports.object({
    "offset": external_exports.union([DataBindingSchema, FunctionCallSchema, external_exports.coerce.number()]).optional()
  })
};
var IndexImplementation = createFunctionImplementation(IndexApi, (args, context) => {
  const offset = typeof args.offset === "number" && Number.isFinite(args.offset) ? args.offset : 0;
  const index = resolveContextIndex(context);
  if (index === void 0 || !Number.isFinite(index)) {
    throw new A2uiValidationError("@index function can only be evaluated inside a collection template iteration scope.");
  }
  return index + offset;
});
var SYSTEM_FUNCTIONS = [IndexImplementation];

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/common/events.js
var EventEmitter = class {
  constructor() {
    this.listeners = /* @__PURE__ */ new Set();
  }
  /**
   * Subscribes to the event.
   *
   * @param listener The listener function to call when the event is emitted.
   * @return A subscription object that can be used to unsubscribe.
   */
  subscribe(listener) {
    this.listeners.add(listener);
    return {
      unsubscribe: () => this.listeners.delete(listener)
    };
  }
  /**
   * Emits an event to all subscribers.
   *
   * @param data The data to pass to subscribers.
   */
  async emit(data) {
    for (const listener of this.listeners) {
      try {
        const res = listener(data);
        if (res && typeof res.then === "function") {
          await res;
        }
      } catch (e) {
        console.error("EventEmitter error:", e);
      }
    }
  }
  /**
   * Removes all registered listeners and disposes the emitter.
   */
  dispose() {
    this.listeners.clear();
  }
};

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/validation/integrity-checker.js
var MAX_GLOBAL_DEPTH = 50;
var RELAXED_PATH_PATTERN = /^(?:(?:\/(?:[^~/]|~[01])*)*|(?:[^~/]|~[01])+(?:\/(?:[^~/]|~[01])*)*)$/;
function* extractPointers(val, currentPath, nestedKeys, inArray = false) {
  if (typeof val === "string") {
    yield [val, currentPath];
  } else if (Array.isArray(val)) {
    for (let idx = 0; idx < val.length; idx++) {
      const item = val[idx];
      const subPath = `${currentPath}[${idx}]`;
      yield* extractPointers(item, subPath, nestedKeys, true);
    }
  } else if (typeof val === "object" && val !== null) {
    const obj = val;
    const isTemplate = Object.hasOwn(obj, "componentId") && typeof obj["componentId"] === "string" && (Object.hasOwn(obj, "path") || Object.hasOwn(obj, "dataBinding"));
    const isV08ListWrapper = !inArray && (Array.isArray(obj["explicitList"]) || typeof obj["template"] === "object" && obj["template"] !== null);
    if ((nestedKeys == null ? void 0 : nestedKeys.size) && (inArray || !isTemplate && !isV08ListWrapper || Array.from(nestedKeys).some((subKey) => Object.hasOwn(obj, subKey)))) {
      for (const subKey of nestedKeys) {
        if (Object.hasOwn(obj, subKey)) {
          yield* extractPointers(obj[subKey], `${currentPath}.${subKey}`);
        }
      }
    } else if (isTemplate) {
      yield [obj["componentId"], `${currentPath}.componentId`];
    } else if (Object.hasOwn(obj, "path") || Object.hasOwn(obj, "@path") || Object.hasOwn(obj, "call") || Object.hasOwn(obj, "@call")) {
      return;
    } else {
      for (const [subKey, subVal] of Object.entries(obj)) {
        yield* extractPointers(subVal, `${currentPath}.${subKey}`);
      }
    }
  }
}
function getOrCreateRefMap(catalog) {
  return catalog.componentRefMap;
}
function* getComponentReferences(component, catalogOrRefMap) {
  if (!component || typeof component !== "object") {
    return;
  }
  const refFieldsMap = catalogOrRefMap instanceof Catalog ? getOrCreateRefMap(catalogOrRefMap) : catalogOrRefMap;
  const compVal = component.component;
  let compType = "";
  let props = component;
  if (typeof compVal === "string") {
    compType = compVal;
  } else if (typeof compVal === "object" && compVal !== null) {
    const compObj = compVal;
    compType = Object.keys(compObj)[0] ?? "";
    props = compObj[compType] ?? {};
  }
  if (!compType || typeof props !== "object" || props === null) {
    return;
  }
  const childRefs = refFieldsMap[compType];
  const singleRefs = childRefs ? childRefs.singleRefs : /* @__PURE__ */ new Set();
  const listRefs = childRefs ? childRefs.listRefs : /* @__PURE__ */ new Set();
  const nestedRefs = childRefs == null ? void 0 : childRefs.nestedRefs;
  for (const [key, value] of Object.entries(props)) {
    if (singleRefs.has(key) || listRefs.has(key)) {
      yield* extractPointers(value, key, nestedRefs == null ? void 0 : nestedRefs[key]);
    }
  }
}
var STRICT_VALIDATION = Object.freeze({
  allowOrphanComponents: false,
  allowDanglingReferences: false,
  allowMissingRoot: false,
  allowUnknownElements: false
});
var RELAXED_VALIDATION = Object.freeze({
  allowOrphanComponents: true,
  allowDanglingReferences: true,
  allowMissingRoot: true,
  allowUnknownElements: true
});
function traverseRecursionAndPaths(item, globalDepth) {
  if (globalDepth > MAX_GLOBAL_DEPTH) {
    throw new A2uiRecursionError(`Global recursion limit exceeded: Depth > ${MAX_GLOBAL_DEPTH}`);
  }
  if (Array.isArray(item)) {
    for (const x of item) {
      traverseRecursionAndPaths(x, globalDepth + 1);
    }
    return;
  }
  if (typeof item === "object" && item !== null) {
    const obj = item;
    for (const path of [obj.path, obj["@path"]]) {
      if (typeof path === "string" && !RELAXED_PATH_PATTERN.test(path)) {
        throw new A2uiValidationError(`Invalid path syntax: '${path}'`);
      }
    }
    for (const v of Object.values(obj)) {
      traverseRecursionAndPaths(v, globalDepth + 1);
    }
  }
}
function validateRecursionAndPaths(data, startDepth = 0) {
  if (!Number.isInteger(startDepth) || startDepth < 0) {
    throw new RangeError(`startDepth must be a non-negative integer, got ${startDepth}`);
  }
  traverseRecursionAndPaths(data, startDepth);
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/state/surface-components-model.js
var SurfaceComponentsModel = class {
  /**
   * Initializes a new `SurfaceComponentsModel` instance.
   *
   * @param catalogOrRefMap Optional Catalog or precomputed ComponentRefMap used for schema-driven child reference extraction.
   */
  constructor(catalogOrRefMap) {
    this.components = /* @__PURE__ */ new Map();
    this._onCreated = new EventEmitter();
    this._onDeleted = new EventEmitter();
    this.onCreated = this._onCreated;
    this.onDeleted = this._onDeleted;
    if (catalogOrRefMap) {
      this.setCatalog(catalogOrRefMap);
    }
  }
  /**
   * Associates a catalog or reference map with this model for schema-driven child detection.
   *
   * @param catalogOrRefMap Catalog instance or ComponentRefMap.
   */
  setCatalog(catalogOrRefMap) {
    this.refMap = catalogOrRefMap instanceof Catalog ? catalogOrRefMap.componentRefMap : catalogOrRefMap;
  }
  /**
   * Retrieves a component by its ID.
   *
   * @param id The ID of the component to retrieve.
   * @return The component model, or undefined if not found.
   */
  get(id) {
    return this.components.get(id);
  }
  /**
   * Returns a copy of the internal component map.
   *
   * @return Map of component models keyed by component ID.
   */
  getAll() {
    return new Map(this.components);
  }
  /**
   * Checks whether a component with the specified ID exists in the model.
   *
   * @param id Component identifier to check.
   * @return Whether the component exists in the model.
   */
  has(id) {
    return this.components.has(id);
  }
  /**
   * Returns an iterator over the component ID and model entries.
   */
  get entries() {
    return this.components.entries();
  }
  /**
   * Returns an iterator over all component IDs in the model.
   */
  get keys() {
    return this.components.keys();
  }
  /**
   * Returns an iterator over all component models in the model.
   */
  get values() {
    return this.components.values();
  }
  /**
   * Total number of components in the model.
   */
  get size() {
    return this.components.size;
  }
  /**
   * Returns a readonly map of all active components in the model.
   */
  get componentsMap() {
    return this.components;
  }
  /**
   * Adds a component to the model.
   * Throws an error if a component with the same ID already exists.
   *
   * @param component The component to add.
   */
  addComponent(component) {
    if (this.components.has(component.id)) {
      throw new A2uiStateError(`Component with id '${component.id}' already exists.`);
    }
    this.components.set(component.id, component);
    this._onCreated.emit(component);
  }
  /**
   * Adds a component to the model at a position in its order.
   *
   * The model holds its components in the order they were added, and iteration, topology
   * checks and their error messages follow it. This puts the component where `index` says
   * instead of last, as when an undo restores a component that an update replaced: the
   * replacement went last, the restored component goes back where it was. Inserting before
   * the last position rebuilds the order, so it takes time in proportion to the components
   * the model holds. Like `addComponent`, it fires `onCreated`.
   *
   * @param index How many components come before it. An index at or past the end adds it
   *     last.
   * @param component The component to add.
   * @throws {A2uiStateError} If a component with the same ID already exists.
   */
  insertComponent(index, component) {
    if (this.components.has(component.id)) {
      throw new A2uiStateError(`Component with id '${component.id}' already exists.`);
    }
    if (index < this.components.size) {
      const after = [...this.components].slice(Math.max(0, index));
      for (const [id] of after)
        this.components.delete(id);
      this.components.set(component.id, component);
      for (const [id, existing] of after)
        this.components.set(id, existing);
    } else {
      this.components.set(component.id, component);
    }
    this._onCreated.emit(component);
  }
  /**
   * Removes a component from the model by its ID.
   * Disposes of the component upon removal.
   *
   * @param id The ID of the component to remove.
   */
  removeComponent(id) {
    const component = this.components.get(id);
    if (component) {
      this.components.delete(id);
      component.dispose();
      this._onDeleted.emit(id);
    }
  }
  /**
   * Extracts child component references for a given component identifier.
   *
   * @param componentId The ID of the component whose children should be resolved.
   * @return Array of tuples containing `[referencedId, propertyPath]`.
   */
  getChildReferences(componentId2) {
    const comp = this.components.get(componentId2);
    if (!comp)
      return [];
    const refMap = comp.catalog.components.size ? comp.catalog.componentRefMap : this.refMap ?? comp.catalog.componentRefMap;
    return Array.from(getComponentReferences(comp.componentTree, refMap));
  }
  /**
   * Returns array of referenced child component IDs for a given component identifier.
   *
   * @param componentId The ID of the component whose child IDs should be retrieved.
   * @return Array of unique child component IDs.
   */
  getChildIds(componentId2) {
    return this.getChildReferences(componentId2).map(([refId]) => refId);
  }
  /**
   * Detects self-references, circular dependencies, and exceeds depth limits via DFS.
   *
   * @param options Configuration specifying root node, max depth, or allowing missing root.
   * @return Set of visited component identifiers.
   * @throws {A2uiRecursionError} When self-reference, cycle, or max depth limit is exceeded.
   */
  detectCycles(options = {}) {
    const rootId = options.rootId ?? "root";
    const maxDepth = options.maxDepth ?? MAX_GLOBAL_DEPTH;
    const allowMissingRoot = options.allowMissingRoot ?? false;
    for (const comp of this.components.values()) {
      for (const [childId, fieldName] of this.getChildReferences(comp.id)) {
        if (childId === comp.id) {
          throw new A2uiRecursionError(`Circular reference detected: Component '${comp.id}' references itself in field '${fieldName}' (Self-reference detected)`);
        }
      }
    }
    const visited = /* @__PURE__ */ new Set();
    const recursionStack = /* @__PURE__ */ new Set();
    const dfs = (nodeId, depth) => {
      if (depth > maxDepth) {
        throw new A2uiRecursionError(`Global recursion limit exceeded: logical depth > ${maxDepth}`);
      }
      visited.add(nodeId);
      recursionStack.add(nodeId);
      const childIds = this.getChildIds(nodeId);
      for (const childId of childIds) {
        if (!this.components.has(childId)) {
          continue;
        }
        if (!visited.has(childId)) {
          dfs(childId, depth + 1);
        } else if (recursionStack.has(childId)) {
          throw new A2uiRecursionError(`Circular reference detected involving component '${childId}'`);
        }
      }
      recursionStack.delete(nodeId);
    };
    if (allowMissingRoot) {
      const sortedIds = Array.from(this.components.keys()).sort();
      for (const nodeId of sortedIds) {
        if (!visited.has(nodeId)) {
          dfs(nodeId, 0);
        }
      }
    } else {
      if (this.components.has(rootId)) {
        dfs(rootId, 0);
      }
    }
    return visited;
  }
  /**
   * Validates topology, completeness, and references across the component hierarchy.
   *
   * @param options Validation settings (allowMissingRoot, allowDanglingReferences, allowOrphanComponents).
   * @throws {A2uiIntegrityError} If missing root, dangling references, or orphan components exist.
   * @throws {A2uiRecursionError} If self-reference, cycle, or depth limit is detected.
   */
  validateTopology(options = {}) {
    if (this.components.size === 0)
      return;
    const rootId = options.rootId ?? "root";
    const allowMissingRoot = options.allowMissingRoot ?? false;
    const allowDanglingReferences = options.allowDanglingReferences ?? false;
    const allowOrphanComponents = options.allowOrphanComponents ?? false;
    if (!allowMissingRoot && !this.components.has(rootId)) {
      throw new A2uiIntegrityError(`Missing root component: No component has id='${rootId}'`);
    }
    if (!allowDanglingReferences) {
      for (const comp of this.components.values()) {
        for (const [childId, fieldName] of this.getChildReferences(comp.id)) {
          if (!this.components.has(childId)) {
            throw new A2uiIntegrityError(`Component '${comp.id}' references non-existent component '${childId}' in field '${fieldName}' (Dangling reference '${childId}' in component '${comp.id}')`);
          }
        }
      }
    }
    const visited = this.detectCycles({ rootId, allowMissingRoot, maxDepth: options.maxDepth });
    if (!allowOrphanComponents && !allowMissingRoot) {
      if (visited.size < this.components.size) {
        const orphans = Array.from(this.components.keys()).filter((id) => !visited.has(id)).sort();
        if (orphans.length > 0) {
          throw new A2uiIntegrityError(`Component '${orphans[0]}' is not reachable from '${rootId}' (Orphaned component '${orphans[0]}' is not reachable from root)`);
        }
      }
    }
  }
  /**
   * Performs non-throwing validation of references and topology across the component graph.
   * Returns an array containing the first validation error encountered, or an empty array if valid.
   *
   * @param options Validation options.
   * @return Array of validation error objects.
   */
  validateReferences(options = {}) {
    const errors = [];
    try {
      this.validateTopology(options);
    } catch (err) {
      if (err instanceof A2uiValidationError) {
        errors.push(err);
      } else if (err instanceof Error) {
        errors.push(new A2uiValidationError(err.message));
      }
    }
    return errors;
  }
  /**
   * Disposes the model, clearing all components and update event emitters.
   */
  dispose() {
    const deletedIds = Array.from(this.components.keys());
    for (const component of this.components.values()) {
      component.dispose();
    }
    this.components.clear();
    for (const id of deletedIds) {
      this._onDeleted.emit(id);
    }
    this._onCreated.dispose();
    this._onDeleted.dispose();
  }
};

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/state/surface-model.js
function canonicalProtocolVersion(version) {
  if (!version)
    return void 0;
  const canonical = toCanonicalVersion(version);
  if (!canonical)
    return version;
  return isAtLeastVersion(canonical, "1.0") ? canonical : `v${canonical}`;
}
var SurfaceModel = class {
  /**
   * Sends calls to functions the renderer does not implement to the agent.
   *
   * When set, a v1.0 catalog's invoker routes a call whose function has no
   * local implementation in that catalog (undeclared, or declared
   * schema-only) here instead of failing, as the v1.0 fallback routing
   * defines. When unset, such a call fails with an `EXPRESSION_ERROR`.
   *
   * Setting a different caller, or clearing it, drops the shared in-flight
   * calls and the cached answers of the previous one.
   */
  get agentFunctionCaller() {
    return this._agentFunctionCaller;
  }
  set agentFunctionCaller(caller) {
    if (caller === this._agentFunctionCaller)
      return;
    this._agentFunctionCaller = caller;
    this.inFlightAgentCalls.clear();
    this.settledAgentCalls.clear();
  }
  /**
   * The most settled agent function answers this surface caches (256 by
   * default). When the cache is full, the oldest answer is evicted first.
   * Lowering it evicts the oldest answers beyond the new bound.
   *
   * @throws {RangeError} On set, if the value isn't a positive integer.
   */
  get maxAgentCallCacheEntries() {
    return this._maxAgentCallCacheEntries;
  }
  set maxAgentCallCacheEntries(value) {
    assertMaxAgentCallCacheEntries(value);
    this._maxAgentCallCacheEntries = value;
    while (this.settledAgentCalls.size > value) {
      this.evictOldestAgentCall();
    }
  }
  evictOldestAgentCall() {
    const oldestKey = this.settledAgentCalls.keys().next().value;
    if (oldestKey !== void 0) {
      this.settledAgentCalls.delete(oldestKey);
    }
  }
  /**
   * Whether this surface has been disposed.
   */
  get disposed() {
    return this.isDisposed;
  }
  constructor(id, defaultCatalog, availableCatalogsOrTheme = /* @__PURE__ */ new Map(), themeOrSendDataModel = {}, sendDataModelOrDataModel = false, dataModel, rootId = "root", metadata, protocolVersion, maxAgentCallCacheEntries) {
    this.id = id;
    this.defaultCatalog = defaultCatalog;
    this.rootId = rootId;
    this._onAction = new EventEmitter();
    this._onError = new EventEmitter();
    this._onWarning = new EventEmitter();
    this._onMetadataChanged = new EventEmitter();
    this.onAction = this._onAction;
    this.onError = this._onError;
    this.onWarning = this._onWarning;
    this.onMetadataChanged = this._onMetadataChanged;
    this.inFlightAgentCalls = /* @__PURE__ */ new Map();
    this.settledAgentCalls = /* @__PURE__ */ new Map();
    this._maxAgentCallCacheEntries = DEFAULT_MAX_AGENT_CALL_CACHE_ENTRIES;
    this.isDisposed = false;
    if (maxAgentCallCacheEntries !== void 0) {
      assertMaxAgentCallCacheEntries(maxAgentCallCacheEntries);
      this._maxAgentCallCacheEntries = maxAgentCallCacheEntries;
    }
    this._metadataSignal = signal(cloneMetadata(metadata));
    this.metadataSignal = computed(() => getValue(this._metadataSignal));
    this.protocolVersion = canonicalProtocolVersion(protocolVersion ?? (defaultCatalog == null ? void 0 : defaultCatalog.protocolVersion));
    let availableCatalogs;
    let theme = {};
    let sendDataModel = false;
    if (availableCatalogsOrTheme !== void 0 && availableCatalogsOrTheme !== null && !(availableCatalogsOrTheme instanceof Map)) {
      if (typeof availableCatalogsOrTheme === "object" && !Array.isArray(availableCatalogsOrTheme)) {
        theme = availableCatalogsOrTheme;
        sendDataModel = themeOrSendDataModel === true;
        dataModel = sendDataModelOrDataModel instanceof DataModel ? sendDataModelOrDataModel : void 0;
        availableCatalogs = void 0;
      } else {
        throw new TypeError("availableCatalogs must be a Map, or undefined/null. Note that availableCatalogs is now the 3rd argument to SurfaceModel and theme is the 4th argument.");
      }
    } else {
      availableCatalogs = availableCatalogsOrTheme;
      theme = themeOrSendDataModel ?? {};
      sendDataModel = Boolean(sendDataModelOrDataModel);
    }
    this.theme = theme;
    this.sendDataModel = sendDataModel;
    const catalogs = new Map(availableCatalogs ?? []);
    if ((defaultCatalog == null ? void 0 : defaultCatalog.id) && !catalogs.has(defaultCatalog.id)) {
      catalogs.set(defaultCatalog.id, defaultCatalog);
    }
    this.availableCatalogs = catalogs;
    this.dataModel = dataModel ?? new DataModel({});
    this.componentsModel = new SurfaceComponentsModel(defaultCatalog);
  }
  /**
   * The surface's default catalog.
   *
   * @deprecated Use {@link defaultCatalog}. Renamed for symmetry with the other
   *   SDKs now that a surface can carry more than one catalog. This alias will
   *   be removed in a future release. Typed as always present because every
   *   pre-1.0 surface has a default catalog.
   */
  get catalog() {
    return this.defaultCatalog;
  }
  /**
   * Resolves the catalog that an item on this surface uses.
   *
   * An item that names a catalog uses that entry of {@link availableCatalogs};
   * one that names none uses the {@link defaultCatalog}. Both the message
   * processor, when validating a payload, and `DataContext`, when running a
   * function call, resolve catalogs through this method.
   *
   * @param catalogId Catalog the item names, or `undefined` when it names none.
   * @param subject Description of the item for error messages, such as
   *   `Function call 'formatDate'`.
   * @return The catalog the item resolves to.
   * @throws {A2uiCatalogError} If the named catalog is not available on this
   *   surface, or if the item names none and the surface has no default
   *   catalog.
   */
  resolveCatalog(catalogId, subject = "Item") {
    return resolveSurfaceCatalog(this, catalogId, subject);
  }
  /**
   * Sends a function call to the agent through {@link agentFunctionCaller}.
   *
   * For reactive bindings, a settled answer for the same catalog, function and
   * canonical arguments is returned from the surface cache, and a call
   * identical to one still awaiting its response shares that response instead
   * of sending another message, so re-evaluating a binding or flipping a bound
   * argument back does not repeat the request. Each caller receives its own
   * copy of a shared or cached answer. Failed calls are evicted on failure,
   * and imperative action calls (`bypassCache`) always execute fresh.
   *
   * Arguments that JSON cannot represent (such as `NaN`, a `Date` or an
   * `undefined` array element) fail the call locally; an `undefined` object
   * property is omitted.
   *
   * @param call The call to send, naming the catalog it resolved to.
   * @param options Optional settings: an `abortSignal`, and `bypassCache` for
   *   imperative action calls.
   * @return A promise resolving to the agent's result.
   * @throws {A2uiRpcError} Through the returned promise, with code
   *   `CANCELLED`, if the surface is disposed, or is disposed or given another
   *   caller before the call is sent.
   * @throws {A2uiExpressionError} Through the returned promise, if no
   *   {@link agentFunctionCaller} is set or the arguments are not valid JSON.
   */
  callAgentFunction(call, options) {
    const abortSignal = options == null ? void 0 : options.abortSignal;
    if (this.isDisposed) {
      return Promise.reject(new A2uiRpcError(`Surface '${this.id}' has been disposed.`, RpcErrorCode.CANCELLED));
    }
    const caller = this.agentFunctionCaller;
    if (!caller) {
      return Promise.reject(new A2uiExpressionError(`Function '${call["@call"]}' is not implemented locally and surface '${this.id}' cannot call the agent.`, call["@call"]));
    }
    if (abortSignal == null ? void 0 : abortSignal.aborted) {
      return Promise.resolve(void 0);
    }
    let args;
    try {
      args = toJsonValue(call.args ?? {});
    } catch (e) {
      return Promise.reject(new A2uiExpressionError(`Arguments of function '${call["@call"]}' are not valid JSON: ${e.message}.`, call["@call"]));
    }
    call = { ...call, args };
    const bypassCache = Boolean(options == null ? void 0 : options.bypassCache);
    const key = bypassCache ? void 0 : canonicalJsonKey([call.catalogId, call["@call"], args]);
    if (key !== void 0) {
      const settled = this.settledAgentCalls.get(key);
      if (settled !== void 0) {
        return Promise.resolve(cloneAnswer(settled.value));
      }
      const inFlight = this.inFlightAgentCalls.get(key);
      if (inFlight) {
        if (abortSignal) {
          inFlight.signals.add(abortSignal);
        } else {
          inFlight.hasUnabortedCaller = true;
        }
        return inFlight.promise.then(cloneAnswer);
      }
    }
    const entry = {
      promise: void 0,
      signals: new Set(abortSignal ? [abortSignal] : []),
      hasUnabortedCaller: !abortSignal
    };
    const release = () => {
      if (key !== void 0 && this.inFlightAgentCalls.get(key) === entry) {
        this.inFlightAgentCalls.delete(key);
      }
    };
    const pending = Promise.resolve().then(() => {
      if (this.isDisposed || this._agentFunctionCaller !== caller) {
        release();
        throw new A2uiRpcError(`Pending calls for surface '${this.id}' were cancelled.`, RpcErrorCode.CANCELLED);
      }
      if (!entry.hasUnabortedCaller && Array.from(entry.signals).every((s) => s.aborted)) {
        release();
        return void 0;
      }
      return caller(call).then((val) => {
        release();
        if (key !== void 0 && !this.isDisposed && this._agentFunctionCaller === caller) {
          this.settledAgentCalls.delete(key);
          while (this.settledAgentCalls.size >= this._maxAgentCallCacheEntries) {
            this.evictOldestAgentCall();
          }
          this.settledAgentCalls.set(key, { value: cloneAnswer(val) });
        }
        return val;
      }, (err) => {
        release();
        throw err;
      });
    });
    entry.promise = pending;
    if (key !== void 0) {
      this.inFlightAgentCalls.set(key, entry);
      pending.then(release, release);
    }
    return pending;
  }
  /**
   * Synchronous snapshot of the surface's metadata envelope.
   */
  get metadata() {
    return peekValue(this._metadataSignal);
  }
  /**
   * Replaces the surface's metadata envelope, validating UAX #31 extension
   * keys and emitting changes when structurally modified.
   */
  set metadata(metadata) {
    const next = cloneMetadata(metadata);
    if (metadataEquals(peekValue(this._metadataSignal), next)) {
      return;
    }
    setValue(this._metadataSignal, next);
    void this._onMetadataChanged.emit(next);
  }
  /**
   * Convenience view of `metadata.extensions`.
   */
  get extensions() {
    var _a2;
    return (_a2 = peekValue(this._metadataSignal)) == null ? void 0 : _a2.extensions;
  }
  /**
   * Sets a single extension entry on the surface metadata.
   *
   * Passing `undefined` removes the extension key. Passing `null` stores
   * `null` as an explicit JSON value.
   *
   * @param key Extension identifier (must satisfy UAX #31).
   * @param value Extension payload value.
   */
  setExtension(key, value) {
    if (value === void 0) {
      this.removeExtension(key);
      return;
    }
    const current = peekValue(this._metadataSignal);
    const nextExtensions = {
      ...(current == null ? void 0 : current.extensions) ?? {},
      [key]: value
    };
    this.metadata = {
      ...current ?? {},
      extensions: nextExtensions
    };
  }
  /**
   * Removes an extension entry by key, clearing `metadata` to `undefined` when
   * no metadata entries remain.
   *
   * @param key Extension identifier to remove.
   */
  removeExtension(key) {
    const current = peekValue(this._metadataSignal);
    const currentExtensions = current == null ? void 0 : current.extensions;
    if (!currentExtensions || !(key in currentExtensions)) {
      return;
    }
    const nextExtensions = { ...currentExtensions };
    delete nextExtensions[key];
    const rest = { ...current };
    delete rest.extensions;
    if (Object.keys(nextExtensions).length > 0) {
      this.metadata = { ...rest, extensions: nextExtensions };
    } else if (Object.keys(rest).length > 0) {
      this.metadata = rest;
    } else {
      this.metadata = void 0;
    }
  }
  /**
   * Dispatches an action from this surface to registered listeners.
   *
   * Resolves event action payload details, propagates any explicit `catalogId`
   * and `metadata`, and emits an `ActionPayload` via `onAction`. Local function
   * actions (`functionCall`) are executed locally and are not emitted as agent actions.
   *
   * `payload` may be pending, as the result of `DataContext.resolveAction` is
   * for an event action that waits on asynchronous calls, and its `context`
   * and `userMessage` may hold pending values; all are awaited before the
   * action is emitted. If any of them fails, nothing is emitted: a failure
   * that was already reported, or a cancelled agent call, is not reported
   * again, and any other rejection is reported as an `INVALID_ACTION`.
   *
   * A `userMessage` that is not a non-empty string is left out of the emitted
   * action, whether it was given directly or settled from a pending value.
   * `DataContext.resolveAction` is what reports an `INVALID_ACTION` for an
   * expression that does not resolve to a string.
   *
   * @param payload Action payload (name and context) to dispatch.
   * @param sourceComponentId Identifier of the component that triggered the action.
   * @param metadata Optional metadata envelope to attach to the outbound action.
   * @return A promise that resolves once all registered listeners have processed the action.
   */
  async dispatchAction(payload, sourceComponentId, metadata) {
    try {
      if (isThenable(payload)) {
        payload = await payload;
      }
    } catch (e) {
      await this.reportUnresolvedAction(e);
      return;
    }
    if (!payload || typeof payload !== "object") {
      return;
    }
    const eventPayload = extractActionTarget(payload);
    if (!eventPayload) {
      return;
    }
    const name = eventPayload.name;
    if (!name || typeof name !== "string") {
      return;
    }
    let context = {};
    let resolvedUserMessage = void 0;
    try {
      const settledContext = settleDeep(eventPayload.context);
      const rawContext = isThenable(settledContext) ? await settledContext : settledContext;
      if (findFailedArgument(rawContext)) {
        return;
      }
      if (rawContext && typeof rawContext === "object" && !Array.isArray(rawContext)) {
        context = rawContext;
      }
      if (eventPayload.userMessage !== void 0) {
        const settledMsg = settleDeep(eventPayload.userMessage);
        resolvedUserMessage = isThenable(settledMsg) ? await settledMsg : settledMsg;
        if (findFailedArgument(resolvedUserMessage)) {
          return;
        }
      }
    } catch (e) {
      await this.reportUnresolvedAction(e);
      return;
    }
    const actionToDispatch = {
      name,
      surfaceId: this.id,
      sourceComponentId,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      context
    };
    const catalogId = eventPayload.catalogId ?? payload.catalogId;
    if (typeof catalogId === "string" && catalogId) {
      actionToDispatch.catalogId = catalogId;
    }
    if (typeof resolvedUserMessage === "string" && resolvedUserMessage.length > 0) {
      actionToDispatch.userMessage = resolvedUserMessage;
    }
    const payloadMetadata = eventPayload.metadata ?? payload.metadata;
    const mergedMetadata = mergeActionMetadata(payloadMetadata, metadata);
    if (mergedMetadata !== void 0) {
      actionToDispatch.metadata = mergedMetadata;
    }
    await this._onAction.emit(actionToDispatch);
  }
  /**
   * Reports a pending action value that rejected, unless the rejection is the
   * cancellation of an agent call.
   */
  async reportUnresolvedAction(e) {
    if (isCancellation2(e))
      return;
    await this.dispatchError({
      code: "INVALID_ACTION",
      surfaceId: this.id,
      message: `Action could not be resolved: ${(e == null ? void 0 : e.message) ?? String(e)}`
    });
  }
  /**
   * Dispatches an error from this surface to registered listeners.
   *
   * @param error Error payload to dispatch, conforming to the renderer-to-agent schema.
   * @return A promise that resolves once all registered listeners have processed the error.
   */
  async dispatchError(error) {
    await this._onError.emit({
      ...error,
      ...error.functionCallId !== void 0 ? {} : { surfaceId: this.id }
    });
  }
  /**
   * Dispatches a non-fatal warning from this surface to registered listeners.
   *
   * @param warning The warning payload to dispatch.
   * @return Promise that resolves once listeners have handled the warning.
   */
  async dispatchWarning(warning) {
    await this._onWarning.emit({
      ...warning,
      surfaceId: this.id
    });
  }
  /**
   * Disposes the surface, data model, components, and event emitters.
   */
  dispose() {
    this.isDisposed = true;
    this._agentFunctionCaller = void 0;
    this.inFlightAgentCalls.clear();
    this.settledAgentCalls.clear();
    this.dataModel.dispose();
    this.componentsModel.dispose();
    this._onAction.dispose();
    this._onError.dispose();
    this._onWarning.dispose();
    this._onMetadataChanged.dispose();
  }
};
var DEFAULT_MAX_AGENT_CALL_CACHE_ENTRIES = 256;
function assertMaxAgentCallCacheEntries(value) {
  if (typeof value !== "number" || !Number.isInteger(value) || value < 1) {
    throw new RangeError("maxAgentCallCacheEntries must be a positive integer.");
  }
}
function cloneAnswer(value) {
  if (value === null || typeof value !== "object") {
    return value;
  }
  try {
    return structuredClone(value);
  } catch {
    return value;
  }
}
function isCancellation2(e) {
  return e instanceof A2uiRpcError && e.code === RpcErrorCode.CANCELLED;
}
function extractActionTarget(payload) {
  if ("event" in payload && payload.event && typeof payload.event === "object") {
    return payload.event;
  }
  if ("name" in payload && typeof payload.name === "string") {
    return payload;
  }
  return null;
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/state/surface-group-model.js
var SurfaceGroupModel = class {
  constructor() {
    this.surfaces = /* @__PURE__ */ new Map();
    this.surfaceUnsubscribers = /* @__PURE__ */ new Map();
    this.surfaceErrorUnsubscribers = /* @__PURE__ */ new Map();
    this._onSurfaceCreated = new EventEmitter();
    this._onSurfaceDeleted = new EventEmitter();
    this._onAction = new EventEmitter();
    this._onError = new EventEmitter();
    this.onSurfaceCreated = this._onSurfaceCreated;
    this.onSurfaceDeleted = this._onSurfaceDeleted;
    this.onAction = this._onAction;
    this.onError = this._onError;
  }
  /**
   * Emits a group-level error payload to all `onError` subscribers.
   *
   * @param error Structured error payload to emit.
   */
  emitError(error) {
    this._onError.emit(error);
  }
  /**
   * Adds a surface to the group.
   *
   * Ignores if a surface with the same ID already exists.
   *
   * @param surface The surface model to add.
   */
  addSurface(surface) {
    if (this.surfaces.has(surface.id)) {
      console.warn(`Surface ${surface.id} already exists. Ignoring.`);
      return;
    }
    this.surfaces.set(surface.id, surface);
    const sub = surface.onAction.subscribe((action) => this._onAction.emit(action));
    this.surfaceUnsubscribers.set(surface.id, sub);
    const errSub = surface.onError.subscribe((err) => {
      void this._onError.emit(err);
    });
    this.surfaceErrorUnsubscribers.set(surface.id, errSub);
    this._onSurfaceCreated.emit(surface);
  }
  /**
   * Removes a surface from the group by its ID.
   *
   * Disposes of the surface upon removal.
   *
   * @param id The ID of the surface to remove.
   */
  deleteSurface(id) {
    const surface = this.surfaces.get(id);
    if (surface) {
      const sub = this.surfaceUnsubscribers.get(id);
      if (sub) {
        sub.unsubscribe();
        this.surfaceUnsubscribers.delete(id);
      }
      const errSub = this.surfaceErrorUnsubscribers.get(id);
      if (errSub) {
        errSub.unsubscribe();
        this.surfaceErrorUnsubscribers.delete(id);
      }
      this.surfaces.delete(id);
      surface.dispose();
      this._onSurfaceDeleted.emit(id);
    }
  }
  /**
   * Retrieves a surface by its ID.
   *
   * @param id The ID of the surface to retrieve.
   * @return The surface model, or undefined if not found.
   */
  getSurface(id) {
    return this.surfaces.get(id);
  }
  /**
   * Readonly map of all active surfaces keyed by surface ID.
   */
  get surfacesMap() {
    return this.surfaces;
  }
  /**
   * Disposes the group and all contained surfaces.
   */
  dispose() {
    for (const id of Array.from(this.surfaces.keys())) {
      this.deleteSurface(id);
    }
    this._onSurfaceCreated.dispose();
    this._onSurfaceDeleted.dispose();
    this._onAction.dispose();
    this._onError.dispose();
  }
};

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/state/component-model.js
var ComponentModel = class {
  /**
   * Initializes a new `ComponentModel` instance.
   *
   * @param id The unique identifier for this component.
   * @param type The component type name.
   * @param initialProperties The initial properties for the component.
   * @param catalog The catalog that defines this component's type. Omitting
   *   it is deprecated and kept only for pre-1.0 callers; pass the catalog.
   * @param metadata Optional component-level metadata envelope.
   */
  constructor(id, type, initialProperties, catalog, metadata) {
    this.id = id;
    this.type = type;
    this._onUpdated = new EventEmitter();
    this._onMetadataChanged = new EventEmitter();
    this.onUpdated = this._onUpdated;
    this.onMetadataChanged = this._onMetadataChanged;
    this._properties = initialProperties;
    this.catalog = catalog;
    this._metadataSignal = signal(cloneMetadata(metadata));
  }
  /**
   * Internal metadata signal used by `NodeResolver` to derive `ComponentNode.metadata`.
   *
   * @internal
   */
  get metadataSignal() {
    return this._metadataSignal;
  }
  /**
   * Synchronous snapshot of the component's metadata envelope.
   */
  get metadata() {
    return peekValue(this._metadataSignal);
  }
  /**
   * Replaces the component's metadata envelope, validating UAX #31 extension
   * keys and emitting changes when structurally modified.
   */
  set metadata(metadata) {
    const next = cloneMetadata(metadata);
    if (metadataEquals(peekValue(this._metadataSignal), next)) {
      return;
    }
    setValue(this._metadataSignal, next);
    void this._onMetadataChanged.emit(next);
  }
  /**
   * Convenience view of `metadata.extensions`.
   */
  get extensions() {
    var _a2;
    return (_a2 = peekValue(this._metadataSignal)) == null ? void 0 : _a2.extensions;
  }
  /**
   * Sets a single extension entry on the component metadata.
   *
   * Passing `undefined` removes the extension key. Passing `null` stores
   * `null` as an explicit JSON value.
   *
   * @param key Extension identifier (must satisfy UAX #31).
   * @param value Extension payload value.
   */
  setExtension(key, value) {
    if (value === void 0) {
      this.removeExtension(key);
      return;
    }
    const current = peekValue(this._metadataSignal);
    const nextExtensions = {
      ...(current == null ? void 0 : current.extensions) ?? {},
      [key]: value
    };
    this.metadata = {
      ...current ?? {},
      extensions: nextExtensions
    };
  }
  /**
   * Removes an extension entry by key, clearing `metadata` to `undefined` when
   * no metadata entries remain.
   *
   * @param key Extension identifier to remove.
   */
  removeExtension(key) {
    const current = peekValue(this._metadataSignal);
    const currentExtensions = current == null ? void 0 : current.extensions;
    if (!currentExtensions || !(key in currentExtensions)) {
      return;
    }
    const nextExtensions = { ...currentExtensions };
    delete nextExtensions[key];
    const rest = { ...current };
    delete rest.extensions;
    if (Object.keys(nextExtensions).length > 0) {
      this.metadata = { ...rest, extensions: nextExtensions };
    } else if (Object.keys(rest).length > 0) {
      this.metadata = rest;
    } else {
      this.metadata = void 0;
    }
  }
  /**
   * Current properties of the component.
   */
  get properties() {
    return this._properties;
  }
  set properties(newProperties) {
    this._properties = newProperties;
    void this._onUpdated.emit(this);
  }
  /**
   * Atomically updates both properties and metadata before emitting update
   * notifications, ensuring synchronous listeners never observe torn state.
   *
   * @param newProperties Replacement component properties.
   * @param newMetadata Replacement component metadata envelope, or `undefined`.
   */
  applyUpdate(newProperties, newMetadata) {
    const nextMeta = cloneMetadata(newMetadata);
    const propsChanged = !jsonValueEquals(this._properties, newProperties);
    const metaChanged = !metadataEquals(peekValue(this._metadataSignal), nextMeta);
    if (propsChanged) {
      this._properties = newProperties;
    }
    if (metaChanged) {
      setValue(this._metadataSignal, nextMeta);
    }
    if (propsChanged) {
      void this._onUpdated.emit(this);
    }
    if (metaChanged) {
      void this._onMetadataChanged.emit(nextMeta);
    }
  }
  /**
   * Disposes the component model and its update event emitters.
   */
  dispose() {
    this._onUpdated.dispose();
    this._onMetadataChanged.dispose();
  }
  /**
   * Serialized JSON representation of the component definition.
   *
   * The component's envelope metadata, which only v1.0 components carry, is
   * always written as `@metadata`. A bare `metadata` key is left to the
   * component's own property of that name, so the tree reads back the same
   * way whether or not the schema declares one.
   */
  get componentTree() {
    const metadata = this.metadata;
    return {
      ...this._properties,
      id: this.id,
      component: this.type,
      ...metadata !== void 0 ? { "@metadata": metadata } : {}
    };
  }
};

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/processing/message-error-mapper.js
var ACTION_ENVELOPE_KEYS = [
  "createSurface",
  "updateComponents",
  "updateDataModel",
  "deleteSurface",
  "callRendererFunction",
  "agentFunctionResponse",
  "beginRendering",
  "surfaceUpdate",
  "dataModelUpdate"
];
function isPlainRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function extractEnvelopeErrorContext(rawMessage, fallbackVersion) {
  if (!isPlainRecord(rawMessage)) {
    return { version: fallbackVersion };
  }
  const version = typeof rawMessage["version"] === "string" ? rawMessage["version"] : fallbackVersion;
  const actionType = ACTION_ENVELOPE_KEYS.find((key) => Object.hasOwn(rawMessage, key));
  if (!actionType) {
    return { version };
  }
  const isCallRendererFunction = actionType === "callRendererFunction";
  const payload = rawMessage[actionType];
  if (!isPlainRecord(payload)) {
    return { actionType, isCallRendererFunction, version };
  }
  const surfaceId = typeof payload["surfaceId"] === "string" ? payload["surfaceId"] : void 0;
  const functionCallId = typeof payload["functionCallId"] === "string" ? payload["functionCallId"] : void 0;
  return {
    surfaceId,
    functionCallId,
    actionType,
    isCallRendererFunction,
    version
  };
}
function stripActionPrefix(segments) {
  if (segments.length > 0 && ACTION_ENVELOPE_KEYS.includes(segments[0])) {
    return segments.slice(1);
  }
  return segments;
}
function normalizeJsonPointer(rawPath) {
  if (!rawPath)
    return void 0;
  if (rawPath.startsWith("/")) {
    return rawPath;
  }
  const converted = rawPath.replace(/\[(\d+)\]/g, "/$1").replace(/\./g, "/").replace(/^\/+/, "");
  if (!converted)
    return "/";
  const segments = stripActionPrefix(converted.split("/").filter(Boolean));
  return segments.length > 0 ? `/${segments.join("/")}` : void 0;
}
function collectLeafZodIssues(issues, actionType) {
  const leaves = [];
  for (const issue of issues) {
    if (issue.code === external_exports.ZodIssueCode.invalid_union && "unionErrors" in issue) {
      const unionIssues = issue.unionErrors.flatMap((u) => u.issues);
      leaves.push(...collectLeafZodIssues(unionIssues, actionType));
    } else {
      leaves.push(issue);
    }
  }
  if (!actionType)
    return leaves;
  const matching = leaves.filter((i) => i.path[0] === actionType && i.path.length > 1);
  return matching.length > 0 ? matching : leaves;
}
function extractPathFromZodDetails(details, actionType) {
  let issues;
  if (details instanceof external_exports.ZodError) {
    issues = details.issues;
  } else if (Array.isArray(details) && details.length > 0) {
    const first2 = details[0];
    if (typeof (first2 == null ? void 0 : first2["path"]) === "string") {
      return normalizeJsonPointer(first2["path"]);
    }
    if (Array.isArray(first2 == null ? void 0 : first2["path"])) {
      issues = details;
    }
  }
  if (!issues || issues.length === 0)
    return void 0;
  const selected = collectLeafZodIssues(issues, actionType)[0];
  if (!selected)
    return void 0;
  const segments = selected.path.map((s) => String(s).replace(/~/g, "~0").replace(/\//g, "~1"));
  if (selected.code === external_exports.ZodIssueCode.unrecognized_keys && "keys" in selected && Array.isArray(selected.keys) && selected.keys.length > 0) {
    segments.push(String(selected.keys[0]).replace(/~/g, "~0").replace(/\//g, "~1"));
  }
  const stripped = stripActionPrefix(segments);
  return stripped.length > 0 ? `/${stripped.join("/")}` : void 0;
}
function normalizeOutputVersion(version) {
  if (version === "v0.8" || version === "0.8")
    return "v0.8";
  if (version === "v0.9.1" || version === "0.9.1")
    return "v0.9.1";
  if (version && isAtLeastVersion(version, "1.0"))
    return "1.0";
  return "v0.9";
}
function resolveErrorCode(err, isV1) {
  if (err instanceof A2uiRecursionError)
    return "RECURSION_LIMIT_EXCEEDED";
  if (err instanceof A2uiIntegrityError || err instanceof A2uiStateError) {
    return "INTEGRITY_ERROR";
  }
  if (err instanceof A2uiCatalogError)
    return "CATALOG_NOT_FOUND";
  if (err instanceof A2uiDataError)
    return "DATA_ERROR";
  if (err instanceof A2uiExpressionError)
    return "EXPRESSION_ERROR";
  if (err instanceof A2uiValidationError) {
    if (err.code === "UNALLOWED_PARENT" || err.code === "UNALLOWED_CHILD") {
      return isV1 ? err.code : "VALIDATION_FAILED";
    }
    return "VALIDATION_FAILED";
  }
  if (err instanceof A2uiError)
    return err.code || "INTERNAL_ERROR";
  return "INTERNAL_ERROR";
}
function mapErrorToRendererMessage(err, context = {}) {
  const version = normalizeOutputVersion(context.version);
  const isV1 = version === "1.0";
  const a2uiErr = err instanceof A2uiError ? err : void 0;
  const message = err instanceof Error ? err.message : String(err);
  const functionCallId = (a2uiErr == null ? void 0 : a2uiErr.functionCallId) ?? context.functionCallId;
  const isRpcError = err instanceof A2uiRpcError || isV1 && (context.isCallRendererFunction || context.actionType === "callRendererFunction" || functionCallId !== void 0);
  if (isRpcError) {
    const rpcCode = err instanceof A2uiRpcError ? err.code : "INVALID_FUNCTION_CALL";
    if (functionCallId !== void 0) {
      return {
        version,
        error: {
          code: rpcCode,
          functionCallId,
          message
        }
      };
    }
    const surfaceId2 = (a2uiErr == null ? void 0 : a2uiErr.surfaceId) ?? context.surfaceId ?? "";
    return {
      version,
      error: {
        code: rpcCode,
        surfaceId: surfaceId2,
        message
      }
    };
  }
  const code = resolveErrorCode(err, isV1);
  const surfaceId = (a2uiErr == null ? void 0 : a2uiErr.surfaceId) ?? context.surfaceId ?? "";
  const rawPath = (a2uiErr == null ? void 0 : a2uiErr.path) ?? (err instanceof A2uiValidationError ? extractPathFromZodDetails(err.details, context.actionType) : void 0);
  let path = normalizeJsonPointer(rawPath);
  if (path === void 0 && (code === "VALIDATION_FAILED" || code === "UNALLOWED_PARENT" || code === "UNALLOWED_CHILD")) {
    path = "/";
  }
  return {
    version,
    error: {
      code,
      surfaceId,
      ...path !== void 0 ? { path } : {},
      message
    }
  };
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/processing/format-zod-issue.js
function formatZodIssue(err) {
  var _a2;
  const path = err.path.join(".") || "root";
  switch (err.code) {
    case external_exports.ZodIssueCode.invalid_union: {
      const unionIssues = (_a2 = err.unionErrors) == null ? void 0 : _a2.flatMap((uErr) => uErr.issues);
      if (unionIssues && unionIssues.length > 0) {
        return unionIssues.map(formatZodIssue).join("; ");
      }
      return `${path}: Invalid union`;
    }
    case external_exports.ZodIssueCode.unrecognized_keys: {
      const keysStr = err.keys.map((k) => `'${k}'`).join(", ");
      return `${path}: Unrecognized key(s) in object: ${keysStr}`;
    }
    case external_exports.ZodIssueCode.invalid_enum_value: {
      const issue = err;
      const optionsStr = issue.options.map((o) => String(o)).join(" | ");
      return `${path}: Invalid enum value. Expected ${optionsStr}, received '${String(issue.received)}'`;
    }
    case external_exports.ZodIssueCode.invalid_type: {
      const issue = err;
      return `${path}: Expected ${issue.expected}, received ${issue.received}`;
    }
    case external_exports.ZodIssueCode.custom:
      return `${path}: ${err.message}`;
    default:
      return err.message ? `${path}: ${err.message}` : `${path}: Validation error (${err.code})`;
  }
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/processing/adapters/base.js
var SUPPORTED_PROTOCOL_VERSIONS = /* @__PURE__ */ new Set([
  "0.8",
  "0.9",
  "0.9.1",
  "1.0"
]);
var DEFAULT_CATALOG_COMPATIBILITY = {
  "0.8": /* @__PURE__ */ new Set(["0.8"]),
  "0.9": /* @__PURE__ */ new Set(["0.9", "0.9.1"]),
  "0.9.1": /* @__PURE__ */ new Set(["0.9.1", "0.9"]),
  "1.0": /* @__PURE__ */ new Set(["1.0"])
};
function isCatalogVersionCompatible(catalogVersion, messageVersion, compatibilityMap = DEFAULT_CATALOG_COMPATIBILITY) {
  if (!catalogVersion || !messageVersion) {
    return false;
  }
  const catalogCanonical = toCanonicalVersion(catalogVersion);
  const messageCanonical = toCanonicalVersion(messageVersion);
  if (catalogCanonical && messageCanonical) {
    if (catalogCanonical === messageCanonical) {
      return true;
    }
    const compatible = compatibilityMap[messageCanonical];
    if (compatible && compatible.has(catalogCanonical)) {
      return true;
    }
    const catalogSemver = toSemVer(catalogVersion);
    const messageSemver = toSemVer(messageVersion);
    if (catalogSemver && messageSemver && catalogSemver.major >= 1 && catalogSemver.major === messageSemver.major) {
      return true;
    }
    return false;
  }
  if (typeof catalogVersion !== "string" || typeof messageVersion !== "string") {
    return false;
  }
  const normalizedCatalog = normalizeVersionString(catalogVersion);
  const normalizedMessage = normalizeVersionString(messageVersion);
  return normalizedCatalog.length > 0 && normalizedCatalog === normalizedMessage;
}
var globalKnownActionsProvider;
function registerKnownActionsProvider(provider) {
  globalKnownActionsProvider = provider;
}
function validateActionSurfaceIds(msgObj, actionKeys) {
  for (const key of actionKeys) {
    const actionVal = msgObj[key];
    if (actionVal && typeof actionVal === "object") {
      const actionObj = actionVal;
      if ("surfaceId" in actionObj && actionObj.surfaceId !== void 0 && typeof actionObj.surfaceId !== "string") {
        const msg = "surfaceId must be a string";
        throw new A2uiValidationError(msg, [{ path: `/${key}/surfaceId`, code: "type_mismatch", message: msg }], "VALIDATION_ERROR", { path: "/surfaceId" });
      }
    }
  }
}
function selectActionUnionError(error, actionKey, nativeActionKeys) {
  if (error.issues.length !== 1) {
    return error;
  }
  const rootIssue = error.issues[0];
  if (rootIssue.code !== external_exports.ZodIssueCode.invalid_union || rootIssue.path.length !== 0) {
    return error;
  }
  const matchingBranches = rootIssue.unionErrors.filter((branchErr) => !branchErr.issues.some((issue) => issue.code === external_exports.ZodIssueCode.unrecognized_keys && issue.path.length === 0 && issue.keys.includes(actionKey) || issue.code === external_exports.ZodIssueCode.invalid_type && issue.path.length === 1 && issue.path[0] !== actionKey && nativeActionKeys.includes(String(issue.path[0])) && issue.received === "undefined"));
  return matchingBranches.length === 1 ? matchingBranches[0] : error;
}
var BaseVersionAdapter = class {
  /** Canonical catalog protocol versions compatible with this adapter. */
  get compatibleCatalogVersions() {
    const canonical = toCanonicalVersion(this.version);
    return canonical ? /* @__PURE__ */ new Set([canonical]) : /* @__PURE__ */ new Set();
  }
  /** Set of valid message action keys supported by this protocol version. */
  get validActions() {
    return new Set(this.getNativeActionKeys());
  }
  /** Checks if a catalog protocol version is compatible with this adapter. */
  isCatalogCompatible(catalogVersion) {
    if (!catalogVersion) {
      return false;
    }
    return isCatalogVersionCompatible(catalogVersion, this.version);
  }
  extractOperations(payload, options) {
    if (!payload || typeof payload !== "object")
      return [];
    if (Array.isArray(payload)) {
      return payload.flatMap((item) => this.extractOperations(item, options));
    }
    const msgObj = payload;
    if (Array.isArray(msgObj.messages)) {
      return this.extractOperations(msgObj.messages, options);
    }
    const nativeActionKeys = this.getNativeActionKeys();
    validateActionSurfaceIds(msgObj, nativeActionKeys);
    const presentNativeKeys = nativeActionKeys.filter((k) => Object.hasOwn(msgObj, k)).sort();
    if (presentNativeKeys.length > 1) {
      throw new A2uiValidationError(`Message contains multiple conflicting update actions: ${presentNativeKeys.join(", ")}.`);
    }
    if (presentNativeKeys.length === 0) {
      const allKnown = globalKnownActionsProvider ? globalKnownActionsProvider() : new Set(nativeActionKeys);
      const otherAction = Object.keys(msgObj).find((k) => allKnown.has(k) && !nativeActionKeys.includes(k));
      const sortedAllowed = nativeActionKeys.slice().sort().join(", ");
      if (otherAction) {
        const msg = `Invalid ${this.version} message: action '${otherAction}' is not supported in protocol version ${this.version}. Allowed actions: ${sortedAllowed}.`;
        throw new A2uiValidationError(msg, [{ path: "/version", code: "invalid_value", message: msg }], "VALIDATION_ERROR", { path: "/version" });
      }
      throw new A2uiValidationError(`Invalid ${this.version} message: message must contain exactly one update action: ${sortedAllowed}.`);
    }
    const preparedPayload = this.preparePayloadForValidation(msgObj, options);
    const parseResult = this.schema.safeParse(preparedPayload);
    if (!parseResult.success) {
      const scopedError = selectActionUnionError(parseResult.error, presentNativeKeys[0], nativeActionKeys);
      const formattedErrors = scopedError.errors.map(formatZodIssue).join("; ");
      const envCtx = extractEnvelopeErrorContext(msgObj, this.version);
      const preliminaryErr = new A2uiValidationError(`Invalid ${this.version} message: ${formattedErrors}`, scopedError, "VALIDATION_ERROR");
      const mapped = mapErrorToRendererMessage(preliminaryErr, envCtx);
      preliminaryErr.path = mapped.error.path;
      preliminaryErr.surfaceId = mapped.error.surfaceId || void 0;
      preliminaryErr.functionCallId = mapped.error.functionCallId;
      throw preliminaryErr;
    }
    return this.extractOperationsFromObject(preparedPayload);
  }
  /**
   * Normalizes the message object before running schema validation.
   *
   * Defaults to attaching `version` if not present.
   *
   * @param msgObj Raw message object.
   * @param _options Optional validation configuration options.
   * @return Normalized message payload for schema validation.
   */
  preparePayloadForValidation(msgObj, _options) {
    return "version" in msgObj ? msgObj : { version: this.version, ...msgObj };
  }
};

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/v1_0/schema/helpers.js
var TemplateChildListSchema = external_exports.object({
  "componentId": external_exports.lazy(() => ComponentIdSchema),
  "path": external_exports.string().describe("The path to the list of component property objects in the data model.")
}).strict().describe("REF:#/$defs/TemplateChildList|A template for generating a dynamic list of children from a data model list. The `componentId` is the component to use as a template.");
function componentId(options = {}) {
  if (options.description === void 0) {
    return ComponentIdSchema;
  }
  return ComponentIdSchema.describe(`REF:#/$defs/ComponentId|\${options.description}`);
}
function dynamicString(description) {
  return description ? DynamicStringSchema.describe(`REF:#/$defs/DynamicString|\${description}`) : DynamicStringSchema;
}
function dynamicNumber(description) {
  return description ? DynamicNumberSchema.describe(`REF:#/$defs/DynamicNumber|\${description}`) : DynamicNumberSchema;
}
function dynamicBoolean(description) {
  return description ? DynamicBooleanSchema.describe(`REF:#/$defs/DynamicBoolean|\${description}`) : DynamicBooleanSchema;
}
function dynamicValue(description) {
  return description ? DynamicValueSchema.describe(`REF:#/$defs/DynamicValue|\${description}`) : DynamicValueSchema;
}
function dynamicStringList(description) {
  return description ? DynamicStringListSchema.describe(`REF:#/$defs/DynamicStringList|\${description}`) : DynamicStringListSchema;
}
function childList(options = {}) {
  if (options.description === void 0) {
    return ChildListSchema;
  }
  return ChildListSchema.describe(`REF:#/$defs/ChildList|\${options.description}`);
}
var AnyComponentSchema2 = external_exports.lazy(() => ComponentCommonSchema.pick({ id: true }).extend({
  component: external_exports.string()
}).passthrough().refine((comp) => comp.component !== "Surface", {
  message: 'Component type cannot be "Surface". "Surface" is a top-level protocol container defined in createSurface, not a child component.'
}));
var ComponentsListSchema = external_exports.array(AnyComponentSchema2).min(1);
var RendererCapabilitiesSchema = external_exports.record(external_exports.string(), external_exports.any());

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/v1_0/schema/agent-to-renderer.js
var CreateSurfaceMessageSchema = external_exports.object({
  "version": external_exports.literal("1.0"),
  "createSurface": external_exports.object({
    "surfaceId": external_exports.string().describe("The unique identifier for the UI surface to be rendered. It must be globally unique for the renderer's lifetime."),
    "catalogId": external_exports.string().describe("A string that uniquely identifies the default catalog for this surface. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. 'mycompany.com:somecatalog'. Components that do not explicitly specify @catalogId and function calls that do not explicitly specify catalogId will use this surface-level default catalogId.").optional(),
    "sendDataModel": external_exports.boolean().describe("If true, the renderer will send the full data model of this surface in the metadata of every A2A message sent to the agent that created the surface. Defaults to false.").optional(),
    "components": ComponentsListSchema.optional(),
    "dataModel": external_exports.record(external_exports.string(), external_exports.any()).describe("The initial root data model object for the surface.").optional(),
    "metadata": external_exports.object({ "extensions": ExtensionsSchema.optional() }).strict().describe("Optional surface-level metadata.").optional()
  }).strict().describe("Signals the renderer to create a new surface and begin rendering it. Creating a surface implicitly instantiates the canonical 'Surface' container component ('common_types.json#/$defs/Surface') with 'child': 'root'. It is an error to try to create a surface with an existing ID without first deleting it; surfaceId MUST be globally unique for the renderer's lifetime. The component tree and initial data model may be provided inline via 'components' and 'dataModel', or sent later in 'updateComponents' and/or 'updateDataModel' messages for the same surfaceId.")
}).strict();
var UpdateComponentsMessageSchema = external_exports.object({
  "version": external_exports.literal("1.0"),
  "updateComponents": external_exports.object({
    "surfaceId": external_exports.string().describe("The unique identifier for the UI surface to be updated. It must be globally unique for the renderer's lifetime."),
    "components": ComponentsListSchema
  }).strict().describe("Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an 'id' of 'root' to serve as the root of the component tree. The createSurface message MUST have been previously sent for this surfaceId.")
}).strict();
var UpdateDataModelMessageSchema = external_exports.object({
  "version": external_exports.literal("1.0"),
  "updateDataModel": external_exports.object({
    "surfaceId": external_exports.string().describe("The unique identifier for the UI surface this data model update applies to. It must be globally unique for the renderer's lifetime."),
    "path": external_exports.string().describe("An optional path to a location within the data model (e.g., '/user/name'). If omitted, or set to '/', refers to the entire data model.").optional(),
    "value": external_exports.any().describe("The data to be updated in the data model. To delete the key/value at 'path', set 'value' explicitly to null.")
  }).strict().describe("Updates the data model for an existing surface. This message can be sent multiple times to update the data model. The createSurface message MUST have been previously sent for this surfaceId.")
}).strict();
var DeleteSurfaceMessageSchema = external_exports.object({
  "version": external_exports.literal("1.0"),
  "deleteSurface": external_exports.object({
    "surfaceId": external_exports.string().describe("The unique identifier for the UI surface to be deleted. It must be globally unique for the renderer's lifetime.")
  }).strict().describe("Signals the renderer to delete the surface identified by 'surfaceId'. The createSurface message MUST have been previously sent for this surfaceId.")
}).strict();
var CallRendererFunctionMessageSchema = external_exports.object({
  "version": external_exports.literal("1.0"),
  "callRendererFunction": external_exports.object({
    "surfaceId": external_exports.string().describe("Optional ID of the surface whose data model provides the evaluation context for this call. If omitted, the function executes in a surface-independent root context with an empty data model.").optional(),
    "functionCallId": CallIdSchema,
    "callFunction": external_exports.intersection(FunctionCallSchema, external_exports.object({ "catalogId": external_exports.string() }).passthrough())
  }).strict().describe("Signals the renderer to execute a function locally on behalf of the agent.")
}).strict();
var AgentFunctionResponseMessageSchema = external_exports.object({ "version": external_exports.literal("1.0"), "agentFunctionResponse": FunctionResponseSchema }).strict();
var AgentToRendererMessageSchema = external_exports.union([
  CreateSurfaceMessageSchema,
  UpdateComponentsMessageSchema,
  UpdateDataModelMessageSchema,
  DeleteSurfaceMessageSchema,
  CallRendererFunctionMessageSchema,
  AgentFunctionResponseMessageSchema
]);

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/v0_8/schema/common-types.js
var exactlyOneKey = (val, ctx) => {
  const keys = Object.keys(val).filter((k) => val[k] !== void 0);
  if (keys.length !== 1) {
    ctx.addIssue({
      code: external_exports.ZodIssueCode.custom,
      message: `Must define exactly one property, found ${keys.length} (${keys.join(", ")}).`
    });
  }
};
var StringValueSchema = external_exports.object({
  path: external_exports.string().optional(),
  literalString: external_exports.string().optional(),
  literal: external_exports.string().optional()
}).strict().superRefine(exactlyOneKey);
var DataValueMapItemSchema = external_exports.lazy(() => external_exports.object({
  key: external_exports.string(),
  valueString: external_exports.string().optional(),
  valueNumber: external_exports.number().optional(),
  valueBoolean: external_exports.boolean().optional(),
  valueMap: external_exports.array(DataValueMapItemSchema).optional()
}).strict().superRefine((val, ctx) => {
  let count = 0;
  if (val.valueString !== void 0)
    count++;
  if (val.valueNumber !== void 0)
    count++;
  if (val.valueBoolean !== void 0)
    count++;
  if (val.valueMap !== void 0)
    count++;
  if (count !== 1) {
    ctx.addIssue({
      code: external_exports.ZodIssueCode.custom,
      message: `Value map item must have exactly one value property (valueString, valueNumber, valueBoolean, valueMap), found ${count}.`
    });
  }
}));
function createDataValueSchema(options = {}) {
  const maxDepth = options.maxDepth ?? 5;
  return DataValueMapItemSchema.superRefine((val, ctx) => {
    const checkDepth = (v, currentDepth) => {
      if (currentDepth > maxDepth) {
        ctx.addIssue({
          code: external_exports.ZodIssueCode.custom,
          message: `valueMap recursion exceeded maximum depth of ${maxDepth}.`
        });
        return;
      }
      if (v.valueMap && Array.isArray(v.valueMap)) {
        for (const item of v.valueMap) {
          checkDepth(item, currentDepth + 1);
        }
      }
    };
    checkDepth(val, 1);
  });
}
var DataValueSchema = createDataValueSchema();
var NumberValueSchema = external_exports.object({
  path: external_exports.string().optional(),
  literalNumber: external_exports.number().optional(),
  literal: external_exports.number().optional()
}).strict().superRefine(exactlyOneKey);
var BooleanValueSchema = external_exports.object({
  path: external_exports.string().optional(),
  literalBoolean: external_exports.boolean().optional(),
  literal: external_exports.boolean().optional()
}).strict().superRefine(exactlyOneKey);
var ActionSchema4 = external_exports.object({
  name: external_exports.string().describe("A unique name identifying the action (e.g., 'submitForm')."),
  context: external_exports.array(external_exports.object({
    key: external_exports.string(),
    value: external_exports.object({
      path: external_exports.string().describe("A data binding reference to a location in the data model (e.g., '/user/name').").optional(),
      literalString: external_exports.string().describe("A fixed, hardcoded string value.").optional(),
      literalNumber: external_exports.number().optional(),
      literalBoolean: external_exports.boolean().optional()
    }).describe("The dynamic value. Define EXACTLY ONE of the nested properties.").strict().superRefine(exactlyOneKey)
  })).describe("A key-value map of data bindings to be resolved when the action is triggered.").optional()
});
var TextSchema = external_exports.object({
  text: StringValueSchema,
  usageHint: external_exports.enum(["h1", "h2", "h3", "h4", "h5", "caption", "body"]).optional()
});
var ImageSchema = external_exports.object({
  url: StringValueSchema,
  usageHint: external_exports.enum(["icon", "avatar", "smallFeature", "mediumFeature", "largeFeature", "header"]).optional(),
  fit: external_exports.enum(["contain", "cover", "fill", "none", "scale-down"]).optional(),
  altText: StringValueSchema.optional()
});
var IconSchema = external_exports.object({
  name: StringValueSchema
});
var VideoSchema = external_exports.object({
  url: StringValueSchema
});
var AudioPlayerSchema = external_exports.object({
  url: StringValueSchema,
  description: StringValueSchema.optional().describe("A label, title, or placeholder text.")
});
var TabsSchema = external_exports.object({
  tabItems: external_exports.array(external_exports.object({
    title: external_exports.object({
      path: external_exports.string().describe("A data binding reference to a location in the data model (e.g., '/user/name').").optional(),
      literalString: external_exports.string().describe("A fixed, hardcoded string value.").optional()
    }),
    child: external_exports.string().describe("A reference to a component instance by its unique ID.")
  }).strict().superRefine((val, ctx) => {
    if (!val.title) {
      ctx.addIssue({
        code: external_exports.ZodIssueCode.custom,
        message: "Tab item is missing 'title'."
      });
    }
    if (!val.child) {
      ctx.addIssue({
        code: external_exports.ZodIssueCode.custom,
        message: "Tab item is missing 'child'."
      });
    }
    if (val.title) {
      exactlyOneKey(val.title, ctx);
    }
  })).describe("A list of tabs, each with a title and a child component ID.")
});
var DividerSchema = external_exports.object({
  axis: external_exports.enum(["horizontal", "vertical"]).optional().describe("The orientation."),
  color: external_exports.string().optional().describe("The color of the divider (e.g., hex code or semantic name)."),
  thickness: external_exports.number().optional().describe("The thickness of the divider.")
});
var ModalSchema = external_exports.object({
  entryPointChild: external_exports.string().describe("The ID of the component (e.g., a button) that triggers the modal."),
  contentChild: external_exports.string().describe("The ID of the component to display as the modal's content.")
});
var ButtonSchema = external_exports.object({
  child: external_exports.string().describe("The ID of the component to display as the button's content."),
  action: ActionSchema4.describe("Represents a user-initiated action."),
  primary: external_exports.boolean().optional().describe("Indicates if this button should be styled as the primary action.")
});
var CheckboxSchema = external_exports.object({
  label: StringValueSchema,
  value: external_exports.object({
    path: external_exports.string().describe("A data binding reference to a location in the data model (e.g., '/user/name').").optional(),
    literalBoolean: external_exports.boolean().optional()
  }).strict().superRefine(exactlyOneKey)
});
var TextFieldSchema = external_exports.object({
  text: StringValueSchema.optional(),
  label: StringValueSchema.describe("A label, title, or placeholder text."),
  textFieldType: external_exports.enum(["shortText", "number", "date", "longText", "obscured"]).optional(),
  validationRegexp: external_exports.string().optional().describe("A regex string to validate the input.")
});
var DateTimeInputSchema = external_exports.object({
  value: StringValueSchema,
  enableDate: external_exports.boolean().optional(),
  enableTime: external_exports.boolean().optional(),
  outputFormat: external_exports.string().optional().describe("The string format for the output (e.g., 'YYYY-MM-DD').")
});
var MultipleChoiceSchema = external_exports.object({
  selections: external_exports.object({
    path: external_exports.string().describe("A data binding reference to a location in the data model (e.g., '/user/name').").optional(),
    literalArray: external_exports.array(external_exports.string()).optional()
  }).strict().superRefine(exactlyOneKey),
  options: external_exports.array(external_exports.object({
    label: external_exports.object({
      path: external_exports.string().describe("A data binding reference to a location in the data model (e.g., '/user/name').").optional(),
      literalString: external_exports.string().describe("A fixed, hardcoded string value.").optional()
    }).strict().superRefine(exactlyOneKey),
    value: external_exports.string()
  })).optional(),
  maxAllowedSelections: external_exports.number().optional(),
  type: external_exports.enum(["checkbox", "chips"]).optional(),
  filterable: external_exports.boolean().optional()
});
var SliderSchema = external_exports.object({
  value: external_exports.object({
    path: external_exports.string().describe("A data binding reference to a location in the data model (e.g., '/user/name').").optional(),
    literalNumber: external_exports.number().optional()
  }).strict().superRefine(exactlyOneKey),
  minValue: external_exports.number().optional(),
  maxValue: external_exports.number().optional(),
  label: StringValueSchema.optional()
});
var ComponentArrayTemplateSchema = external_exports.object({
  componentId: external_exports.string(),
  dataBinding: external_exports.string()
});
var ComponentArrayReferenceSchema = external_exports.object({
  explicitList: external_exports.array(external_exports.string()).optional(),
  template: ComponentArrayTemplateSchema.describe("A template for generating a dynamic list of children from a data model list. `componentId` is the component to use as a template, and `dataBinding` is the path to the map of components in the data model. Values in the map will define the list of children.").optional()
}).strict().superRefine(exactlyOneKey);
var RowSchema = external_exports.object({
  children: ComponentArrayReferenceSchema,
  distribution: external_exports.enum(["start", "center", "end", "spaceBetween", "spaceAround", "spaceEvenly"]).optional(),
  alignment: external_exports.enum(["start", "center", "end", "stretch"]).optional()
});
var ColumnSchema = external_exports.object({
  children: ComponentArrayReferenceSchema,
  distribution: external_exports.enum(["start", "center", "end", "spaceBetween", "spaceAround", "spaceEvenly"]).optional(),
  alignment: external_exports.enum(["start", "center", "end", "stretch"]).optional()
});
var ListSchema = external_exports.object({
  children: ComponentArrayReferenceSchema,
  direction: external_exports.enum(["vertical", "horizontal"]).optional(),
  alignment: external_exports.enum(["start", "center", "end", "stretch"]).optional()
});
var CardSchema = external_exports.object({
  child: external_exports.string().describe("The ID of the component to be rendered inside the card.")
});

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/v0_8/schema/server-to-client.js
var ValueMapSchema = DataValueSchema.describe("A single data entry. Exactly one 'value*' property should be provided alongside the key.");
var ComponentPropertiesSchema = external_exports.record(external_exports.any()).refine((val) => Object.keys(val).length === 1, "A wrapper object that MUST contain exactly one key, which is the name of the component type (e.g., 'Heading').");
var ComponentInstanceSchema = external_exports.object({
  id: external_exports.string().describe("The unique identifier for this component."),
  weight: external_exports.number().optional().describe("The relative weight of this component within a Row or Column. This corresponds to the CSS 'flex-grow' property. Note: this may ONLY be set when the component is a direct descendant of a Row or Column."),
  component: ComponentPropertiesSchema.describe("A wrapper object that MUST contain exactly one key, which is the name of the component type (e.g., 'Heading'). The value is an object containing the properties for that specific component.")
}).strict().describe("Represents a *single* component in a UI widget tree. This component could be one of many supported types.");
var BeginRenderingMessageSchema = external_exports.object({
  surfaceId: external_exports.string().describe("The unique identifier for the UI surface to be rendered."),
  catalogId: external_exports.string().optional().describe("The identifier of the component catalog to use for this surface. If omitted, the client MUST default to the standard catalog for this A2UI version (https://a2ui.org/specification/v0_8/standard_catalog_definition.json)."),
  root: external_exports.string().describe("The ID of the root component to render."),
  styles: external_exports.object({
    font: external_exports.string().optional().describe("The primary font for the UI."),
    primaryColor: external_exports.string().regex(/^#[0-9a-fA-F]{6}$/).optional().describe("The primary UI color as a hexadecimal code (e.g., '#00BFFF').")
  }).strict().optional().describe("Styling information for the UI.")
}).strict().describe("Signals the client to begin rendering a surface with a root component and specific styles.");
var SurfaceUpdateMessageSchema = external_exports.object({
  surfaceId: external_exports.string().describe("The unique identifier for the UI surface to be updated. If you are adding a new surface this *must* be a new, unique identified that has never been used for any existing surfaces shown."),
  components: external_exports.array(ComponentInstanceSchema).min(1).describe("A list containing all UI components for the surface.")
}).strict().superRefine((data, ctx) => {
  var _a2;
  const componentIds = /* @__PURE__ */ new Set();
  for (const c of data.components) {
    if (c.id) {
      if (componentIds.has(c.id)) {
        ctx.addIssue({
          code: external_exports.ZodIssueCode.custom,
          message: `Duplicate component ID found: ${c.id}`,
          path: ["components"]
        });
      }
      componentIds.add(c.id);
    }
  }
  const checkRefs = (ids, componentId2) => {
    for (const id of ids) {
      if (id && !componentIds.has(id)) {
        ctx.addIssue({
          code: external_exports.ZodIssueCode.custom,
          message: `Component '${componentId2}' references non-existent component ID '${id}'.`,
          path: ["components"]
        });
      }
    }
  };
  for (const component of data.components) {
    if (!component.id || !component.component)
      continue;
    const componentTypes = Object.keys(component.component);
    if (componentTypes.length !== 1)
      continue;
    const componentType = componentTypes[0];
    const properties = component.component[componentType];
    switch (componentType) {
      case "Row":
      case "Column":
      case "List":
        if (properties.children && !Array.isArray(properties.children)) {
          const hasExplicit = !!properties.children.explicitList;
          const hasTemplate = !!properties.children.template;
          if (hasExplicit && hasTemplate || !hasExplicit && !hasTemplate) {
            ctx.addIssue({
              code: external_exports.ZodIssueCode.custom,
              message: `Component '${component.id}' must have either 'explicitList' or 'template' in children, but not both or neither.`
            });
          }
          if (hasExplicit)
            checkRefs(properties.children.explicitList, component.id);
          if (hasTemplate)
            checkRefs([(_a2 = properties.children.template) == null ? void 0 : _a2.componentId], component.id);
        }
        break;
      case "Card":
        if (properties.child)
          checkRefs([properties.child], component.id);
        break;
      case "Tabs":
        if (properties.tabItems && Array.isArray(properties.tabItems)) {
          properties.tabItems.forEach((tab) => {
            if (tab.child)
              checkRefs([tab.child], component.id);
          });
        }
        break;
      case "Modal":
        checkRefs([properties.entryPointChild, properties.contentChild], component.id);
        break;
      case "Button":
        if (properties.child)
          checkRefs([properties.child], component.id);
        break;
    }
  }
}).describe("Updates a surface with a new set of components.");
var DataModelUpdateMessageSchema = external_exports.object({
  surfaceId: external_exports.string().describe("The unique identifier for the UI surface this data model update applies to."),
  path: external_exports.string().optional().describe("An optional path to a location within the data model (e.g., '/user/name'). If omitted, or set to '/', the entire data model will be replaced."),
  contents: external_exports.array(ValueMapSchema).describe("An array of data entries. Each entry must contain a 'key' and exactly one corresponding typed 'value*' property.")
}).strict().describe("Updates the data model for a surface.");
var DeleteSurfaceMessageSchema2 = external_exports.object({
  surfaceId: external_exports.string().describe("The unique identifier for the UI surface to be deleted.")
}).strict().describe("Signals the client to delete the surface identified by 'surfaceId'.");
var A2uiMessageSchema = external_exports.object({
  beginRendering: BeginRenderingMessageSchema.optional(),
  surfaceUpdate: SurfaceUpdateMessageSchema.optional(),
  dataModelUpdate: DataModelUpdateMessageSchema.optional(),
  deleteSurface: DeleteSurfaceMessageSchema2.optional()
}).strict().superRefine((data, ctx) => {
  const keys = Object.keys(data).filter((k) => ["beginRendering", "surfaceUpdate", "dataModelUpdate", "deleteSurface"].includes(k));
  if (keys.length !== 1) {
    ctx.addIssue({
      code: external_exports.ZodIssueCode.custom,
      message: "A2UI Protocol message must have exactly one of: surfaceUpdate, dataModelUpdate, beginRendering, deleteSurface."
    });
  }
}).describe("Describes a JSON payload for an A2UI message, which is used to dynamically construct and update user interfaces. A message MUST contain exactly ONE of the action properties: 'beginRendering', 'surfaceUpdate', 'dataModelUpdate', or 'deleteSurface'.");

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/processing/adapters/v0_8.js
function normalizeV08Component(comp) {
  if (!comp || typeof comp !== "object") {
    return { id: "", component: "" };
  }
  const c = comp;
  let componentName = typeof c.component === "string" ? c.component : "";
  const props = {};
  for (const [k, v] of Object.entries(c)) {
    if (k !== "component" && k !== "id") {
      props[k] = v;
    }
  }
  if (c.component && typeof c.component === "object") {
    const obj = c.component;
    const keys = Object.keys(obj);
    if (keys.length > 0) {
      componentName = keys[0];
      const compProps = obj[keys[0]];
      if (compProps && typeof compProps === "object" && compProps !== null && !Array.isArray(compProps)) {
        Object.assign(props, compProps);
      }
    }
  }
  return {
    ...props,
    id: String(c.id ?? ""),
    component: componentName
  };
}
var V0Point8Adapter = class extends BaseVersionAdapter {
  constructor() {
    super(...arguments);
    this.version = "v0.8";
    this.schema = A2uiMessageSchema;
  }
  getNativeActionKeys() {
    return ["beginRendering", "surfaceUpdate", "dataModelUpdate", "deleteSurface"];
  }
  preparePayloadForValidation(msgObj) {
    const msgWithoutVersion = { ...msgObj };
    delete msgWithoutVersion.version;
    return msgWithoutVersion;
  }
  extractOperationsFromObject(msgObj) {
    const ops = [];
    if ("beginRendering" in msgObj) {
      const cs = msgObj.beginRendering;
      ops.push({
        type: "createSurface",
        surfaceId: String((cs == null ? void 0 : cs.surfaceId) ?? ""),
        catalogId: typeof (cs == null ? void 0 : cs.catalogId) === "string" ? cs.catalogId : void 0,
        theme: (cs == null ? void 0 : cs.theme) ?? (cs == null ? void 0 : cs.styles),
        sendDataModel: Boolean(cs == null ? void 0 : cs.sendDataModel),
        components: Array.isArray(cs == null ? void 0 : cs.components) ? cs.components.map(normalizeV08Component) : void 0,
        dataModel: (cs == null ? void 0 : cs.dataModel) && typeof cs.dataModel === "object" && !Array.isArray(cs.dataModel) ? cs.dataModel : void 0,
        version: typeof msgObj.version === "string" ? msgObj.version : this.version,
        rootId: typeof (cs == null ? void 0 : cs.root) === "string" && cs.root ? cs.root : void 0
      });
    }
    if ("surfaceUpdate" in msgObj) {
      const uc = msgObj.surfaceUpdate;
      ops.push({
        type: "updateComponents",
        surfaceId: String((uc == null ? void 0 : uc.surfaceId) ?? ""),
        components: Array.isArray(uc == null ? void 0 : uc.components) ? uc.components.map(normalizeV08Component) : []
      });
    }
    if ("dataModelUpdate" in msgObj) {
      const ud = msgObj.dataModelUpdate;
      const surfaceId = String((ud == null ? void 0 : ud.surfaceId) ?? "");
      const rawPath = typeof (ud == null ? void 0 : ud.path) === "string" ? ud.path.trim() : "";
      const basePath = rawPath && rawPath !== "/" ? (rawPath.startsWith("/") ? rawPath : `/${rawPath}`).replace(/\/+$/, "") : "";
      const extractContentValue = (entry) => {
        if ("valueNumber" in entry)
          return entry.valueNumber;
        if ("valueString" in entry)
          return entry.valueString;
        if ("valueBoolean" in entry)
          return entry.valueBoolean;
        if ("valueObject" in entry)
          return entry.valueObject;
        if ("valueArray" in entry)
          return entry.valueArray;
        if (Array.isArray(entry.valueMap)) {
          const nested = {};
          for (const sub of entry.valueMap) {
            if (sub && typeof sub === "object" && typeof sub.key === "string") {
              nested[sub.key] = extractContentValue(sub);
            }
          }
          return nested;
        }
        return entry.value;
      };
      if (Array.isArray(ud == null ? void 0 : ud.contents)) {
        for (const item of ud.contents) {
          if (item && typeof item === "object" && typeof item.key === "string") {
            const val = extractContentValue(item);
            const itemKey = item.key.replace(/^\/+/, "");
            const fullPath = itemKey === "." || itemKey === "" ? basePath || "/" : `${basePath}/${itemKey}`;
            ops.push({
              type: "updateDataModel",
              surfaceId,
              path: fullPath,
              value: val
            });
          }
        }
      } else {
        ops.push({
          type: "updateDataModel",
          surfaceId,
          path: typeof (ud == null ? void 0 : ud.path) === "string" ? ud.path : void 0,
          value: ud == null ? void 0 : ud.value
        });
      }
    }
    if ("deleteSurface" in msgObj) {
      const ds = msgObj.deleteSurface;
      ops.push({
        type: "deleteSurface",
        surfaceId: String((ds == null ? void 0 : ds.surfaceId) ?? "")
      });
    }
    return ops;
  }
};

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/v0_9/schema/server-to-client.js
var CreateSurfaceMessageSchema2 = external_exports.object({
  "version": external_exports.enum(["v0.9", "v0.9.1"]),
  "createSurface": external_exports.object({
    "surfaceId": external_exports.string().describe("The unique identifier for the UI surface to be rendered."),
    "catalogId": external_exports.string().describe("A string that uniquely identifies this catalog. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. mycompany.com:somecatalog'."),
    "theme": external_exports.any().optional(),
    "sendDataModel": external_exports.boolean().describe("If true, the client will send the full data model of this surface in the metadata of every A2A message sent to the server that created the surface. Defaults to false.").optional()
  }).strict().describe("Signals the client to create a new surface and begin rendering it. It is an error to send 'createSurface' for a surfaceId that already exists without first deleting it. When this message is sent, the client will expect 'updateComponents' and/or 'updateDataModel' messages for the same surfaceId that define the component tree.")
}).strict();
var UpdateComponentsMessageSchema2 = external_exports.object({
  "version": external_exports.enum(["v0.9", "v0.9.1"]),
  "updateComponents": external_exports.object({
    "surfaceId": external_exports.string().describe("The unique identifier for the UI surface to be updated."),
    "components": external_exports.array(external_exports.record(external_exports.string(), external_exports.any())).min(1).describe("A list containing all UI components for the surface.")
  }).strict().describe("Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an 'id' of 'root' to serve as the root of the component tree. A createSurface message MUST have been previously sent for the 'surfaceId' in this message; the surface's catalog is the one specified by that createSurface.")
}).strict();
var UpdateDataModelMessageSchema2 = external_exports.object({
  "version": external_exports.enum(["v0.9", "v0.9.1"]),
  "updateDataModel": external_exports.object({
    "surfaceId": external_exports.string().describe("The unique identifier for the UI surface this data model update applies to."),
    "path": external_exports.string().describe("An optional path to a location within the data model (e.g., '/user/name'). If omitted, or set to '/', refers to the entire data model.").optional(),
    "value": external_exports.any().describe("The data to be updated in the data model. If present, the value at 'path' is replaced (or created). If omitted, the key at 'path' is removed.").optional()
  }).strict().describe("Updates the data model for an existing surface. This message can be sent multiple times to update the data model. A createSurface message MUST have been previously sent for the 'surfaceId' in this message; the surface's catalog is the one specified by that createSurface.")
}).strict();
var DeleteSurfaceMessageSchema3 = external_exports.object({
  "version": external_exports.enum(["v0.9", "v0.9.1"]),
  "deleteSurface": external_exports.object({
    "surfaceId": external_exports.string().describe("The unique identifier for the UI surface to be deleted.")
  }).strict().describe("Signals the client to delete the surface identified by 'surfaceId'. A createSurface message MUST have been previously sent for the 'surfaceId' in this message; the surface's catalog is the one specified by that createSurface.")
}).strict();
var A2uiMessageSchema2 = external_exports.union([
  CreateSurfaceMessageSchema2,
  UpdateComponentsMessageSchema2,
  UpdateDataModelMessageSchema2,
  DeleteSurfaceMessageSchema3
]);
var A2uiMessageListSchema = external_exports.array(A2uiMessageSchema2).describe("A list of messages.");
var A2uiMessageListWrapperSchema = external_exports.object({
  messages: A2uiMessageListSchema
}).strict().describe("An object wrapping a list of messages.");

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/processing/adapters/v0_9.js
var V0Point9Adapter = class extends BaseVersionAdapter {
  constructor() {
    super(...arguments);
    this.version = "v0.9";
    this.schema = A2uiMessageSchema2;
  }
  get compatibleCatalogVersions() {
    return /* @__PURE__ */ new Set(["0.9", "0.9.1"]);
  }
  getNativeActionKeys() {
    return ["createSurface", "updateComponents", "updateDataModel", "deleteSurface"];
  }
  extractOperationsFromObject(msgObj) {
    const ops = [];
    if ("createSurface" in msgObj) {
      const cs = msgObj.createSurface;
      ops.push({
        type: "createSurface",
        surfaceId: String((cs == null ? void 0 : cs.surfaceId) || ""),
        catalogId: typeof (cs == null ? void 0 : cs.catalogId) === "string" ? cs.catalogId : void 0,
        theme: cs == null ? void 0 : cs.theme,
        sendDataModel: Boolean(cs == null ? void 0 : cs.sendDataModel),
        components: Array.isArray(cs == null ? void 0 : cs.components) ? cs.components : void 0,
        dataModel: (cs == null ? void 0 : cs.dataModel) && typeof cs.dataModel === "object" && !Array.isArray(cs.dataModel) ? cs.dataModel : void 0,
        version: typeof msgObj.version === "string" ? msgObj.version : this.version
      });
    }
    if ("updateComponents" in msgObj) {
      const uc = msgObj.updateComponents;
      ops.push({
        type: "updateComponents",
        surfaceId: String((uc == null ? void 0 : uc.surfaceId) || ""),
        components: Array.isArray(uc == null ? void 0 : uc.components) ? uc.components : []
      });
    }
    if ("updateDataModel" in msgObj) {
      const ud = msgObj.updateDataModel;
      ops.push({
        type: "updateDataModel",
        surfaceId: String((ud == null ? void 0 : ud.surfaceId) || ""),
        path: typeof (ud == null ? void 0 : ud.path) === "string" ? ud.path : void 0,
        value: ud == null ? void 0 : ud.value
      });
    }
    if ("deleteSurface" in msgObj) {
      const ds = msgObj.deleteSurface;
      ops.push({
        type: "deleteSurface",
        surfaceId: String((ds == null ? void 0 : ds.surfaceId) || "")
      });
    }
    return ops;
  }
};

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/processing/operations.js
var INTERNAL_OPERATION_TYPES = [
  "createSurface",
  "updateComponents",
  "updateDataModel",
  "deleteSurface",
  "callRendererFunction",
  "agentFunctionResponse"
];
function isInternalOperation(payload) {
  return typeof payload === "object" && payload !== null && "type" in payload && typeof payload.type === "string" && INTERNAL_OPERATION_TYPES.includes(payload.type);
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/processing/adapters/v1_0.js
function assertObjectArgs(cf, version, functionCallId) {
  if (Object.hasOwn(cf, "args") && cf.args !== void 0 && (typeof cf.args !== "object" || cf.args === null || Array.isArray(cf.args))) {
    throw new A2uiValidationError(`Invalid ${version} message: callRendererFunction.callFunction.args: Expected object, received ${Array.isArray(cf.args) ? "array" : typeof cf.args}`, void 0, "VALIDATION_ERROR", { functionCallId: functionCallId || void 0 });
  }
}
function extractCallRendererFunctionOp(crf, version) {
  const cf = (crf == null ? void 0 : crf.callFunction) || {};
  const functionCallId = String((crf == null ? void 0 : crf.functionCallId) || "");
  assertObjectArgs(cf, version, functionCallId);
  return {
    type: "callRendererFunction",
    surfaceId: typeof (crf == null ? void 0 : crf.surfaceId) === "string" ? crf.surfaceId : void 0,
    functionCallId,
    call: String((cf == null ? void 0 : cf["@call"]) || (cf == null ? void 0 : cf.call) || ""),
    version,
    catalogId: typeof (cf == null ? void 0 : cf.catalogId) === "string" ? cf == null ? void 0 : cf.catalogId : void 0,
    args: (cf == null ? void 0 : cf.args) && typeof cf.args === "object" && !Array.isArray(cf.args) ? cf.args : {}
  };
}
var V1Point0Adapter = class extends BaseVersionAdapter {
  constructor() {
    super(...arguments);
    this.version = "1.0";
    this.schema = AgentToRendererMessageSchema;
  }
  getNativeActionKeys() {
    return [...INTERNAL_OPERATION_TYPES];
  }
  preparePayloadForValidation(msgObj, options) {
    const payload = super.preparePayloadForValidation(msgObj, options);
    const allowUnknownElements = options ? options.allowUnknownElements ?? false : true;
    if (allowUnknownElements && typeof payload.createSurface === "object" && payload.createSurface !== null && !Array.isArray(payload.createSurface)) {
      const cs = payload.createSurface;
      if ("theme" in cs) {
        const withoutTheme = { ...cs };
        delete withoutTheme.theme;
        return { ...payload, createSurface: withoutTheme };
      }
    }
    return payload;
  }
  extractOperationsFromObject(msgObj) {
    const ops = [];
    if ("createSurface" in msgObj) {
      const cs = msgObj.createSurface;
      ops.push({
        type: "createSurface",
        surfaceId: String((cs == null ? void 0 : cs.surfaceId) || ""),
        catalogId: typeof (cs == null ? void 0 : cs.catalogId) === "string" ? cs.catalogId : void 0,
        sendDataModel: Boolean(cs == null ? void 0 : cs.sendDataModel),
        components: Array.isArray(cs == null ? void 0 : cs.components) ? cs.components : void 0,
        dataModel: (cs == null ? void 0 : cs.dataModel) && typeof cs.dataModel === "object" && !Array.isArray(cs.dataModel) ? cs.dataModel : void 0,
        version: typeof msgObj.version === "string" ? msgObj.version : this.version,
        metadata: (cs == null ? void 0 : cs.metadata) && typeof cs.metadata === "object" && !Array.isArray(cs.metadata) ? cs.metadata : void 0
      });
    }
    if ("updateComponents" in msgObj) {
      const uc = msgObj.updateComponents;
      ops.push({
        type: "updateComponents",
        surfaceId: String((uc == null ? void 0 : uc.surfaceId) || ""),
        components: Array.isArray(uc == null ? void 0 : uc.components) ? uc.components : []
      });
    }
    if ("updateDataModel" in msgObj) {
      const ud = msgObj.updateDataModel;
      ops.push({
        type: "updateDataModel",
        surfaceId: String((ud == null ? void 0 : ud.surfaceId) || ""),
        path: typeof (ud == null ? void 0 : ud.path) === "string" ? ud.path : void 0,
        value: ud == null ? void 0 : ud.value
      });
    }
    if ("deleteSurface" in msgObj) {
      const ds = msgObj.deleteSurface;
      ops.push({
        type: "deleteSurface",
        surfaceId: String((ds == null ? void 0 : ds.surfaceId) || "")
      });
    }
    if ("callRendererFunction" in msgObj) {
      ops.push(extractCallRendererFunctionOp(msgObj.callRendererFunction, this.version));
    }
    if ("agentFunctionResponse" in msgObj) {
      const afr = msgObj.agentFunctionResponse;
      ops.push({
        type: "agentFunctionResponse",
        functionCallId: String((afr == null ? void 0 : afr.functionCallId) || ""),
        version: this.version,
        value: afr == null ? void 0 : afr.value,
        error: (afr == null ? void 0 : afr.error) && typeof afr.error === "object" ? afr.error : void 0
      });
    }
    return ops;
  }
};

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/processing/adapters/factory.js
var VersionAdapterFactory = class {
  constructor() {
    this.adapters = /* @__PURE__ */ new Map([
      ["0.8", new V0Point8Adapter()],
      ["0.9", new V0Point9Adapter()],
      ["0.9.1", new V0Point9Adapter()],
      ["1.0", new V1Point0Adapter()]
    ]);
  }
  /**
   * Returns the aggregated set of all action keys supported by all registered adapters.
   *
   * @return A set of all supported action key strings.
   */
  getAllKnownActions() {
    const actions = /* @__PURE__ */ new Set();
    for (const adapter of this.adapters.values()) {
      if (adapter.validActions) {
        for (const action of adapter.validActions) {
          actions.add(action);
        }
      }
    }
    return actions;
  }
  /**
   * Dynamically registers a version adapter on this factory instance.
   *
   * @param adapter The version adapter instance to register.
   */
  registerAdapter(adapter) {
    const key = toCanonicalVersion(adapter.version) ?? normalizeVersionString(adapter.version);
    this.adapters.set(key, adapter);
  }
  /**
   * Resolves the version adapter for the specified version string from this factory instance.
   *
   * @param version The protocol version string (e.g. '1.0').
   * @return The matching version adapter.
   * @throws A2uiValidationError if the version string is unsupported.
   */
  getAdapter(version) {
    const key = toCanonicalVersion(version) ?? normalizeVersionString(version);
    const adapter = this.adapters.get(key);
    if (!adapter) {
      const supported = Array.from(new Set(Array.from(this.adapters.entries()).map(([k, a]) => k === "0.9.1" ? "v0.9.1" : a.version))).sort().join(", ");
      throw new A2uiValidationError(`[VersionAdapterFactory] Unsupported protocol version '${version}'. Supported versions: ${supported}.`);
    }
    return adapter;
  }
  /**
   * Resolves the version adapter directly from an incoming message payload using this factory instance.
   *
   * @param payload The raw JSON message payload.
   * @return The resolved version adapter.
   * @throws A2uiValidationError if the payload is missing a valid 'version' string.
   */
  resolveFromPayload(payload) {
    const item = Array.isArray(payload) ? payload[0] : payload;
    if (typeof item === "object" && item !== null) {
      if ("messages" in item && Array.isArray(item.messages)) {
        return this.resolveFromPayload(item.messages);
      }
      if ("version" in item) {
        const ver = item.version;
        if (typeof ver !== "string") {
          throw new A2uiValidationError(`[VersionAdapterFactory] Message payload is missing a valid 'version' string: 'version' property must be a string, got ${typeof ver}.`);
        }
        return this.getAdapter(ver);
      }
      if ("beginRendering" in item || "surfaceUpdate" in item || "dataModelUpdate" in item || "deleteSurface" in item) {
        return this.getAdapter("v0.8");
      }
    }
    throw new A2uiValidationError("[VersionAdapterFactory] Message payload is missing a valid 'version' string.");
  }
  /**
   * Registers a version adapter on the default singleton factory instance.
   *
   * @param adapter Version adapter instance to register.
   */
  static registerAdapter(adapter) {
    defaultVersionAdapterFactory.registerAdapter(adapter);
  }
  /**
   * Resolves a version adapter for the specified version from the default singleton factory instance.
   *
   * @param version Protocol version string.
   * @return Matching version adapter.
   */
  static getAdapter(version) {
    return defaultVersionAdapterFactory.getAdapter(version);
  }
  /**
   * Resolves a version adapter directly from a payload using the default singleton factory instance.
   *
   * @param payload Raw JSON message payload.
   * @return Resolved version adapter.
   */
  static resolveFromPayload(payload) {
    return defaultVersionAdapterFactory.resolveFromPayload(payload);
  }
  /**
   * Returns the aggregated set of all action keys supported by all registered adapters
   * from the default singleton factory instance.
   *
   * @return A set of all supported action key strings.
   */
  static getAllKnownActions() {
    return defaultVersionAdapterFactory.getAllKnownActions();
  }
};
var defaultVersionAdapterFactory = new VersionAdapterFactory();
registerKnownActionsProvider(() => defaultVersionAdapterFactory.getAllKnownActions());

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/validation/payload-validator.js
function getSystemFunctionApi(name) {
  return name === IndexApi.name ? IndexApi : void 0;
}
function assertSystemCallNamesNoCatalog(name, call) {
  if (call["catalogId"] !== void 0) {
    throw new A2uiValidationError(`System function '${name}' belongs to no catalog and must not name a catalogId.`);
  }
}
function nonStringCatalogIdMessage(name) {
  return `Function call '${name}' has a non-string 'catalogId'.`;
}
function assertRendererMayCall(catalog, name) {
  var _a2;
  if (((_a2 = catalog.functions.get(name)) == null ? void 0 : _a2.allowedCallers) !== "agentOnly")
    return;
  throw new A2uiValidationError(`Function '${name}' cannot be called by renderer (allowedCallers is agentOnly).`);
}
function nestedCallRunsInCatalog(callCatalogId, catalogId, { catalogIsDefault }) {
  if (callCatalogId === void 0) {
    return catalogIsDefault;
  }
  return callCatalogId === catalogId;
}
var PayloadValidator = class {
  /**
   * Initializes a new `PayloadValidator`.
   *
   * @param catalog Catalog whose schemas define what a valid payload is.
   * @param config Validation strictness. When omitted, unknown components and
   *   functions are tolerated.
   */
  constructor(catalog, config) {
    this.catalog = catalog;
    this.config = config;
    this.enforceIdentifiers = isAtLeastVersion(catalog.protocolVersion, "1.0");
  }
  /**
   * Whether unrecognized components and functions are tolerated.
   *
   * An absent config means the caller is not validating at all, so unknown
   * elements pass. This preserves the gate `MessageProcessor` applied before
   * this class existed, and matches Python, whose `validate_components_update`
   * returns early when `config is None`.
   */
  get allowUnknown() {
    return this.config ? this.config.allowUnknownElements ?? false : true;
  }
  /**
   * Validates a single component payload against its catalog definition,
   * including any nested function calls within its properties.
   *
   * @param comp Raw component payload, including its `id` and `component`
   *   envelope keys.
   * @param knownType Component type to assume when the payload omits
   *   `component`, as happens on a partial update to an existing component.
   * @param options Validation options. `skipNestedFunctions` leaves the
   *   function calls in the properties unchecked, as pre-1.0 renderers did
   *   when validation was off.
   * @throws {A2uiValidationError} If the identifier, the component type, any
   *   property, or any nested function call fails validation.
   */
  validateComponent(comp, knownType, options) {
    var _a2, _b;
    const id = comp["id"];
    if (typeof id !== "string" || !id) {
      const msg = `Component '${comp["component"]}' is missing an 'id'; entries require a valid string 'id'.`;
      throw new A2uiValidationError(msg, [{ path: "/id", code: "missing_field", message: msg }], "VALIDATION_ERROR", { path: "/id" });
    }
    this.assertIdentifier(id, `Component id '${id}' must be a valid UAX #31 identifier`, false, "/id");
    const declaredType = comp["component"];
    const componentType = typeof declaredType === "string" ? declaredType : knownType;
    if (!componentType) {
      const msg = `Cannot create component ${id} without a type.`;
      throw new A2uiValidationError(msg, [{ path: "/component", code: "missing_field", message: msg }], "VALIDATION_ERROR", { path: "/component" });
    }
    this.assertIdentifier(componentType, `Component type '${componentType}' must be a valid UAX #31 identifier`, false, "/component");
    const componentApi = this.catalog.components.get(componentType);
    const split = this.enforceIdentifiers ? splitComponentEnvelope(comp, componentMixinLayout(componentApi == null ? void 0 : componentApi.schema)) : { properties: stripStructuralKeys(comp), mixins: {} };
    const properties = split.properties;
    const rawCatalogId = (_a2 = split.mixins.catalogId) == null ? void 0 : _a2.value;
    const componentCatalogId = typeof rawCatalogId === "string" ? rawCatalogId : void 0;
    if (!componentApi) {
      if (!this.allowUnknown) {
        const msg = `Unknown component type '${componentType}' not found in catalog '${this.catalog.id}'.`;
        throw new A2uiValidationError(msg, [{ path: "/component", code: "invalid_value", message: msg }], "VALIDATION_ERROR", { path: "/component" });
      }
      this.validateEnvelopeMixins(split.mixins, void 0, properties, componentType, id, componentCatalogId);
      if (!(options == null ? void 0 : options.skipNestedFunctions)) {
        this.validateNestedFunctions(properties, componentCatalogId);
      }
      return;
    }
    if (this.enforceIdentifiers) {
      this.validateEnvelopeMixins(split.mixins, componentMixinLayout(componentApi.schema), properties, componentType, id, componentCatalogId);
    } else {
      this.validateLegacyAccessibility(properties, getKnownSchemaKeys(componentApi.schema), componentType, id);
    }
    const result = componentApi.schema.safeParse(properties);
    if (!result.success) {
      const formattedErrors = result.error.errors.map(formatZodIssue).join(", ");
      const details = zodIssuesToDetails(result.error.issues);
      const uniquePaths = new Set(details.map((d) => d.path));
      const firstPath = uniquePaths.size === 1 ? (_b = details[0]) == null ? void 0 : _b.path : void 0;
      throw new A2uiValidationError(`Validation failed for component '${componentType}' (${id}): ${formattedErrors}`, details, "VALIDATION_ERROR", { path: firstPath && firstPath !== "/" ? firstPath : void 0 });
    }
    if (!(options == null ? void 0 : options.skipNestedFunctions)) {
      this.validateNestedFunctions(properties, componentCatalogId, "", componentApi.schema);
    }
  }
  /**
   * Validates a pre-1.0 component's `ComponentCommon` `accessibility` when the
   * component schema does not declare it, removing it from `properties`
   * before strict component schema parsing.
   *
   * Below v1.0 `metadata` and `catalogId` are not part of the protocol, so a
   * component carrying them is checked against its own schema like any other
   * property.
   */
  validateLegacyAccessibility(properties, knownKeys, componentType, id) {
    if (!("accessibility" in properties) || (knownKeys == null ? void 0 : knownKeys.has("accessibility")))
      return;
    const accVal = properties["accessibility"];
    delete properties["accessibility"];
    this.parseEnvelopeValue(AccessibilityAttributesSchema2.optional(), accVal, "/accessibility", {
      componentType,
      id
    });
    this.validateNestedFunctions(accVal, void 0, "/accessibility", AccessibilityAttributesSchema2);
  }
  /**
   * Validates the v1.0 envelope mixins a component carries.
   *
   * A mixin the component's schema declares with its standard schema (such
   * as `checks` on a `Checkable` component) is put back into `properties`
   * under that schema's key, so the component schema checks it. Any other
   * mixin is checked here: `@metadata` against `ComponentCommon` (including
   * the UAX #31 `extensions` keys), `@catalogId` as a string,
   * `@accessibility` against `AccessibilityAttributes`. `@checks` is
   * rejected on a component that is not checkable.
   *
   * @param mixins The component's envelope mixins.
   * @param layout The component's mixin layout, or `undefined` when the
   *   component type is unknown to the catalog.
   * @param properties The component's own properties, which this may extend.
   * @param componentType The component's type, for error messages.
   * @param id The component's id, for error messages.
   * @param componentCatalogId The catalog the component names, if any.
   * @throws {A2uiValidationError} If a mixin is invalid.
   */
  validateEnvelopeMixins(mixins, layout, properties, componentType, id, componentCatalogId) {
    const subject = { componentType, id };
    for (const [key, mixin] of Object.entries(mixins)) {
      const path = `/${mixin.wireKey}`;
      if (key === "metadata") {
        this.parseEnvelopeValue(ComponentCommonSchema2.shape["@metadata"], mixin.value, path, subject);
        rethrowAt(path, () => validateMetadata(mixin.value));
      }
      const schemaKey = layout == null ? void 0 : layout.schemaKeys.get(key);
      if (schemaKey !== void 0) {
        properties[schemaKey] = mixin.value;
        continue;
      }
      switch (key) {
        case "catalogId":
          if (typeof mixin.value !== "string") {
            const msg = `Component '${id}' has a non-string '${mixin.wireKey}'.`;
            throw new A2uiValidationError(msg, [{ path, code: "invalid_value", message: msg }], "VALIDATION_ERROR", { path });
          }
          break;
        case "accessibility":
          this.parseEnvelopeValue(AccessibilityAttributesSchema2.optional(), mixin.value, path, subject);
          this.validateNestedFunctions(mixin.value, componentCatalogId, path, AccessibilityAttributesSchema2);
          break;
        case "checks":
          if (layout) {
            const msg = `Component '${componentType}' (${id}) is not checkable and does not accept '${mixin.wireKey}'.`;
            throw new A2uiValidationError(msg, [{ path, code: "invalid_value", message: msg }], "VALIDATION_ERROR", { path });
          }
          this.validateNestedFunctions(mixin.value, componentCatalogId, path);
          break;
        default:
          break;
      }
    }
  }
  /**
   * Parses an envelope value against its schema.
   *
   * @throws {A2uiValidationError} If the value does not satisfy the schema,
   *   with paths under `path`.
   */
  parseEnvelopeValue(schema, value, path, { componentType, id }) {
    var _a2;
    const result = schema.safeParse(value);
    if (result.success)
      return;
    const formattedErrors = result.error.errors.map(formatZodIssue).join(", ");
    const details = zodIssuesToDetails(result.error.issues, path);
    throw new A2uiValidationError(`Validation failed for component '${componentType}' (${id}): ${formattedErrors}`, details, "VALIDATION_ERROR", { path: (_a2 = details[0]) == null ? void 0 : _a2.path });
  }
  /**
   * Asserts that a v1.0 call's envelope is well formed without consulting its
   * catalog: the function name and all argument keys satisfy UAX #31
   * identifier syntax, and `args`, when present, is an object.
   *
   * @param name Function name to check.
   * @param args Function arguments object whose keys are checked.
   * @throws {A2uiValidationError} If the function name or any argument key is
   *   not a valid UAX #31 identifier, or `args` is not an object.
   */
  assertFunctionIdentifiers(name, args) {
    this.assertIdentifier(name, `Function name '${name}' must be a valid UAX #31 identifier`, true);
    if (this.enforceIdentifiers && args !== void 0 && args !== null && (typeof args !== "object" || Array.isArray(args))) {
      throw new A2uiValidationError(`Validation failed for function '${name}': Expected object, received ${Array.isArray(args) ? "array" : typeof args}`);
    }
    if (args && typeof args === "object" && !Array.isArray(args)) {
      const keys = Object.keys(args);
      if (keys.length > MAX_FUNCTION_CALL_ARGS) {
        throw new A2uiValidationError(`Function call '${name}' exceeds maximum allowed arguments count (${MAX_FUNCTION_CALL_ARGS})`);
      }
      for (const argName of keys) {
        this.assertIdentifier(argName, `Function argument '${argName}' in function '${name}' must be a valid UAX #31 identifier`);
      }
    }
  }
  /**
   * Recursively walks a component's property values and validates any nested
   * function call objects.
   *
   * From v1.0 a call that runs in this catalog (see `nestedCallRunsInCatalog`)
   * is validated against this catalog. Any other call runs in a catalog this
   * validator cannot see, so only its envelope (name and argument
   * identifiers) is checked; `MessageProcessor` validates it against the
   * catalog it resolves to. A non-string `catalogId` is rejected. Reserved `@`
   * system functions belong to no catalog and are validated fully.
   *
   * @param record Nested function call record or subtree to inspect.
   * @param rawName Raw name of the function or slot.
   * @param componentCatalogId The `catalogId` the component names, if any.
   * @param slotSchema Optional slot schema definition.
   * @throws {A2uiValidationError} If any nested function call fails schema or identifier validation.
   */
  checkNestedCallRecord(record, rawName, componentCatalogId, slotSchema) {
    const rawArgs = record["args"];
    const argsDict = rawArgs !== void 0 ? rawArgs : {};
    if (!this.enforceIdentifiers) {
      this.validateFunction(rawName, argsDict);
      this.assertPreV10ReturnType(record, rawName, slotSchema);
      return;
    }
    if (rawName.startsWith("@")) {
      assertSystemCallNamesNoCatalog(rawName, record);
      this.validateFunction(rawName, argsDict);
      return;
    }
    const callCatalogId = record["catalogId"];
    if (callCatalogId !== void 0 && typeof callCatalogId !== "string") {
      throw new A2uiValidationError(nonStringCatalogIdMessage(rawName));
    }
    if (nestedCallRunsInCatalog(callCatalogId, this.catalog.id, {
      catalogIsDefault: componentCatalogId === void 0
    })) {
      assertRendererMayCall(this.catalog, rawName);
      this.validateFunction(rawName, argsDict);
    } else {
      this.assertFunctionIdentifiers(rawName, argsDict);
    }
  }
  /**
   * Validates a pre-1.0 function call's `returnType` against both the catalog
   * function definition and the enclosing typed `Dynamic*` slot schema.
   */
  assertPreV10ReturnType(record, rawName, slotSchema) {
    const fn = this.catalog.functions.get(rawName);
    const declaredReturnType = record["returnType"];
    if (declaredReturnType !== void 0 && fn && fn.returnType !== "any" && declaredReturnType !== fn.returnType) {
      throw returnTypeError(rawName, fn.returnType, String(declaredReturnType));
    }
    const allowedSlotTypes = allowedReturnTypesForSchema(slotSchema);
    if (!allowedSlotTypes)
      return;
    const declaredMismatch = declaredReturnType !== void 0 && (typeof declaredReturnType !== "string" || !allowedSlotTypes.has(declaredReturnType));
    const fnMismatch = fn !== void 0 && fn.returnType !== "any" && !allowedSlotTypes.has(fn.returnType);
    if (declaredMismatch || fnMismatch) {
      const actualType = declaredReturnType !== void 0 ? String(declaredReturnType) : String(fn == null ? void 0 : fn.returnType);
      throw returnTypeError(rawName, [...allowedSlotTypes].join("' | '"), actualType);
    }
  }
  validateNestedFunctions(val, componentCatalogId, currentPath = "", schema) {
    if (Array.isArray(val)) {
      this.validateNestedArray(val, componentCatalogId, currentPath, schema);
      return;
    }
    if (typeof val !== "object" || val === null) {
      return;
    }
    const record = val;
    if (this.enforceIdentifiers) {
      this.validateRecordDirectives(record, currentPath);
    }
    const rawName = this.enforceIdentifiers ? record["@call"] : record["call"] ?? record["function"];
    const isCallRecord = typeof rawName === "string" && (this.enforceIdentifiers || rawName.length > 0);
    if (isCallRecord) {
      rethrowAt(currentPath, () => this.checkNestedCallRecord(record, rawName, componentCatalogId, schema));
    }
    this.validateNestedRecordChildren(record, isCallRecord ? rawName : void 0, componentCatalogId, currentPath, schema);
  }
  validateNestedArray(items, componentCatalogId, currentPath, schema) {
    const itemSchema = elementSchema(schema);
    for (let i = 0; i < items.length; i++) {
      this.validateNestedFunctions(items[i], componentCatalogId, `${currentPath}/${i}`, itemSchema);
    }
  }
  validateRecordDirectives(record, currentPath) {
    const keys = Object.keys(record);
    validateReservedDirectives(currentPath === "" ? keys.filter((key) => !AT_COMPONENT_MIXIN_KEYS.has(key)) : keys, this.catalog.protocolVersion);
  }
  validateNestedRecordChildren(record, callName, componentCatalogId, currentPath, schema) {
    const callArgsSchema = callName !== void 0 ? this.resolveCallArgsSchema(record, callName, componentCatalogId) : void 0;
    const recordSchema = callName === void 0 ? narrowRecordSchema(schema, record) : void 0;
    for (const [k, v] of Object.entries(record)) {
      const childSchema = callName !== void 0 ? k === "args" ? callArgsSchema : void 0 : propertySchema2(recordSchema, k, record);
      this.validateNestedFunctions(v, componentCatalogId, `${currentPath}/${k}`, childSchema);
    }
  }
  resolveCallArgsSchema(record, rawName, componentCatalogId) {
    var _a2, _b, _c;
    if (!this.enforceIdentifiers) {
      return (_a2 = this.catalog.functions.get(rawName)) == null ? void 0 : _a2.schema;
    }
    if (rawName.startsWith("@")) {
      return (_b = getSystemFunctionApi(rawName)) == null ? void 0 : _b.schema;
    }
    const callCatalogId = record["catalogId"];
    if ((callCatalogId === void 0 || typeof callCatalogId === "string") && nestedCallRunsInCatalog(callCatalogId, this.catalog.id, {
      catalogIsDefault: componentCatalogId === void 0
    })) {
      return (_c = this.catalog.functions.get(rawName)) == null ? void 0 : _c.schema;
    }
    return void 0;
  }
  /**
   * Validates the arguments of a function call against the catalog definition.
   *
   * @param name Name of the function being called.
   * @param args Arguments supplied by the payload.
   * @return The parsed arguments object (including any schema defaults).
   * @throws {A2uiValidationError} If the function name, an argument name, or an
   *   argument value fails validation.
   */
  validateFunction(name, args) {
    var _a2;
    this.assertFunctionIdentifiers(name, args);
    const fn = this.enforceIdentifiers && name.startsWith("@") ? getSystemFunctionApi(name) : this.catalog.functions.get(name);
    if (!fn) {
      if (!this.allowUnknown) {
        throw new A2uiValidationError(`Unrecognized function '${name}'`);
      }
      return args ?? {};
    }
    if (!fn.schema) {
      if (args !== void 0 && (typeof args !== "object" || args === null || Array.isArray(args))) {
        throw new A2uiValidationError(`Validation failed for function '${name}': Expected object, received ${Array.isArray(args) ? "array" : typeof args}`, void 0, "VALIDATION_ERROR", { path: "/args" });
      }
      return args ?? {};
    }
    const result = fn.schema.safeParse(args ?? {});
    if (!result.success) {
      const formattedErrors = result.error.errors.map(formatZodIssue).join(", ");
      const details = zodIssuesToDetails(result.error.issues, "/args");
      throw new A2uiValidationError(`Validation failed for function '${name}': ${formattedErrors}`, details, "VALIDATION_ERROR", { path: (_a2 = details[0]) == null ? void 0 : _a2.path });
    }
    return result.data;
  }
  /**
   * Validates a surface theme against the catalog's theme schema.
   *
   * A catalog that declares no theme schema accepts any theme.
   *
   * @param theme Theme payload supplied on `createSurface`.
   * @return The parsed theme, which a schema may have defaulted or coerced.
   * @throws {A2uiValidationError} If the theme does not satisfy the schema.
   */
  validateTheme(theme) {
    var _a2;
    const themeSchema = this.catalog.themeSchema;
    if (!themeSchema)
      return theme;
    const result = themeSchema.safeParse(theme);
    if (!result.success) {
      const formattedErrors = result.error.errors.map(formatZodIssue).join(", ");
      const details = zodIssuesToDetails(result.error.issues, "/theme");
      throw new A2uiValidationError(`Validation failed for theme: ${formattedErrors}`, details, "VALIDATION_ERROR", { path: ((_a2 = details[0]) == null ? void 0 : _a2.path) ?? "/theme" });
    }
    return result.data;
  }
  /**
   * Asserts that an identifier is valid if identifier enforcement is enabled.
   *
   * @param name Identifier to check.
   * @param message Error message to use when validation fails.
   * @param allowLeadingAt Whether a leading `@` is permitted.
   * @param path Optional JSON Pointer path for error context.
   * @throws {A2uiValidationError} If identifier enforcement is active and `name` is invalid.
   */
  assertIdentifier(name, message, allowLeadingAt = false, path) {
    if (!this.enforceIdentifiers)
      return;
    if (!isValidUax31Identifier(name, allowLeadingAt)) {
      throw new A2uiValidationError(message, path ? [{ path, code: "invalid_value", message }] : void 0, "VALIDATION_ERROR", { path });
    }
  }
};
function zodIssuesToDetails(issues, prefix = "") {
  return issues.map((issue) => {
    const segments = issue.path.map((s) => String(s).replace(/~/g, "~0").replace(/\//g, "~1"));
    if (issue.code === "unrecognized_keys" && "keys" in issue && Array.isArray(issue.keys) && issue.keys.length > 0) {
      segments.push(String(issue.keys[0]).replace(/~/g, "~0").replace(/\//g, "~1"));
    }
    const relPath = segments.length > 0 ? `/${segments.join("/")}` : "";
    const fullPath = `${prefix}${relPath}` || "/";
    const isMissing = issue.code === "invalid_type" && "received" in issue && issue.received === "undefined" || issue.message === "Required";
    return {
      path: fullPath,
      code: isMissing ? "missing_field" : "invalid_value",
      message: issue.message
    };
  });
}
function stripStructuralKeys(comp) {
  const { id: _id, component: _component, ...properties } = comp;
  return properties;
}
function rethrowAt(path, check) {
  try {
    check();
  } catch (err) {
    if (err instanceof A2uiValidationError) {
      err.path = err.path && err.path !== "/" ? `${path}${err.path}` : path;
    }
    throw err;
  }
}
function returnTypeError(rawName, expected, received) {
  const msg = `Validation failed for function '${rawName}': Expected returnType '${expected}', received '${received}'`;
  return new A2uiValidationError(msg, [{ path: "/returnType", code: "invalid_value", message: msg }], "VALIDATION_ERROR", { path: "/returnType" });
}
var DYNAMIC_TYPE_REF = /^REF:[^|#]*#\/\$defs\/(DynamicString|DynamicNumber|DynamicBoolean|DynamicStringList|DynamicValue)(?:\||$)/;
var EXPECTED_DYNAMIC_RETURN_TYPES = {
  DynamicString: "string",
  DynamicNumber: "number",
  DynamicBoolean: "boolean",
  DynamicStringList: "array",
  DynamicValue: "any"
};
function innerZodSchema(schema) {
  var _a2;
  const def = schema._def;
  switch (def.typeName) {
    case "ZodOptional":
    case "ZodNullable":
    case "ZodDefault":
    case "ZodCatch":
    case "ZodReadonly":
      return def.innerType;
    case "ZodBranded":
      return def.type;
    case "ZodEffects":
      return def.schema;
    case "ZodPipeline":
      return def.out;
    case "ZodLazy":
      return (_a2 = def.getter) == null ? void 0 : _a2.call(def);
    default:
      return void 0;
  }
}
function unwrapZodSchema(schema) {
  let current = schema;
  for (let next = current && innerZodSchema(current); next; next = current && innerZodSchema(current)) {
    current = next;
  }
  return current;
}
function directDynamicReturnType(schema) {
  for (let current = schema; current; current = innerZodSchema(current)) {
    const desc = current.description;
    const match = typeof desc === "string" ? DYNAMIC_TYPE_REF.exec(desc) : null;
    if (match)
      return EXPECTED_DYNAMIC_RETURN_TYPES[match[1]];
  }
  return void 0;
}
function allowedReturnTypesForSchema(schema) {
  const direct = directDynamicReturnType(schema);
  if (direct !== void 0) {
    return direct === "any" ? void 0 : /* @__PURE__ */ new Set([direct]);
  }
  const core = unwrapZodSchema(schema);
  const def = core == null ? void 0 : core._def;
  if ((def == null ? void 0 : def.typeName) === "ZodIntersection" && def.left && def.right) {
    return allowedReturnTypesForSchema(def.left) ?? allowedReturnTypesForSchema(def.right);
  }
  if (((def == null ? void 0 : def.typeName) === "ZodUnion" || (def == null ? void 0 : def.typeName) === "ZodDiscriminatedUnion") && Array.isArray(def.options)) {
    return allowedReturnTypesForUnion(def.options);
  }
  return void 0;
}
function allowedReturnTypesForUnion(options) {
  const types = /* @__PURE__ */ new Set();
  for (const opt of options) {
    if (directDynamicReturnType(opt) === "any")
      return void 0;
    const branchTypes = allowedReturnTypesForSchema(opt);
    if (branchTypes) {
      for (const t of branchTypes)
        types.add(t);
    }
  }
  return types.size > 0 ? types : void 0;
}
function combineSchemas(schemas) {
  if (schemas.length === 0)
    return void 0;
  if (schemas.length === 1)
    return schemas[0];
  return external_exports.union(schemas);
}
function elementSchema(schema) {
  const core = unwrapZodSchema(schema);
  if (!core)
    return void 0;
  const def = core._def;
  if (def.typeName === "ZodArray") {
    return def.type;
  }
  if ((def.typeName === "ZodUnion" || def.typeName === "ZodDiscriminatedUnion") && Array.isArray(def.options) && directDynamicReturnType(schema) === void 0) {
    const matches = def.options.map((opt) => elementSchema(opt)).filter((item) => item !== void 0);
    return combineSchemas(matches);
  }
  return void 0;
}
function propertySchema2(schema, key, record) {
  var _a2;
  const core = unwrapZodSchema(schema);
  if (!core)
    return void 0;
  const def = core._def;
  switch (def.typeName) {
    case "ZodObject": {
      const shape = (_a2 = def.shape) == null ? void 0 : _a2.call(def);
      return shape && typeof shape === "object" ? shape[key] : void 0;
    }
    case "ZodRecord":
      return def.valueType;
    case "ZodIntersection":
      return propertySchema2(def.right, key, record) ?? propertySchema2(def.left, key, record);
    case "ZodUnion":
    case "ZodDiscriminatedUnion":
      return unionPropertySchema(schema, core, def.options, key, record);
    default:
      return void 0;
  }
}
function narrowUnionOptions(core, options, record) {
  if (!record)
    return options;
  const def = core._def;
  if (def.typeName === "ZodDiscriminatedUnion" && typeof def.discriminator === "string" && def.optionsMap instanceof Map) {
    const match = def.optionsMap.get(record[def.discriminator]);
    return match ? [match] : options;
  }
  const matching = options.filter((opt) => opt.safeParse(record).success);
  return matching.length > 0 ? matching : options;
}
function narrowRecordSchema(schema, record) {
  const core = unwrapZodSchema(schema);
  if (!core || directDynamicReturnType(schema) !== void 0) {
    return schema;
  }
  const def = core._def;
  if ((def.typeName === "ZodUnion" || def.typeName === "ZodDiscriminatedUnion") && Array.isArray(def.options)) {
    return combineSchemas(narrowUnionOptions(core, def.options, record));
  }
  return core;
}
function unionPropertySchema(schema, core, options, key, record) {
  if (!Array.isArray(options) || directDynamicReturnType(schema) !== void 0) {
    return void 0;
  }
  const active = narrowUnionOptions(core, options, record);
  const matches = active.map((opt) => propertySchema2(opt, key, record)).filter((found) => found !== void 0);
  return combineSchemas(matches);
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/rpc/rpc-handler.js
var RpcHandler = class {
  constructor(optionsOrCatalogs, outboundListener) {
    this.pendingAgentCalls = /* @__PURE__ */ new Map();
    this.isDisposed = false;
    if (Array.isArray(optionsOrCatalogs)) {
      this.catalogs = optionsOrCatalogs;
      this.outboundListener = outboundListener;
      this.defaultTimeoutMs = 3e4;
    } else {
      const options = optionsOrCatalogs ?? {};
      this.catalogs = options.catalogs ?? [];
      this.outboundListener = options.outboundListener;
      this.defaultTimeoutMs = options.defaultTimeoutMs ?? 3e4;
    }
  }
  /**
   * Whether this RPC handler has been disposed.
   */
  get disposed() {
    return this.isDisposed;
  }
  /**
   * Executes a remote renderer function requested by the server agent.
   *
   * @param message Inbound callRendererFunction message.
   * @param context DataContext for function execution.
   * @param isUserActivated Whether execution occurs in an active user gesture context.
   * @return A promise resolving to the renderer function response message.
   */
  async handleCallRendererFunction(message, context, isUserActivated = false) {
    var _a2;
    const validationError = this.validateInboundMessage(message);
    if (validationError) {
      await this.emitOutboundResponse(validationError);
      return validationError;
    }
    const { version, callRendererFunction } = message;
    const { surfaceId, functionCallId, callFunction } = callRendererFunction;
    if (surfaceId !== void 0 && ((_a2 = context == null ? void 0 : context.surface) == null ? void 0 : _a2.id) !== surfaceId) {
      const errorResponse = this.createResponseError(functionCallId, RpcErrorCode.INVALID_FUNCTION_CALL, `Surface not found: ${surfaceId}`, version);
      await this.emitOutboundResponse(errorResponse);
      return errorResponse;
    }
    const call = callFunction["@call"] ?? callFunction.call;
    const { catalogId, args } = callFunction;
    const resolved = this.resolveFunctionImplementation(catalogId, call, context, version);
    if ("error" in resolved) {
      const errorResponse = this.createResponseError(functionCallId, RpcErrorCode.INVALID_FUNCTION_CALL, resolved.error, version);
      await this.emitOutboundResponse(errorResponse);
      return errorResponse;
    }
    const accessError = this.checkExecutionPermissions(resolved.funcImpl, call, isUserActivated);
    if (accessError) {
      const errorResponse = this.createResponseError(functionCallId, RpcErrorCode.INVALID_FUNCTION_CALL, accessError, version);
      await this.emitOutboundResponse(errorResponse);
      return errorResponse;
    }
    const effectiveContext = withAgentCaller(this.ensureDataContext(context, resolved.catalog, functionCallId), isUserActivated);
    const scopedContext = resolved.catalog.id ? withActiveCallCatalogId(effectiveContext, resolved.catalog.id, resolved.catalog) : effectiveContext;
    const nestedAccessError = this.checkNestedArgumentPermissions(args, scopedContext, resolved.catalog, isUserActivated);
    if (nestedAccessError) {
      const errorResponse = this.createResponseError(functionCallId, nestedAccessError.code, nestedAccessError.message, version);
      await this.emitOutboundResponse(errorResponse);
      return errorResponse;
    }
    const resolvedArgsResult = this.resolveDynamicArguments(args, scopedContext, isUserActivated);
    if ("error" in resolvedArgsResult) {
      const errorResponse = this.createResponseError(functionCallId, resolvedArgsResult.code, resolvedArgsResult.error, version);
      await this.emitOutboundResponse(errorResponse);
      return errorResponse;
    }
    const settledResult = await this.settleResolvedArguments(resolvedArgsResult.args);
    if ("error" in settledResult) {
      const errorResponse = this.createResponseError(functionCallId, settledResult.code, settledResult.error, version);
      await this.emitOutboundResponse(errorResponse);
      return errorResponse;
    }
    const parsedArgsResult = this.parseArguments(resolved.catalog, resolved.funcImpl, settledResult.args, call);
    if ("error" in parsedArgsResult) {
      const errorResponse = this.createResponseError(functionCallId, RpcErrorCode.INVALID_FUNCTION_CALL, parsedArgsResult.error, version);
      await this.emitOutboundResponse(errorResponse);
      return errorResponse;
    }
    const response = await this.executeFunctionSafely(resolved.funcImpl, parsedArgsResult.args, scopedContext, functionCallId, version);
    await this.emitOutboundResponse(response);
    return response;
  }
  /**
   * Processes an inbound agent function response to resolve or reject the matching pending outbound call.
   *
   * @param message Inbound agent function response message.
   */
  handleAgentFunctionResponse(message) {
    if (!message || !message.agentFunctionResponse)
      return;
    const { functionCallId, value, error } = message.agentFunctionResponse;
    const pending = this.pendingAgentCalls.get(functionCallId);
    if (!pending)
      return;
    this.pendingAgentCalls.delete(functionCallId);
    if (error) {
      const errCode = error.code ?? RpcErrorCode.UNKNOWN_ERROR;
      const errMsg = error.message ?? "Agent function execution failed";
      pending.reject(new A2uiRpcError(errMsg, errCode, functionCallId, error));
    } else {
      pending.resolve(value);
    }
  }
  /**
   * Invokes a remote function on the server agent using an options bag.
   *
   * @template T Expected return value type of the agent function.
   * @param surfaceId Identifier of the surface requesting execution.
   * @param call Function call details.
   * @param options Optional invocation options (custom functionCallId, timeoutMs).
   * @return A promise resolving to the agent function return value.
   * @throws {A2uiRpcError} If the handler is disposed, no listener is configured, the call is invalid or duplicate, or invocation times out or fails.
   */
  callAgentFunction(surfaceId, call, options) {
    if (this.isDisposed) {
      return Promise.reject(new A2uiRpcError("RpcHandler has been disposed.", RpcErrorCode.DISPOSED));
    }
    if (!this.outboundListener) {
      return Promise.reject(new A2uiRpcError("Cannot call agent function without outboundListener configured.", RpcErrorCode.NO_LISTENER));
    }
    const callName = (call == null ? void 0 : call["@call"]) ?? (call == null ? void 0 : call.call);
    if (!call || !callName) {
      return Promise.reject(new A2uiRpcError("Missing or invalid function call name.", RpcErrorCode.INVALID_FUNCTION_CALL));
    }
    const opts = options ?? {};
    const functionCallId = opts.functionCallId ?? this.generateFunctionCallId();
    const effectiveTimeoutMs = opts.timeoutMs ?? this.defaultTimeoutMs;
    if (this.pendingAgentCalls.has(functionCallId)) {
      return Promise.reject(new A2uiRpcError(`A call with functionCallId '${functionCallId}' is already pending.`, RpcErrorCode.DUPLICATE, functionCallId));
    }
    const normalized = {
      functionCallId,
      call,
      effectiveTimeoutMs,
      version: opts.version
    };
    return this.dispatchAgentCall(surfaceId, normalized);
  }
  /**
   * Cancels all pending agent function calls originating from the given surface.
   *
   * Each pending call is rejected with an `A2uiRpcError` whose code is
   * `CANCELLED`. `DataContext` does not report such a rejection, so a
   * renderer may call this to reset a surface that it keeps.
   *
   * @param surfaceId Identifier of the surface whose pending calls should be cancelled.
   */
  cancelSurfaceCalls(surfaceId) {
    for (const [id, pending] of Array.from(this.pendingAgentCalls.entries())) {
      if (pending.surfaceId === surfaceId) {
        pending.reject(new A2uiRpcError(`Pending calls for surface '${surfaceId}' were cancelled.`, RpcErrorCode.CANCELLED, id));
      }
    }
  }
  /**
   * Disposes the RPC handler: cancels all pending agent function calls with a
   * `CANCELLED` error, rejects later calls with `DISPOSED`, and removes the
   * outbound listener.
   *
   * @param reason Optional reason, added to the `CANCELLED` error messages.
   */
  dispose(reason) {
    if (this.isDisposed)
      return;
    this.isDisposed = true;
    this.outboundListener = void 0;
    const suffix = reason !== void 0 && reason.length > 0 ? `: ${reason}` : ".";
    for (const [id, pending] of Array.from(this.pendingAgentCalls.entries())) {
      pending.reject(new A2uiRpcError(`RpcHandler disposed while call '${id}' was pending${suffix}`, RpcErrorCode.CANCELLED, id));
    }
    this.pendingAgentCalls.clear();
  }
  /**
   * Sends an outbound renderer response message to the outbound listener.
   *
   * @param response Renderer function response message to transmit.
   */
  async emitOutboundResponse(response) {
    if (this.outboundListener) {
      try {
        const res = this.outboundListener(response);
        if (res && typeof res.catch === "function") {
          await res;
        }
      } catch {
      }
    }
  }
  /**
   * Validates an inbound renderer function call message.
   *
   * @param message Inbound message to validate.
   * @return An error response if validation fails; otherwise `null`.
   */
  validateInboundMessage(message) {
    var _a2, _b, _c;
    if (!message) {
      return this.createResponseError("unknown", RpcErrorCode.INVALID_FUNCTION_CALL, "Inbound message is null or undefined.", "unknown");
    }
    const version = message.version;
    if (this.isDisposed) {
      return this.createResponseError(((_a2 = message.callRendererFunction) == null ? void 0 : _a2.functionCallId) ?? "unknown", RpcErrorCode.DISPOSED, "RpcHandler has been disposed.", version);
    }
    if (!((_b = message.callRendererFunction) == null ? void 0 : _b.callFunction)) {
      return this.createResponseError(((_c = message.callRendererFunction) == null ? void 0 : _c.functionCallId) ?? "unknown", RpcErrorCode.INVALID_FUNCTION_CALL, "Malformed message: missing callRendererFunction or callFunction.", version);
    }
    return null;
  }
  /**
   * Resolves the catalog and function implementation for the requested call.
   *
   * @param catalogId Optional catalog identifier specified in the call.
   * @param call Function name to resolve.
   * @param context Optional data context providing a default surface catalog.
   * @param expectedVersion Optional protocol version to check compatibility against.
   * @return The resolved function implementation and catalog, or an error descriptor.
   */
  resolveFunctionImplementation(catalogId, call, context, expectedVersion) {
    var _a2, _b, _c, _d;
    let catalog;
    if (catalogId) {
      const surfaceCatalog = (_b = (_a2 = context == null ? void 0 : context.surface) == null ? void 0 : _a2.availableCatalogs) == null ? void 0 : _b.get(catalogId);
      const handlerCatalog = this.catalogs.find((c) => c.id === catalogId);
      const surfaceFunc = (_c = surfaceCatalog == null ? void 0 : surfaceCatalog.functions) == null ? void 0 : _c.get(call);
      catalog = typeof (surfaceFunc == null ? void 0 : surfaceFunc.execute) === "function" ? surfaceCatalog : handlerCatalog ?? surfaceCatalog;
      if (!catalog) {
        return { error: `Catalog not found: ${catalogId}` };
      }
    }
    if (!catalog) {
      return { error: "No catalog available for function resolution." };
    }
    if (catalog.protocolVersion && expectedVersion) {
      if (!isCatalogVersionCompatible(catalog.protocolVersion, expectedVersion)) {
        return {
          error: `Catalog '${catalog.id}' specification version (${catalog.protocolVersion}) does not match message protocol version (${expectedVersion}).`
        };
      }
    }
    const funcImpl = (_d = catalog.functions) == null ? void 0 : _d.get(call);
    if (!funcImpl) {
      return { error: `Function not found: ${call}` };
    }
    return { funcImpl, catalog };
  }
  /**
   * Ensures a valid DataContext is available for dynamic argument resolution and function execution.
   *
   * @param context Optional context supplied by the caller.
   * @param catalog Resolved target catalog.
   * @param functionCallId Function call identifier for fallback surface naming.
   * @return A DataContext backed by the caller's surface or an isolated empty fallback surface.
   */
  ensureDataContext(context, catalog, functionCallId) {
    if (context instanceof DataContext && context.surface) {
      return context;
    }
    const availableCatalogs = /* @__PURE__ */ new Map();
    for (const cat of this.catalogs) {
      if (catalog.protocolVersion && cat.protocolVersion && isCatalogVersionCompatible(catalog.protocolVersion, cat.protocolVersion)) {
        availableCatalogs.set(cat.id, cat);
      }
    }
    availableCatalogs.set(catalog.id, catalog);
    const fallbackSurface = new SurfaceModel(`_rpc_fallback_${functionCallId || "default"}`, catalog, availableCatalogs);
    return new DataContext(fallbackSurface, "/");
  }
  /**
   * Resolves dynamic values (`@path` bindings and `@call` expressions) inside function arguments.
   *
   * @param args Raw arguments dictionary from the call payload.
   * @param context DataContext used to evaluate dynamic expressions.
   * @param isUserActivated Whether execution occurs in an active user gesture context.
   * @return The resolved arguments dictionary, or an error descriptor if expression evaluation fails.
   */
  resolveDynamicArguments(args, context, isUserActivated) {
    var _a2;
    if (args === void 0 || typeof args !== "object" || args === null || Array.isArray(args)) {
      return { args };
    }
    const resolvedArgs = {};
    let expressionError;
    let errorCode = RpcErrorCode.EXECUTION_ERROR;
    const errorSub = (_a2 = context.surface) == null ? void 0 : _a2.onError.subscribe((err) => {
      if (!expressionError && (err == null ? void 0 : err.code) === "EXPRESSION_ERROR") {
        expressionError = err.message || "An error occurred during function execution.";
      }
    });
    try {
      for (const [key, val] of Object.entries(args)) {
        Object.defineProperty(resolvedArgs, key, {
          value: resolveArgumentValue(context, val, 1, isUserActivated, {
            allowAgentRouting: false
          }),
          enumerable: true,
          writable: true,
          configurable: true
        });
      }
    } catch (err) {
      if (isInvalidFunctionCallError(err)) {
        errorCode = RpcErrorCode.INVALID_FUNCTION_CALL;
      }
      expressionError = this.extractErrorMessage(err) || "An error occurred during function execution.";
    } finally {
      errorSub == null ? void 0 : errorSub.unsubscribe();
    }
    if (expressionError) {
      return { error: expressionError, code: errorCode };
    }
    return { args: resolvedArgs };
  }
  async settleResolvedArguments(rawArgs) {
    let settledArgs;
    try {
      settledArgs = await settleDeep(rawArgs);
    } catch (err) {
      return {
        error: this.extractErrorMessage(err) || "An error occurred during function execution.",
        code: isInvalidFunctionCallError(err) ? RpcErrorCode.INVALID_FUNCTION_CALL : RpcErrorCode.EXECUTION_ERROR
      };
    }
    const failedArg = findFailedArgument(settledArgs);
    if (failedArg) {
      return {
        error: (failedArg.error === void 0 ? "" : this.extractErrorMessage(failedArg.error)) || "An argument of the function call could not be resolved.",
        code: isInvalidFunctionCallError(failedArg.error) ? RpcErrorCode.INVALID_FUNCTION_CALL : RpcErrorCode.EXECUTION_ERROR
      };
    }
    return { args: settledArgs };
  }
  checkNestedArgumentPermissions(args, context, activeCatalog, isUserActivated) {
    if (!args || typeof args !== "object" || Array.isArray(args)) {
      return null;
    }
    const stack = Object.values(args).reverse().map((value) => ({ value, depth: 0 }));
    let exceededMaxDepth = false;
    while (stack.length > 0) {
      const { value, depth } = stack.pop();
      if (depth > MAX_DYNAMIC_VALUE_DEPTH) {
        exceededMaxDepth = true;
        continue;
      }
      const step = this.inspectNestedNode(value, context, activeCatalog, isUserActivated);
      if (step.error) {
        return { code: RpcErrorCode.INVALID_FUNCTION_CALL, message: step.error };
      }
      for (let i = step.children.length - 1; i >= 0; i--) {
        stack.push({ value: step.children[i], depth: depth + 1 });
      }
    }
    if (exceededMaxDepth) {
      return {
        code: RpcErrorCode.EXECUTION_ERROR,
        message: `Maximum dynamic value nesting depth exceeded (${MAX_DYNAMIC_VALUE_DEPTH})`
      };
    }
    return null;
  }
  inspectNestedNode(value, context, activeCatalog, isUserActivated) {
    if (Array.isArray(value)) {
      return { children: value };
    }
    if (!value || typeof value !== "object") {
      return { children: [] };
    }
    const rec = value;
    if (typeof rec["@call"] === "string") {
      const error = this.checkNestedCallRecord(rec, context, activeCatalog, isUserActivated);
      if (error) {
        return { error, children: [] };
      }
      const rawArgs = rec["args"];
      if (rawArgs && typeof rawArgs === "object" && !Array.isArray(rawArgs)) {
        return { children: Object.values(rawArgs) };
      }
      return { children: rawArgs !== void 0 ? [rawArgs] : [] };
    }
    return { children: Object.values(rec) };
  }
  checkNestedCallRecord(rec, context, activeCatalog, isUserActivated) {
    var _a2;
    const callName = rec["@call"];
    if (typeof callName !== "string" || callName.startsWith("@")) {
      return null;
    }
    const cat = this.resolveNestedCallCatalog(rec, context, activeCatalog);
    const fn = (_a2 = cat == null ? void 0 : cat.functions) == null ? void 0 : _a2.get(callName);
    if (!fn)
      return null;
    return this.checkExecutionPermissions(fn, callName, isUserActivated);
  }
  resolveNestedCallCatalog(callObj, context, activeCatalog) {
    var _a2, _b, _c;
    const rawCatalogId = callObj["catalogId"];
    if ("catalogId" in callObj && rawCatalogId !== void 0 && typeof rawCatalogId !== "string") {
      return void 0;
    }
    if (typeof rawCatalogId === "string") {
      if (activeCatalog.id === rawCatalogId) {
        return activeCatalog;
      }
      const surface = context.surface;
      return ((_a2 = surface == null ? void 0 : surface.availableCatalogs) == null ? void 0 : _a2.get(rawCatalogId)) ?? (((_b = surface == null ? void 0 : surface.defaultCatalog) == null ? void 0 : _b.id) === rawCatalogId ? surface.defaultCatalog : void 0);
    }
    return (_c = context.surface) == null ? void 0 : _c.defaultCatalog;
  }
  /**
   * Verifies caller boundary permissions and user activation requirements for a function.
   *
   * @param funcImpl Function declaration or implementation to inspect.
   * @param call Function name being invoked.
   * @param isUserActivated Whether execution occurs within an active user gesture context.
   * @return An error message if permissions are not satisfied; otherwise `null`.
   */
  checkExecutionPermissions(funcImpl, call, isUserActivated) {
    const boundary = funcImpl.allowedCallers ?? "rendererOnly";
    const isAllowedCaller = boundary === "rendererOrAgent" || boundary === "agentOnly";
    if (!isAllowedCaller) {
      return `Function '${call}' cannot be called by agent (allowedCallers is ${boundary}).`;
    }
    if (funcImpl.requiresUserActivation && !isUserActivated) {
      return `Function '${call}' requires user activation context to execute.`;
    }
    return null;
  }
  /**
   * Validates and parses function arguments against the catalog function schema.
   *
   * @param catalog Catalog declaring the function.
   * @param _funcImpl Function implementation.
   * @param args Raw argument dictionary.
   * @param call Function name being invoked.
   * @return Parsed arguments on success, or an error descriptor on validation failure.
   */
  parseArguments(catalog, _funcImpl, args, call) {
    try {
      const parsed = new PayloadValidator(catalog, { allowUnknownElements: false }).validateFunction(call, args);
      return { args: parsed };
    } catch (err) {
      const errMsg = this.extractErrorMessage(err);
      return { error: `Invalid function arguments for '${call}': ${errMsg}` };
    }
  }
  /**
   * Executes a catalog function implementation, catching unhandled exceptions and formatting the response.
   *
   * Unwraps reactive signals and maps any thrown errors to an `EXECUTION_ERROR` response.
   *
   * @param funcImpl Function implementation to execute.
   * @param args Validated function arguments.
   * @param context Data context for function evaluation.
   * @param functionCallId Identifier of the function call.
   * @param version Protocol version for the response message.
   * @return A promise resolving to the renderer function response message.
   */
  async executeFunctionSafely(funcImpl, args, context, functionCallId, version) {
    const respVersion = version || "1.0";
    try {
      const rawResult = await Promise.resolve(funcImpl.execute(args, context));
      const unwrapped = isSignal(rawResult) ? getValue(rawResult) : rawResult;
      const value = unwrapped !== void 0 ? unwrapped : null;
      return {
        version: respVersion,
        rendererFunctionResponse: {
          functionCallId,
          value
        }
      };
    } catch (err) {
      const errMsg = this.extractErrorMessage(err);
      const code = isInvalidFunctionCallError(err) ? RpcErrorCode.INVALID_FUNCTION_CALL : RpcErrorCode.EXECUTION_ERROR;
      return {
        version: respVersion,
        rendererFunctionResponse: {
          functionCallId,
          error: {
            code,
            message: errMsg || "An error occurred during function execution."
          }
        }
      };
    }
  }
  /**
   * Generates a unique function call identifier.
   *
   * @return A unique call identifier string.
   */
  generateFunctionCallId() {
    var _a2;
    if (typeof ((_a2 = globalThis.crypto) == null ? void 0 : _a2.randomUUID) === "function") {
      return globalThis.crypto.randomUUID();
    }
    const randSuffix = Math.random().toString(36).substring(2, 15).padEnd(13, "0");
    return `call-${Date.now()}-${randSuffix}`;
  }
  /**
   * Dispatches an outbound agent function call and registers a pending promise with timeout handling.
   *
   * @template T Expected return value type.
   * @param surfaceId Identifier of the surface initiating the call.
   * @param callInfo Normalized agent call parameters.
   * @return A promise resolving to the agent function return value.
   */
  dispatchAgentCall(surfaceId, callInfo) {
    const { functionCallId, call, effectiveTimeoutMs, version } = callInfo;
    return new Promise((resolve, reject) => {
      let timer;
      const cleanup = () => {
        if (timer) {
          clearTimeout(timer);
          timer = void 0;
        }
        this.pendingAgentCalls.delete(functionCallId);
      };
      const callName = (call["@call"] ?? call.call) || "unknown";
      timer = this.createTimeoutTimer(functionCallId, callName, effectiveTimeoutMs, cleanup, reject);
      this.pendingAgentCalls.set(functionCallId, {
        surfaceId,
        resolve: (val) => {
          cleanup();
          resolve(val);
        },
        reject: (err) => {
          cleanup();
          reject(err);
        }
      });
      this.sendOutboundMessage(surfaceId, functionCallId, call, version, cleanup, reject);
    });
  }
  /**
   * Creates a timeout timer for a pending agent function call.
   *
   * @param functionCallId Identifier of the pending function call.
   * @param callName Name of the function being called.
   * @param timeoutMs Duration in milliseconds before timeout expiry.
   * @param cleanup Teardown callback to invoke when the timer fires.
   * @param reject Rejection callback to reject the pending promise with a `TIMEOUT` error.
   * @return The timer handle, or `undefined` if timeout is disabled.
   */
  createTimeoutTimer(functionCallId, callName, timeoutMs, cleanup, reject) {
    if (timeoutMs <= 0)
      return void 0;
    return setTimeout(() => {
      if (this.pendingAgentCalls.delete(functionCallId)) {
        cleanup();
        reject(new A2uiRpcError(`Agent function call '${callName}' timed out after ${timeoutMs}ms.`, RpcErrorCode.TIMEOUT, functionCallId));
      }
    }, timeoutMs);
  }
  /**
   * Transmits an outbound callAgentFunction message to the registered outbound listener.
   *
   * @param surfaceId Identifier of the surface initiating the call.
   * @param functionCallId Identifier of the function call.
   * @param call Function call specification.
   * @param version Optional protocol version string.
   * @param cleanup Teardown callback invoked on failure.
   * @param reject Rejection callback invoked if transmission throws or rejects.
   */
  sendOutboundMessage(surfaceId, functionCallId, call, version, cleanup, reject) {
    const { call: unprefixedCallName, "@call": callName, ...rest } = call;
    const callFunction = { "@call": callName ?? unprefixedCallName, ...rest };
    const outboundMsg = {
      version: version || "1.0",
      callAgentFunction: {
        surfaceId,
        functionCallId,
        callFunction
      }
    };
    try {
      const result = this.outboundListener(outboundMsg);
      if (result && typeof result.catch === "function") {
        result.catch((err) => {
          cleanup();
          reject(err);
        });
      }
    } catch (err) {
      cleanup();
      reject(err);
    }
  }
  /**
   * Extracts a human-readable message string from an unknown error value.
   *
   * @param err Unknown error caught in a try/catch block.
   * @return Formatted error message string.
   */
  extractErrorMessage(err) {
    return err instanceof Error ? err.message : String(err);
  }
  /**
   * Constructs a renderer function error response message.
   *
   * @param functionCallId Identifier of the function call that failed.
   * @param code RPC error code or string category.
   * @param message Human-readable error description.
   * @param version Protocol version string.
   * @return Formatted renderer function response message containing the error.
   */
  createResponseError(functionCallId, code, message, version) {
    return {
      version: version || "1.0",
      rendererFunctionResponse: {
        functionCallId,
        error: { code, message }
      }
    };
  }
};

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/state/component-graph-bound.js
var ComponentGraphBound = class _ComponentGraphBound {
  constructor() {
    this.children = /* @__PURE__ */ new Map();
    this.parents = /* @__PURE__ */ new Map();
    this.heights = /* @__PURE__ */ new Map();
    this.maxHeight = 0;
  }
  /**
   * Builds the bound of a graph.
   *
   * @param graph Each component id with the ids it references, held or not.
   * @return The bound, or undefined when the graph holds a cycle, which a
   *     graph may hold and still pass a check that starts only at the root.
   */
  static of(graph) {
    const bound = new _ComponentGraphBound();
    for (const [id, children] of graph) {
      bound.setChildren(id, children);
    }
    const waiting = /* @__PURE__ */ new Set();
    for (const start of graph.keys()) {
      if (bound.heights.has(start))
        continue;
      const stack = [
        { id: start, childIndex: 0, height: 0 }
      ];
      waiting.add(start);
      while (stack.length > 0) {
        const frame = stack[stack.length - 1];
        const children = bound.children.get(frame.id) ?? [];
        let ready = true;
        while (frame.childIndex < children.length) {
          const child = children[frame.childIndex];
          frame.childIndex++;
          if (!graph.has(child))
            continue;
          const below = bound.heights.get(child);
          if (below === void 0) {
            if (waiting.has(child))
              return void 0;
            frame.childIndex--;
            stack.push({ id: child, childIndex: 0, height: 0 });
            waiting.add(child);
            ready = false;
            break;
          }
          if (below >= frame.height)
            frame.height = below + 1;
        }
        if (!ready)
          continue;
        bound.heights.set(frame.id, frame.height);
        if (frame.height > bound.maxHeight)
          bound.maxHeight = frame.height;
        waiting.delete(frame.id);
        stack.pop();
      }
    }
    return bound;
  }
  /** The ids the component `id` references, held or not, in order. */
  childrenOf(id) {
    return this.children.get(id) ?? [];
  }
  /** The components that reference `id`. */
  parentsOf(id) {
    return this.parents.get(id) ?? /* @__PURE__ */ new Set();
  }
  setChildren(id, children) {
    var _a2;
    for (const child of this.children.get(id) ?? []) {
      (_a2 = this.parents.get(child)) == null ? void 0 : _a2.delete(id);
    }
    for (const child of children) {
      let parents = this.parents.get(child);
      if (!parents) {
        parents = /* @__PURE__ */ new Set();
        this.parents.set(child, parents);
      }
      parents.add(id);
    }
    this.children.set(id, children);
  }
  /**
   * Updates the bound to the graph with `batch` applied, and tells whether it
   * shows that graph has no self-reference, no cycle and no chain of more
   * than `limit` references.
   *
   * The references and parents are updated whatever the answer, so
   * `childrenOf` and `parentsOf` describe the graph with the batch applied.
   * False means the bound cannot show the graph passes, not that it fails,
   * and leaves the heights unusable.
   *
   * @param batch Each component of the batch with the ids it references.
   * @param limit The longest chain allowed.
   * @param held Whether the graph holds an id before the batch.
   */
  admits(batch, limit, held) {
    for (const [id, children] of batch) {
      this.setChildren(id, children);
    }
    if (this.maxHeight > limit)
      return false;
    for (const [id, children] of batch) {
      if (children.includes(id))
        return false;
    }
    const holds = (id) => batch.has(id) || held(id);
    const rising = [];
    for (const [id, children] of batch) {
      let height = 0;
      for (const child of children) {
        const below = this.heights.get(child) ?? 0;
        if (holds(child) && below >= height)
          height = below + 1;
      }
      this.heights.set(id, height);
      rising.push(id);
    }
    for (let next = 0; next < rising.length; next++) {
      const id = rising[next];
      const height = this.heights.get(id) ?? 0;
      if (height > limit)
        return false;
      if (height > this.maxHeight)
        this.maxHeight = height;
      for (const parent of this.parents.get(id) ?? []) {
        if ((this.heights.get(parent) ?? 0) <= height) {
          this.heights.set(parent, height + 1);
          rising.push(parent);
        }
      }
    }
    return true;
  }
};
var ComponentsWatcher = class _ComponentsWatcher {
  constructor() {
    this.count = 0;
    this.seenCatalogs = /* @__PURE__ */ new Set();
  }
  /** The watcher of `model`, which starts following it on first use. */
  static of(model) {
    let watcher = watchers.get(model);
    if (!watcher) {
      watcher = new _ComponentsWatcher();
      watcher.watch(model);
      watchers.set(model, watcher);
    }
    return watcher;
  }
  /** How many changes have been counted. */
  get changes() {
    return this.count;
  }
  /**
   * The catalogs of every component the model has held since the watcher
   * started, including components since removed.
   */
  get catalogs() {
    return this.seenCatalogs;
  }
  watch(model) {
    const updates = /* @__PURE__ */ new Map();
    const bump = () => {
      this.count++;
    };
    const follow = (component) => {
      var _a2;
      this.seenCatalogs.add(component.catalog);
      (_a2 = updates.get(component.id)) == null ? void 0 : _a2.unsubscribe();
      updates.set(component.id, component.onUpdated.subscribe(bump));
    };
    for (const component of model.values) {
      follow(component);
    }
    model.onCreated.subscribe((component) => {
      this.count++;
      follow(component);
    });
    model.onDeleted.subscribe((id) => {
      var _a2;
      this.count++;
      (_a2 = updates.get(id)) == null ? void 0 : _a2.unsubscribe();
      updates.delete(id);
    });
  }
};
var watchers = /* @__PURE__ */ new WeakMap();

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/state/validation-helpers.js
var catalogRules = /* @__PURE__ */ new WeakMap();
function validateComponentGraph(surface, newComponents, validationConfig, resolveCatalog, graphBounds) {
  const model = surface.componentsModel;
  const recorded = graphBounds.get(model);
  graphBounds.delete(model);
  if (!validationConfig || !defersGraphChecks(validationConfig)) {
    validateCompositionConstraints(surface, newComponents, resolveCatalog, validationConfig);
    validateCandidateTopology(surface, newComponents, resolveCatalog, validationConfig);
    return void 0;
  }
  const batch = batchGraph(surface, newComponents, resolveCatalog);
  const rootId = validationConfig.rootId ?? surface.rootId;
  if (batch && recorded && recorded.changes === ComponentsWatcher.of(model).changes && (validationConfig.allowMissingRoot || batch.children.has(rootId) || model.has(rootId))) {
    const { bound } = recorded;
    const previousChildren = /* @__PURE__ */ new Map();
    for (const id of batch.children.keys()) {
      previousChildren.set(id, bound.childrenOf(id));
    }
    const admitted = bound.admits(batch.children, validationConfig.maxDepth ?? MAX_GLOBAL_DEPTH, (id) => model.has(id));
    if (!compositionHolds(surface, batch, previousChildren, bound, validationConfig)) {
      validateCompositionConstraints(surface, newComponents, resolveCatalog, validationConfig);
    }
    if (admitted)
      return bound;
    const candidateGraph2 = validateCandidateTopology(surface, newComponents, resolveCatalog, validationConfig, true);
    return candidateGraph2 ? ComponentGraphBound.of(candidateGraph2) : void 0;
  }
  validateCompositionConstraints(surface, newComponents, resolveCatalog, validationConfig);
  const candidateGraph = validateCandidateTopology(surface, newComponents, resolveCatalog, validationConfig, true);
  return candidateGraph ? ComponentGraphBound.of(candidateGraph) : void 0;
}
function recordComponentGraphBound(model, bound, graphBounds) {
  graphBounds.set(model, { bound, changes: ComponentsWatcher.of(model).changes });
}
function defersGraphChecks(validationConfig) {
  return validationConfig !== void 0 && validationConfig.allowDanglingReferences === true && (validationConfig.allowOrphanComponents === true || validationConfig.allowMissingRoot === true);
}
function batchGraph(surface, newComponents, resolveCatalog) {
  var _a2, _b, _c, _d;
  const batch = { children: /* @__PURE__ */ new Map(), types: /* @__PURE__ */ new Map(), catalogs: /* @__PURE__ */ new Map() };
  for (const comp of newComponents) {
    const { id, component } = comp;
    if (typeof id !== "string" || !id)
      continue;
    const catalog = resolveCatalog(comp, surface);
    const type = (typeof component === "string" ? component : (_a2 = surface.componentsModel.get(id)) == null ? void 0 : _a2.type) || "";
    if (!type || catalog.components.size === 0)
      return void 0;
    const { properties } = componentPayloadState(comp, surface.protocolVersion, (_b = catalog.components.get(type)) == null ? void 0 : _b.schema, { defaultCatalogSchema: (_d = (_c = surface.defaultCatalog) == null ? void 0 : _c.components.get(type)) == null ? void 0 : _d.schema });
    const children = Array.from(getComponentReferences({ ...properties, id, component: type }, catalog.componentRefMap), ([childId]) => childId);
    batch.children.set(id, children);
    batch.types.set(id, type);
    batch.catalogs.set(id, catalog);
  }
  return batch;
}
function compositionHolds(surface, batch, previousChildren, bound, validationConfig) {
  if (!hasCompositionRules(surface, batch.catalogs.values(), validationConfig))
    return true;
  const rootId = compositionRootId(surface, validationConfig);
  const model = surface.componentsModel;
  const typeMap = {
    get: (id) => {
      var _a2;
      return batch.types.get(id) ?? ((_a2 = model.get(id)) == null ? void 0 : _a2.type);
    }
  };
  const moved = /* @__PURE__ */ new Set();
  const holding = /* @__PURE__ */ new Map();
  for (const [id, children] of batch.children) {
    for (const child of children) {
      if (!batch.children.has(child))
        moved.add(child);
    }
    for (const child of previousChildren.get(id) ?? []) {
      if (!batch.children.has(child))
        moved.add(child);
    }
    for (const parent of bound.parentsOf(id)) {
      if (batch.children.has(parent))
        continue;
      const held = holding.get(parent);
      if (held) {
        held.push(id);
      } else {
        holding.set(parent, [id]);
      }
    }
  }
  const componentApiOf = (id) => {
    var _a2;
    const componentType = typeMap.get(id);
    if (!componentType)
      return void 0;
    const catalog = batch.catalogs.get(id) ?? ((_a2 = model.get(id)) == null ? void 0 : _a2.catalog);
    const componentApi = catalog == null ? void 0 : catalog.components.get(componentType);
    return componentApi ? { componentType, componentApi } : void 0;
  };
  const checkParents = (id) => {
    const entry = componentApiOf(id);
    if (!entry)
      return;
    const { componentType, componentApi } = entry;
    if (componentApi.allowedParents && componentApi.allowedParents.length > 0) {
      const parents = Array.from(bound.parentsOf(id), (parentId) => ({
        parentId,
        parentType: typeMap.get(parentId) || "Unknown"
      }));
      validateParentConstraints(id, componentType, componentApi.allowedParents, parents, rootId);
    }
  };
  const checkChildren = (id, children) => {
    const entry = componentApiOf(id);
    if (!entry)
      return;
    const { componentType, componentApi } = entry;
    if (componentApi.allowedChildren && componentApi.allowedChildren.length > 0) {
      validateChildConstraints(id, componentType, componentApi.allowedChildren, children, typeMap);
    }
  };
  try {
    for (const id of batch.children.keys()) {
      checkParents(id);
      checkChildren(id, bound.childrenOf(id));
    }
    for (const id of moved)
      checkParents(id);
    for (const [id, held] of holding)
      checkChildren(id, held);
  } catch {
    return false;
  }
  return true;
}
function hasCompositionRules(surface, batchCatalogs, validationConfig) {
  const declaresRules = (catalog) => {
    let rules = catalogRules.get(catalog);
    if (rules === void 0) {
      rules = Array.from(catalog.components.values()).some((api) => api.allowedParents !== void 0 && api.allowedParents.length > 0 || api.allowedChildren !== void 0 && api.allowedChildren.length > 0);
      catalogRules.set(catalog, rules);
    }
    return rules;
  };
  for (const catalog of batchCatalogs) {
    if (declaresRules(catalog))
      return true;
  }
  if (defersGraphChecks(validationConfig)) {
    for (const catalog of ComponentsWatcher.of(surface.componentsModel).catalogs) {
      if (declaresRules(catalog))
        return true;
    }
    return false;
  }
  const surfaceCatalogs = new Set(surface.availableCatalogs.values());
  if (surface.defaultCatalog)
    surfaceCatalogs.add(surface.defaultCatalog);
  for (const catalog of surfaceCatalogs) {
    if (declaresRules(catalog))
      return true;
  }
  for (const component of surface.componentsModel.values) {
    if (!surfaceCatalogs.has(component.catalog) && declaresRules(component.catalog)) {
      return true;
    }
  }
  return false;
}
function compositionRootId(surface, validationConfig) {
  return (validationConfig == null ? void 0 : validationConfig.rootId) ?? surface.rootId ?? "root";
}
function validateParentConstraints(id, componentType, allowedParents, parents, rootId, surfaceId, compIndex, compIndexMap) {
  if (id === rootId && !allowedParents.includes("Surface")) {
    const path = compIndex !== void 0 ? `/components/${compIndex}` : "/components";
    const message = `Component '${id}' (${componentType}) cannot be placed under parent 'Surface' (Surface). Allowed parents: ${JSON.stringify(allowedParents)}.`;
    const details = [
      {
        path,
        code: "UNALLOWED_PARENT",
        message,
        ...surfaceId !== void 0 ? { surfaceId } : {}
      }
    ];
    throw new A2uiValidationError(message, details, "UNALLOWED_PARENT", { path, surfaceId });
  }
  for (const parentInfo of parents ?? []) {
    if (!allowedParents.includes(parentInfo.parentType)) {
      const offendingIndex = compIndex ?? (compIndexMap == null ? void 0 : compIndexMap.get(parentInfo.parentId));
      const path = offendingIndex !== void 0 ? `/components/${offendingIndex}` : "/components";
      const message = `Component '${id}' (${componentType}) cannot be placed under parent '${parentInfo.parentId}' (${parentInfo.parentType || "unknown"}). Allowed parents: ${JSON.stringify(allowedParents)}.`;
      const details = [
        {
          path,
          code: "UNALLOWED_PARENT",
          message,
          ...surfaceId !== void 0 ? { surfaceId } : {}
        }
      ];
      throw new A2uiValidationError(message, details, "UNALLOWED_PARENT", { path, surfaceId });
    }
  }
}
function validateChildConstraints(id, componentType, allowedChildren, children, typeMap, surfaceId, compIndex, childPathMap, compIndexMap) {
  for (const childId of children) {
    const childType = typeMap.get(childId);
    if (childType && !allowedChildren.includes(childType)) {
      let path;
      if (compIndex !== void 0) {
        const rawField = (childPathMap == null ? void 0 : childPathMap.get(childId)) ?? "children";
        const normalizedField = rawField.replace(/\[(\d+)\]/g, "/$1").replace(/\./g, "/").replace(/^\/+/, "");
        path = `/components/${compIndex}${normalizedField ? `/${normalizedField}` : ""}`;
      } else {
        const offendingIndex = compIndexMap == null ? void 0 : compIndexMap.get(childId);
        path = offendingIndex !== void 0 ? `/components/${offendingIndex}` : "/components";
      }
      const message = `Container '${id}' (${componentType}) cannot contain child '${childId}' (${childType}). Allowed children: ${JSON.stringify(allowedChildren)}.`;
      const details = [
        {
          path,
          code: "UNALLOWED_CHILD",
          message,
          ...surfaceId !== void 0 ? { surfaceId } : {}
        }
      ];
      throw new A2uiValidationError(message, details, "UNALLOWED_CHILD", { path, surfaceId });
    }
  }
}
function buildCompositionTopology(surface, newComponents, resolveCatalog) {
  const typeMap = /* @__PURE__ */ new Map();
  const compCatalogMap = /* @__PURE__ */ new Map();
  const childMap = /* @__PURE__ */ new Map();
  const childPathMap = /* @__PURE__ */ new Map();
  const compIndexMap = /* @__PURE__ */ new Map();
  for (const [id, model] of surface.componentsModel.entries) {
    typeMap.set(id, model.type);
    compCatalogMap.set(id, model.catalog);
    const refs = surface.componentsModel.getChildReferences(id);
    if (refs.length > 0) {
      childMap.set(id, refs.map(([childId]) => childId));
      childPathMap.set(id, new Map(refs));
    }
  }
  for (let i = 0; i < newComponents.length; i++) {
    const comp = newComponents[i];
    const { id, component, ...props } = comp;
    if (typeof id !== "string")
      continue;
    compIndexMap.set(id, i);
    const compCatalog = resolveCatalog(comp, surface);
    compCatalogMap.set(id, compCatalog);
    const existing = surface.componentsModel.get(id);
    const compType = (typeof component === "string" ? component : existing == null ? void 0 : existing.type) ?? "";
    if (compType) {
      typeMap.set(id, compType);
    }
    const compDef = { id, component: compType, ...props };
    const refs = Array.from(getComponentReferences(compDef, compCatalog));
    if (refs.length > 0) {
      childMap.set(id, refs.map(([childId]) => childId));
      childPathMap.set(id, new Map(refs));
    } else {
      childMap.delete(id);
      childPathMap.delete(id);
    }
  }
  const parentMap = /* @__PURE__ */ new Map();
  for (const [parentId, children] of childMap.entries()) {
    const parentType = typeMap.get(parentId) || "Unknown";
    for (const childId of children) {
      const parents = parentMap.get(childId) ?? [];
      parents.push({ parentId, parentType });
      parentMap.set(childId, parents);
    }
  }
  return { typeMap, compCatalogMap, childMap, childPathMap, parentMap, compIndexMap };
}
function validateCompositionConstraints(surface, newComponents, resolveCatalog, validationConfig) {
  const batchCatalogs = newComponents.filter((comp) => typeof comp.id === "string").map((comp) => resolveCatalog(comp, surface));
  if (!hasCompositionRules(surface, batchCatalogs, validationConfig))
    return;
  const { typeMap, compCatalogMap, childMap, childPathMap, parentMap, compIndexMap } = buildCompositionTopology(surface, newComponents, resolveCatalog);
  const rootId = compositionRootId(surface, validationConfig);
  for (const [id, componentType] of typeMap.entries()) {
    const compCatalog = compCatalogMap.get(id);
    const componentApi = compCatalog == null ? void 0 : compCatalog.components.get(componentType);
    if (!componentApi)
      continue;
    if (componentApi.allowedParents && componentApi.allowedParents.length > 0) {
      validateParentConstraints(id, componentType, componentApi.allowedParents, parentMap.get(id), rootId, surface.id, compIndexMap.get(id), compIndexMap);
    }
    if (componentApi.allowedChildren && componentApi.allowedChildren.length > 0) {
      validateChildConstraints(id, componentType, componentApi.allowedChildren, childMap.get(id) || [], typeMap, surface.id, compIndexMap.get(id), childPathMap.get(id), compIndexMap);
    }
  }
}
function validateCandidateTopology(surface, newComponents, resolveCatalog, validationConfig, collectGraph = false) {
  var _a2, _b, _c;
  if (!validationConfig)
    return void 0;
  const candidateModel = new SurfaceComponentsModel(surface.defaultCatalog);
  for (const [id, comp] of surface.componentsModel.entries) {
    candidateModel.addComponent(new ComponentModel(id, comp.type, comp.properties, comp.catalog));
  }
  for (const comp of newComponents) {
    const { id, component } = comp;
    if (typeof id !== "string" || !id)
      continue;
    const targetCatalog = resolveCatalog(comp, surface);
    const existing = candidateModel.get(id);
    const componentType = (typeof component === "string" ? component : existing == null ? void 0 : existing.type) || "";
    if (!componentType)
      continue;
    const { properties } = componentPayloadState(comp, surface.protocolVersion, (_a2 = targetCatalog.components.get(componentType)) == null ? void 0 : _a2.schema, { defaultCatalogSchema: (_c = (_b = surface.defaultCatalog) == null ? void 0 : _b.components.get(componentType)) == null ? void 0 : _c.schema });
    if (existing) {
      if (componentType !== existing.type || existing.catalog.id !== targetCatalog.id) {
        candidateModel.removeComponent(id);
        candidateModel.addComponent(new ComponentModel(id, componentType, properties, targetCatalog));
      } else {
        existing.properties = properties;
      }
    } else {
      candidateModel.addComponent(new ComponentModel(id, componentType, properties, targetCatalog));
    }
  }
  candidateModel.validateTopology({
    ...validationConfig,
    rootId: validationConfig.rootId ?? surface.rootId
  });
  if (!collectGraph)
    return void 0;
  const graph = /* @__PURE__ */ new Map();
  for (const id of candidateModel.keys) {
    graph.set(id, candidateModel.getChildIds(id));
  }
  return graph;
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/processing/outbound-envelope.js
function toOutboundActionMessage(action, version) {
  const canonical = toCanonicalVersion(version);
  if (!canonical) {
    return void 0;
  }
  const body = {
    name: action.name,
    surfaceId: action.surfaceId,
    sourceComponentId: action.sourceComponentId,
    timestamp: action.timestamp,
    context: action.context,
    ...action.userMessage !== void 0 ? { userMessage: action.userMessage } : {},
    ...action.catalogId !== void 0 ? { catalogId: action.catalogId } : {},
    ...action.metadata !== void 0 ? { metadata: action.metadata } : {}
  };
  if (isAtLeastVersion(canonical, "1.0")) {
    return {
      version: "1.0",
      action: body
    };
  }
  if (canonical === "0.9" || canonical === "0.9.1") {
    return {
      version: canonical === "0.9.1" ? "v0.9.1" : "v0.9",
      action: body
    };
  }
  return void 0;
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/processing/message-processor.js
var MessageProcessor = class {
  /**
   * Initializes a new `MessageProcessor` instance.
   *
   * The processor keeps its own copy of `catalogs`, which `addCatalog` adds
   * to; the array passed in is not changed.
   *
   * @param catalogs List of available component catalogs.
   * @param actionHandler Global handler for actions dispatched from all surfaces.
   * @param options Configuration options for the processor.
   * @throws {RangeError} If `options.maxAgentCallCacheEntries` isn't a positive integer.
   * @throws {A2uiValidationError} If `options.unifiedOutbound` is true without `options.outboundListener`.
   */
  constructor(catalogs, actionHandler, options) {
    this.actionHandler = actionHandler;
    this.disposed = false;
    this.graphBounds = /* @__PURE__ */ new WeakMap();
    const maxEntries = options == null ? void 0 : options.maxAgentCallCacheEntries;
    if (maxEntries !== void 0 && (typeof maxEntries !== "number" || !Number.isInteger(maxEntries) || maxEntries < 1)) {
      throw new RangeError("maxAgentCallCacheEntries must be a positive integer.");
    }
    if ((options == null ? void 0 : options.unifiedOutbound) && !(options == null ? void 0 : options.outboundListener)) {
      throw new A2uiValidationError("unifiedOutbound requires an outboundListener in MessageProcessorOptions.");
    }
    this.maxAgentCallCacheEntries = maxEntries;
    this.registeredCatalogs = [...catalogs];
    this.model = new SurfaceGroupModel();
    this.adapterRegistry = (options == null ? void 0 : options.adapterRegistry) ?? defaultVersionAdapterFactory;
    this.defaultVersion = options == null ? void 0 : options.version;
    this.errorHandler = options == null ? void 0 : options.errorHandler;
    this.reportErrorsOnly = (options == null ? void 0 : options.reportErrorsOnly) ?? false;
    this.outboundListener = options == null ? void 0 : options.outboundListener;
    this.unifiedOutbound = Boolean(options == null ? void 0 : options.unifiedOutbound);
    this.rpc = new RpcHandler({
      catalogs: this.registeredCatalogs,
      outboundListener: options == null ? void 0 : options.outboundListener,
      defaultTimeoutMs: options == null ? void 0 : options.defaultTimeoutMs
    });
    this.hasOutboundListener = Boolean(options == null ? void 0 : options.outboundListener);
    this.validationConfig = (options == null ? void 0 : options.validationConfig) ? withStrictDefaults(options.validationConfig) : void 0;
    if (this.unifiedOutbound) {
      this.model.onAction.subscribe((action) => {
        this.forwardAction(action);
      });
    }
    if (this.actionHandler) {
      this.model.onAction.subscribe(this.actionHandler);
    }
    this.model.onSurfaceDeleted.subscribe((surfaceId) => {
      this.rpc.cancelSurfaceCalls(surfaceId);
    });
  }
  /** The catalogs the processor holds, in priority order. */
  get catalogs() {
    return [...this.registeredCatalogs];
  }
  /**
   * Adds a catalog to the ones this processor holds.
   *
   * `createSurface` messages, renderer function calls and
   * `getRendererCapabilities` see the catalog from this call on. Surfaces
   * created before the call keep the catalogs they were created with.
   *
   * @param catalog The catalog to add.
   * @throws {A2uiCatalogError} If the processor already holds a catalog with
   *     the same id.
   */
  addCatalog(catalog) {
    if (this.registeredCatalogs.some((c) => c.id === catalog.id)) {
      throw new A2uiCatalogError(`Catalog already registered: ${catalog.id}`);
    }
    this.registeredCatalogs.push(catalog);
  }
  /**
   * Invokes a remote function on the server agent using an options bag.
   *
   * @param surfaceId The ID of the surface requesting execution.
   * @param call The function call details.
   * @param options Optional invocation options (custom functionCallId, timeoutMs).
   * @return A promise resolving to the agent function return value.
   */
  callAgentFunction(surfaceId, call, options) {
    return this.rpc.callAgentFunction(surfaceId, call, options);
  }
  /**
   * Disposes the MessageProcessor, tearing down active surfaces and rejecting pending RPC calls.
   */
  dispose() {
    this.disposed = true;
    this.model.dispose();
    this.rpc.dispose();
  }
  /**
   * Generates the renderer capabilities object for the current processor.
   *
   * @param options Configuration for capability generation.
   * @return The capabilities object.
   */
  getRendererCapabilities(options) {
    const versions = (options == null ? void 0 : options.versions) ?? ((options == null ? void 0 : options.version) ? [options.version] : void 0);
    if (!versions || versions.length === 0) {
      throw new A2uiValidationError("At least one protocol version must be provided in CapabilitiesOptions to generate renderer capabilities.");
    }
    const result = {};
    for (const ver of versions) {
      const versionCaps = {
        supportedCatalogIds: this.registeredCatalogs.map((c) => c.id)
      };
      const inlineCatalogs = (options == null ? void 0 : options.includeInlineCatalogs) ? this.registeredCatalogs.map((c) => {
        if (compareSemVer(ver, "1.0") >= 0) {
          return this.generateInlineCatalog(c);
        }
        return this.generateV09InlineCatalog(c, (options == null ? void 0 : options.componentEnvelopeRef) ?? "common_types.json#/$defs/ComponentCommon");
      }) : void 0;
      if (inlineCatalogs) {
        versionCaps.inlineCatalogs = inlineCatalogs;
      }
      result[ver] = versionCaps;
    }
    return result;
  }
  /**
   * Generates the client/renderer capabilities object for the current processor.
   *
   * @deprecated Use `getRendererCapabilities` instead.
   * @param options Configuration for capability generation. Defaults to
   *   `{versions: ['v0.9']}`, the only version the pre-1.0 method knew.
   * @return The capabilities object.
   */
  getClientCapabilities(options) {
    const versions = (options == null ? void 0 : options.versions) && options.versions.length > 0 ? options.versions : [(options == null ? void 0 : options.version) ?? "v0.9"];
    return this.getRendererCapabilities({ ...options, versions });
  }
  /**
   * Generates a v1.0 inline catalog: the catalog's `toJson()` document with the
   * `catalogId` and bare semantic version `protocolVersion` that
   * `catalog_definition.json` requires, whatever the source document declared.
   *
   * @param catalog The catalog instance to serialize.
   * @return The inline catalog document.
   */
  generateInlineCatalog(catalog) {
    const doc = catalog.toJson();
    doc.catalogId = catalog.id;
    const version = typeof doc.protocolVersion === "string" ? doc.protocolVersion : toCanonicalVersion(catalog.protocolVersion) ?? catalog.protocolVersion;
    doc.protocolVersion = version.trim().replace(/^[vV](?=\d)/, "");
    return doc;
  }
  /**
   * Generates a backwards-compatible inline catalog representation for v0.8/v0.9/v0.9.1.
   *
   * @param catalog The catalog instance to serialize.
   * @param componentEnvelopeRef Reference URI for the component base envelope.
   * @return Pre-1.0 inline catalog object with array-based functions and flat theme properties.
   */
  generateV09InlineCatalog(catalog, componentEnvelopeRef = "common_types.json#/$defs/ComponentCommon") {
    const components = {};
    for (const [name, comp] of catalog.components.entries()) {
      let props = {};
      let reqList = [];
      if (comp.schema && typeof comp.schema === "object" && "safeParse" in comp.schema) {
        const rawZod = zodToJsonSchema(comp.schema, {
          target: "jsonSchema2019-09",
          $refStrategy: "none",
          override: exclusiveUnionOverride
        });
        cleanSchemaNode(rawZod, void 0, { stripAdditionalProperties: true });
        props = rawZod.properties || {};
        reqList = Array.isArray(rawZod.required) ? rawZod.required.filter((r) => r !== "component" && r !== "id") : [];
      }
      const { component: _ignoredComp, id: _ignoredId, ...sanitizedProps } = props;
      components[name] = {
        allOf: [
          { $ref: componentEnvelopeRef },
          {
            properties: {
              component: { const: name },
              ...sanitizedProps
            },
            required: ["component", ...reqList]
          }
        ]
      };
    }
    const functions = [];
    for (const fn of catalog.functions.values()) {
      let paramSchema = { type: "object", properties: {} };
      if (fn.schema && typeof fn.schema === "object" && "safeParse" in fn.schema) {
        const rawZod = zodToJsonSchema(fn.schema, {
          target: "jsonSchema2019-09",
          $refStrategy: "none",
          override: exclusiveUnionOverride
        });
        cleanSchemaNode(rawZod, void 0, { stripAdditionalProperties: true });
        paramSchema = rawZod;
      }
      functions.push({
        name: fn.name,
        ...fn.description ? { description: fn.description } : {},
        returnType: fn.returnType,
        parameters: paramSchema
      });
    }
    let theme;
    if (catalog.themeSchema) {
      const rawTheme = zodToJsonSchema(catalog.themeSchema, {
        target: "jsonSchema2019-09",
        $refStrategy: "none",
        override: exclusiveUnionOverride
      });
      cleanSchemaNode(rawTheme, void 0, { stripAdditionalProperties: true });
      theme = rawTheme.properties || void 0;
    }
    return {
      catalogId: catalog.id,
      ...Object.keys(components).length > 0 ? { components } : {},
      ...functions.length > 0 ? { functions } : {},
      ...theme ? { theme } : {}
    };
  }
  /**
   * Serializes active surface data models configured for client-to-agent reporting.
   *
   * If version is provided, returns data models only for surfaces compatible with that version.
   * If version is omitted:
   *   - Automatically derives the protocol version from the active surface(s) with sendDataModel.
   *   - If active surfaces have conflicting protocol versions, throws A2uiValidationError.
   *
   * @param version Optional target protocol version to filter surfaces.
   * @return Serialized data model payload, or undefined if no matching surfaces exist.
   */
  getRendererDataModel(version) {
    const enabledSurfaces = Array.from(this.model.surfacesMap.values()).filter((s) => s.sendDataModel);
    if (enabledSurfaces.length === 0) {
      return void 0;
    }
    if (version !== void 0) {
      const surfaces2 = {};
      for (const surface of enabledSurfaces) {
        const catVer = surface.protocolVersion;
        if (!catVer || isCatalogVersionCompatible(catVer, version)) {
          surfaces2[surface.id] = surface.dataModel.get("/");
        }
      }
      if (Object.keys(surfaces2).length === 0) {
        return void 0;
      }
      return {
        version,
        surfaces: surfaces2
      };
    }
    const versionsSet = /* @__PURE__ */ new Set();
    for (const surface of enabledSurfaces) {
      if (surface.protocolVersion) {
        const canonical = toCanonicalVersion(surface.protocolVersion);
        const canonicalVer = canonical ? compareSemVer(canonical, "1.0") >= 0 ? canonical : `v${canonical}` : surface.protocolVersion;
        versionsSet.add(canonicalVer);
      }
    }
    if (versionsSet.size > 1) {
      throw new A2uiValidationError(`Multiple protocol versions detected among active surfaces: ${Array.from(versionsSet).sort().join(", ")}. Specify a target protocol version in getRendererDataModel(version).`);
    }
    const verStr = versionsSet.size === 1 ? versionsSet.values().next().value : "1.0";
    const surfaces = {};
    for (const surface of enabledSurfaces) {
      surfaces[surface.id] = surface.dataModel.get("/");
    }
    return {
      version: verStr,
      surfaces
    };
  }
  /**
   * Aggregates active client/renderer data models.
   *
   * @deprecated Use `getRendererDataModel` instead.
   * @param version Optional target protocol version to format data models for.
   * @return Serialized data model payload, or undefined if no matching surfaces exist.
   */
  getClientDataModel(version) {
    return this.getRendererDataModel(version);
  }
  /**
   * Resolves a relative path against a context path.
   *
   * @deprecated Use `DataModel.resolvePath` instead.
   * @param path The path to resolve.
   * @param contextPath The base path (optional).
   * @return The resolved absolute path.
   */
  resolvePath(path, contextPath) {
    return DataModel.resolvePath(path, contextPath);
  }
  /**
   * Gets a read-only map of active surfaces managed by this processor.
   *
   * @return Map of surface models keyed by surface identifier.
   */
  getSurfaces() {
    return this.model.surfacesMap;
  }
  /**
   * Retrieves an active surface by its ID.
   *
   * @param id The surface ID.
   * @return The matching surface model, or undefined if not found.
   */
  getSurface(id) {
    return this.model.getSurface(id);
  }
  /**
   * Subscribes to surface creation events.
   *
   * @param handler Callback invoked when a surface is created.
   * @return A subscription object to unsubscribe.
   */
  onSurfaceCreated(handler) {
    return this.model.onSurfaceCreated.subscribe(handler);
  }
  /**
   * Subscribes to surface deletion events.
   *
   * @param handler Callback invoked when a surface is deleted.
   * @return A subscription object to unsubscribe.
   */
  onSurfaceDeleted(handler) {
    return this.model.onSurfaceDeleted.subscribe(handler);
  }
  /**
   * Processes a list of messages, a message wrapper, or raw operations synchronously.
   *
   * @param messages The messages or operations to process.
   * @param context Contextual execution options.
   */
  processMessages(messages, context) {
    this.withValidationConfig(context, () => {
      const initialContext = extractEnvelopeErrorContext(Array.isArray(messages) ? messages[0] : messages, this.defaultVersion);
      let currentContext = initialContext;
      try {
        const operations = this.prepareOperations(messages, (ctx) => {
          currentContext = ctx;
        });
        for (const op of operations) {
          currentContext = this.contextFromOperation(op, initialContext);
          this.processOperation(op, context);
        }
      } catch (err) {
        this.handleProcessingError(err, currentContext);
        if (!this.reportErrorsOnly) {
          throw err;
        }
      }
    });
  }
  /**
   * Processes one or more messages, catching any validation or processing errors
   * and returning them as spec-compliant outbound `RendererErrorMessage` objects instead
   * of throwing.
   *
   * @param messages Array of messages or single message payload to process.
   * @param context Optional execution context.
   * @return Array of `RendererErrorMessage` envelopes produced by failed messages.
   */
  processMessagesWithErrors(messages, context) {
    return this.withValidationConfig(context, () => {
      const items = Array.isArray(messages) ? messages : [messages];
      const wrapperDepth = Array.isArray(messages) ? 1 : 0;
      const errors = [];
      for (const item of items) {
        const itemEnvelopeContext = extractEnvelopeErrorContext(item, this.defaultVersion);
        let currentContext = itemEnvelopeContext;
        try {
          const operations = this.prepareOperations(item, (ctx) => {
            currentContext = ctx;
          }, wrapperDepth);
          for (const op of operations) {
            currentContext = this.contextFromOperation(op, itemEnvelopeContext);
            this.processOperation(op, context);
          }
        } catch (err) {
          errors.push(this.handleProcessingError(err, currentContext));
        }
      }
      return errors;
    });
  }
  /**
   * Asynchronously processes messages, executing RPC calls and returning all produced responses.
   *
   * @param messages The messages or operations to process.
   * @param context Contextual execution options.
   * @return Array of rendererFunctionResponse messages produced during execution.
   */
  async processMessagesAsync(messages, context) {
    const initialContext = extractEnvelopeErrorContext(Array.isArray(messages) ? messages[0] : messages, this.defaultVersion);
    let currentContext = initialContext;
    try {
      const operations = this.withValidationConfig(context, () => this.prepareOperations(messages, (ctx) => {
        currentContext = ctx;
      }));
      const responses = [];
      for (const op of operations) {
        currentContext = this.contextFromOperation(op, initialContext);
        const resp = await this.processOperationAsync(op, context);
        if (resp) {
          responses.push(resp);
        }
      }
      return responses;
    } catch (err) {
      this.handleProcessingError(err, currentContext);
      if (!this.reportErrorsOnly) {
        throw err;
      }
      return [];
    }
  }
  contextFromOperation(op, fallback) {
    var _a2;
    const opContext = op.envelopeContext ?? fallback;
    const surfaceId = "surfaceId" in op && op.surfaceId ? op.surfaceId : opContext.surfaceId;
    const functionCallId = "functionCallId" in op && op.functionCallId ? op.functionCallId : opContext.functionCallId;
    const opVersion = "version" in op ? op.version : void 0;
    const surfaceVersion = surfaceId ? (_a2 = this.model.getSurface(surfaceId)) == null ? void 0 : _a2.protocolVersion : void 0;
    return {
      surfaceId,
      functionCallId,
      actionType: op.type,
      version: opVersion ?? surfaceVersion ?? opContext.version ?? this.defaultVersion
    };
  }
  handleProcessingError(err, context) {
    var _a2;
    const errorMsg = mapErrorToRendererMessage(err, context);
    const payload = {
      code: errorMsg.error.code,
      message: errorMsg.error.message,
      surfaceId: errorMsg.error.surfaceId,
      details: err instanceof A2uiValidationError ? err.details : void 0
    };
    const surface = errorMsg.error.surfaceId ? this.model.getSurface(errorMsg.error.surfaceId) : void 0;
    if (surface) {
      surface.dispatchError(payload);
    } else {
      this.model.emitError(payload);
    }
    (_a2 = this.errorHandler) == null ? void 0 : _a2.call(this, errorMsg);
    const isV08Action = context.actionType === "beginRendering" || context.actionType === "surfaceUpdate" || context.actionType === "dataModelUpdate";
    const effectiveVersion = context.version ?? (isV08Action ? "v0.8" : this.fallbackWireVersion());
    const outboundErrorMsg = effectiveVersion === context.version ? errorMsg : mapErrorToRendererMessage(err, { ...context, version: effectiveVersion });
    if (this.unifiedOutbound && compareSemVer(outboundErrorMsg.version, "0.8") !== 0) {
      this.invokeOutboundListener(outboundErrorMsg);
    }
    return errorMsg;
  }
  fallbackWireVersion() {
    if (this.defaultVersion && toCanonicalVersion(this.defaultVersion)) {
      return this.defaultVersion;
    }
    const allV08 = this.registeredCatalogs.length > 0 && this.registeredCatalogs.every((c) => c.protocolVersion !== void 0 && compareSemVer(c.protocolVersion, "0.8") === 0);
    if (allV08) {
      return "v0.8";
    }
    const allV1 = this.registeredCatalogs.length > 0 && this.registeredCatalogs.every((c) => c.protocolVersion !== void 0 && isAtLeastVersion(c.protocolVersion, "1.0"));
    return allV1 ? "1.0" : "v0.9";
  }
  forwardAction(action) {
    var _a2;
    if (this.disposed || !this.outboundListener)
      return;
    const surfaceVersion = (_a2 = this.model.getSurface(action.surfaceId)) == null ? void 0 : _a2.protocolVersion;
    const version = surfaceVersion ?? this.fallbackWireVersion();
    const envelope = toOutboundActionMessage(action, version);
    if (envelope) {
      this.invokeOutboundListener(envelope);
    }
  }
  invokeOutboundListener(message) {
    if (this.disposed || !this.outboundListener)
      return;
    try {
      const result = this.outboundListener(message);
      if (result && typeof result.catch === "function") {
        result.catch(() => {
        });
      }
    } catch {
    }
  }
  extractSingleMessageOperations(item) {
    const envelopeContext = extractEnvelopeErrorContext(item, this.defaultVersion);
    let adapter;
    try {
      adapter = this.adapterRegistry.resolveFromPayload(item);
    } catch (err) {
      if (this.isImplicitV09Payload(item)) {
        const hasV091 = this.catalogs.some((c) => c.protocolVersion === "0.9.1" || c.protocolVersion === "v0.9.1");
        adapter = this.adapterRegistry.getAdapter(hasV091 ? "v0.9.1" : "v0.9");
      } else {
        throw err;
      }
    }
    const itemOps = adapter.extractOperations(item, this.validationConfig);
    const itemVer = envelopeContext.version;
    for (const op of itemOps) {
      if (itemVer && toCanonicalVersion(itemVer)) {
        if (!("version" in op && op.version)) {
          op.version = itemVer;
        }
      }
      op.envelopeContext = envelopeContext;
    }
    return itemOps;
  }
  /**
   * Runs `fn` under the validation config of `context`, if it has one.
   *
   * `fn` must be synchronous: the config of a call is in effect only until
   * `fn` returns, so an asynchronous call applies it around each synchronous
   * step.
   */
  withValidationConfig(context, fn) {
    const config = context == null ? void 0 : context.validationConfig;
    if (!config)
      return fn();
    const own = this.validationConfig;
    this.validationConfig = withStrictDefaults(config);
    try {
      return fn();
    } finally {
      this.validationConfig = own;
    }
  }
  prepareSingleItem(item, onItemContext, wrapperDepth = 0) {
    var _a2;
    if (wrapperDepth > MAX_GLOBAL_DEPTH) {
      throw new A2uiRecursionError(`Global recursion limit exceeded: Depth > ${MAX_GLOBAL_DEPTH}`);
    }
    if (Array.isArray(item)) {
      return this.prepareOperations(item, onItemContext, wrapperDepth);
    }
    const wrappedMessages = this.unwrapMessagesEnvelope(item, wrapperDepth);
    if (wrappedMessages !== void 0) {
      return this.prepareOperations(wrappedMessages, onItemContext, wrapperDepth + 1);
    }
    onItemContext == null ? void 0 : onItemContext(extractEnvelopeErrorContext(item, this.defaultVersion));
    if (this.validationConfig) {
      validateRecursionAndPaths(item);
    }
    if ((_a2 = this.validationConfig) == null ? void 0 : _a2.targetVersion) {
      this.validateTargetVersion(item);
    }
    if (isInternalOperation(item)) {
      return [item];
    }
    return this.extractSingleMessageOperations(item);
  }
  unwrapMessagesEnvelope(item, wrapperDepth) {
    if (typeof item !== "object" || item === null || isInternalOperation(item)) {
      return void 0;
    }
    const candidate = item.messages;
    if (!Array.isArray(candidate))
      return void 0;
    if (this.validationConfig) {
      this.validateWrapperSiblingKeys(item, wrapperDepth);
    }
    return candidate;
  }
  /**
   * Checks the keys beside `messages` on a wrapper for depth and path syntax.
   *
   * Those keys carry no operations and are otherwise ignored. Their depth
   * counts from the wrapper that holds them, so that a value beside
   * `messages` nests no deeper than a message inside it may.
   */
  validateWrapperSiblingKeys(wrapperObj, wrapperDepth) {
    const siblings = /* @__PURE__ */ Object.create(null);
    for (const [key, value] of Object.entries(wrapperObj)) {
      if (key !== "messages")
        siblings[key] = value;
    }
    validateRecursionAndPaths(siblings, wrapperDepth);
  }
  prepareOperations(messages, onItemContext, wrapperDepth = 0) {
    if (wrapperDepth > MAX_GLOBAL_DEPTH) {
      throw new A2uiRecursionError(`Global recursion limit exceeded: Depth > ${MAX_GLOBAL_DEPTH}`);
    }
    if (!messages || Array.isArray(messages) && messages.length === 0)
      return [];
    if (Array.isArray(messages)) {
      return messages.flatMap((item) => this.prepareSingleItem(item, onItemContext, wrapperDepth + 1));
    }
    return this.prepareSingleItem(messages, onItemContext, wrapperDepth);
  }
  /**
   * Whether `messages` is a v0.9 payload that omits its `version`.
   *
   * Pre-1.0 renderers accepted such payloads, and agents written against them
   * still send them. The fallback applies only when every registered catalog
   * is pre-1.0 and validation is off, so a processor that handles v1.0
   * traffic keeps rejecting unversioned messages.
   */
  isImplicitV09Payload(messages) {
    if (this.validationConfig || this.catalogs.length === 0 || this.catalogs.some((c) => isAtLeastVersion(c.protocolVersion, "1.0"))) {
      return false;
    }
    let item = Array.isArray(messages) ? messages[0] : messages;
    if (typeof item === "object" && item !== null && "messages" in item && Array.isArray(item.messages)) {
      item = item.messages[0];
    }
    if (typeof item !== "object" || item === null || "version" in item) {
      return false;
    }
    return ["createSurface", "updateComponents", "updateDataModel", "deleteSurface"].some((key) => key in item);
  }
  validateTargetVersion(messages) {
    var _a2;
    const expected = (_a2 = this.validationConfig) == null ? void 0 : _a2.targetVersion;
    if (!expected)
      return;
    const checkMsg = (msg) => {
      if (typeof msg === "object" && msg !== null && "version" in msg) {
        const msgVer = msg.version;
        if (msgVer) {
          const normMsg = toCanonicalVersion(msgVer) ?? msgVer;
          const normExpected = toCanonicalVersion(expected) ?? expected;
          if (normMsg !== normExpected) {
            throw new A2uiValidationError(`Message version '${msgVer}' does not match expected target version '${expected}'`);
          }
        }
      }
    };
    if (Array.isArray(messages)) {
      for (const m of messages) {
        checkMsg(m);
      }
    } else {
      checkMsg(messages);
    }
  }
  applyStateOperation(op) {
    var _a2;
    if (((_a2 = this.validationConfig) == null ? void 0 : _a2.allowedMessages) && !this.validationConfig.allowedMessages.includes(op.type)) {
      throw new A2uiValidationError(`Operation '${op.type}' is not permitted by ValidationConfig.allowedMessages`);
    }
    switch (op.type) {
      case "createSurface":
        this.processCreateSurfaceOp(op);
        break;
      case "deleteSurface":
        this.processDeleteSurfaceOp(op);
        break;
      case "updateComponents":
        this.processUpdateComponentsOp(op);
        break;
      case "updateDataModel":
        this.processUpdateDataModelOp(op);
        break;
      case "agentFunctionResponse":
        this.rpc.handleAgentFunctionResponse({
          version: op.version ?? "1.0",
          agentFunctionResponse: {
            functionCallId: op.functionCallId,
            value: op.value,
            error: op.error
          }
        });
        break;
      case "callRendererFunction":
        break;
    }
  }
  /**
   * Resolves the DataContext for an inbound RPC callRendererFunction operation.
   *
   * @param op Operation containing optional surface, catalog, and function call identifiers.
   * @return A DataContext attached to the requested surface, an isolated fallback surface when surfaceId is omitted, or undefined if surfaceId is not found.
   */
  resolveRpcDataContext(op) {
    if (op.surfaceId !== void 0) {
      const surface = this.model.surfacesMap.get(op.surfaceId);
      return surface ? new DataContext(surface, "/") : void 0;
    }
    const targetCatalog = op.catalogId ? this.registeredCatalogs.find((c) => c.id === op.catalogId) : void 0;
    if (!targetCatalog) {
      return void 0;
    }
    const fallbackSurfaceId = `_rpc_fallback_${op.functionCallId || "default"}`;
    const availableCatalogs = /* @__PURE__ */ new Map();
    for (const cat of this.registeredCatalogs) {
      if ((targetCatalog == null ? void 0 : targetCatalog.protocolVersion) && cat.protocolVersion && isCatalogVersionCompatible(targetCatalog.protocolVersion, cat.protocolVersion)) {
        availableCatalogs.set(cat.id, cat);
      }
    }
    if (targetCatalog) {
      availableCatalogs.set(targetCatalog.id, targetCatalog);
    }
    return new DataContext(new SurfaceModel(fallbackSurfaceId, targetCatalog, availableCatalogs, void 0, void 0, void 0, void 0, void 0, void 0, this.maxAgentCallCacheEntries), "/");
  }
  /**
   * Processes a single canonical internal operation.
   *
   * @param op The internal operation to execute.
   * @param context Contextual execution options.
   */
  processOperation(op, context) {
    if (op.type === "callRendererFunction") {
      const dataContext = this.resolveRpcDataContext(op);
      const isUserActivated = (context == null ? void 0 : context.isUserActivated) ?? op.isUserActivated ?? false;
      const callMsg = {
        version: op.version ?? "1.0",
        callRendererFunction: {
          ...op.surfaceId !== void 0 ? { surfaceId: op.surfaceId } : {},
          functionCallId: op.functionCallId,
          callFunction: {
            "@call": op.call,
            catalogId: op.catalogId,
            args: op.args
          }
        }
      };
      void this.rpc.handleCallRendererFunction(callMsg, dataContext, isUserActivated).catch((err) => {
        console.error(`Unhandled error in callRendererFunction (${op.call}):`, err);
      });
      return;
    }
    this.withValidationConfig(context, () => this.applyStateOperation(op));
  }
  async processOperationAsync(op, context) {
    if (op.type === "callRendererFunction") {
      const dataContext = this.resolveRpcDataContext(op);
      const isUserActivated = (context == null ? void 0 : context.isUserActivated) ?? op.isUserActivated ?? false;
      const callMsg = {
        version: op.version ?? "1.0",
        callRendererFunction: {
          ...op.surfaceId !== void 0 ? { surfaceId: op.surfaceId } : {},
          functionCallId: op.functionCallId,
          callFunction: {
            "@call": op.call,
            catalogId: op.catalogId,
            args: op.args
          }
        }
      };
      return await this.rpc.handleCallRendererFunction(callMsg, dataContext, isUserActivated);
    }
    this.withValidationConfig(context, () => this.applyStateOperation(op));
    return null;
  }
  validateSurfaceTheme(theme, catalog, surfaceId) {
    if (!theme || !(catalog == null ? void 0 : catalog.themeSchema)) {
      return theme;
    }
    try {
      return new PayloadValidator(catalog, this.validationConfig).validateTheme(theme);
    } catch (err) {
      if (err instanceof A2uiValidationError) {
        const details = Array.isArray(err.details) ? err.details.map((d) => typeof d === "object" && d !== null ? { ...d, surfaceId } : d) : err.details;
        throw new A2uiValidationError(err.message.replace(/^Validation failed for theme:/, `Validation failed for theme on surface '${surfaceId}':`), details, err.code, { path: err.path, surfaceId });
      }
      throw err;
    }
  }
  processCreateSurfaceOp(op) {
    const { surfaceId, catalogId, theme, sendDataModel, components, dataModel } = op;
    const msgVersion = op.version;
    const noDefaultCatalog = catalogId === void 0 && msgVersion !== void 0 && isAtLeastVersion(msgVersion, "1.0");
    const catalog = noDefaultCatalog ? void 0 : resolveSurfaceDefaultCatalog(this.registeredCatalogs, catalogId, msgVersion);
    if (!catalog && !noDefaultCatalog) {
      if (catalogId !== void 0) {
        throw new A2uiCatalogError(`Catalog not found: ${catalogId}`, "CATALOG_ERROR", { surfaceId });
      }
      throw new A2uiCatalogError(`No default catalog available for surface '${surfaceId}'.`, "CATALOG_ERROR", { surfaceId });
    }
    if ((catalog == null ? void 0 : catalog.protocolVersion) && msgVersion && !isCatalogVersionCompatible(catalog.protocolVersion, msgVersion)) {
      const mismatchMsg = `Surface '${surfaceId}' catalog '${catalogId ?? catalog.id}' specification version (${catalog.protocolVersion}) does not match message protocol version (${msgVersion}).`;
      if (isAtLeastVersion(msgVersion, "1.0")) {
        throw new A2uiCatalogError(mismatchMsg, "CATALOG_ERROR", { surfaceId });
      }
      throw new A2uiValidationError(mismatchMsg, void 0, "VALIDATION_ERROR", { surfaceId });
    }
    if (this.model.getSurface(surfaceId)) {
      throw new A2uiIntegrityError(`Surface ${surfaceId} already exists.`, void 0, "INTEGRITY_ERROR", { surfaceId });
    }
    const validatedTheme = this.validateSurfaceTheme(theme, catalog, surfaceId);
    const surfaceVersion = msgVersion ?? (catalog == null ? void 0 : catalog.protocolVersion);
    const availableCatalogs = new Map(this.registeredCatalogs.filter((c) => isCatalogVersionCompatible(c.protocolVersion, surfaceVersion)).map((c) => [c.id, c]));
    const surface = new SurfaceModel(surfaceId, catalog, availableCatalogs, validatedTheme, sendDataModel ?? false, void 0, op.rootId ?? "root", op.metadata, surfaceVersion, this.maxAgentCallCacheEntries);
    if (this.hasOutboundListener && isAtLeastVersion(surface.protocolVersion, "1.0")) {
      surface.agentFunctionCaller = (call) => this.model.getSurface(surfaceId) === surface ? this.rpc.callAgentFunction(surfaceId, call, { version: surface.protocolVersion }) : Promise.reject(new A2uiRpcError(`Pending calls for surface '${surfaceId}' were cancelled.`, RpcErrorCode.CANCELLED));
    }
    this.model.addSurface(surface);
    try {
      if (dataModel) {
        for (const [key, value] of Object.entries(dataModel)) {
          const escapedKey = key.replace(/~/g, "~0").replace(/\//g, "~1");
          const path = `/${escapedKey}`;
          try {
            if (key === "") {
              const currentRoot = surface.dataModel.get("/") ?? {};
              const nextRoot = { ...currentRoot };
              if (value === void 0 || value === null && isAtLeastVersion(surface.protocolVersion, "1.0")) {
                delete nextRoot[""];
              } else {
                nextRoot[""] = value;
              }
              surface.dataModel.set("/", nextRoot);
            } else {
              surface.dataModel.set(path, value);
            }
          } catch (err) {
            if (err instanceof A2uiDataError && !err.surfaceId) {
              err.surfaceId = surfaceId;
            }
            throw err;
          }
        }
      }
      if (components && components.length > 0) {
        this.processUpdateComponentsOp({
          type: "updateComponents",
          surfaceId,
          components
        });
      }
    } catch (err) {
      this.model.deleteSurface(surfaceId);
      throw err;
    }
  }
  processDeleteSurfaceOp(op) {
    if (!op.surfaceId)
      return;
    this.model.deleteSurface(op.surfaceId);
  }
  validateComponentProperties(comp, surface) {
    var _a2;
    const { id, component } = comp;
    if (typeof id !== "string" || !id) {
      throw new A2uiValidationError(`Component '${component}' is missing an 'id'; entries require a valid string 'id'.`);
    }
    const targetCatalog = this.resolveComponentCatalog(comp, surface);
    if (isAtLeastVersion(surface.protocolVersion, "1.0")) {
      const { mixins } = splitComponentEnvelope(comp, this.componentLayout(comp, surface, targetCatalog));
      validateMetadata((_a2 = mixins.metadata) == null ? void 0 : _a2.value);
    }
    const existing = surface.componentsModel.get(id);
    const skipNestedFunctions = !this.validationConfig && !isAtLeastVersion(surface.protocolVersion, "1.0");
    new PayloadValidator(targetCatalog, this.validationConfig).validateComponent(this.componentPayloadForValidation(comp, surface, targetCatalog), existing == null ? void 0 : existing.type, { skipNestedFunctions });
    if (skipNestedFunctions)
      return;
    this.validateNestedFunctionCalls(comp, surface, targetCatalog);
  }
  /**
   * Builds the component payload handed to `PayloadValidator`, telling it
   * which catalog the component is in.
   *
   * From v1.0 a function call that names no `catalogId` runs in the surface
   * default catalog. The validator takes a component that names no
   * `catalogId` to be in the surface default, so the payload names the
   * component's catalog only when that catalog is another one; the validator
   * then leaves those calls to `validateNestedFunctionCalls`, which checks
   * them against the surface default. Whether the payload itself wrote a
   * `catalogId` doesn't matter: a component naming the surface default is in
   * it all the same.
   *
   * @param comp Raw component payload.
   * @param surface Surface the component belongs to.
   * @param componentCatalog Catalog the component resolved to.
   * @return The payload to validate.
   */
  componentPayloadForValidation(comp, surface, componentCatalog) {
    if (!isAtLeastVersion(surface.protocolVersion, "1.0"))
      return comp;
    const namedCatalogId = this.componentCatalogId(comp, surface);
    if (namedCatalogId !== void 0 && typeof namedCatalogId !== "string")
      return comp;
    const catalogKey = atMixinKey("catalogId");
    const { [catalogKey]: _catalogId, ...payload } = comp;
    if (comp[catalogKey] === void 0 && namedCatalogId !== void 0) {
      delete payload["catalogId"];
    }
    if (componentCatalog !== surface.defaultCatalog) {
      payload[catalogKey] = componentCatalog.id;
    }
    return payload;
  }
  /**
   * Returns the catalog a v1.0 component object names: its `@catalogId`, or
   * else a legacy bare `catalogId` that the component's schema in the
   * surface's default catalog doesn't declare as its own property.
   *
   * @param comp Raw component payload.
   * @param surface Surface the component belongs to.
   * @return The catalog the component names, or `undefined` if it names
   *   none or the surface is below v1.0, which has no per-component catalog.
   */
  componentCatalogId(comp, surface) {
    if (!isAtLeastVersion(surface.protocolVersion, "1.0"))
      return void 0;
    const atCatalogId = comp[atMixinKey("catalogId")];
    if (atCatalogId !== void 0)
      return atCatalogId;
    const bareCatalogId = comp["catalogId"];
    if (bareCatalogId === void 0)
      return void 0;
    const layout = this.componentLayout(comp, surface, surface.defaultCatalog);
    return layout.customKeys.has("catalogId") ? void 0 : bareCatalogId;
  }
  /**
   * Returns how a component's schema declares the envelope mixins.
   *
   * A legacy bare `catalogId` that routed the component, because its schema
   * in the surface's default catalog doesn't declare one, is the mixin here
   * too, even if the schema in `catalog` declares a `catalogId` property.
   *
   * @param comp Raw component payload.
   * @param surface Surface the component belongs to.
   * @param catalog Catalog the component resolves to, if known.
   * @return The component's mixin layout.
   */
  componentLayout(comp, surface, catalog) {
    const layout = componentMixinLayout(this.componentSchema(comp, surface, catalog));
    if (catalog === surface.defaultCatalog)
      return layout;
    return routeLegacyCatalogId(layout, comp, this.componentSchema(comp, surface, surface.defaultCatalog));
  }
  /** Returns the schema of a component's type in `catalog`, if any. */
  componentSchema(comp, surface, catalog) {
    var _a2, _b;
    const { id, component } = comp;
    const type = typeof component === "string" && component ? component : typeof id === "string" ? (_a2 = surface.componentsModel.get(id)) == null ? void 0 : _a2.type : void 0;
    return type ? (_b = catalog == null ? void 0 : catalog.components.get(type)) == null ? void 0 : _b.schema : void 0;
  }
  /**
   * Resolves the catalog that defines a component in an update.
   *
   * The component uses the catalog it names, and otherwise the surface's
   * default catalog. Below v1.0 only, an existing component updated without a
   * new type keeps its catalog; from v1.0 every update is a full replacement
   * and resolves afresh.
   *
   * @param comp Raw component payload.
   * @param surface Surface the component belongs to.
   * @return The catalog that defines the component.
   * @throws {A2uiCatalogError} If the named catalog is unknown or speaks an
   *   incompatible protocol version, or if the component names no catalog and
   *   the surface has no default catalog.
   */
  resolveComponentCatalog(comp, surface) {
    const { id, component } = comp;
    const subject = `Component '${id}'`;
    const atLeastV1 = isAtLeastVersion(surface.protocolVersion, "1.0");
    const catalogId = this.componentCatalogId(comp, surface);
    if (typeof catalogId === "string") {
      return this.resolveSurfaceItemCatalog(surface, catalogId, subject);
    }
    if (!atLeastV1) {
      const existing = typeof id === "string" ? surface.componentsModel.get(id) : void 0;
      if (existing && (typeof component !== "string" || !component || component === existing.type)) {
        return existing.catalog;
      }
    }
    return this.resolveSurfaceItemCatalog(surface, void 0, subject);
  }
  /**
   * Validates each v1.0 function call nested in a component against the
   * catalog it resolves to on the surface.
   *
   * Each call resolves on its own, by the `catalogId` it names or else to
   * the surface's default catalog, whatever catalog an enclosing call or the
   * component names, so a call may run in a catalog other than the
   * component's. This pass resolves every call's catalog and checks the
   * calls that run outside the component's catalog: the renderer makes them,
   * so they may not call an `agentOnly` function, and their arguments must
   * match the function's definition. Component validation, which runs first
   * and walks every nested call, has already checked the others, as decided
   * by `nestedCallRunsInCatalog`.
   * Reserved `@` system functions belong to no catalog and are validated by
   * `PayloadValidator`; their arguments are still walked here.
   *
   * Catalog resolution runs even without a `validationConfig`, so a call no
   * catalog on the surface can run is always rejected before state changes.
   *
   * @param record Raw nested call payload.
   * @param name Name of the function being called.
   * @param surface Surface the component belongs to.
   * @param componentCatalog Catalog the component resolved to.
   * @param currentPath Path of the component in the surface.
   * @throws {A2uiCatalogError} If a call's catalog cannot be resolved.
   * @throws {A2uiValidationError} If a call fails validation against the
   *   catalog it resolves to.
   */
  validateSingleNestedCall(record, name, surface, componentCatalog, currentPath) {
    const rawCatalogId = record["catalogId"];
    if (rawCatalogId !== void 0 && typeof rawCatalogId !== "string") {
      throw new A2uiValidationError(nonStringCatalogIdMessage(name), void 0, "VALIDATION_ERROR", { path: currentPath || void 0, surfaceId: surface.id });
    }
    const target = this.resolveNestedCallCatalog(surface, rawCatalogId, name, currentPath);
    const checked = nestedCallRunsInCatalog(rawCatalogId, componentCatalog.id, {
      catalogIsDefault: componentCatalog === surface.defaultCatalog
    });
    if (!checked) {
      this.validateExternalCatalogFunction(target, name, record["args"], surface.id, currentPath);
    }
  }
  resolveNestedCallCatalog(surface, catalogId, name, currentPath) {
    try {
      return this.resolveSurfaceItemCatalog(surface, catalogId, `Function call '${name}'`);
    } catch (err) {
      if (err instanceof A2uiError) {
        err.surfaceId = surface.id;
        if (currentPath)
          err.path = currentPath;
      }
      throw err;
    }
  }
  validateExternalCatalogFunction(target, name, rawArgs, surfaceId, currentPath) {
    try {
      if (isAtLeastVersion(target.protocolVersion, "1.0")) {
        assertRendererMayCall(target, name);
      }
      new PayloadValidator(target, this.validationConfig).validateFunction(name, rawArgs ?? {});
    } catch (err) {
      if (err instanceof A2uiError) {
        err.surfaceId = surfaceId;
        if (currentPath) {
          err.path = err.path && err.path !== "/" ? `${currentPath}${err.path}` : currentPath;
        }
      }
      throw err;
    }
  }
  validateNestedFunctionCalls(comp, surface, componentCatalog) {
    if (!isAtLeastVersion(surface.protocolVersion, "1.0"))
      return;
    const visit = (node, currentPath) => {
      if (Array.isArray(node)) {
        for (let i = 0; i < node.length; i++) {
          visit(node[i], `${currentPath}/${i}`);
        }
        return;
      }
      if (typeof node !== "object" || node === null)
        return;
      const record = node;
      const name = record["@call"];
      if (typeof name === "string" && !name.startsWith("@")) {
        this.validateSingleNestedCall(record, name, surface, componentCatalog, currentPath);
      }
      for (const [k, v] of Object.entries(record)) {
        visit(v, `${currentPath}/${k}`);
      }
    };
    const { properties, mixins } = splitComponentEnvelope(comp, this.componentLayout(comp, surface, componentCatalog));
    for (const [key, value] of Object.entries(properties)) {
      visit(value, `/${key}`);
    }
    for (const mixin of [mixins.accessibility, mixins.checks]) {
      if (mixin)
        visit(mixin.value, `/${mixin.wireKey}`);
    }
  }
  /**
   * Resolves the catalog an item on a surface uses: the catalog it names, or
   * else the surface's default catalog.
   *
   * Delegates to `SurfaceModel.resolveCatalog`, which `DataContext` also uses
   * at runtime, so validation and execution share one rule and one set of
   * error messages. It first reports a catalog the processor knows yet the
   * surface cannot use because its protocol version differs.
   *
   * @param surface Surface the item belongs to.
   * @param catalogId Catalog the item names, if any.
   * @param subject Description of the item for error messages.
   * @return The catalog the item resolves to.
   * @throws {A2uiCatalogError} If the item's catalog cannot be resolved.
   */
  resolveSurfaceItemCatalog(surface, catalogId, subject) {
    if (catalogId !== void 0 && !surface.availableCatalogs.has(catalogId)) {
      const known = this.registeredCatalogs.find((c) => c.id === catalogId);
      if (known && !isCatalogVersionCompatible(known.protocolVersion, surface.protocolVersion)) {
        throw new A2uiCatalogError(`${subject} names catalog '${catalogId}', whose specification version (${known.protocolVersion}) does not match surface '${surface.id}' version (${surface.protocolVersion}).`);
      }
    }
    return surface.resolveCatalog(catalogId, subject);
  }
  applyComponentUpdate(comp, surface) {
    const { id, component } = comp;
    if (typeof id !== "string")
      return;
    const targetCatalog = this.resolveComponentCatalog(comp, surface);
    const state = componentPayloadState(comp, surface.protocolVersion, this.componentSchema(comp, surface, targetCatalog), { defaultCatalogSchema: this.componentSchema(comp, surface, surface.defaultCatalog) });
    const properties = state.properties;
    const metadata = extractComponentMetadata(state.metadata);
    const existing = surface.componentsModel.get(id);
    if (existing) {
      const componentType = typeof component === "string" ? component : existing.type;
      if (componentType !== existing.type || existing.catalog.id !== targetCatalog.id) {
        surface.componentsModel.removeComponent(id);
        const newComponent = new ComponentModel(id, componentType, properties, targetCatalog, metadata);
        surface.componentsModel.addComponent(newComponent);
      } else {
        batchWrite(() => {
          existing.applyUpdate(properties, metadata);
        });
      }
    } else {
      if (typeof component !== "string" || !component) {
        throw new A2uiValidationError(`Cannot create component ${id} without a type.`);
      }
      const newComponent = new ComponentModel(id, component, properties, targetCatalog, metadata);
      surface.componentsModel.addComponent(newComponent);
    }
  }
  rebaseComponentValidationError(err, index, surfaceId) {
    if (!(err instanceof A2uiError))
      return;
    if (!err.surfaceId)
      err.surfaceId = surfaceId;
    if (!(err instanceof A2uiValidationError))
      return;
    err.path = err.path && err.path !== "/" ? `/components/${index}${err.path}` : `/components/${index}`;
    if (Array.isArray(err.details)) {
      for (const d of err.details) {
        if (typeof d === "object" && d !== null && !("surfaceId" in d)) {
          d.surfaceId = surfaceId;
        }
      }
    }
  }
  validateComponentsBatch(op, surface) {
    const seenBatchIds = /* @__PURE__ */ new Set();
    for (let i = 0; i < op.components.length; i++) {
      const comp = op.components[i];
      if (comp && typeof comp === "object" && typeof comp.id === "string") {
        if (seenBatchIds.has(comp.id)) {
          throw new A2uiIntegrityError(`Duplicate component ID: '${comp.id}'`, [comp.id], "INTEGRITY_ERROR", { surfaceId: op.surfaceId, path: `/components/${i}/id` });
        }
        seenBatchIds.add(comp.id);
      }
      try {
        this.validateComponentProperties(comp, surface);
      } catch (err) {
        this.rebaseComponentValidationError(err, i, op.surfaceId);
        throw err;
      }
    }
  }
  validateSurfaceComponentGraph(op, surface) {
    try {
      return validateComponentGraph(surface, op.components, this.validationConfig, (comp, s) => this.resolveComponentCatalog(comp, s), this.graphBounds);
    } catch (err) {
      if (err instanceof A2uiError && !err.surfaceId) {
        err.surfaceId = op.surfaceId;
      }
      throw err;
    }
  }
  processUpdateComponentsOp(op) {
    if (!op.surfaceId)
      return;
    const surface = this.model.getSurface(op.surfaceId);
    if (!surface) {
      throw new A2uiIntegrityError(`Surface not found for message: ${op.surfaceId}`, void 0, "INTEGRITY_ERROR", { surfaceId: op.surfaceId });
    }
    this.validateComponentsBatch(op, surface);
    const bound = this.validateSurfaceComponentGraph(op, surface);
    batchWrite(() => {
      for (const comp of op.components) {
        this.applyComponentUpdate(comp, surface);
      }
    });
    if (bound) {
      recordComponentGraphBound(surface.componentsModel, bound, this.graphBounds);
    }
  }
  processUpdateDataModelOp(op) {
    if (!op.surfaceId)
      return;
    const surface = this.model.getSurface(op.surfaceId);
    if (!surface) {
      throw new A2uiIntegrityError(`Surface not found for message: ${op.surfaceId}`, void 0, "INTEGRITY_ERROR", { surfaceId: op.surfaceId });
    }
    if (op.path !== void 0 && op.path !== "" && (!op.path.startsWith("/") || !RELAXED_PATH_PATTERN.test(op.path))) {
      const msg = `Invalid path syntax: '${op.path}' (path must be a valid RFC 6901 JSON Pointer starting with '/')`;
      throw new A2uiValidationError(msg, [{ path: "/path", code: "invalid_value", message: msg, surfaceId: op.surfaceId }], "VALIDATION_ERROR", { path: "/path", surfaceId: op.surfaceId });
    }
    const path = op.path || "/";
    const value = op.value;
    const preserveNull = Boolean(surface.protocolVersion && !isAtLeastVersion(surface.protocolVersion, "1.0"));
    try {
      surface.dataModel.set(path, value, preserveNull);
    } catch (err) {
      if (err instanceof A2uiDataError && !err.surfaceId) {
        err.surfaceId = op.surfaceId;
      }
      throw err;
    }
  }
};
function extractComponentMetadata(rawMetadata) {
  if (rawMetadata && typeof rawMetadata === "object" && !Array.isArray(rawMetadata)) {
    return rawMetadata;
  }
  return void 0;
}
function resolveSurfaceDefaultCatalog(catalogs, catalogId, msgVersion) {
  if (catalogId !== void 0) {
    return catalogs.find((c) => c.id === catalogId);
  }
  return catalogs.find((c) => msgVersion ? isCatalogVersionCompatible(c.protocolVersion, msgVersion) : true) ?? catalogs[0];
}
function withStrictDefaults(config) {
  return {
    allowOrphanComponents: false,
    allowDanglingReferences: false,
    allowMissingRoot: false,
    allowUnknownElements: false,
    ...config
  };
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/resolution/component-context.js
var ComponentContext = class {
  /**
   * Initializes a new `ComponentContext` instance.
   *
   * @param surface The surface model the component belongs to.
   * @param componentId The ID of the component.
   * @param dataModelBasePath The base path for data model access (default: '/').
   * @param parentDataContext Optional parent DataContext in the component tree.
   * @param index Optional explicit collection iteration index.
   */
  constructor(surface, componentId2, dataModelBasePath = "/", parentDataContext, index) {
    const model = surface.componentsModel.get(componentId2);
    if (!model) {
      throw new A2uiStateError(`Component not found: ${componentId2}`);
    }
    this.componentModel = model;
    this.surfaceComponents = surface.componentsModel;
    this.theme = surface.theme;
    this.dataContext = new DataContext(surface, dataModelBasePath, index, parentDataContext);
    this._actionDispatcher = (action, metadata) => surface.dispatchAction(action, this.componentModel.id, metadata);
  }
  /**
   * Dispatches an action from the component.
   *
   * @param action The action to dispatch.
   * @param metadata Optional metadata envelope to attach to the outbound action.
   * @return A promise that resolves when action dispatching completes.
   */
  dispatchAction(action, metadata) {
    return this._actionDispatcher(action, metadata);
  }
};

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/resolution/generic-binder.js
var CHILD_REF_STATIC_NODE = Object.freeze({ type: "STATIC" });
function hasActiveBehavior(node) {
  switch (node.type) {
    case "STATIC":
      return false;
    case "DYNAMIC":
    case "ACTION":
    case "STRUCTURAL":
    case "CHECKABLE":
      return true;
    case "ARRAY":
      return Boolean(node.templateFallback) || hasActiveBehavior(node.element);
    case "OBJECT":
      return node.catchall !== void 0 && hasActiveBehavior(node.catchall) || Object.values(node.shape).some(hasActiveBehavior);
  }
}
var DEFAULT_OPTIONS_CACHE_KEY2 = {};
var behaviorCache = /* @__PURE__ */ new WeakMap();
var componentBehaviorCache = /* @__PURE__ */ new WeakMap();
function getOptionsBehaviorCache(store, options) {
  const key = options ?? DEFAULT_OPTIONS_CACHE_KEY2;
  let map = store.get(key);
  if (!map) {
    map = /* @__PURE__ */ new WeakMap();
    store.set(key, map);
  }
  return map;
}
function makeObjectBehavior(shape, catchall) {
  return catchall && catchall.type !== "STATIC" ? { type: "OBJECT", shape, catchall } : { type: "OBJECT", shape };
}
function resolveChildRefOptions(protocolVersion) {
  if (!protocolVersion) {
    return void 0;
  }
  if (isAtLeastVersion(protocolVersion, "1.0")) {
    return V10_CHILD_REF_OPTIONS;
  }
  if (isAtLeastVersion(protocolVersion, "0.9")) {
    return V09_CHILD_REF_OPTIONS;
  }
  return V08_CHILD_REF_OPTIONS;
}
function augmentRootObjectShape(schema, baseShape, options) {
  var _a2, _b, _c;
  const nextShape = { ...baseShape };
  for (const [key, refKind] of extractRefFields(schema, options)) {
    if (refKind.kind === "single") {
      if (((_a2 = nextShape[key]) == null ? void 0 : _a2.type) === "DYNAMIC") {
        nextShape[key] = CHILD_REF_STATIC_NODE;
      }
    } else if (refKind.kind === "list" && ((_b = nextShape[key]) == null ? void 0 : _b.type) !== "STRUCTURAL") {
      const current = nextShape[key];
      nextShape[key] = (current == null ? void 0 : current.type) === "ARRAY" && hasActiveBehavior(current.element) ? { type: "ARRAY", element: current.element, templateFallback: true } : { type: "STRUCTURAL" };
    } else if (refKind.kind === "nested" && (!Object.hasOwn(nextShape, key) || ((_c = nextShape[key]) == null ? void 0 : _c.type) === "STATIC")) {
      nextShape[key] = { type: "STRUCTURAL" };
    }
  }
  const accessibility = getFieldBehavior(AccessibilityAttributesSchema2, /* @__PURE__ */ new Set(), options);
  if (!Object.hasOwn(nextShape, "accessibility")) {
    nextShape.accessibility = accessibility;
  }
  if (!Object.hasOwn(nextShape, AT_ACCESSIBILITY)) {
    nextShape[AT_ACCESSIBILITY] = accessibility;
  }
  if (!Object.hasOwn(nextShape, AT_CHECKS)) {
    nextShape[AT_CHECKS] = { type: "CHECKABLE" };
  }
  return nextShape;
}
var AT_ACCESSIBILITY = "@accessibility";
var AT_CHECKS = "@checks";
function scrapeSchemaBehavior(schema, options) {
  if (!schema) {
    return { type: "STATIC" };
  }
  const cache = getOptionsBehaviorCache(behaviorCache, options);
  const cached = cache.get(schema);
  if (cached) {
    return cached;
  }
  const behavior = getFieldBehavior(schema, /* @__PURE__ */ new Set(), options);
  const result = behavior.type === "OBJECT" ? makeObjectBehavior(augmentRootObjectShape(schema, behavior.shape, options), behavior.catchall) : behavior;
  cache.set(schema, result);
  return result;
}
function scrapeComponentBehavior(schema, options) {
  if (!schema) {
    return makeObjectBehavior(augmentRootObjectShape(void 0, {}, options));
  }
  const cache = getOptionsBehaviorCache(componentBehaviorCache, options);
  const cached = cache.get(schema);
  if (cached) {
    return cached;
  }
  const scraped = scrapeSchemaBehavior(schema, options);
  const result = scraped.type === "OBJECT" ? scraped : makeObjectBehavior(augmentRootObjectShape(schema, {}, options));
  cache.set(schema, result);
  return result;
}
function getRefDefName(type, visited = /* @__PURE__ */ new Set()) {
  var _a2, _b;
  const field = unwrapZodField(type);
  if (field.firstRefDefName) {
    return field.firstRefDefName;
  }
  for (const s of field.traversed) {
    if (visited.has(s)) {
      return "";
    }
  }
  if (((_b = (_a2 = field.schema) == null ? void 0 : _a2._def) == null ? void 0 : _b.typeName) === "ZodPipeline") {
    const nextVisited = new Set(visited);
    for (const s of field.traversed) {
      nextVisited.add(s);
    }
    const def = field.schema._def;
    const inRef = getRefDefName(def["in"], nextVisited);
    if (inRef) {
      return inRef;
    }
    if (!unwrapZodField(def["in"]).hasTransform) {
      return getRefDefName(def["out"], nextVisited);
    }
  }
  return "";
}
function hasChildRefKind(type, kind, visited = /* @__PURE__ */ new Set()) {
  var _a2, _b;
  const field = unwrapZodField(type);
  if (field.refs.has(kind)) {
    return true;
  }
  for (const s of field.traversed) {
    if (visited.has(s)) {
      return false;
    }
  }
  if (((_b = (_a2 = field.schema) == null ? void 0 : _a2._def) == null ? void 0 : _b.typeName) === "ZodPipeline") {
    const nextVisited = new Set(visited);
    for (const s of field.traversed) {
      nextVisited.add(s);
    }
    const def = field.schema._def;
    if (hasChildRefKind(def["in"], kind, nextVisited)) {
      return true;
    }
    if (!unwrapZodField(def["in"]).hasTransform) {
      return hasChildRefKind(def["out"], kind, nextVisited);
    }
  }
  return false;
}
function somePipelineLeaf(schema, predicate, visited = /* @__PURE__ */ new Set()) {
  var _a2, _b;
  const field = unwrapZodField(schema);
  for (const s of field.traversed) {
    if (visited.has(s)) {
      return false;
    }
  }
  if (((_b = (_a2 = field.schema) == null ? void 0 : _a2._def) == null ? void 0 : _b.typeName) === "ZodPipeline") {
    const nextVisited = new Set(visited);
    for (const s of field.traversed) {
      nextVisited.add(s);
    }
    const def = field.schema._def;
    if (somePipelineLeaf(def["in"], predicate, nextVisited)) {
      return true;
    }
    const inField = unwrapZodField(def["in"]);
    if (!inField.hasTransform || canSchemaHoldObjectOrArray(def["in"])) {
      return somePipelineLeaf(def["out"], predicate, nextVisited);
    }
    return false;
  }
  return predicate(field.schema);
}
function isSingleChildField(prop, options) {
  var _a2;
  if (hasChildRefKind(prop, "component-id"))
    return true;
  const refDef = getRefDefName(prop);
  return refDef === "ComponentId" || refDef === "Child" || Boolean(refDef && ((_a2 = options == null ? void 0 : options.childRefNames) == null ? void 0 : _a2.has(refDef)));
}
function isCheckableField(type, unwrapped) {
  const defName = (unwrapped == null ? void 0 : unwrapped.firstRefDefName) || getRefDefName(type);
  if (defName === "Checkable" || defName === "CheckRule") {
    return true;
  }
  return somePipelineLeaf(type, (leaf) => {
    var _a2;
    if (((_a2 = leaf == null ? void 0 : leaf._def) == null ? void 0 : _a2.typeName) === "ZodArray") {
      return getRefDefName(leaf._def.type) === "CheckRule";
    }
    return false;
  });
}
function isActionOption(option) {
  if (getRefDefName(option) === "Action")
    return true;
  return somePipelineLeaf(option, (current) => {
    var _a2;
    if (((_a2 = current == null ? void 0 : current._def) == null ? void 0 : _a2.typeName) !== "ZodObject")
      return false;
    const shape = current.shape;
    const keys = Object.keys(shape);
    return keys.length === 1 && (keys[0] === "event" || keys[0] === "functionCall");
  });
}
function isDynamicOption(option, options) {
  const refDef = getRefDefName(option);
  if (refDef === "DataBinding" || refDef === "FunctionCall" || refDef.startsWith("Dynamic")) {
    return true;
  }
  return somePipelineLeaf(option, (current) => {
    var _a2;
    if (((_a2 = current == null ? void 0 : current._def) == null ? void 0 : _a2.typeName) !== "ZodObject")
      return false;
    const shape = current.shape;
    const hasComponentId = isTemplateRefObject(current) || Object.values(shape).some((prop) => isSingleChildField(prop, options));
    return (Object.hasOwn(shape, "@path") || Object.hasOwn(shape, "path") || Object.hasOwn(shape, "@call") || Object.hasOwn(shape, "call")) && !hasComponentId;
  });
}
function isChildListOption(option, options) {
  var _a2;
  const refDef = getRefDefName(option);
  if (hasChildRefKind(option, "child-list") || refDef === "ChildList" || Boolean(refDef && ((_a2 = options == null ? void 0 : options.childListRefNames) == null ? void 0 : _a2.has(refDef)))) {
    return true;
  }
  return somePipelineLeaf(option, (current) => isTemplateRefObject(current));
}
function isArrayOption(option) {
  return somePipelineLeaf(option, (current) => {
    var _a2;
    return ((_a2 = current == null ? void 0 : current._def) == null ? void 0 : _a2.typeName) === "ZodArray";
  });
}
function hasSingleChildObjectField(option, options) {
  return somePipelineLeaf(option, (current) => {
    var _a2;
    if (((_a2 = current == null ? void 0 : current._def) == null ? void 0 : _a2.typeName) !== "ZodObject")
      return false;
    const shape = current.shape;
    return Object.values(shape).some((prop) => isSingleChildField(prop, options));
  });
}
function isDynamicDef(defName, typeName) {
  if (defName === "DataBinding" || defName === "FunctionCall") {
    return true;
  }
  return defName.startsWith("Dynamic") && typeName !== "ZodObject" && typeName !== "ZodArray";
}
function isBooleanOrNullishOption(option) {
  return somePipelineLeaf(option, (leaf) => {
    var _a2;
    const typeName = (_a2 = leaf == null ? void 0 : leaf._def) == null ? void 0 : _a2.typeName;
    return typeName === "ZodBoolean" || typeName === "ZodNull" || typeName === "ZodUndefined";
  });
}
function flattenUnionOptions(unionOptions, visited = /* @__PURE__ */ new Set()) {
  var _a2, _b, _c, _d;
  const result = [];
  for (const opt of unionOptions) {
    const unwrapped = unwrapZodField(opt);
    let seen = false;
    for (const s of unwrapped.traversed) {
      if (visited.has(s)) {
        seen = true;
        break;
      }
    }
    if (seen) {
      continue;
    }
    const nextVisited = new Set(visited);
    for (const s of unwrapped.traversed) {
      nextVisited.add(s);
    }
    if (!unwrapped.firstRefDefName && unwrapped.refs.size === 0) {
      const nested = getUnionOptions(unwrapped.schema);
      if (nested) {
        result.push(...flattenUnionOptions(nested, nextVisited));
        continue;
      }
      if (((_b = (_a2 = unwrapped.schema) == null ? void 0 : _a2._def) == null ? void 0 : _b.typeName) === "ZodPipeline") {
        const def = unwrapped.schema._def;
        const inField = unwrapZodField(def["in"]);
        const inTypeName = (_d = (_c = inField.schema) == null ? void 0 : _c._def) == null ? void 0 : _d.typeName;
        if (!inField.hasTransform && (inTypeName === "ZodAny" || inTypeName === "ZodUnknown")) {
          result.push(...flattenUnionOptions([def["out"]], nextVisited));
          continue;
        }
      }
    }
    result.push(opt);
  }
  return result;
}
function hasBooleanLeaf(option) {
  return somePipelineLeaf(option, (leaf) => {
    var _a2;
    return ((_a2 = leaf == null ? void 0 : leaf._def) == null ? void 0 : _a2.typeName) === "ZodBoolean";
  });
}
function matchUnionBehavior(unionOptions, options) {
  const flatOptions = flattenUnionOptions(unionOptions);
  if (flatOptions.some(isActionOption))
    return { type: "ACTION" };
  if (flatOptions.some((opt) => isDynamicOption(opt, options))) {
    const dynamicOptions = flatOptions.filter((opt) => isDynamicOption(opt, options));
    const literalOptions = flatOptions.filter((opt) => !isDynamicOption(opt, options));
    const hasNonBooleanDynamic = dynamicOptions.some((opt) => {
      const refDef = getRefDefName(opt);
      return refDef.startsWith("Dynamic") && refDef !== "DynamicBoolean";
    });
    const hasBooleanSource = dynamicOptions.some((opt) => getRefDefName(opt) === "DynamicBoolean" || isDynamicBooleanSchema(opt)) || literalOptions.some(hasBooleanLeaf);
    const isBoolean = !hasNonBooleanDynamic && hasBooleanSource && literalOptions.every(isBooleanOrNullishOption);
    return isBoolean ? { type: "DYNAMIC", isBoolean: true } : { type: "DYNAMIC" };
  }
  if (flatOptions.some((opt) => isChildListOption(opt, options)) || flatOptions.some(isArrayOption) && flatOptions.some((opt) => hasSingleChildObjectField(opt, options))) {
    return { type: "STRUCTURAL" };
  }
  return void 0;
}
function mergePropertyWithCatchall(explicitVal, catchallVal) {
  if (explicitVal === CHILD_REF_STATIC_NODE) {
    return CHILD_REF_STATIC_NODE;
  }
  if (explicitVal.type === "STATIC") {
    return catchallVal;
  }
  if (explicitVal.type === "OBJECT" || explicitVal.type === "ARRAY" || explicitVal.type === "DYNAMIC") {
    return mergeIntersectedBehaviors(explicitVal, catchallVal);
  }
  return explicitVal;
}
var BEHAVIOR_PRECEDENCE = {
  ACTION: 5,
  CHECKABLE: 4,
  STRUCTURAL: 3,
  ARRAY: 2,
  OBJECT: 2,
  DYNAMIC: 1,
  STATIC: 0
};
function mergeIntersectedBehaviors(left, right) {
  if (left.type === "STATIC" && right.type === "STATIC") {
    return left === CHILD_REF_STATIC_NODE || right === CHILD_REF_STATIC_NODE ? CHILD_REF_STATIC_NODE : { type: "STATIC" };
  }
  if (left.type === "STATIC")
    return right;
  if (right.type === "STATIC")
    return left;
  if (left.type === "OBJECT" && right.type === "OBJECT") {
    const allKeys = /* @__PURE__ */ new Set([...Object.keys(left.shape), ...Object.keys(right.shape)]);
    const shape = {};
    for (const key of allKeys) {
      const hasLeft = Object.hasOwn(left.shape, key);
      const hasRight = Object.hasOwn(right.shape, key);
      let merged;
      if (hasLeft && hasRight) {
        merged = mergeIntersectedBehaviors(left.shape[key], right.shape[key]);
      } else if (hasLeft) {
        merged = right.catchall ? mergePropertyWithCatchall(left.shape[key], right.catchall) : left.shape[key];
      } else if (hasRight) {
        merged = left.catchall ? mergePropertyWithCatchall(right.shape[key], left.catchall) : right.shape[key];
      }
      if (merged !== void 0) {
        shape[key] = merged;
      }
    }
    const catchall = left.catchall && right.catchall ? mergeIntersectedBehaviors(left.catchall, right.catchall) : left.catchall ?? right.catchall;
    return makeObjectBehavior(shape, catchall);
  }
  if (left.type === "ARRAY" && right.type === "ARRAY") {
    const element = mergeIntersectedBehaviors(left.element, right.element);
    return left.templateFallback && right.templateFallback ? { type: "ARRAY", element, templateFallback: true } : { type: "ARRAY", element };
  }
  if (left.type === "DYNAMIC" && right.type === "DYNAMIC") {
    return left.isBoolean || right.isBoolean ? { type: "DYNAMIC", isBoolean: true } : { type: "DYNAMIC" };
  }
  if (!hasActiveBehavior(left) && hasActiveBehavior(right)) {
    return right;
  }
  if (!hasActiveBehavior(right) && hasActiveBehavior(left)) {
    return left;
  }
  return BEHAVIOR_PRECEDENCE[right.type] > BEHAVIOR_PRECEDENCE[left.type] ? right : left;
}
function mergeUnionPropertyBehaviors(left, right) {
  if (left.type === right.type) {
    if (left.type === "OBJECT" && right.type === "OBJECT") {
      return mergeUnionObjectBehaviors([left, right]);
    }
    if (left.type === "ARRAY" && right.type === "ARRAY") {
      const element = mergeUnionPropertyBehaviors(left.element, right.element);
      return left.templateFallback || right.templateFallback ? { type: "ARRAY", element, templateFallback: true } : { type: "ARRAY", element };
    }
    if (left.type === "DYNAMIC" && right.type === "DYNAMIC") {
      return left.isBoolean && right.isBoolean ? { type: "DYNAMIC", isBoolean: true } : { type: "DYNAMIC" };
    }
    return left === CHILD_REF_STATIC_NODE || right === CHILD_REF_STATIC_NODE ? CHILD_REF_STATIC_NODE : left;
  }
  if (left.type === "STRUCTURAL" && right.type === "ARRAY") {
    return hasActiveBehavior(right.element) ? { type: "ARRAY", element: right.element, templateFallback: true } : { type: "STRUCTURAL" };
  }
  if (left.type === "ARRAY" && right.type === "STRUCTURAL") {
    return hasActiveBehavior(left.element) ? { type: "ARRAY", element: left.element, templateFallback: true } : { type: "STRUCTURAL" };
  }
  if (left.type === "STATIC") {
    return right.type === "DYNAMIC" ? { type: "DYNAMIC" } : right;
  }
  if (right.type === "STATIC") {
    return left.type === "DYNAMIC" ? { type: "DYNAMIC" } : left;
  }
  return { type: "STATIC" };
}
function mergeUnionObjectBehaviors(objects) {
  const allKeys = /* @__PURE__ */ new Set();
  for (const obj of objects) {
    for (const key of Object.keys(obj.shape)) {
      allKeys.add(key);
    }
  }
  const mergedShape = {};
  for (const key of allKeys) {
    let acc;
    let hasChildRef = false;
    for (const obj of objects) {
      if (Object.hasOwn(obj.shape, key)) {
        const candidate = obj.shape[key];
        if (candidate === CHILD_REF_STATIC_NODE) {
          hasChildRef = true;
        }
        acc = acc === void 0 ? candidate : mergeUnionPropertyBehaviors(acc, candidate);
      }
    }
    if (acc !== void 0) {
      mergedShape[key] = acc.type === "STATIC" && hasChildRef ? CHILD_REF_STATIC_NODE : acc;
    }
  }
  let mergedCatchall;
  if (objects.some((obj) => obj.catchall !== void 0)) {
    for (const obj of objects) {
      const candidate = obj.catchall ?? { type: "STATIC" };
      mergedCatchall = mergedCatchall === void 0 ? candidate : mergeUnionPropertyBehaviors(mergedCatchall, candidate);
    }
  }
  return makeObjectBehavior(mergedShape, mergedCatchall);
}
function canObjectSchemaPassKey(schema, key, visited = /* @__PURE__ */ new Set()) {
  var _a2, _b, _c, _d;
  if (!schema) {
    return true;
  }
  const unwrapped = unwrapZodField(schema);
  for (const s of unwrapped.traversed) {
    if (visited.has(s)) {
      return true;
    }
  }
  const nextVisited = new Set(visited);
  for (const s of unwrapped.traversed) {
    nextVisited.add(s);
  }
  const current = unwrapped.schema;
  const typeName = (_a2 = current == null ? void 0 : current._def) == null ? void 0 : _a2.typeName;
  switch (typeName) {
    case "ZodObject": {
      const shape = current.shape;
      if (Object.hasOwn(shape, key)) {
        return true;
      }
      const def = current._def;
      if (def["unknownKeys"] === "passthrough") {
        return true;
      }
      return Boolean(def["catchall"] && ((_b = def["catchall"]._def) == null ? void 0 : _b.typeName) !== "ZodNever");
    }
    case "ZodIntersection": {
      const def = current._def;
      return canObjectSchemaPassKey(def.left, key, nextVisited) && canObjectSchemaPassKey(def.right, key, nextVisited);
    }
    case "ZodPipeline": {
      const def = current._def;
      const inField = unwrapZodField(def["in"]);
      if (inField.hasTransform) {
        const inIsObject = ((_d = (_c = inField.schema) == null ? void 0 : _c._def) == null ? void 0 : _d.typeName) === "ZodObject";
        return (!inIsObject || canObjectSchemaPassKey(def["in"], key, nextVisited)) && canObjectSchemaPassKey(def["out"], key, nextVisited);
      }
      return canObjectSchemaPassKey(def["in"], key, nextVisited) && canObjectSchemaPassKey(def["out"], key, nextVisited);
    }
    case "ZodUnion":
    case "ZodDiscriminatedUnion": {
      const opts = getUnionOptions(current) ?? [];
      return opts.some((opt) => canObjectSchemaPassKey(opt, key, nextVisited));
    }
    default:
      return true;
  }
}
function allowsUnknownObjectKeys(schema, visited = /* @__PURE__ */ new Set()) {
  return canObjectSchemaPassKey(schema, "__a2ui_unknown_key_probe__", visited);
}
function getArrayElementSchema(schema) {
  var _a2;
  if (!schema) {
    return void 0;
  }
  const current = unwrapZodField(schema).schema;
  return ((_a2 = current == null ? void 0 : current._def) == null ? void 0 : _a2.typeName) === "ZodArray" ? current._def.type : void 0;
}
function filterPipedBehavior(behavior, inSchema, outSchema, visited, ignoreInConstraints = false) {
  if (behavior.type === "OBJECT") {
    const shape = {};
    for (const [key, propBehavior] of Object.entries(behavior.shape)) {
      if ((ignoreInConstraints || canObjectSchemaPassKey(inSchema, key, visited)) && canObjectSchemaPassKey(outSchema, key, visited)) {
        shape[key] = propBehavior;
      }
    }
    const catchall = behavior.catchall && (ignoreInConstraints || allowsUnknownObjectKeys(inSchema, visited)) && allowsUnknownObjectKeys(outSchema, visited) ? behavior.catchall : void 0;
    return makeObjectBehavior(shape, catchall);
  }
  if (behavior.type === "ARRAY") {
    const element = filterPipedBehavior(behavior.element, getArrayElementSchema(inSchema), getArrayElementSchema(outSchema), visited, ignoreInConstraints);
    return behavior.templateFallback ? { type: "ARRAY", element, templateFallback: true } : { type: "ARRAY", element };
  }
  return behavior;
}
function pipeBehaviors(inSchema, outSchema, visited, options) {
  const inField = unwrapZodField(inSchema);
  const inBehavior = getFieldBehavior(inSchema, visited, options);
  const outBehavior = getFieldBehavior(outSchema, visited, options);
  if (inField.hasTransform) {
    if (!canSchemaHoldObjectOrArray(inSchema) && !hasActiveBehavior(inBehavior)) {
      return inBehavior;
    }
    const combined = inBehavior.type === "OBJECT" || inBehavior.type === "ARRAY" || !hasActiveBehavior(inBehavior) ? mergeIntersectedBehaviors(inBehavior, outBehavior) : inBehavior;
    return filterPipedBehavior(combined, inSchema, outSchema, visited, true);
  }
  return filterPipedBehavior(mergeIntersectedBehaviors(inBehavior, outBehavior), inSchema, outSchema, visited);
}
function matchObjectVariantUnionBehavior(unionOptions, visited, options) {
  const nonNullish = flattenUnionOptions(unionOptions).filter((opt) => {
    var _a2, _b;
    const typeName = (_b = (_a2 = unwrapZodField(opt).schema) == null ? void 0 : _a2._def) == null ? void 0 : _b.typeName;
    return typeName !== "ZodNull" && typeName !== "ZodUndefined";
  });
  if (nonNullish.length === 0) {
    return { type: "STATIC" };
  }
  const branchBehaviors = nonNullish.map((opt) => getFieldBehavior(opt, visited, options));
  if (branchBehaviors.every((b) => b.type === "OBJECT")) {
    return mergeUnionObjectBehaviors(branchBehaviors);
  }
  const arrayBehaviors = branchBehaviors.filter((b) => b.type === "ARRAY");
  if (arrayBehaviors.length > 0 && branchBehaviors.every((b) => b.type === "ARRAY" || b.type === "STATIC")) {
    const merged = arrayBehaviors.slice(1).reduce((acc, cur) => mergeUnionPropertyBehaviors(acc, cur), arrayBehaviors[0]);
    return hasActiveBehavior(merged) ? merged : { type: "STATIC" };
  }
  return { type: "STATIC" };
}
function scrapeObjectShape(objShape, visited, options) {
  const shape = {};
  for (const [key, value] of Object.entries(objShape)) {
    const behavior = getFieldBehavior(value, visited, options);
    shape[key] = behavior.type === "STATIC" && isSingleChildPropertySchema(key, value, options) ? CHILD_REF_STATIC_NODE : behavior;
  }
  return shape;
}
function getFieldBehavior(type, visited = /* @__PURE__ */ new Set(), options, inArray = false) {
  var _a2, _b;
  if (!type) {
    return { type: "STATIC" };
  }
  const field = unwrapZodField(type);
  for (const s of field.traversed) {
    if (visited.has(s)) {
      return { type: "STATIC" };
    }
  }
  const nextVisited = new Set(visited);
  for (const s of field.traversed) {
    nextVisited.add(s);
  }
  const defName = field.firstRefDefName || getRefDefName(type);
  if (isCheckableField(type, field)) {
    return { type: "CHECKABLE" };
  }
  if (defName === "Action") {
    return { type: "ACTION" };
  }
  const current = field.schema;
  if (!(current == null ? void 0 : current._def)) {
    return { type: "STATIC" };
  }
  const unionOptions = getUnionOptions(current);
  const marksOuterChildList = (field.refs.has("child-list") || hasChildRefKind(type, "child-list") || defName === "ChildList" || Boolean(defName && ((_a2 = options == null ? void 0 : options.childListRefNames) == null ? void 0 : _a2.has(defName)))) && canSchemaHoldListRef(type, options);
  if (!unionOptions && marksOuterChildList) {
    return { type: "STRUCTURAL" };
  }
  const typeName = current._def.typeName;
  if (isDynamicDef(defName, typeName)) {
    return isDynamicBooleanSchema(type) || defName === "DynamicBoolean" ? { type: "DYNAMIC", isBoolean: true } : { type: "DYNAMIC" };
  }
  if (typeName === "ZodPipeline") {
    const def = current._def;
    const merged = pipeBehaviors(def["in"], def["out"], nextVisited, options);
    return merged.type === "STRUCTURAL" && !canSchemaHoldListRef(current, options) ? { type: "STATIC" } : merged;
  }
  if (typeName === "ZodIntersection") {
    const def = current._def;
    const merged = mergeIntersectedBehaviors(getFieldBehavior(def.left, nextVisited, options, inArray), getFieldBehavior(def.right, nextVisited, options, inArray));
    return merged.type === "STRUCTURAL" && !canSchemaHoldListRef(current, options) ? { type: "STATIC" } : merged;
  }
  if (unionOptions) {
    const unionBehavior = matchUnionBehavior(unionOptions, options) ?? (marksOuterChildList ? { type: "STRUCTURAL" } : void 0);
    if (unionBehavior) {
      if (unionBehavior.type === "STRUCTURAL") {
        const flatOptions = flattenUnionOptions(unionOptions);
        let mergedElement;
        for (const opt of flatOptions) {
          if (!isChildListOption(opt, options) && isArrayOption(opt)) {
            const branchBehavior = getFieldBehavior(opt, nextVisited, options);
            if (branchBehavior.type === "ARRAY") {
              mergedElement = mergedElement === void 0 ? branchBehavior.element : mergeUnionPropertyBehaviors(mergedElement, branchBehavior.element);
            }
          }
        }
        if (mergedElement && hasActiveBehavior(mergedElement)) {
          return { type: "ARRAY", element: mergedElement, templateFallback: true };
        }
      }
      return unionBehavior;
    }
    return matchObjectVariantUnionBehavior(unionOptions, nextVisited, options);
  }
  if (typeName === "ZodArray") {
    return {
      type: "ARRAY",
      element: getFieldBehavior(current._def.type, nextVisited, options, true)
    };
  }
  if (typeName === "ZodRecord") {
    const valueType = current._def["valueType"];
    return makeObjectBehavior({}, valueType ? getFieldBehavior(valueType, nextVisited, options) : void 0);
  }
  if (typeName === "ZodObject") {
    if (!inArray && isTemplateRefObject(current)) {
      return { type: "STRUCTURAL" };
    }
    const rawShape = current.shape;
    const rawCatchall = current._def["catchall"];
    const catchall = rawCatchall && ((_b = rawCatchall._def) == null ? void 0 : _b.typeName) !== "ZodNever" ? getFieldBehavior(rawCatchall, nextVisited, options) : void 0;
    return makeObjectBehavior(scrapeObjectShape(rawShape, nextVisited, options), catchall);
  }
  return { type: "STATIC" };
}
function finalizeResolvedProps(resolved, mirrorsAccessibility) {
  if (!resolved || typeof resolved !== "object")
    return {};
  const { [AT_CHECKS]: _checks, ...rest } = resolved;
  if (mirrorsAccessibility && AT_ACCESSIBILITY in rest) {
    rest["accessibility"] = rest[AT_ACCESSIBILITY];
  }
  return rest;
}
var MAX_DYNAMIC_CHILD_LIST_SIZE = 1e4;
function getSafeChildList(value) {
  if (!Array.isArray(value)) {
    return [];
  }
  return value.length > MAX_DYNAMIC_CHILD_LIST_SIZE ? value.slice(0, MAX_DYNAMIC_CHILD_LIST_SIZE) : value;
}
var GenericBinder = class {
  /**
   * Creates a new binder for the given component context and schema.
   *
   * @param context Component context providing state and event dispatching.
   * @param schema Zod schema defining the component properties.
   * @param options Optional child-reference analysis options overriding protocol-version defaults.
   */
  constructor(context, schema, options) {
    var _a2, _b, _c, _d, _e, _f, _g;
    this.dataListeners = [];
    this.propsListeners = [];
    this.currentProps = {};
    this.isConnected = false;
    this.actionClosures = /* @__PURE__ */ new Map();
    this.context = context;
    const resolvedOptions = options ?? resolveChildRefOptions(((_b = (_a2 = context.componentModel) == null ? void 0 : _a2.catalog) == null ? void 0 : _b.protocolVersion) ?? ((_d = (_c = context.dataContext) == null ? void 0 : _c.surface) == null ? void 0 : _d.protocolVersion) ?? ((_g = (_f = (_e = context.dataContext) == null ? void 0 : _e.surface) == null ? void 0 : _f.defaultCatalog) == null ? void 0 : _g.protocolVersion));
    this.behaviorTree = scrapeComponentBehavior(schema, resolvedOptions);
    this.mirrorsAccessibility = !componentMixinLayout(schema).customKeys.has("accessibility");
    this.resolveInitialProps();
  }
  resolveInitialProps() {
    const props = this.context.componentModel.properties;
    const resolved = this.resolveAndBind(props, this.behaviorTree, [], true);
    this.currentProps = finalizeResolvedProps(resolved, this.mirrorsAccessibility);
  }
  connect() {
    var _a2;
    if (this.isConnected)
      return;
    this.isConnected = true;
    const sub = (_a2 = this.context.componentModel.onUpdated) == null ? void 0 : _a2.subscribe(() => {
      this.rebuildAllBindings();
    });
    this.compUnsub = sub ? () => sub.unsubscribe() : void 0;
    this.rebuildAllBindings();
  }
  rebuildAllBindings() {
    this.dataListeners.forEach((l) => l());
    this.dataListeners = [];
    const props = this.context.componentModel.properties;
    this.currentProps = {};
    this.prevActionClosures = this.actionClosures;
    this.actionClosures = /* @__PURE__ */ new Map();
    let resolved;
    try {
      resolved = this.resolveAndBind(props, this.behaviorTree, [], false);
    } finally {
      this.prevActionClosures = void 0;
    }
    this.currentProps = finalizeResolvedProps(resolved, this.mirrorsAccessibility);
    this.notify();
  }
  bindDynamicValue(value, path, isSync, isBoolean) {
    const coerce2 = isBoolean ? coerceDynamicBoolean : (v) => v;
    const bound = this.context.dataContext.subscribeDynamicValue(value, (newVal) => {
      this.updateDeepValue(path, coerce2(newVal));
      this.notify();
    });
    if (!isSync) {
      this.dataListeners.push(() => bound.unsubscribe());
    } else {
      bound.unsubscribe();
    }
    return coerce2(bound.value);
  }
  /**
   * Synchronously evaluates dynamic expressions within a nested object tree.
   *
   * Traverses objects and arrays, resolving JSON pointer paths and function calls
   * against the current data context without creating persistent reactive subscriptions.
   *
   * @param val Raw value, nested object, or dynamic expression to evaluate.
   * @param depth Current recursion depth, bounded by MAX_DYNAMIC_VALUE_DEPTH.
   * @return Evaluated data structure with dynamic expressions resolved.
   */
  resolveDeepSync(val, depth = 0) {
    if (typeof val !== "object" || val === null)
      return val;
    if (depth > MAX_DYNAMIC_VALUE_DEPTH)
      return void 0;
    if ("path" in val || "call" in val || "@path" in val || "@call" in val) {
      return this.context.dataContext.resolveDynamicValue(val, depth);
    }
    if (Array.isArray(val))
      return val.map((item) => this.resolveDeepSync(item, depth + 1));
    const res = {};
    for (const [k, v] of Object.entries(val)) {
      res[k] = this.resolveDeepSync(v, depth + 1);
    }
    return res;
  }
  bindAction(value, path) {
    var _a2;
    const cacheKey = path.join("/");
    const cached = this.actionClosures.get(cacheKey) ?? ((_a2 = this.prevActionClosures) == null ? void 0 : _a2.get(cacheKey));
    if (cached && jsonEquals(cached.raw, value)) {
      this.actionClosures.set(cacheKey, cached);
      return cached.closure;
    }
    const closure = async (options) => {
      if (!value || typeof value !== "object") {
        return;
      }
      const valObj = value;
      const isFunctionCall = Boolean(valObj.functionCall && typeof valObj.functionCall === "object") || "call" in valObj || "@call" in valObj;
      if (isFunctionCall) {
        await this.context.dataContext.resolveAction(value, {
          userActivation: true
        });
        return;
      }
      let resolved = this.context.dataContext.resolveAction(value, { userActivation: true });
      if (isThenable(resolved)) {
        resolved = await resolved;
      }
      if (resolved === void 0) {
        return;
      }
      await this.context.dispatchAction(resolved, options == null ? void 0 : options.metadata);
    };
    this.actionClosures.set(cacheKey, { raw: value, closure });
    return closure;
  }
  mapTemplateChildren(rawArray, templateComponentId, templatePath) {
    const arr = getSafeChildList(rawArray);
    const listContext = this.context.dataContext.nested(templatePath);
    return arr.map((_, i) => ({
      id: templateComponentId,
      basePath: listContext.nested(String(i)).path
    }));
  }
  bindStructuralTemplate(value, path, isSync) {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      return value;
    }
    const templateObj = value;
    const templatePath = typeof templateObj.path === "string" ? templateObj.path : void 0;
    const templateComponentId = typeof templateObj.componentId === "string" ? templateObj.componentId : void 0;
    if (!templatePath || !templateComponentId) {
      return value;
    }
    const atLeastV10 = this.context.dataContext.atLeastV10;
    const binding = atLeastV10 ? { "@path": templatePath } : { path: templatePath };
    const bound = this.context.dataContext.subscribeDynamicValue(binding, (newVal) => {
      const resolvedChildren = this.mapTemplateChildren(newVal, templateComponentId, templatePath);
      this.updateDeepValue(path, resolvedChildren);
      this.notify();
    });
    if (!isSync) {
      this.dataListeners.push(() => bound.unsubscribe());
    } else {
      bound.unsubscribe();
    }
    return this.mapTemplateChildren(bound.value, templateComponentId, templatePath);
  }
  extractValidationResult(val, explicitRuleMessage, fallbackMessage = "Validation failed") {
    if (typeof val === "object" && val !== null && "valid" in val) {
      const rec = val;
      const customMessage = rec.message;
      const severity = rec.severity === "warning" || rec.severity === "info" ? rec.severity : "error";
      const code = typeof rec.code === "string" ? rec.code : void 0;
      const message = explicitRuleMessage !== void 0 ? explicitRuleMessage : customMessage !== void 0 && customMessage !== null ? String(customMessage) : fallbackMessage;
      return {
        valid: rec.valid === true,
        message,
        ...code !== void 0 ? { code } : {},
        severity
      };
    }
    return {
      valid: Boolean(val),
      message: explicitRuleMessage ?? fallbackMessage,
      severity: "error"
    };
  }
  bindCheckable(value, path, isSync, initialTarget) {
    const rules = Array.isArray(value) ? value : [];
    const ruleResults = rules.map(() => ({
      valid: true,
      message: "",
      severity: "error"
    }));
    const computeValidationState = () => {
      const errors = ruleResults.filter((r) => !r.valid && r.severity === "error").map((r) => r.message);
      const failedResults = ruleResults.filter((r) => !r.valid);
      return {
        isValid: errors.length === 0,
        validationErrors: errors,
        validationResults: failedResults
      };
    };
    const parentPath = path.slice(0, -1);
    const applyValidationState = () => {
      const state = computeValidationState();
      this.updateDeepValue([...parentPath, "isValid"], state.isValid);
      this.updateDeepValue([...parentPath, "validationErrors"], state.validationErrors);
      this.updateDeepValue([...parentPath, "validationResults"], state.validationResults);
    };
    const updateValidationState = () => {
      applyValidationState();
      this.notify();
    };
    rules.forEach((rule, index) => {
      const ruleObj = typeof rule === "object" && rule !== null ? rule : void 0;
      const condition = ruleObj && ruleObj.condition !== void 0 ? ruleObj.condition : rule;
      const ruleMessage = typeof (ruleObj == null ? void 0 : ruleObj.message) === "string" ? ruleObj.message : void 0;
      const explicitMessage = this.isPathBoundCondition(condition) ? void 0 : ruleMessage;
      const fallbackMessage = ruleMessage ?? "Validation failed";
      ruleResults[index].message = fallbackMessage;
      if (this.context.dataContext.atLeastV10) {
        this.bindCheckCondition(condition, isSync, (result) => {
          ruleResults[index] = result;
        }, updateValidationState, explicitMessage, fallbackMessage);
        return;
      }
      const bound = this.context.dataContext.subscribeDynamicValue(condition, (newVal) => {
        ruleResults[index] = this.extractValidationResult(newVal, explicitMessage, fallbackMessage);
        updateValidationState();
      });
      if (!isSync) {
        this.dataListeners.push(() => bound.unsubscribe());
      } else {
        bound.unsubscribe();
      }
      ruleResults[index] = this.extractValidationResult(bound.value, explicitMessage, fallbackMessage);
    });
    if (initialTarget) {
      const state = computeValidationState();
      initialTarget.isValid = state.isValid;
      initialTarget.validationErrors = state.validationErrors;
      initialTarget.validationResults = state.validationResults;
    }
    return value;
  }
  /**
   * Binds the condition of one check rule on a v1.0 surface.
   *
   * While the condition waits on an asynchronous call, such as a function
   * call routed to the agent, the rule is pending and counts as valid. When
   * the call settles the rule is evaluated; if the call failed the rule is
   * invalid. Either way subscribers are notified.
   *
   * @param condition The rule's condition.
   * @param isSync Whether the binding is resolved once, without subscriptions.
   * @param setResult Stores the rule's result.
   * @param onUpdate Recomputes the validation state and notifies subscribers.
   * @param explicitMessage Message that overrides the one the condition returns.
   * @param fallbackMessage Message used when the condition returns none.
   */
  bindCheckCondition(condition, isSync, setResult, onUpdate, explicitMessage, fallbackMessage) {
    var _a2;
    const sig = resolveSignalKeepingPending(this.context.dataContext, condition);
    let active = !isSync;
    let current;
    const apply = (value, notify) => {
      current = value;
      const settled = settleDeep(value);
      if (isThenable(settled)) {
        setResult({ valid: true, message: fallbackMessage, severity: "error" });
        Promise.resolve(settled).then((settledValue) => {
          if (!active || current !== value)
            return;
          setResult(this.checkResultOf(settledValue, explicitMessage, fallbackMessage));
          onUpdate();
        }, () => {
          if (!active || current !== value)
            return;
          setResult({ valid: false, message: fallbackMessage, severity: "error" });
          onUpdate();
        });
      } else {
        setResult(this.checkResultOf(settled, explicitMessage, fallbackMessage));
      }
      if (notify)
        onUpdate();
    };
    if (isSync) {
      apply(peekValue(sig), false);
      (_a2 = sig.unsubscribe) == null ? void 0 : _a2.call(sig);
      return;
    }
    let initial = true;
    const dispose = effect(() => {
      const value = getValue(sig);
      if (!initial)
        apply(value, true);
    });
    initial = false;
    apply(peekValue(sig), false);
    this.dataListeners.push(() => {
      var _a3;
      active = false;
      dispose();
      (_a3 = sig.unsubscribe) == null ? void 0 : _a3.call(sig);
    });
  }
  /** The result of a check rule whose condition settled to `value`. */
  checkResultOf(value, explicitMessage, fallbackMessage) {
    if (findFailedArgument(value)) {
      return { valid: false, message: fallbackMessage, severity: "error" };
    }
    return this.extractValidationResult(value, explicitMessage, fallbackMessage);
  }
  /** Whether a check condition is a data binding rather than a function call. */
  isPathBoundCondition(condition) {
    if (typeof condition !== "object" || condition === null)
      return false;
    const rec = condition;
    return this.context.dataContext.atLeastV10 ? typeof rec["@path"] === "string" && !("@call" in rec) : typeof rec["path"] === "string" && !("call" in rec);
  }
  getWritableBindingPath(rawPropValue) {
    if (!rawPropValue || typeof rawPropValue !== "object" || Array.isArray(rawPropValue)) {
      return void 0;
    }
    const rawObj = rawPropValue;
    const bindingKey = this.context.dataContext.atLeastV10 ? "@path" : "path";
    const pathVal = rawObj[bindingKey];
    if (typeof pathVal === "string" && (this.context.dataContext.atLeastV10 || !Object.hasOwn(rawObj, "componentId"))) {
      return pathVal;
    }
    return void 0;
  }
  bindObject(valObj, shape, path, isSync, catchall) {
    const result = {};
    for (const [k, v] of Object.entries(valObj)) {
      const childBehavior = Object.hasOwn(shape, k) ? shape[k] : catchall ?? { type: "STATIC" };
      result[k] = this.resolveAndBind(v, childBehavior, [...path, k], isSync, result);
    }
    for (const [k, childBehavior] of Object.entries(shape)) {
      if (childBehavior.type === "DYNAMIC") {
        const setterName = `set${k.charAt(0).toUpperCase() + k.slice(1)}`;
        const rawPropValue = valObj[k];
        result[setterName] = (newValue) => {
          const pathVal = this.getWritableBindingPath(rawPropValue);
          if (pathVal !== void 0) {
            this.context.dataContext.set(pathVal, newValue);
          }
        };
      }
    }
    if ((catchall == null ? void 0 : catchall.type) === "DYNAMIC") {
      for (const [k, v] of Object.entries(valObj)) {
        if (!Object.hasOwn(shape, k) && k.length > 0) {
          const pathVal = this.getWritableBindingPath(v);
          if (pathVal !== void 0) {
            const setterName = `set${k.charAt(0).toUpperCase() + k.slice(1)}`;
            if (!Object.hasOwn(valObj, setterName)) {
              result[setterName] = (newValue) => {
                this.context.dataContext.set(pathVal, newValue);
              };
            }
          }
        }
      }
    }
    return result;
  }
  resolveAndBind(value, behavior, path, isSync, parentTarget) {
    if (value === void 0 || value === null && !(behavior.type === "DYNAMIC" && behavior.isBoolean)) {
      return value;
    }
    switch (behavior.type) {
      case "DYNAMIC":
        return this.bindDynamicValue(value, path, isSync, behavior.isBoolean);
      case "ACTION":
        if (typeof value !== "object" || Array.isArray(value))
          return value;
        return this.bindAction(value, path);
      case "STRUCTURAL":
        return this.bindStructuralTemplate(value, path, isSync);
      case "CHECKABLE":
        if (!Array.isArray(value))
          return value;
        return this.bindCheckable(value, path, isSync, parentTarget);
      case "STATIC":
        return value;
      case "ARRAY":
        if (!Array.isArray(value)) {
          return behavior.templateFallback ? this.bindStructuralTemplate(value, path, isSync) : value;
        }
        return value.map((item, index) => this.resolveAndBind(item, behavior.element, [...path, index.toString()], isSync));
      case "OBJECT":
        if (typeof value !== "object" || Array.isArray(value))
          return value;
        return this.bindObject(value, behavior.shape, path, isSync, behavior.catchall);
    }
  }
  updateDeepValue(path, newValue) {
    const updated = this.cloneAndUpdate(this.currentProps, path, newValue);
    if (this.mirrorsAccessibility && path[0] === AT_ACCESSIBILITY && AT_ACCESSIBILITY in updated) {
      updated["accessibility"] = updated[AT_ACCESSIBILITY];
    }
    this.currentProps = updated;
  }
  cloneAndUpdate(obj, path, newValue) {
    if (path.length === 0)
      return newValue;
    const [key, ...rest] = path;
    if (Array.isArray(obj)) {
      const newArr = [...obj];
      newArr[Number(key)] = this.cloneAndUpdate(newArr[Number(key)], rest, newValue);
      return newArr;
    } else {
      const record = typeof obj === "object" && obj !== null ? obj : {};
      return {
        ...record,
        [key]: this.cloneAndUpdate(record[key], rest, newValue)
      };
    }
  }
  /**
   * Disposes all active data subscriptions and detaches component listeners.
   */
  dispose() {
    this.actionClosures.clear();
    if (!this.isConnected)
      return;
    this.isConnected = false;
    this.dataListeners.forEach((l) => l());
    this.dataListeners = [];
    if (this.compUnsub) {
      this.compUnsub();
      this.compUnsub = void 0;
    }
  }
  notify() {
    this.propsListeners.forEach((l) => l(this.currentProps));
  }
  /**
   * Subscribes to prop change notifications.
   *
   * @param listener Callback invoked whenever resolved properties update.
   * @return A subscription object to unsubscribe.
   */
  subscribe(listener) {
    if (this.propsListeners.length === 0) {
      this.connect();
    }
    this.propsListeners.push(listener);
    return {
      unsubscribe: () => {
        this.propsListeners = this.propsListeners.filter((l) => l !== listener);
        if (this.propsListeners.length === 0) {
          this.dispose();
        }
      }
    };
  }
  /**
   * Current snapshot of resolved component properties.
   */
  get snapshot() {
    return this.currentProps;
  }
};
function jsonEquals(a, b) {
  if (Object.is(a, b))
    return true;
  if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) {
    return false;
  }
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) {
      return false;
    }
    return a.every((item, index) => jsonEquals(item, b[index]));
  }
  const aKeys = Object.keys(a);
  const bKeys = Object.keys(b);
  if (aKeys.length !== bKeys.length)
    return false;
  return aKeys.every((key) => Object.prototype.hasOwnProperty.call(b, key) && jsonEquals(a[key], b[key]));
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/resolution/node-id.js
var COUNTER_KEY = Symbol.for("a2ui.nodeId");
function nextNodeId() {
  const global = globalThis;
  const next = (global[COUNTER_KEY] ?? 0) + 1;
  global[COUNTER_KEY] = next;
  return `a2ui-n${next}`;
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/resolution/component-node.js
var PLACEHOLDER_TYPE = "Placeholder";
function isComponentNode(value) {
  return value instanceof MutableComponentNode;
}
var MutableComponentNode = class {
  /**
   * Creates a new `MutableComponentNode` instance.
   *
   * @param instanceId Unique instance identifier in the tree.
   * @param componentId The component ID from the payload.
   * @param type The component type name.
   * @param dataPath Data model scope path.
   * @param initialProps Initial resolved properties.
   * @param impl Optional catalog component definition.
   * @param context The context the node is bound with; absent on placeholders.
   * @param state Initial resolution state.
   * @param metadata Optional read-only reactive metadata signal.
   */
  constructor(instanceId, componentId2, type, dataPath, initialProps, impl, context, state = "resolved", metadata = computed(() => void 0)) {
    this.id = nextNodeId();
    this._onDestroyed = new EventEmitter();
    this.onDestroyed = this._onDestroyed;
    this.cleanups = [];
    this._disposed = false;
    this.instanceId = instanceId;
    this.componentId = componentId2;
    this.type = type;
    this.dataPath = dataPath;
    this.props = signal(initialProps);
    this.impl = impl;
    this.context = context;
    this.state = state;
    this.metadata = metadata;
  }
  /** Whether this node has been disposed. */
  get disposed() {
    return this._disposed;
  }
  /** Whether this node is an unresolved placeholder. */
  get isPlaceholder() {
    return this.state !== "resolved";
  }
  /**
   * Registers teardown work to run when this node is disposed.
   *
   * @param cleanup Teardown callback.
   */
  addCleanup(cleanup) {
    this.cleanups.push(cleanup);
  }
  /**
   * Serializes the resolved tree for debugging and headless assertions.
   *
   * @return Serialized JSON-compatible representation.
   */
  toJSON() {
    if (this.isPlaceholder) {
      return { id: this.componentId, type: this.type, state: this.state };
    }
    const serialized = {
      id: this.componentId,
      type: this.type
    };
    const props = peekValue(this.props);
    for (const [key, value] of Object.entries(props)) {
      serialized[key] = serializeValue(value);
    }
    const metadata = peekValue(this.metadata);
    if (metadata !== void 0) {
      serialized.metadata = metadata;
    }
    return serialized;
  }
  /**
   * Replaces resolved properties, emitting only when a shallow comparison detects a change.
   *
   * @param next Next property dictionary.
   */
  setProps(next) {
    if (this._disposed) {
      return;
    }
    const previous = peekValue(this.props);
    if (!shallowEqual(previous, next)) {
      setValue(this.props, next);
    }
  }
  /**
   * Tears down this node by running cleanups and firing destruction events.
   *
   * This operation is idempotent.
   */
  dispose() {
    if (this._disposed) {
      return;
    }
    this._disposed = true;
    for (const cleanup of this.cleanups) {
      try {
        cleanup();
      } catch (e) {
        console.error(`ComponentNode cleanup error (${this.instanceId}):`, e);
      }
    }
    this.cleanups = [];
    this._onDestroyed.emit();
    this._onDestroyed.dispose();
  }
};
function serializeValue(value) {
  if (isComponentNode(value)) {
    return value.toJSON();
  }
  if (value instanceof ResolvedBinding) {
    return serializeValue(value.value);
  }
  if (typeof value === "function") {
    return "<Action>";
  }
  if (Array.isArray(value)) {
    return value.map(serializeValue);
  }
  if (value && typeof value === "object") {
    const result = {};
    for (const [key, inner] of Object.entries(value)) {
      result[key] = serializeValue(inner);
    }
    return result;
  }
  return value;
}
function shallowEqual(a, b) {
  if (Object.is(a, b)) {
    return true;
  }
  const aKeys = Object.keys(a);
  const bKeys = Object.keys(b);
  if (aKeys.length !== bKeys.length) {
    return false;
  }
  for (const key of aKeys) {
    if (!Object.is(a[key], b[key])) {
      return false;
    }
  }
  return true;
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/resolution/node-resolver.js
var ROOT_COMPONENT_ID = "root";
var ROOT_DATA_PATH = "/";
var EMPTY_REF_FIELDS2 = /* @__PURE__ */ new Map();
var NodeResolver = class {
  /**
   * Creates a new `NodeResolver` instance.
   *
   * Each component resolves against the catalog its model was bound to, so a
   * surface without a default catalog (allowed from v1.0) renders as long as
   * its components name their catalogs.
   *
   * @param surface Surface model to observe.
   * @param catalog The surface's default catalog. Defaults to
   *   `surface.defaultCatalog`, which may be `undefined`.
   * @throws {A2uiStateError} If the catalog instance differs from the surface's catalog.
   */
  constructor(surface, catalog = surface.defaultCatalog ?? surface.catalog) {
    var _a2, _b, _c;
    this.records = /* @__PURE__ */ new Map();
    this.nodesByEdge = /* @__PURE__ */ new Map();
    this.nodesByComponentId = /* @__PURE__ */ new Map();
    this.pendingParents = /* @__PURE__ */ new Map();
    this.dispatchedErrors = /* @__PURE__ */ new Map();
    this.modelSubs = [];
    this._disposed = false;
    const surfaceCatalog = surface.defaultCatalog ?? surface.catalog;
    if (catalog !== surfaceCatalog) {
      throw new A2uiStateError("NodeResolver requires the same catalog instance its surface was constructed with.");
    }
    this.surface = surface;
    this.rootId = surface.rootId ?? ROOT_COMPONENT_ID;
    this.rootNode = signal(void 0);
    if ((_a2 = surface.componentsModel) == null ? void 0 : _a2.onCreated) {
      this.modelSubs.push(surface.componentsModel.onCreated.subscribe((component) => this.onComponentCreated(component)));
    }
    if ((_b = surface.componentsModel) == null ? void 0 : _b.onDeleted) {
      this.modelSubs.push(surface.componentsModel.onDeleted.subscribe((id) => this.onComponentDeleted(id)));
    }
    if ((_c = surface.componentsModel) == null ? void 0 : _c.get(this.rootId)) {
      this.buildRoot();
    }
  }
  /**
   * Dispatches once per (code, component, path) for as long as the condition
   * persists: the record is cleared when the component is deleted, when a
   * node for the pair resolves, or when a cyclic stand-in's edge goes away,
   * so a condition that is fixed and later reintroduced reports again.
   */
  dispatchOnce(code, componentId2, dataPath, message) {
    var _a2, _b;
    let byPath = this.dispatchedErrors.get(componentId2);
    if (!byPath) {
      byPath = /* @__PURE__ */ new Map();
      this.dispatchedErrors.set(componentId2, byPath);
    }
    let codes = byPath.get(dataPath);
    if (!codes) {
      codes = /* @__PURE__ */ new Set();
      byPath.set(dataPath, codes);
    }
    if (codes.has(code)) {
      return;
    }
    codes.add(code);
    (_b = (_a2 = this.surface).dispatchError) == null ? void 0 : _b.call(_a2, { code, message });
  }
  clearDispatched(componentId2, dataPath) {
    const byPath = this.dispatchedErrors.get(componentId2);
    if ((byPath == null ? void 0 : byPath.delete(dataPath)) && byPath.size === 0) {
      this.dispatchedErrors.delete(componentId2);
    }
  }
  /** Total count of live nodes in the tree, including placeholders. */
  get activeNodeCount() {
    return this.records.size;
  }
  /** Whether this resolver has been disposed. */
  get disposed() {
    return this._disposed;
  }
  /**
   * Tears down the entire node tree and disconnects model event listeners.
   *
   * This operation is idempotent.
   */
  dispose() {
    if (this._disposed) {
      return;
    }
    this._disposed = true;
    for (const sub of this.modelSubs) {
      sub.unsubscribe();
    }
    this.modelSubs.length = 0;
    for (const node of [...this.records.keys()]) {
      this.disposeNode(node);
    }
    this.pendingParents.clear();
    this.dispatchedErrors.clear();
    this.rootRecord = void 0;
    setValue(this.rootNode, void 0);
  }
  /** No-op while a root record exists; root deletion clears it so a re-sent root rebuilds. */
  buildRoot() {
    if (this.rootRecord) {
      return;
    }
    const rootEdgeKey = `>${escapeIdPart(this.rootId)}>${escapeIdPart(this.rootId)}@/`;
    const node = this.createNode(this.rootId, ROOT_DATA_PATH, rootEdgeKey, void 0);
    this.rootRecord = this.records.get(node);
    setValue(this.rootNode, node);
  }
  onComponentCreated(component) {
    if (this._disposed) {
      return;
    }
    if (component.id === this.rootId) {
      const current = this.surface.componentsModel.get(this.rootId);
      if (this.rootRecord && this.rootRecord.componentModel !== current) {
        this.disposeNode(this.rootRecord.node);
        this.rootRecord = void 0;
        if (!current) {
          setValue(this.rootNode, void 0);
        }
      }
      if (current) {
        this.buildRoot();
      }
    }
    const waiting = this.pendingParents.get(component.id);
    if (waiting) {
      this.pendingParents.delete(component.id);
      for (const parent of waiting) {
        const record = this.records.get(parent);
        if (record && !parent.disposed) {
          this.materialize(record);
        }
      }
    }
  }
  onComponentDeleted(id) {
    if (this._disposed) {
      return;
    }
    this.dispatchedErrors.delete(id);
    const model = this.surface.componentsModel.get(id);
    const affected = this.nodesByComponentId.get(id);
    if (!affected) {
      return;
    }
    const parentsToRefresh = /* @__PURE__ */ new Set();
    let rootAffected = false;
    for (const node of [...affected]) {
      const record = this.records.get(node);
      if (!record) {
        continue;
      }
      if (record.parent) {
        parentsToRefresh.add(record.parent);
      } else {
        rootAffected = true;
      }
    }
    if (rootAffected && this.rootRecord) {
      if (!model) {
        this.disposeNode(this.rootRecord.node);
        this.rootRecord = void 0;
        setValue(this.rootNode, void 0);
      } else if (this.rootRecord.componentModel !== model) {
        this.disposeNode(this.rootRecord.node);
        this.rootRecord = void 0;
        this.buildRoot();
      }
    }
    for (const parent of parentsToRefresh) {
      const record = this.records.get(parent);
      if (record && !parent.disposed) {
        this.materialize(record);
      }
    }
  }
  /**
   * Creates a node for one (componentId, dataPath) edge. A missing component
   * definition yields a placeholder node and registers the parent for a
   * refresh when the definition arrives.
   */
  createNode(componentId2, dataPath, edgeKey, parent, occurrence = 1) {
    var _a2, _b;
    const model = this.surface.componentsModel.get(componentId2);
    if (!model) {
      const record2 = this.registerNode(new MutableComponentNode(instanceIdFor(componentId2, dataPath, occurrence), componentId2, PLACEHOLDER_TYPE, dataPath, {}, void 0, void 0, "pending"), { edgeKey, parent, occurrence, refFields: EMPTY_REF_FIELDS2 });
      if (parent) {
        this.registerPendingParent(componentId2, parent);
      }
      return record2.node;
    }
    const compCatalog = this.catalogFor(model);
    const api = (_a2 = compCatalog == null ? void 0 : compCatalog.components) == null ? void 0 : _a2.get(model.type);
    if (!api) {
      this.dispatchOnce("UNKNOWN_COMPONENT_TYPE", componentId2, dataPath, compCatalog ? `Component '${componentId2}' has type '${model.type}', which is not in catalog '${compCatalog.id}'.` : `Component '${componentId2}' has type '${model.type}', and neither the component nor surface '${this.surface.id}' defines a catalog.`);
      return this.registerNode(new MutableComponentNode(instanceIdFor(componentId2, dataPath, occurrence), componentId2, model.type, dataPath, {}, void 0, void 0, "unknown-type", computed(() => model.metadataSignal ? getValue(model.metadataSignal) : model.metadata)), { edgeKey, parent, occurrence, refFields: EMPTY_REF_FIELDS2, componentModel: model }).node;
    }
    this.clearDispatched(componentId2, dataPath);
    const context = new ComponentContext(this.surface, componentId2, dataPath, (_b = parent == null ? void 0 : parent.context) == null ? void 0 : _b.dataContext);
    const refOptions = isAtLeastVersion(compCatalog == null ? void 0 : compCatalog.protocolVersion, "1.0") ? V10_CHILD_REF_OPTIONS : isAtLeastVersion(compCatalog == null ? void 0 : compCatalog.protocolVersion, "0.9") ? V09_CHILD_REF_OPTIONS : V08_CHILD_REF_OPTIONS;
    const binder = new GenericBinder(context, api.schema, refOptions);
    const record = this.registerNode(new MutableComponentNode(instanceIdFor(componentId2, dataPath, occurrence), componentId2, model.type, dataPath, {}, api, context, "resolved", computed(() => model.metadataSignal ? getValue(model.metadataSignal) : model.metadata)), {
      edgeKey,
      parent,
      occurrence,
      refFields: extractRefFields(api.schema, refOptions),
      behavior: scrapeComponentBehavior(api.schema, refOptions),
      componentModel: model,
      binder
    });
    record.binderSub = binder.subscribe((raw) => {
      record.lastBinderProps = raw;
      this.materialize(record);
    });
    record.lastBinderProps = binder.snapshot;
    this.materialize(record);
    return record.node;
  }
  /**
   * Returns the catalog a component model resolves against: the catalog bound
   * on the model when set, falling back to the surface's default catalog when
   * `model.catalog` is `undefined` (for example on components constructed with
   * the pre-1.0 3-argument `ComponentModel` overload or partial test stand-ins).
   *
   * @param model Component model to resolve.
   * @return The catalog to look up `model.type` in, or `undefined` when neither
   *   the component nor the surface defines one.
   */
  catalogFor(model) {
    return model.catalog ?? this.surface.defaultCatalog ?? this.surface.catalog;
  }
  registerNode(node, partial) {
    const record = {
      node,
      edgeKey: partial.edgeKey,
      parent: partial.parent,
      occurrence: partial.occurrence,
      refFields: partial.refFields,
      behavior: partial.behavior,
      componentModel: partial.componentModel,
      binder: partial.binder,
      childEdges: /* @__PURE__ */ new Map()
    };
    this.records.set(node, record);
    this.nodesByEdge.set(partial.edgeKey, node);
    let byId = this.nodesByComponentId.get(node.componentId);
    if (!byId) {
      byId = /* @__PURE__ */ new Set();
      this.nodesByComponentId.set(node.componentId, byId);
    }
    byId.add(node);
    return record;
  }
  /**
   * Returns the node for a child edge, reusing the cached node when the edge
   * is unchanged and replacing it (placeholder upgrade or downgrade, id
   * change, type change) when it is not.
   */
  childNode(componentId2, dataPath, edgeKey, parent, occurrence = 1) {
    var _a2, _b, _c;
    const existing = this.nodesByEdge.get(edgeKey);
    if (this.isCyclic(componentId2, dataPath, parent)) {
      if (existing && !existing.disposed && existing.isPlaceholder && ((_a2 = this.records.get(existing)) == null ? void 0 : _a2.occurrence) === occurrence) {
        return existing;
      }
      if (existing && !existing.disposed) {
        this.disposeNode(existing);
      }
      this.dispatchOnce("CYCLIC_REFERENCE", componentId2, dataPath, `Component '${componentId2}' at '${dataPath}' is referenced by one of its own descendants; rendering a placeholder instead.`);
      return this.registerNode(new MutableComponentNode(instanceIdFor(componentId2, dataPath, occurrence), componentId2, PLACEHOLDER_TYPE, dataPath, {}, void 0, void 0, "cyclic"), { edgeKey, parent, occurrence, refFields: EMPTY_REF_FIELDS2 }).node;
    }
    if (existing && !existing.disposed) {
      const model = this.surface.componentsModel.get(componentId2);
      const api = model ? (_c = (_b = this.catalogFor(model)) == null ? void 0 : _b.components) == null ? void 0 : _c.get(model.type) : void 0;
      const existingRecord = this.records.get(existing);
      const upToDate = existing.componentId === componentId2 && existing.dataPath === dataPath && (existingRecord == null ? void 0 : existingRecord.occurrence) === occurrence && (existing.isPlaceholder ? model === void 0 && existing.state === "pending" || model !== void 0 && api === void 0 && existing.state === "unknown-type" && (existingRecord == null ? void 0 : existingRecord.componentModel) === model : model !== void 0 && existing.type === model.type && (existingRecord == null ? void 0 : existingRecord.componentModel) === model);
      if (upToDate) {
        if (existing.state === "pending") {
          this.registerPendingParent(componentId2, parent);
        }
        return existing;
      }
      this.disposeNode(existing);
    }
    return this.createNode(componentId2, dataPath, edgeKey, parent, occurrence);
  }
  /** Registers a parent to be refreshed when `componentId` arrives. */
  registerPendingParent(componentId2, parent) {
    let waiting = this.pendingParents.get(componentId2);
    if (!waiting) {
      waiting = /* @__PURE__ */ new Set();
      this.pendingParents.set(componentId2, waiting);
    }
    waiting.add(parent);
  }
  /** True when (componentId, dataPath) already appears in the parent chain. */
  isCyclic(componentId2, dataPath, parent) {
    var _a2;
    for (let node = parent; node; node = (_a2 = this.records.get(node)) == null ? void 0 : _a2.parent) {
      if (node.componentId === componentId2 && node.dataPath === dataPath) {
        return true;
      }
    }
    return false;
  }
  /**
   * Rebuilds a node's resolved props from its binder output: child reference
   * properties become live `ComponentNode`s, children this parent no longer
   * references are disposed, and unchanged values keep reference identity so
   * the shallow comparison in `MutableComponentNode.setProps` stays exact.
   */
  materialize(record) {
    var _a2, _b;
    if (record.node.disposed) {
      return;
    }
    const raw = record.lastBinderProps ?? ((_a2 = record.binder) == null ? void 0 : _a2.snapshot) ?? {};
    const modelProps = (_b = record.componentModel) == null ? void 0 : _b.properties;
    const next = modelProps ? pruneOmittedProps(raw, modelProps, record.behavior) : { ...raw };
    const newEdges = /* @__PURE__ */ new Map();
    const occurrences = /* @__PURE__ */ new Map();
    const resolveChild = (slot, componentId2, dataPath) => {
      const occurrenceKey = `${escapeIdPart(componentId2)}@${escapeIdPart(dataPath)}`;
      const occurrence = (occurrences.get(occurrenceKey) ?? 0) + 1;
      occurrences.set(occurrenceKey, occurrence);
      const edgeKey = `${record.edgeKey}>${slot}>${occurrenceKey}#${occurrence}`;
      const child = this.childNode(componentId2, dataPath, edgeKey, record.node, occurrence);
      newEdges.set(edgeKey, child);
      return child;
    };
    for (const [key, ref] of record.refFields) {
      switch (ref.kind) {
        case "single": {
          const value = next[key];
          if (typeof value === "string" && value) {
            next[key] = resolveChild(escapeIdPart(key), value, record.node.dataPath);
          }
          break;
        }
        case "list": {
          const value = next[key];
          if (!Array.isArray(value)) {
            break;
          }
          const safeValue = getSafeChildList(value);
          const slotKey = escapeIdPart(key);
          next[key] = safeValue.map((item) => {
            if (typeof item === "string" && item) {
              return resolveChild(slotKey, item, record.node.dataPath);
            }
            if (item && typeof item === "object" && !Array.isArray(item)) {
              const entry = item;
              if (typeof entry.id === "string" && typeof entry.basePath === "string") {
                return resolveChild(slotKey, entry.id, entry.basePath);
              }
              if (typeof entry.componentId === "string" && entry.componentId) {
                return resolveChild(slotKey, entry.componentId, record.node.dataPath);
              }
            }
            return item;
          });
          break;
        }
        case "nested": {
          const value = next[key];
          const slotKey = escapeIdPart(key);
          if (typeof value === "string" && value) {
            next[key] = resolveChild(slotKey, value, record.node.dataPath);
            break;
          }
          if (!Array.isArray(value)) {
            break;
          }
          const rawProp = modelProps == null ? void 0 : modelProps[key];
          const fromTemplate = rawProp !== void 0 && !Array.isArray(rawProp);
          const safeValue = getSafeChildList(value);
          next[key] = safeValue.map((item, index) => {
            if (typeof item === "string" && item) {
              return resolveChild(slotKey, item, record.node.dataPath);
            }
            if (!item || typeof item !== "object" || Array.isArray(item)) {
              return item;
            }
            const rawEntry = item;
            if (fromTemplate) {
              if (typeof rawEntry.id === "string" && typeof rawEntry.basePath === "string") {
                return resolveChild(slotKey, rawEntry.id, rawEntry.basePath);
              }
              return item;
            }
            const hasNestedKey = Array.from(ref.keys).some((subKey) => Object.hasOwn(rawEntry, subKey));
            if (!hasNestedKey) {
              return item;
            }
            const entry = { ...rawEntry };
            let resolvedAny = false;
            for (const subKey of ref.keys) {
              const subVal = entry[subKey];
              const subSlotKey = `${slotKey}[${index}].${escapeIdPart(subKey)}`;
              if (typeof subVal === "string" && subVal) {
                entry[subKey] = resolveChild(subSlotKey, subVal, record.node.dataPath);
                resolvedAny = true;
              } else if (Array.isArray(subVal)) {
                const safeSubVal = getSafeChildList(subVal);
                let resolvedSubList = false;
                const mappedSubVal = safeSubVal.map((subItem) => {
                  if (typeof subItem === "string" && subItem) {
                    resolvedSubList = true;
                    return resolveChild(subSlotKey, subItem, record.node.dataPath);
                  }
                  if (subItem && typeof subItem === "object" && !Array.isArray(subItem)) {
                    const subEntry = subItem;
                    if (typeof subEntry.id === "string" && typeof subEntry.basePath === "string") {
                      resolvedSubList = true;
                      return resolveChild(subSlotKey, subEntry.id, subEntry.basePath);
                    }
                    if (typeof subEntry.componentId === "string" && subEntry.componentId) {
                      resolvedSubList = true;
                      return resolveChild(subSlotKey, subEntry.componentId, record.node.dataPath);
                    }
                  }
                  return subItem;
                });
                if (resolvedSubList) {
                  entry[subKey] = mappedSubVal;
                  resolvedAny = true;
                }
              }
            }
            return resolvedAny ? entry : item;
          });
          break;
        }
      }
    }
    for (const [edgeKey, child] of record.childEdges) {
      if (!newEdges.has(edgeKey)) {
        this.disposeNode(child);
        if (child.isPlaceholder) {
          const stillWaiting = [...newEdges.values()].some((other) => other.isPlaceholder && other.componentId === child.componentId);
          if (!stillWaiting) {
            const waiting = this.pendingParents.get(child.componentId);
            if (waiting) {
              waiting.delete(record.node);
              if (waiting.size === 0) {
                this.pendingParents.delete(child.componentId);
              }
            }
          }
        }
      }
    }
    record.childEdges = newEdges;
    const wrapped = record.behavior && record.node.context ? wrapDynamicValues(next, record.behavior, modelProps ?? {}, record.node.context.dataContext) : next;
    const previous = peekValue(record.node.props);
    for (const key of Object.keys(wrapped)) {
      wrapped[key] = stabilize(previous[key], wrapped[key]);
    }
    if (next["accessibility"] !== void 0 && next["accessibility"] === next["@accessibility"]) {
      wrapped["accessibility"] = wrapped["@accessibility"];
    }
    record.node.setProps(wrapped);
  }
  /** Disposes a node and, through parent-scoped ownership, its subtree. */
  disposeNode(node) {
    var _a2;
    if (node.disposed) {
      return;
    }
    const record = this.records.get(node);
    if (record) {
      for (const child of record.childEdges.values()) {
        this.disposeNode(child);
      }
      record.childEdges.clear();
      (_a2 = record.binderSub) == null ? void 0 : _a2.unsubscribe();
      record.binderSub = void 0;
      if (this.nodesByEdge.get(record.edgeKey) === node) {
        this.nodesByEdge.delete(record.edgeKey);
      }
      this.records.delete(node);
    }
    const byId = this.nodesByComponentId.get(node.componentId);
    if (byId) {
      byId.delete(node);
      if (byId.size === 0) {
        this.nodesByComponentId.delete(node.componentId);
      }
    }
    for (const [componentId2, waiting] of this.pendingParents) {
      waiting.delete(node);
      if (waiting.size === 0) {
        this.pendingParents.delete(componentId2);
      }
    }
    if (node.state === "cyclic") {
      this.clearDispatched(node.componentId, node.dataPath);
    }
    node.dispose();
  }
};
var ID_PART_ESCAPES = {
  "~": "~0",
  "#": "~1",
  "[": "~2",
  "]": "~3",
  ">": "~4",
  "@": "~5"
};
function escapeIdPart(part) {
  return part.replace(/[~#[\]>@]/g, (match) => ID_PART_ESCAPES[match]);
}
function instanceIdFor(componentId2, dataPath, occurrence) {
  const trimmed = dataPath.replace(/\/+$/, "") || ROOT_DATA_PATH;
  const base = dataPath === ROOT_DATA_PATH ? escapeIdPart(componentId2) : `${escapeIdPart(componentId2)}-[${escapeIdPart(trimmed)}]`;
  return occurrence > 1 ? `${base}#${occurrence}` : base;
}
function wrapDynamicValues(value, behavior, raw, dataContext) {
  var _a2;
  if (isComponentNode(value)) {
    return value;
  }
  switch (behavior.type) {
    case "DYNAMIC": {
      const bindingKey = dataContext.atLeastV10 ? "@path" : "path";
      const rawRecord = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : void 0;
      const path = rawRecord && typeof rawRecord[bindingKey] === "string" && !("componentId" in rawRecord) ? rawRecord[bindingKey] : void 0;
      if (path === void 0) {
        return new ResolvedBinding(value);
      }
      return new WritableBinding(value, (newValue) => dataContext.set(path, newValue), path);
    }
    case "ARRAY": {
      if (!Array.isArray(value)) {
        return value;
      }
      const rawItems = Array.isArray(raw) ? raw : [];
      return value.map((item, index) => wrapDynamicValues(item, behavior.element, rawItems[index], dataContext));
    }
    case "OBJECT": {
      if (!value || typeof value !== "object" || Array.isArray(value)) {
        return value;
      }
      const rawRecord = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
      const setterNames = /* @__PURE__ */ new Set();
      for (const [key, childBehavior] of Object.entries(behavior.shape)) {
        if (childBehavior.type === "DYNAMIC") {
          setterNames.add(`set${key.charAt(0).toUpperCase()}${key.slice(1)}`);
        }
      }
      if (((_a2 = behavior.catchall) == null ? void 0 : _a2.type) === "DYNAMIC") {
        for (const key of Object.keys(rawRecord)) {
          if (!Object.hasOwn(behavior.shape, key) && key.length > 0) {
            const setterName = `set${key.charAt(0).toUpperCase()}${key.slice(1)}`;
            if (!Object.hasOwn(rawRecord, setterName)) {
              setterNames.add(setterName);
            }
          }
        }
      }
      const out = {};
      for (const [key, item] of Object.entries(value)) {
        if (setterNames.has(key)) {
          continue;
        }
        const childBehavior = Object.hasOwn(behavior.shape, key) ? behavior.shape[key] : behavior.catchall ?? { type: "STATIC" };
        out[key] = wrapDynamicValues(item, childBehavior, rawRecord[key], dataContext);
      }
      for (const [key, childBehavior] of Object.entries(behavior.shape)) {
        if (childBehavior.type === "DYNAMIC" && !Object.hasOwn(out, key)) {
          out[key] = new ResolvedBinding(void 0);
        }
      }
      return out;
    }
    default:
      return value;
  }
}
function stabilize(prev, next) {
  if (Object.is(prev, next)) {
    return next;
  }
  if (prev instanceof ResolvedBinding && next instanceof ResolvedBinding) {
    return sameBinding(prev, next) ? prev : next;
  }
  if (isComponentNode(prev) || isComponentNode(next)) {
    return next;
  }
  if (Array.isArray(prev) && Array.isArray(next) && prev.length === next.length) {
    let allSame = true;
    const out = next.map((item, i) => {
      const stabilized = stabilize(prev[i], item);
      if (!Object.is(stabilized, prev[i])) {
        allSame = false;
      }
      return stabilized;
    });
    return allSame ? prev : out;
  }
  if (isPlainObject5(prev) && isPlainObject5(next)) {
    const prevKeys = Object.keys(prev);
    const nextKeys = Object.keys(next);
    if (prevKeys.length === nextKeys.length) {
      let allSame = true;
      const out = {};
      for (const key of nextKeys) {
        const stabilized = stabilize(prev[key], next[key]);
        out[key] = stabilized;
        if (!Object.hasOwn(prev, key) || !Object.is(stabilized, prev[key])) {
          allSame = false;
        }
      }
      return allSame ? prev : out;
    }
  }
  return next;
}
function isPlainObject5(value) {
  if (!value || typeof value !== "object" || Array.isArray(value) || isComponentNode(value)) {
    return false;
  }
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}
var VALIDATION_STATE_KEYS = /* @__PURE__ */ new Set(["isValid", "validationErrors", "validationResults"]);
function pruneOmittedProps(resolved, rawProps, behavior) {
  const shape = (behavior == null ? void 0 : behavior.type) === "OBJECT" ? behavior.shape : void 0;
  const catchall = (behavior == null ? void 0 : behavior.type) === "OBJECT" ? behavior.catchall : void 0;
  let hasActiveCheckable = false;
  const dynamicSetterNames = /* @__PURE__ */ new Set();
  if (shape) {
    for (const [key, childBehavior] of Object.entries(shape)) {
      if (childBehavior.type === "DYNAMIC") {
        dynamicSetterNames.add(`set${key.charAt(0).toUpperCase()}${key.slice(1)}`);
      } else if (childBehavior.type === "CHECKABLE" && Object.hasOwn(rawProps, key) && rawProps[key] !== void 0 && rawProps[key] !== null) {
        hasActiveCheckable = true;
      }
    }
  }
  if (catchall) {
    for (const key of Object.keys(rawProps)) {
      if (shape && Object.hasOwn(shape, key)) {
        continue;
      }
      if (catchall.type === "DYNAMIC" && key.length > 0) {
        dynamicSetterNames.add(`set${key.charAt(0).toUpperCase()}${key.slice(1)}`);
      } else if (catchall.type === "CHECKABLE" && rawProps[key] !== void 0 && rawProps[key] !== null) {
        hasActiveCheckable = true;
      }
    }
  }
  const out = {};
  for (const [key, val] of Object.entries(resolved)) {
    if (!Object.hasOwn(rawProps, key)) {
      if (dynamicSetterNames.has(key) || hasActiveCheckable && VALIDATION_STATE_KEYS.has(key)) {
        out[key] = val;
      }
      continue;
    }
    const childBehavior = shape && Object.hasOwn(shape, key) ? shape[key] : catchall;
    out[key] = pruneOmittedValue(val, rawProps[key], childBehavior);
  }
  if (Object.hasOwn(resolved, "accessibility") && !Object.hasOwn(rawProps, "accessibility") && Object.hasOwn(out, "@accessibility")) {
    out["accessibility"] = out["@accessibility"];
  }
  return out;
}
function pruneOmittedValue(resolved, rawValue, behavior) {
  if (rawValue === void 0 || rawValue === null) {
    return rawValue;
  }
  if ((behavior == null ? void 0 : behavior.type) === "STRUCTURAL" && Array.isArray(rawValue)) {
    return [...rawValue];
  }
  if ((!behavior || behavior.type === "OBJECT" || behavior.type === "STATIC") && isPlainObject5(resolved) && isPlainObject5(rawValue)) {
    return pruneOmittedProps(resolved, rawValue, behavior);
  }
  if ((!behavior || behavior.type === "ARRAY" || behavior.type === "STATIC") && Array.isArray(resolved) && Array.isArray(rawValue)) {
    const elementBehavior = (behavior == null ? void 0 : behavior.type) === "ARRAY" ? behavior.element : void 0;
    return resolved.slice(0, rawValue.length).map((item, index) => pruneOmittedValue(item, rawValue[index], elementBehavior));
  }
  return resolved;
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/expressions/expression_parser.js
var MAX_EXPRESSION_TEMPLATE_LENGTH = 1e4;
var MAX_EXPRESSION_PARTS = 1e3;
var NUMBER_LITERAL = /^[+-]?(?:[0-9]+\.?[0-9]*|\.[0-9]+)(?:[eE][+-]?[0-9]+)?$/;
var ExpressionParser = class _ExpressionParser {
  /**
   * Parses an input string into an array of DynamicValues.
   *
   * If the input contains no interpolation placeholders, returns the raw string as a single literal.
   *
   * @param input Raw string to parse.
   * @param depth Current recursion depth.
   * @return An array of parsed dynamic values and literals.
   */
  parse(input, depth = 0) {
    if (depth > _ExpressionParser.MAX_DEPTH) {
      throw new A2uiExpressionError("Max recursion depth reached in parse");
    }
    if (input && input.length > MAX_EXPRESSION_TEMPLATE_LENGTH) {
      throw new A2uiExpressionError(`Expression template length (${input.length}) exceeds maximum limit (${MAX_EXPRESSION_TEMPLATE_LENGTH})`);
    }
    if (!input) {
      return [];
    }
    if (!input.includes("${")) {
      return [input];
    }
    const parts = [];
    const scanner = new Scanner(input);
    while (!scanner.isAtEnd()) {
      if (parts.length >= MAX_EXPRESSION_PARTS) {
        throw new A2uiExpressionError(`Expression parts count exceeds maximum limit (${MAX_EXPRESSION_PARTS})`);
      }
      if (scanner.matches("${")) {
        scanner.advance(2);
        const content = this.extractInterpolationContent(scanner);
        const parsed = this.parseExpression(content, depth + 1);
        if (parsed !== null) {
          parts.push(parsed);
        }
      } else if (scanner.peek() === "\\" && scanner.peek(1) === "$" && scanner.peek(2) === "{") {
        scanner.advance();
        parts.push("${");
        scanner.advance(2);
      } else {
        const start = scanner.pos;
        while (!scanner.isAtEnd()) {
          if (scanner.matches("${")) {
            break;
          }
          if (scanner.peek() === "\\" && scanner.peek(1) === "$" && scanner.peek(2) === "{") {
            break;
          }
          scanner.advance();
        }
        parts.push(scanner.input.substring(start, scanner.pos));
      }
    }
    return parts.filter((p) => p !== null && p !== "");
  }
  extractInterpolationContent(scanner) {
    const start = scanner.pos;
    let braceBalance = 1;
    while (!scanner.isAtEnd() && braceBalance > 0) {
      const char = scanner.advance();
      if (char === "{") {
        braceBalance++;
      } else if (char === "}") {
        braceBalance--;
      } else if (char === "'" || char === '"') {
        const quote = char;
        while (!scanner.isAtEnd()) {
          const c = scanner.advance();
          if (c === "\\") {
            scanner.advance();
          } else if (c === quote) {
            break;
          }
        }
      }
    }
    if (braceBalance > 0) {
      throw new A2uiExpressionError("Unclosed interpolation: missing '}'");
    }
    return scanner.input.substring(start, scanner.pos - 1);
  }
  /**
   * Parses a single expression string into a DynamicValue.
   *
   * Unlike `parse()`, which handles mixed literal text and interpolations,
   * this assumes the entire string is a single expression (e.g., as found inside `${...}`).
   *
   * @param expr The expression string to parse.
   * @param depth The current recursion depth.
   * @return The resolved DynamicValue.
   */
  parseExpression(expr, depth = 0) {
    expr = expr.trim();
    if (!expr)
      return "";
    const scanner = new Scanner(expr);
    const result = this.parseExpressionInternal(scanner, depth);
    if (!scanner.isAtEnd()) {
      throw new A2uiExpressionError(`Unexpected characters at end of expression: '${scanner.input.substring(scanner.pos)}'`);
    }
    return result;
  }
  parseExpressionInternal(scanner, depth) {
    if (depth > _ExpressionParser.MAX_DEPTH) {
      throw new A2uiExpressionError("Max recursion depth reached in parse");
    }
    scanner.skipWhitespace();
    if (scanner.isAtEnd())
      return "";
    if (scanner.matches("${")) {
      scanner.advance(2);
      const content = this.extractInterpolationContent(scanner);
      return this.parseExpression(content, depth + 1);
    }
    if (scanner.matchesString("'") || scanner.matchesString('"')) {
      return this.parseStringLiteral(scanner);
    }
    if (this.isNumberStart(scanner)) {
      return this.parseNumberLiteral(scanner);
    }
    if (scanner.matchesKeyword("true"))
      return true;
    if (scanner.matchesKeyword("false"))
      return false;
    if (scanner.matchesKeyword("null"))
      return "";
    const token = this.scanPathOrIdentifier(scanner);
    scanner.skipWhitespace();
    if (scanner.peek() === "(") {
      return this.parseFunctionCall(token, scanner, depth);
    } else {
      if (token.startsWith("@")) {
        throw new A2uiExpressionError(`Expected '(' after function name '${token}'`);
      }
      if (!token) {
        return "";
      }
      return { path: token };
    }
  }
  scanPathOrIdentifier(scanner) {
    const start = scanner.pos;
    if (scanner.peek() === "@") {
      const next = scanner.peek(1);
      if (!next || !/[A-Za-z_]/.test(next)) {
        throw new A2uiExpressionError("Invalid identifier starting with '@' in expression");
      }
      scanner.advance();
      while (!scanner.isAtEnd()) {
        const c = scanner.peek();
        if (/[A-Za-z0-9_]/.test(c)) {
          scanner.advance();
        } else {
          break;
        }
      }
      return scanner.input.substring(start, scanner.pos);
    }
    while (!scanner.isAtEnd()) {
      const c = scanner.peek();
      if (isIdContinue(c) || c === "/" || c === "." || c === "-") {
        scanner.advance();
      } else {
        break;
      }
    }
    return scanner.input.substring(start, scanner.pos);
  }
  parseFunctionCall(funcName, scanner, depth) {
    if (funcName && !funcName.startsWith("@") && !isValidUax31Identifier(funcName)) {
      throw new A2uiExpressionError(`Invalid function name '${funcName}'`);
    }
    scanner.match("(");
    scanner.skipWhitespace();
    const args = {};
    while (!scanner.isAtEnd() && scanner.peek() !== ")") {
      const argName = this.scanIdentifier(scanner);
      scanner.skipWhitespace();
      if (!scanner.match(":")) {
        throw new A2uiExpressionError(`Expected ':' after argument name '${argName}' in function '${funcName}'`);
      }
      if (!argName) {
        throw new A2uiExpressionError(`Expected argument name before ':' in function '${funcName}'`);
      }
      scanner.skipWhitespace();
      Object.defineProperty(args, argName, {
        value: this.parseExpressionInternal(scanner, depth + 1),
        enumerable: true,
        writable: true,
        configurable: true
      });
      scanner.skipWhitespace();
      if (scanner.peek() === ",") {
        scanner.advance();
        scanner.skipWhitespace();
      }
    }
    if (!scanner.match(")")) {
      throw new A2uiExpressionError(`Expected ')' after function arguments for '${funcName}'`);
    }
    return { call: funcName, args, returnType: "any" };
  }
  scanIdentifier(scanner) {
    if (scanner.isAtEnd() || !isValidUax31Identifier(scanner.peek())) {
      return "";
    }
    const start = scanner.pos;
    scanner.advance();
    while (!scanner.isAtEnd() && isIdContinue(scanner.peek())) {
      scanner.advance();
    }
    return scanner.input.substring(start, scanner.pos);
  }
  parseStringLiteral(scanner) {
    const quote = scanner.advance();
    let result = "";
    let closed = false;
    while (!scanner.isAtEnd()) {
      const c = scanner.advance();
      if (c === "\\") {
        if (scanner.isAtEnd())
          break;
        const next = scanner.advance();
        if (next === "n")
          result += "\n";
        else if (next === "t")
          result += "	";
        else if (next === "r")
          result += "\r";
        else
          result += next;
      } else if (c === quote) {
        closed = true;
        break;
      } else {
        result += c;
      }
    }
    if (!closed) {
      throw new A2uiExpressionError(`Unclosed string literal: missing closing ${quote}`);
    }
    return result;
  }
  /**
   * Whether the scanner is at the start of a number literal: a digit, a `.`
   * followed by a digit, or a `-` or `+` sign followed by either of those.
   *
   * The grammar has no arithmetic operators, so a sign here can only belong to
   * a literal. A `-` or `.` inside a path such as `a-1` or `a.5` never reaches
   * this check, because the path scanner consumes it as part of the token.
   */
  isNumberStart(scanner) {
    let offset = 0;
    if (scanner.peek() === "-" || scanner.peek() === "+")
      offset = 1;
    if (this.isDigit(scanner.peek(offset)))
      return true;
    return scanner.peek(offset) === "." && this.isDigit(scanner.peek(offset + 1));
  }
  parseNumberLiteral(scanner) {
    const start = scanner.pos;
    if (scanner.peek() === "-" || scanner.peek() === "+") {
      scanner.advance();
    }
    while (!scanner.isAtEnd() && (this.isDigit(scanner.peek()) || scanner.peek() === ".")) {
      scanner.advance();
    }
    this.skipExponent(scanner);
    const text = scanner.input.substring(start, scanner.pos);
    if (!NUMBER_LITERAL.test(text)) {
      throw new A2uiExpressionError(`Invalid number literal: '${text}'`);
    }
    const value = Number(text);
    if (!Number.isFinite(value)) {
      throw new A2uiExpressionError(`Number literal is out of range: '${text}'`);
    }
    return value === 0 ? 0 : value;
  }
  /**
   * Consumes an exponent suffix (`e` or `E`, an optional sign, then digits)
   * if one is present.
   *
   * A malformed exponent such as `1e` or `1e+` is still consumed, so that
   * `parseNumberLiteral` reports it as an invalid literal instead of leaving
   * trailing characters behind.
   */
  skipExponent(scanner) {
    if (scanner.isAtEnd() || scanner.peek() !== "e" && scanner.peek() !== "E") {
      return;
    }
    scanner.advance();
    if (!scanner.isAtEnd() && (scanner.peek() === "+" || scanner.peek() === "-")) {
      scanner.advance();
    }
    while (!scanner.isAtEnd() && this.isDigit(scanner.peek())) {
      scanner.advance();
    }
  }
  isDigit(c) {
    return c >= "0" && c <= "9";
  }
};
ExpressionParser.MAX_DEPTH = 100;
var XID_CONTINUE_REGEX = new RegExp("^\\p{XID_Continue}$", "u");
function isIdContinue(input) {
  if (Array.from(input).length !== 1) {
    return false;
  }
  return XID_CONTINUE_REGEX.test(input);
}
var Scanner = class {
  constructor(input) {
    this.input = input;
    this.pos = 0;
  }
  isAtEnd() {
    return this.pos >= this.input.length;
  }
  peek(offset = 0) {
    const targetPos = this.pos + offset;
    if (targetPos >= this.input.length)
      return "\0";
    const codePoint = this.input.codePointAt(targetPos);
    if (codePoint === void 0)
      return "\0";
    return String.fromCodePoint(codePoint);
  }
  advance(count) {
    const step = count ?? (this.peek() === "\0" ? 1 : this.peek().length);
    const char = this.input.substring(this.pos, this.pos + step);
    this.pos += step;
    return char;
  }
  match(expected) {
    if (this.peek() === expected) {
      this.advance();
      return true;
    }
    return false;
  }
  matches(expected) {
    if (this.input.startsWith(expected, this.pos)) {
      return true;
    }
    return false;
  }
  matchesString(expected) {
    return this.peek() === expected;
  }
  matchesKeyword(keyword) {
    if (this.input.startsWith(keyword, this.pos)) {
      const next = this.peek(keyword.length);
      if (!isIdContinue(next)) {
        this.advance(keyword.length);
        return true;
      }
    }
    return false;
  }
  skipWhitespace() {
    while (!this.isAtEnd() && /\s/.test(this.peek())) {
      this.advance();
    }
  }
};

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/common/sanitize_media_url.js
function sanitizeMediaUrl(urlInput) {
  if (typeof urlInput !== "string") {
    return void 0;
  }
  const trimmed = urlInput.trim();
  if (!trimmed || trimmed.startsWith("//") || trimmed.startsWith("\\\\")) {
    return void 0;
  }
  const baseHref = "https://example.invalid/";
  let parsed;
  try {
    parsed = new URL(trimmed, baseHref);
  } catch {
    return void 0;
  }
  const isAllowedHttp = (parsed.protocol === "http:" || parsed.protocol === "https:") && (/^https?:\/\//i.test(trimmed) || parsed.origin === "https://example.invalid" && !/^https?:/i.test(trimmed.replace(/[\t\n\r]/g, "")));
  if (parsed.protocol !== "data:" && !isAllowedHttp) {
    return void 0;
  }
  return trimmed;
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/common/regex_subset.js
var MAX_REGEX_PATTERN_CODE_POINTS = 256;
var MAX_REGEX_VALUE_CODE_POINTS = 4096;
var RegexSyntaxError = class extends Error {
  constructor(message, unsupported = false) {
    super(message);
    this.name = "RegexSyntaxError";
    this.unsupported = unsupported;
  }
};
var SURROGATE_RANGE = { start: 55296, end: 57343 };
var MAX_CODE_POINT = 1114111;
var MAX_QUANTIFIER_BOUND = 65535;
var DIGIT_RANGES = [{ start: 48, end: 57 }];
var WORD_RANGES = [
  { start: 48, end: 57 },
  { start: 65, end: 90 },
  { start: 95, end: 95 },
  { start: 97, end: 122 }
];
var SPACE_RANGES = [
  { start: 9, end: 13 },
  { start: 32, end: 32 },
  { start: 160, end: 160 },
  { start: 5760, end: 5760 },
  { start: 8192, end: 8202 },
  { start: 8232, end: 8233 },
  { start: 8239, end: 8239 },
  { start: 8287, end: 8287 },
  { start: 12288, end: 12288 },
  { start: 65279, end: 65279 }
];
var LINE_TERMINATOR_RANGES = [
  { start: 10, end: 10 },
  { start: 13, end: 13 },
  { start: 8232, end: 8233 }
];
var SYNTAX_CHARS = /* @__PURE__ */ new Set([
  94,
  // ^
  36,
  // $
  92,
  // \
  46,
  // .
  42,
  // *
  43,
  // +
  63,
  // ?
  40,
  // (
  41,
  // )
  91,
  // [
  93,
  // ]
  123,
  // {
  125,
  // }
  124,
  // |
  47
  // /
]);
var CONTROL_ESCAPES = /* @__PURE__ */ new Map([
  [116, 9],
  // \t
  [110, 10],
  // \n
  [118, 11],
  // \v
  [102, 12],
  // \f
  [114, 13]
  // \r
]);
function excludeSurrogates(r) {
  if (r.start > r.end)
    return [];
  if (r.end < SURROGATE_RANGE.start || r.start > SURROGATE_RANGE.end)
    return [r];
  const out = [];
  if (r.start < SURROGATE_RANGE.start) {
    out.push({ start: r.start, end: SURROGATE_RANGE.start - 1 });
  }
  if (r.end > SURROGATE_RANGE.end) {
    out.push({ start: SURROGATE_RANGE.end + 1, end: r.end });
  }
  return out;
}
function normalizeRanges(ranges) {
  const split = ranges.flatMap(excludeSurrogates);
  if (split.length <= 1)
    return split;
  split.sort((a, b) => a.start - b.start || a.end - b.end);
  const merged = [split[0]];
  for (let i = 1; i < split.length; i++) {
    const prev = merged[merged.length - 1];
    const curr = split[i];
    if (curr.start <= prev.end + 1) {
      merged[merged.length - 1] = { start: prev.start, end: Math.max(prev.end, curr.end) };
    } else {
      merged.push(curr);
    }
  }
  return merged;
}
function complementRanges(ranges) {
  const excluded = normalizeRanges([...ranges, SURROGATE_RANGE]);
  const result = [];
  let cursor = 0;
  for (const r of excluded) {
    if (r.start > cursor) {
      result.push({ start: cursor, end: r.start - 1 });
    }
    cursor = r.end + 1;
  }
  if (cursor <= MAX_CODE_POINT) {
    result.push({ start: cursor, end: MAX_CODE_POINT });
  }
  return result.flatMap(excludeSurrogates);
}
var NOT_DIGIT_RANGES = complementRanges(DIGIT_RANGES);
var NOT_WORD_RANGES = complementRanges(WORD_RANGES);
var NOT_SPACE_RANGES = complementRanges(SPACE_RANGES);
var DOT_RANGES = complementRanges(LINE_TERMINATOR_RANGES);
var CLASS_ESCAPES = /* @__PURE__ */ new Map([
  [100, DIGIT_RANGES],
  // \d
  [68, NOT_DIGIT_RANGES],
  // \D
  [119, WORD_RANGES],
  // \w
  [87, NOT_WORD_RANGES],
  // \W
  [115, SPACE_RANGES],
  // \s
  [83, NOT_SPACE_RANGES]
  // \S
]);
function rangesOverlap(a, b) {
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i].end < b[j].start) {
      i++;
    } else if (b[j].end < a[i].start) {
      j++;
    } else {
      return true;
    }
  }
  return false;
}
function countCodePoints(input) {
  let count = 0;
  for (let i = 0; i < input.length; i++) {
    const cu = input.charCodeAt(i);
    if (cu >= 55296 && cu <= 56319 && i + 1 < input.length) {
      const low = input.charCodeAt(i + 1);
      if (low >= 56320 && low <= 57343)
        i++;
    }
    count++;
  }
  return count;
}
function toCodePoints(pattern) {
  const cps = [];
  for (let i = 0; i < pattern.length; i++) {
    const cu = pattern.charCodeAt(i);
    if (cu >= 55296 && cu <= 56319) {
      const low = i + 1 < pattern.length ? pattern.charCodeAt(i + 1) : 0;
      if (low < 56320 || low > 57343) {
        throw new RegexSyntaxError("Lone high surrogate in pattern", true);
      }
      cps.push(65536 + (cu - 55296 << 10) + (low - 56320));
      i++;
    } else if (cu >= 56320 && cu <= 57343) {
      throw new RegexSyntaxError("Lone low surrogate in pattern", true);
    } else {
      cps.push(cu);
    }
  }
  return cps;
}
var Scanner2 = class {
  constructor(cps) {
    this.cps = cps;
    this.pos = 0;
  }
  eof() {
    return this.pos >= this.cps.length;
  }
  peek(offset = 0) {
    return this.cps[this.pos + offset];
  }
  next() {
    if (this.pos >= this.cps.length) {
      throw new RegexSyntaxError("Unexpected end of pattern", false);
    }
    return this.cps[this.pos++];
  }
  eat(cp) {
    if (this.cps[this.pos] === cp) {
      this.pos++;
      return true;
    }
    return false;
  }
};
function isAsciiDigit(cp) {
  return cp !== void 0 && cp >= 48 && cp <= 57;
}
function hexValue(cp) {
  if (cp === void 0)
    return -1;
  if (cp >= 48 && cp <= 57)
    return cp - 48;
  if (cp >= 65 && cp <= 70)
    return cp - 65 + 10;
  if (cp >= 97 && cp <= 102)
    return cp - 97 + 10;
  return -1;
}
function parseFixedHex(s, digits) {
  let value = 0;
  for (let i = 0; i < digits; i++) {
    const hv = hexValue(s.peek());
    if (hv < 0) {
      throw new RegexSyntaxError("Invalid hexadecimal escape", false);
    }
    s.next();
    value = value << 4 | hv;
  }
  return value;
}
function parseUnicodeEscape(s) {
  if (!s.eat(123)) {
    const cp = parseFixedHex(s, 4);
    if (cp >= SURROGATE_RANGE.start && cp <= SURROGATE_RANGE.end) {
      throw new RegexSyntaxError("Surrogate code point escape is not supported", true);
    }
    return cp;
  }
  let value = 0;
  let count = 0;
  while (!s.eof() && s.peek() !== 125) {
    const hv = hexValue(s.peek());
    if (hv < 0) {
      throw new RegexSyntaxError("Invalid braced Unicode escape", false);
    }
    s.next();
    value = value * 16 + hv;
    count++;
    if (value > MAX_CODE_POINT) {
      throw new RegexSyntaxError("Unicode escape exceeds U+10FFFF", false);
    }
  }
  if (count === 0 || !s.eat(125)) {
    throw new RegexSyntaxError("Malformed braced Unicode escape", false);
  }
  if (value >= SURROGATE_RANGE.start && value <= SURROGATE_RANGE.end) {
    throw new RegexSyntaxError("Surrogate code point escape is not supported", true);
  }
  return value;
}
function parseNumericOrHexEscape(s, cp) {
  if (cp === 48) {
    if (isAsciiDigit(s.peek())) {
      throw new RegexSyntaxError("Octal escape is not supported", true);
    }
    return 0;
  }
  if (cp >= 49 && cp <= 57) {
    throw new RegexSyntaxError("Backreference or octal escape is not supported", true);
  }
  if (cp === 120)
    return parseFixedHex(s, 2);
  if (cp === 117)
    return parseUnicodeEscape(s);
  return null;
}
function parseEscape(s, inClass) {
  if (s.eof()) {
    throw new RegexSyntaxError("Trailing backslash in pattern", false);
  }
  const cp = s.next();
  if (cp === 98) {
    return inClass ? { kind: "single", cp: 8 } : { kind: "anchor", anchor: "wordBoundary" };
  }
  if (cp === 66) {
    if (inClass) {
      throw new RegexSyntaxError("\\B is not supported inside a character class", true);
    }
    return { kind: "anchor", anchor: "notWordBoundary" };
  }
  const classRanges = CLASS_ESCAPES.get(cp);
  if (classRanges !== void 0)
    return { kind: "ranges", ranges: classRanges };
  const controlCp = CONTROL_ESCAPES.get(cp);
  if (controlCp !== void 0)
    return { kind: "single", cp: controlCp };
  const numOrHex = parseNumericOrHexEscape(s, cp);
  if (numOrHex !== null)
    return { kind: "single", cp: numOrHex };
  if (SYNTAX_CHARS.has(cp) || inClass && cp === 45)
    return { kind: "single", cp };
  throw new RegexSyntaxError("Unsupported escape sequence", true);
}
function parseClassAtom(s) {
  const cp = s.peek();
  if (cp === 92) {
    s.next();
    const esc = parseEscape(s, true);
    if (esc.kind === "single") {
      return { single: esc.cp, ranges: [{ start: esc.cp, end: esc.cp }] };
    }
    if (esc.kind === "ranges") {
      return { ranges: esc.ranges };
    }
    throw new RegexSyntaxError("Assertions are not valid in a character class", true);
  }
  if (cp === 91) {
    throw new RegexSyntaxError("Nested character class is not supported", true);
  }
  if (cp === 38 && s.peek(1) === 38) {
    throw new RegexSyntaxError("Character class intersection is not supported", true);
  }
  const lit = s.next();
  return { single: lit, ranges: [{ start: lit, end: lit }] };
}
function parseClassItem(s) {
  const firstAtom = parseClassAtom(s);
  if (s.peek() !== 45 || s.peek(1) === 93) {
    return firstAtom.ranges;
  }
  s.next();
  if (s.peek() === 45) {
    throw new RegexSyntaxError("Character class subtraction is not supported", true);
  }
  const secondAtom = parseClassAtom(s);
  if (firstAtom.single === void 0 || secondAtom.single === void 0) {
    throw new RegexSyntaxError("Character class escape cannot form a range", false);
  }
  if (firstAtom.single > secondAtom.single) {
    throw new RegexSyntaxError("Character class range out of order", false);
  }
  return [{ start: firstAtom.single, end: secondAtom.single }];
}
function parseClass(s) {
  const negated = s.eat(94);
  const ranges = [];
  while (!s.eof() && s.peek() !== 93) {
    ranges.push(...parseClassItem(s));
  }
  if (!s.eat(93)) {
    throw new RegexSyntaxError("Unclosed character class", false);
  }
  if (ranges.length === 0) {
    throw new RegexSyntaxError("Empty character class", false);
  }
  const normalized = normalizeRanges(ranges);
  return {
    kind: "charSet",
    ranges: negated ? complementRanges(normalized) : normalized
  };
}
function parseDecimalInt(s) {
  if (!isAsciiDigit(s.peek()))
    return null;
  let value = 0;
  while (isAsciiDigit(s.peek())) {
    value = value * 10 + (s.next() - 48);
  }
  return value;
}
function parseBracedBounds(s) {
  const min = parseDecimalInt(s);
  if (min === null) {
    throw new RegexSyntaxError("Malformed brace quantifier", true);
  }
  if (min > MAX_QUANTIFIER_BOUND) {
    throw new RegexSyntaxError(`Quantifier lower bound ${min} exceeds ${MAX_QUANTIFIER_BOUND}`, false);
  }
  if (s.eat(125)) {
    return { min, max: min };
  }
  if (!s.eat(44)) {
    throw new RegexSyntaxError("Malformed brace quantifier", true);
  }
  if (s.eat(125)) {
    return { min, max: null };
  }
  const max = parseDecimalInt(s);
  if (max === null || !s.eat(125)) {
    throw new RegexSyntaxError("Malformed brace quantifier", true);
  }
  if (max > MAX_QUANTIFIER_BOUND) {
    throw new RegexSyntaxError(`Quantifier upper bound ${max} exceeds ${MAX_QUANTIFIER_BOUND}`, false);
  }
  if (max < min) {
    throw new RegexSyntaxError("Quantifier minimum exceeds maximum", false);
  }
  return { min, max };
}
function isQuantifierStart(cp) {
  return cp === 42 || cp === 43 || cp === 63 || cp === 123;
}
function parseQuantifier(s, child) {
  const q = s.next();
  let min = 0;
  let max = null;
  if (q === 42) {
    min = 0;
    max = null;
  } else if (q === 43) {
    min = 1;
    max = null;
  } else if (q === 63) {
    min = 0;
    max = 1;
  } else {
    const bounds = parseBracedBounds(s);
    min = bounds.min;
    max = bounds.max;
  }
  const lazy = s.eat(63);
  if (isQuantifierStart(s.peek())) {
    throw new RegexSyntaxError("Possessive or chained quantifiers are not supported", true);
  }
  return { kind: "repeat", child, min, max, lazy };
}
function parseGroup(s) {
  if (!s.eat(63)) {
    const body2 = parseDisjunction(s);
    if (!s.eat(41)) {
      throw new RegexSyntaxError("Unclosed group", false);
    }
    return { kind: "group", capturing: true, child: body2 };
  }
  const modifier = s.peek();
  if (modifier !== 58 && modifier !== 61 && modifier !== 33) {
    throw new RegexSyntaxError("Unsupported group extension", true);
  }
  s.next();
  const body = parseDisjunction(s);
  if (!s.eat(41)) {
    throw new RegexSyntaxError("Unclosed group", false);
  }
  if (modifier === 58) {
    return { kind: "group", capturing: false, child: body };
  }
  return { kind: "lookahead", negated: modifier === 33, child: body };
}
function parseAtom(s) {
  const cp = s.next();
  if (cp === 94)
    return { kind: "anchor", anchor: "start" };
  if (cp === 36)
    return { kind: "anchor", anchor: "end" };
  if (cp === 46)
    return { kind: "charSet", ranges: DOT_RANGES };
  if (cp === 91)
    return parseClass(s);
  if (cp === 40)
    return parseGroup(s);
  if (cp === 92) {
    const esc = parseEscape(s, false);
    if (esc.kind === "anchor")
      return { kind: "anchor", anchor: esc.anchor };
    if (esc.kind === "ranges")
      return { kind: "charSet", ranges: esc.ranges };
    return { kind: "charSet", ranges: [{ start: esc.cp, end: esc.cp }] };
  }
  if (cp === 123 || cp === 125 || cp === 93) {
    throw new RegexSyntaxError("Unescaped brace or bracket is not supported", true);
  }
  if (cp === 42 || cp === 43 || cp === 63) {
    throw new RegexSyntaxError("Nothing to repeat", false);
  }
  return { kind: "charSet", ranges: [{ start: cp, end: cp }] };
}
function parseTerm(s) {
  const atom = parseAtom(s);
  if (!isQuantifierStart(s.peek())) {
    return atom;
  }
  if (atom.kind === "anchor" || atom.kind === "lookahead") {
    throw new RegexSyntaxError("Quantifier on an assertion is not supported", true);
  }
  return parseQuantifier(s, atom);
}
function parseAlternative(s) {
  const items = [];
  while (!s.eof() && s.peek() !== 124 && s.peek() !== 41) {
    items.push(parseTerm(s));
  }
  if (items.length === 0)
    return { kind: "empty" };
  if (items.length === 1)
    return items[0];
  return { kind: "concat", items };
}
function parseDisjunction(s) {
  const branches = [parseAlternative(s)];
  while (s.eat(124)) {
    branches.push(parseAlternative(s));
  }
  if (branches.length === 1)
    return branches[0];
  return { kind: "alt", branches };
}
function parseRegexSubset(pattern) {
  const s = new Scanner2(toCodePoints(pattern));
  const tree = parseDisjunction(s);
  if (!s.eof()) {
    throw new RegexSyntaxError("Unmatched closing parenthesis", false);
  }
  return tree;
}
function unwrap2(node) {
  let curr = node;
  while (curr.kind === "group") {
    curr = curr.child;
  }
  return curr;
}
function nullable(node) {
  switch (node.kind) {
    case "empty":
    case "anchor":
    case "lookahead":
      return true;
    case "charSet":
      return false;
    case "group":
      return nullable(node.child);
    case "repeat":
      return node.min === 0 || nullable(node.child);
    case "concat":
      return node.items.every(nullable);
    case "alt":
      return node.branches.some(nullable);
  }
}
function first(node) {
  switch (node.kind) {
    case "empty":
    case "anchor":
    case "lookahead":
      return [];
    case "charSet":
      return node.ranges;
    case "group":
      return first(node.child);
    case "repeat":
      return node.max === 0 ? [] : first(node.child);
    case "alt":
      return normalizeRanges(node.branches.flatMap(first));
    case "concat": {
      const acc = [];
      for (const item of node.items) {
        acc.push(...first(item));
        if (!nullable(item))
          break;
      }
      return normalizeRanges(acc);
    }
  }
}
function chars(node) {
  switch (node.kind) {
    case "empty":
    case "anchor":
    case "lookahead":
      return [];
    case "charSet":
      return node.ranges;
    case "group":
      return chars(node.child);
    case "repeat":
      return node.max === 0 ? [] : chars(node.child);
    case "concat":
      return normalizeRanges(node.items.flatMap(chars));
    case "alt":
      return normalizeRanges(node.branches.flatMap(chars));
  }
}
function hasUnbounded(node) {
  switch (node.kind) {
    case "empty":
    case "charSet":
    case "anchor":
      return false;
    case "group":
    case "lookahead":
      return hasUnbounded(node.child);
    case "repeat":
      return node.max === null || hasUnbounded(node.child);
    case "concat":
      return node.items.some(hasUnbounded);
    case "alt":
      return node.branches.some(hasUnbounded);
  }
}
function hasNestedQuantifier(node) {
  switch (node.kind) {
    case "empty":
    case "charSet":
    case "anchor":
      return false;
    case "group":
    case "lookahead":
      return hasNestedQuantifier(node.child);
    case "repeat":
      if ((node.max === null || node.max > 1) && hasUnbounded(node.child)) {
        return true;
      }
      return hasNestedQuantifier(node.child);
    case "concat":
      return node.items.some(hasNestedQuantifier);
    case "alt":
      return node.branches.some(hasNestedQuantifier);
  }
}
function branchesOverlap(branches) {
  const firstSets = branches.map((b) => first(unwrap2(b)));
  for (let i = 0; i < firstSets.length; i++) {
    for (let j = i + 1; j < firstSets.length; j++) {
      if (rangesOverlap(firstSets[i], firstSets[j]))
        return true;
    }
  }
  return false;
}
function hasOverlappingAlternation(node) {
  switch (node.kind) {
    case "empty":
    case "charSet":
    case "anchor":
      return false;
    case "group":
    case "lookahead":
      return hasOverlappingAlternation(node.child);
    case "repeat": {
      const inner = unwrap2(node.child);
      if (node.max === null && inner.kind === "alt" && branchesOverlap(inner.branches)) {
        return true;
      }
      return hasOverlappingAlternation(node.child);
    }
    case "concat":
      return node.items.some(hasOverlappingAlternation);
    case "alt":
      return node.branches.some(hasOverlappingAlternation);
  }
}
function concatHasAdjacentOverlap(items) {
  for (let i = 0; i < items.length; i++) {
    const ux = unwrap2(items[i]);
    if (ux.kind !== "repeat" || ux.max !== null)
      continue;
    const xChars = chars(ux.child);
    for (let j = i + 1; j < items.length; j++) {
      const uy = unwrap2(items[j]);
      if (uy.kind === "repeat" && uy.max === null && rangesOverlap(xChars, chars(uy.child))) {
        return true;
      }
      if (!nullable(items[j]))
        break;
    }
  }
  return false;
}
function hasAdjacentOverlap(node) {
  switch (node.kind) {
    case "empty":
    case "charSet":
    case "anchor":
      return false;
    case "group":
    case "lookahead":
    case "repeat":
      return hasAdjacentOverlap(node.child);
    case "concat":
      return concatHasAdjacentOverlap(node.items) || node.items.some(hasAdjacentOverlap);
    case "alt":
      return node.branches.some(hasAdjacentOverlap);
  }
}
function checkRegexSafety(pattern, tree) {
  if (countCodePoints(pattern) > MAX_REGEX_PATTERN_CODE_POINTS) {
    return "PATTERN_TOO_LONG";
  }
  if (hasNestedQuantifier(tree)) {
    return "NESTED_QUANTIFIER";
  }
  if (hasOverlappingAlternation(tree)) {
    return "OVERLAPPING_ALTERNATION";
  }
  if (hasAdjacentOverlap(tree)) {
    return "ADJACENT_OVERLAP";
  }
  return null;
}
function analyzeRegex(pattern) {
  if (countCodePoints(pattern) > MAX_REGEX_PATTERN_CODE_POINTS) {
    return {
      ok: false,
      reason: "PATTERN_TOO_LONG",
      detail: `Pattern exceeds maximum length of ${MAX_REGEX_PATTERN_CODE_POINTS} code points`
    };
  }
  let tree;
  try {
    tree = parseRegexSubset(pattern);
  } catch (err) {
    if (err instanceof RegexSyntaxError) {
      return {
        ok: false,
        reason: "UNSUPPORTED_SYNTAX",
        detail: err.message
      };
    }
    throw err;
  }
  const safetyRejection = checkRegexSafety(pattern, tree);
  if (safetyRejection !== null) {
    return {
      ok: false,
      reason: safetyRejection,
      detail: `Unsafe regex pattern (${safetyRejection})`
    };
  }
  return { ok: true, tree };
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/v0_9/basic_catalog/functions/safe_regex.js
function isSafeRegex(pattern, options = {}) {
  if (pattern === null || pattern === void 0 || typeof pattern !== "string") {
    return true;
  }
  if (pattern.length === 0) {
    return true;
  }
  const maxPatternLength = options.maxPatternLength ?? MAX_REGEX_PATTERN_CODE_POINTS;
  if (countCodePoints(pattern) > maxPatternLength) {
    return false;
  }
  return analyzeRegex(pattern).ok;
}

export {
  external_exports,
  A2uiError,
  A2uiValidationError,
  A2uiDataError,
  A2uiExpressionError,
  A2uiStateError,
  A2uiCatalogError,
  A2uiIntegrityError,
  A2uiRecursionError,
  RpcErrorCode,
  A2uiRpcError,
  MAX_ARRAY_INDEX,
  DataModel,
  markChildRef,
  childRefKindOf,
  isValidUax31Identifier,
  assertUax31Identifier,
  normalizeVersionString,
  parseSemVer,
  toSemVer,
  toCanonicalVersion,
  compareSemVer,
  isAtLeastVersion,
  SpecVersion,
  ComponentIdSchema,
  CallIdSchema,
  DataBindingSchema,
  FunctionCommonSchema,
  FunctionCallSchema,
  DynamicStringSchema,
  DynamicBooleanSchema,
  AccessibilityAttributesSchema,
  ExtensionsSchema,
  ComponentCommonSchema,
  ChildSchema,
  ChildListSchema,
  DynamicValueSchema,
  DynamicNumberSchema,
  DynamicStringListSchema,
  IndexSystemFunctionSchema,
  CheckRuleSchema,
  CheckableSchema,
  ActionSchema,
  SurfaceSchema,
  FunctionResponseSchema,
  CommonSchemas,
  IndexApi,
  IndexImplementation,
  SYSTEM_FUNCTIONS,
  withoutAgentRouting,
  activeCallCatalogId,
  getKnownSchemaKeys,
  validateFunctionArgs,
  isSingleAtKey,
  unescapeObjectKey,
  validateReservedDirectives,
  resolveContextIndex,
  MAX_DYNAMIC_VALUE_DEPTH,
  DataContext,
  validateMetadata,
  cloneMetadata,
  metadataEquals,
  isAgentFunction,
  JsonComponentApi,
  JsonFunctionApi,
  spec,
  specDef,
  V08_CHILD_REF_OPTIONS,
  V09_CHILD_REF_OPTIONS,
  V10_CHILD_REF_OPTIONS,
  V10_STANDARD_DEFS,
  AgentFunction,
  extractRefFields,
  analyzeChildRefSchema,
  isChildSchema,
  isChildListSchema,
  isChildOrChildListSchema,
  buildComponentRefMap,
  coerceDynamicBoolean,
  registerRuntimeArgumentSchema,
  createFunctionImplementation,
  Catalog,
  EventEmitter,
  MAX_GLOBAL_DEPTH,
  RELAXED_PATH_PATTERN,
  getComponentReferences,
  STRICT_VALIDATION,
  RELAXED_VALIDATION,
  validateRecursionAndPaths,
  SurfaceComponentsModel,
  SurfaceModel,
  SurfaceGroupModel,
  ComponentModel,
  extractEnvelopeErrorContext,
  normalizeJsonPointer,
  mapErrorToRendererMessage,
  formatZodIssue,
  SUPPORTED_PROTOCOL_VERSIONS,
  DEFAULT_CATALOG_COMPATIBILITY,
  isCatalogVersionCompatible,
  registerKnownActionsProvider,
  BaseVersionAdapter,
  TemplateChildListSchema,
  componentId,
  dynamicString,
  dynamicNumber,
  dynamicBoolean,
  dynamicValue,
  dynamicStringList,
  childList,
  AnyComponentSchema2 as AnyComponentSchema,
  ComponentsListSchema,
  RendererCapabilitiesSchema,
  CreateSurfaceMessageSchema,
  UpdateComponentsMessageSchema,
  UpdateDataModelMessageSchema,
  DeleteSurfaceMessageSchema,
  CallRendererFunctionMessageSchema,
  AgentFunctionResponseMessageSchema,
  AgentToRendererMessageSchema,
  VersionAdapterFactory,
  defaultVersionAdapterFactory,
  PayloadValidator,
  RpcHandler,
  MessageProcessor,
  ComponentContext,
  scrapeSchemaBehavior,
  scrapeComponentBehavior,
  MAX_DYNAMIC_CHILD_LIST_SIZE,
  getSafeChildList,
  GenericBinder,
  nextNodeId,
  PLACEHOLDER_TYPE,
  isComponentNode,
  NodeResolver,
  MAX_EXPRESSION_TEMPLATE_LENGTH,
  MAX_EXPRESSION_PARTS,
  ExpressionParser,
  sanitizeMediaUrl,
  MAX_REGEX_PATTERN_CODE_POINTS,
  MAX_REGEX_VALUE_CODE_POINTS,
  RegexSyntaxError,
  countCodePoints,
  parseRegexSubset,
  checkRegexSafety,
  analyzeRegex,
  isSafeRegex
};
/*! Bundled license information:

@a2ui/web_core/src/catalog/exclusive_union.js:
  (*
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   https://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@a2ui/web_core/src/catalog/schema_serializer.js:
  (*
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   https://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@a2ui/web_core/src/catalog/schema_generator.js:
  (*
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   https://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
*/
//# sourceMappingURL=chunk-NDEHK4CY.js.map
