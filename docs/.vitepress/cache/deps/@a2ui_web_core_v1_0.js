import {
  HostAccessibility,
  bindHostAccessibility,
  createAccessibilityTargets,
  dispatchA2uiElementConnected,
  getMarkdownRenderer,
  hasValidationErrors,
  isNodeAtLeastV10,
  isWebComponentImplementation,
  registerUniversalElement,
  resolveAccessibilityProps,
  setHostAccessibilityAttributes,
  setMarkdownRenderer
} from "./chunk-X4TWIV3E.js";
import {
  A2uiCatalogError,
  A2uiDataError,
  A2uiError,
  A2uiExpressionError,
  A2uiIntegrityError,
  A2uiRecursionError,
  A2uiRpcError,
  A2uiStateError,
  A2uiValidationError,
  AccessibilityAttributesSchema,
  ActionSchema,
  AgentFunction,
  AgentFunctionResponseMessageSchema,
  AgentToRendererMessageSchema,
  AnyComponentSchema,
  BaseVersionAdapter,
  CallIdSchema,
  CallRendererFunctionMessageSchema,
  Catalog,
  CheckRuleSchema,
  CheckableSchema,
  ChildListSchema,
  ChildSchema,
  CommonSchemas,
  ComponentCommonSchema,
  ComponentContext,
  ComponentIdSchema,
  ComponentModel,
  ComponentsListSchema,
  CreateSurfaceMessageSchema,
  DEFAULT_CATALOG_COMPATIBILITY,
  DataBindingSchema,
  DataContext,
  DataModel,
  DeleteSurfaceMessageSchema,
  DynamicBooleanSchema,
  DynamicNumberSchema,
  DynamicStringListSchema,
  DynamicStringSchema,
  DynamicValueSchema,
  EventEmitter,
  ExpressionParser,
  ExtensionsSchema,
  FunctionCallSchema,
  FunctionCommonSchema,
  FunctionResponseSchema,
  GenericBinder,
  IndexApi,
  IndexImplementation,
  IndexSystemFunctionSchema,
  JsonComponentApi,
  JsonFunctionApi,
  MAX_ARRAY_INDEX,
  MAX_DYNAMIC_CHILD_LIST_SIZE,
  MAX_DYNAMIC_VALUE_DEPTH,
  MAX_EXPRESSION_PARTS,
  MAX_EXPRESSION_TEMPLATE_LENGTH,
  MAX_GLOBAL_DEPTH,
  MAX_REGEX_PATTERN_CODE_POINTS,
  MAX_REGEX_VALUE_CODE_POINTS,
  MessageProcessor,
  NodeResolver,
  PLACEHOLDER_TYPE,
  PayloadValidator,
  RELAXED_PATH_PATTERN,
  RELAXED_VALIDATION,
  RegexSyntaxError,
  RendererCapabilitiesSchema,
  RpcErrorCode,
  RpcHandler,
  STRICT_VALIDATION,
  SUPPORTED_PROTOCOL_VERSIONS,
  SYSTEM_FUNCTIONS,
  SpecVersion,
  SurfaceComponentsModel,
  SurfaceGroupModel,
  SurfaceModel,
  SurfaceSchema,
  TemplateChildListSchema,
  UpdateComponentsMessageSchema,
  UpdateDataModelMessageSchema,
  V08_CHILD_REF_OPTIONS,
  V09_CHILD_REF_OPTIONS,
  V10_CHILD_REF_OPTIONS,
  V10_STANDARD_DEFS,
  VersionAdapterFactory,
  activeCallCatalogId,
  analyzeChildRefSchema,
  analyzeRegex,
  assertUax31Identifier,
  buildComponentRefMap,
  checkRegexSafety,
  childList,
  childRefKindOf,
  cloneMetadata,
  coerceDynamicBoolean,
  componentId,
  countCodePoints,
  createFunctionImplementation,
  defaultVersionAdapterFactory,
  dynamicBoolean,
  dynamicNumber,
  dynamicString,
  dynamicStringList,
  dynamicValue,
  external_exports,
  extractEnvelopeErrorContext,
  extractRefFields,
  formatZodIssue,
  getComponentReferences,
  getKnownSchemaKeys,
  getSafeChildList,
  isAgentFunction,
  isAtLeastVersion,
  isCatalogVersionCompatible,
  isChildListSchema,
  isChildOrChildListSchema,
  isChildSchema,
  isComponentNode,
  isSingleAtKey,
  isValidUax31Identifier,
  mapErrorToRendererMessage,
  markChildRef,
  metadataEquals,
  nextNodeId,
  normalizeJsonPointer,
  parseRegexSubset,
  registerKnownActionsProvider,
  registerRuntimeArgumentSchema,
  resolveContextIndex,
  sanitizeMediaUrl,
  scrapeComponentBehavior,
  scrapeSchemaBehavior,
  spec,
  specDef,
  unescapeObjectKey,
  validateFunctionArgs,
  validateMetadata,
  validateRecursionAndPaths,
  validateReservedDirectives,
  withoutAgentRouting
} from "./chunk-NDEHK4CY.js";
import {
  ResolvedBinding,
  WritableBinding,
  _PRIVATE_DEFAULT_SIGNAL_IMPLEMENTATION,
  batchWrite,
  computed,
  effect,
  getValue,
  isSignal,
  isWritable,
  peekValue,
  sameBinding,
  setSignalImplementation,
  setValue,
  signal
} from "./chunk-2XD6DNLQ.js";
import {
  __commonJS,
  __toESM
} from "./chunk-G3PMV62Z.js";

// ../node_modules/.pnpm/validate-color@2.2.4/node_modules/validate-color/lib/index.js
var require_lib = __commonJS({
  "../node_modules/.pnpm/validate-color@2.2.4/node_modules/validate-color/lib/index.js"(exports, module) {
    module.exports = function(e) {
      var r = {};
      function t(n) {
        if (r[n]) return r[n].exports;
        var a = r[n] = { i: n, l: false, exports: {} };
        return e[n].call(a.exports, a, a.exports, t), a.l = true, a.exports;
      }
      return t.m = e, t.c = r, t.d = function(e2, r2, n) {
        t.o(e2, r2) || Object.defineProperty(e2, r2, { enumerable: true, get: n });
      }, t.r = function(e2) {
        "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e2, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(e2, "__esModule", { value: true });
      }, t.t = function(e2, r2) {
        if (1 & r2 && (e2 = t(e2)), 8 & r2) return e2;
        if (4 & r2 && "object" == typeof e2 && e2 && e2.__esModule) return e2;
        var n = /* @__PURE__ */ Object.create(null);
        if (t.r(n), Object.defineProperty(n, "default", { enumerable: true, value: e2 }), 2 & r2 && "string" != typeof e2) for (var a in e2) t.d(n, a, (function(r3) {
          return e2[r3];
        }).bind(null, a));
        return n;
      }, t.n = function(e2) {
        var r2 = e2 && e2.__esModule ? function() {
          return e2.default;
        } : function() {
          return e2;
        };
        return t.d(r2, "a", r2), r2;
      }, t.o = function(e2, r2) {
        return Object.prototype.hasOwnProperty.call(e2, r2);
      }, t.p = "", t(t.s = 0);
    }([function(e, r, t) {
      "use strict";
      t.r(r), t.d(r, "validateHTMLColorName", function() {
        return l;
      }), t.d(r, "validateHTMLColorSpecialName", function() {
        return i;
      }), t.d(r, "validateHTMLColorHex", function() {
        return u;
      }), t.d(r, "validateHTMLColorRgb", function() {
        return g;
      }), t.d(r, "validateHTMLColorHsl", function() {
        return y;
      }), t.d(r, "validateHTMLColorHwb", function() {
        return L;
      }), t.d(r, "validateHTMLColorLab", function() {
        return S;
      }), t.d(r, "validateHTMLColorLch", function() {
        return m;
      }), t.d(r, "validateHTMLColor", function() {
        return G;
      });
      const n = (e2) => e2 && "string" == typeof e2, a = ["AliceBlue", "AntiqueWhite", "Aqua", "Aquamarine", "Azure", "Beige", "Bisque", "Black", "BlanchedAlmond", "Blue", "BlueViolet", "Brown", "BurlyWood", "CadetBlue", "Chartreuse", "Chocolate", "Coral", "CornflowerBlue", "Cornsilk", "Crimson", "Cyan", "DarkBlue", "DarkCyan", "DarkGoldenrod", "DarkGray", "DarkGrey", "DarkGreen", "DarkKhaki", "DarkMagenta", "DarkOliveGreen", "DarkOrange", "DarkOrchid", "DarkRed", "DarkSalmon", "DarkSeaGreen", "DarkSlateBlue", "DarkSlateGray", "DarkSlateGrey", "DarkTurquoise", "DarkViolet", "DeepPink", "DeepSkyBlue", "DimGray", "DimGrey", "DodgerBlue", "FireBrick", "FloralWhite", "ForestGreen", "Fuchsia", "Gainsboro", "GhostWhite", "Gold", "Goldenrod", "Gray", "Grey", "Green", "GreenYellow", "HoneyDew", "HotPink", "IndianRed", "Indigo", "Ivory", "Khaki", "Lavender", "LavenderBlush", "LawnGreen", "LemonChiffon", "LightBlue", "LightCoral", "LightCyan", "LightGoldenrodYellow", "LightGray", "LightGrey", "LightGreen", "LightPink", "LightSalmon", "LightSalmon", "LightSeaGreen", "LightSkyBlue", "LightSlateGray", "LightSlateGrey", "LightSteelBlue", "LightYellow", "Lime", "LimeGreen", "Linen", "Magenta", "Maroon", "MediumAquamarine", "MediumBlue", "MediumOrchid", "MediumPurple", "MediumSeaGreen", "MediumSlateBlue", "MediumSlateBlue", "MediumSpringGreen", "MediumTurquoise", "MediumVioletRed", "MidnightBlue", "MintCream", "MistyRose", "Moccasin", "NavajoWhite", "Navy", "OldLace", "Olive", "OliveDrab", "Orange", "OrangeRed", "Orchid", "PaleGoldenrod", "PaleGreen", "PaleTurquoise", "PaleVioletRed", "PapayaWhip", "PeachPuff", "Peru", "Pink", "Plum", "PowderBlue", "Purple", "RebeccaPurple", "Red", "RosyBrown", "RoyalBlue", "SaddleBrown", "Salmon", "SandyBrown", "SeaGreen", "SeaShell", "Sienna", "Silver", "SkyBlue", "SlateBlue", "SlateGray", "SlateGrey", "Snow", "SpringGreen", "SteelBlue", "Tan", "Teal", "Thistle", "Tomato", "Turquoise", "Violet", "Wheat", "White", "WhiteSmoke", "Yellow", "YellowGreen"], o = ["currentColor", "inherit", "transparent"], l = (e2) => {
        let r2 = false;
        return n(e2) && a.map((t2) => (e2.toLowerCase() === t2.toLowerCase() && (r2 = true), null)), r2;
      }, i = (e2) => {
        let r2 = false;
        return n(e2) && o.map((t2) => (e2.toLowerCase() === t2.toLowerCase() && (r2 = true), null)), r2;
      }, u = (e2) => {
        if (n(e2)) {
          const r2 = /^#([\da-f]{3}){1,2}$|^#([\da-f]{4}){1,2}$/i;
          return e2 && r2.test(e2);
        }
        return false;
      }, d2 = "(([\\d]{0,5})((\\.([\\d]{1,5}))?))", s = `(${d2}%)`, c = "(([0-9]|[1-9][0-9]|100)%)", f = `(${c}|(0?((\\.([\\d]{1,5}))?))|1)`, h = `([\\s]{0,5})\\)?)(([\\s]{0,5})(\\/?)([\\s]{1,5})${`(((${c}))|(0?((\\.([\\d]{1,5}))?))|1))?`}([\\s]{0,5})\\)`, $ = "(-?(([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-9][0-9]|3[0-5][0-9])((\\.([\\d]{1,5}))?)|360)(deg)?)", g = (e2) => {
        if (n(e2)) {
          const r2 = "([\\s]{0,5})([\\d]{1,5})%?([\\s]{0,5}),?", t2 = "((([\\s]{0,5}),?([\\s]{0,5}))|(([\\s]{1,5})))", n2 = new RegExp(`^(rgb)a?\\(${`${r2}${t2}`}${`${r2}${t2}`}${`${r2}${t2}`}(${"(\\/?([\\s]{0,5})(0?\\.?([\\d]{1,5})%?([\\s]{0,5}))?|1|0)"})?\\)$`);
          return e2 && n2.test(e2);
        }
        return false;
      }, y = (e2) => {
        if (n(e2)) {
          const r2 = new RegExp(`^(hsl)a?\\((([\\s]{0,5})(${$}|${"(([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-9][0-9]|3[0-9][0-9]|400)grad)"}|${"((([0-5])?\\.([\\d]{1,5})|6\\.([0-9]|1[0-9]|2[0-8])|[0-6])rad)"}|${"((0?((\\.([\\d]{1,5}))?)|1)turn)"})((([\\s]{0,5}),([\\s]{0,5}))|(([\\s]{1,5}))))(([\\s]{0,5})(0|${c})((([\\s]{0,5}),([\\s]{0,5}))|(([\\s]{1,5}))))(([\\s]{0,5})(0|${c})([\\s]{0,5})\\)?)(([\\s]{0,5})(\\/?|,?)([\\s]{0,5})(((${c}))|(0?((\\.([\\d]{1,5}))?))|1))?\\)$`);
          return e2 && r2.test(e2);
        }
        return false;
      }, L = (e2) => {
        if (n(e2)) {
          const r2 = new RegExp(`^(hwb\\(([\\s]{0,5})${$}([\\s]{1,5}))((0|${c})([\\s]{1,5}))((0|${c})${h}$`);
          return e2 && r2.test(e2);
        }
        return false;
      }, S = (e2) => {
        if (n(e2)) {
          const r2 = "(-?(([0-9]|[1-9][0-9]|1[0-5][0-9])((\\.([\\d]{1,5}))?)?|160))", t2 = new RegExp(`^(lab\\(([\\s]{0,5})${s}([\\s]{1,5})${r2}([\\s]{1,5})${r2}${h}$`);
          return e2 && t2.test(e2);
        }
        return false;
      }, m = (e2) => {
        if (n(e2)) {
          const r2 = "((([0-9]|[1-9][0-9])?((\\.([\\d]{1,5}))?)|100)(%)?)", t2 = "" + d2, n2 = `((${$})|(0|${f})|(([0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-9][0-9]|3[0-5][0-9])((\\.([\\d]{1,5}))?)|360))`, a2 = `(\\/([\\s]{0,5})${f})`, o2 = new RegExp(`^lch\\(${`(([\\s]{0,5})${r2}([\\s]{1,5})${t2}([\\s]{1,5})${n2}([\\s]{0,5})(${a2})?)`}\\)$`);
          return e2 && o2.test(e2);
        }
        return false;
      }, G = (e2) => !!(e2 && u(e2) || g(e2) || y(e2) || L(e2) || S(e2) || m(e2));
      r.default = (e2) => !!(e2 && u(e2) || l(e2) || i(e2) || g(e2) || y(e2) || L(e2) || S(e2) || m(e2));
    }]);
  }
});

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/v1_0/schema/catalog-definition.js
var FunctionCallValidationSchemaSchema = external_exports.object({
  "type": external_exports.literal("object"),
  "description": external_exports.string().optional(),
  "properties": external_exports.object({
    "@call": external_exports.object({ "const": external_exports.string() }),
    "args": external_exports.record(external_exports.string(), external_exports.any()).optional()
  }).strict(),
  "required": external_exports.array(external_exports.string())
}).describe("JSON Schema structure that validates a wire-level FunctionCall object.");
var FunctionDefinitionSchema = external_exports.record(external_exports.string(), external_exports.any()).and(external_exports.intersection(FunctionCallValidationSchemaSchema, external_exports.intersection(external_exports.object({
  "returnType": external_exports.enum([
    "string",
    "number",
    "boolean",
    "array",
    "object",
    "validationResult",
    "any",
    "void"
  ]).describe("The type of value this function returns."),
  "allowedCallers": external_exports.enum(["rendererOnly", "agentOnly", "rendererOrAgent"]).describe("Specifies which roles are authorized to invoke this function.").default("rendererOnly"),
  "requiresUserActivation": external_exports.boolean().describe("Specifies whether this function requires a user activation context to execute.").default(false)
}), external_exports.any()))).superRefine((val, ctx) => {
  if (val && val.requiresUserActivation && val.allowedCallers !== "rendererOnly") {
    ctx.addIssue({
      code: external_exports.ZodIssueCode.custom,
      message: "requiresUserActivation=true must have allowedCallers='rendererOnly'.",
      path: ["allowedCallers"]
    });
  }
}).describe("Describes a function's validation schema and interface metadata.");
var LeafDefinitionSchema = external_exports.record(external_exports.string(), external_exports.any()).and(external_exports.intersection(external_exports.record(external_exports.string(), external_exports.any()), external_exports.any().refine((value) => !external_exports.union([
  external_exports.object({
    "properties": external_exports.object({
      "component": external_exports.record(external_exports.string(), external_exports.any()).refine((c) => "const" in c)
    }),
    "type": external_exports.any().optional()
  }),
  external_exports.object({
    "allOf": external_exports.array(external_exports.any()).refine((arr) => arr.some((item) => Boolean(item && typeof item === "object" && "properties" in item && item.properties && typeof item.properties === "object" && "component" in item.properties && item.properties.component && typeof item.properties.component === "object" && "const" in item.properties.component)), "Contains component schema")
  })
]).safeParse(value).success, "Invalid input: Should NOT be valid against schema"))).describe("Describes a reusable leaf data type (e.g. design token, value union, or payload structure). Must not define a component schema.");
var ComponentDefinitionSchema = external_exports.record(external_exports.string(), external_exports.any()).and(external_exports.intersection(external_exports.record(external_exports.string(), external_exports.any()), external_exports.object({
  "allowedParents": external_exports.array(external_exports.string()).refine((arr) => arr.every((item, i) => arr.indexOf(item) === i), "All items must be unique!").describe(`The list of parent component type names that can contain this component type. If omitted, all parent component types are allowed. To restrict a component so it can appear only as the top-level component (id='root') of a surface, set "allowedParents": ["Surface"]. To allow a component as either the top-level component of a surface or a child of a specific container, specify both (e.g., "allowedParents": ["Surface", "CanvasContainer"]).`).optional(),
  "allowedChildren": external_exports.array(external_exports.string()).refine((arr) => arr.every((item, i) => arr.indexOf(item) === i), "All items must be unique!").describe("The list of child component type names allowed inside this container or slot. If omitted, all child component types are allowed.").optional(),
  "metadata": external_exports.object({ "extensions": ExtensionsSchema.optional() }).strict().describe("Optional static metadata.").optional()
}))).refine((val) => !("anyOf" in val) && !("oneOf" in val), "ComponentDefinition must not have root-level anyOf or oneOf.").describe("Describes a component's validation schema and composition constraints.");
var ValidationResultSchema = external_exports.object({
  "valid": external_exports.boolean().describe("Whether the check passed."),
  "code": external_exports.string().describe("Machine-readable error code (e.g. EXPIRED_CARD, OUT_OF_RANGE).").optional(),
  "message": external_exports.string().describe("Human-readable error or warning message.").optional(),
  "severity": external_exports.enum(["error", "warning", "info"]).describe("Severity level of the validation result.").default("error")
}).describe("Dynamic validation result object returned by a validation condition function or data binding.");

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/v1_0/schema/renderer-capabilities.js
var V10RendererCapabilitiesSchema = external_exports.object({
  "supportedCatalogIds": external_exports.array(external_exports.string()).describe("An array of string identifiers for each of the component and function catalogs supported by the renderer. Multiple catalogs can be mixed in a single surface."),
  "inlineCatalogs": external_exports.array(external_exports.record(external_exports.string(), external_exports.any())).describe("An array of inline catalog definitions, which can contain both components and functions. This should only be provided if the agent declares 'acceptsInlineCatalogs: true' in its capabilities.").optional()
}).describe("The capabilities structure for version 1.0 of the A2UI protocol.");

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/v1_0/schema/renderer-to-agent.js
var ActionMessageSchema = external_exports.object({
  "version": external_exports.literal("1.0"),
  "action": external_exports.object({
    "name": external_exports.string().describe("The name of the action, taken from the component's action.event.name property."),
    "userMessage": external_exports.string().describe("An optional human-readable string describing the action performed by the user, taken from the component's action.event.userMessage property after resolving bindings.").optional(),
    "surfaceId": external_exports.string().describe("The id of the surface where the event originated. It must be globally unique for the renderer's lifetime."),
    "sourceComponentId": external_exports.string().describe("The id of the component that triggered the event."),
    "timestamp": external_exports.string().datetime({ offset: true }).describe("An ISO 8601 timestamp of when the event occurred."),
    "context": external_exports.record(external_exports.string(), external_exports.any()).describe("A JSON object containing the key-value pairs from the component's action.event.context, after resolving all data bindings."),
    "metadata": external_exports.object({ "extensions": ExtensionsSchema.optional() }).strict().describe("Optional renderer-side metadata to send back to the agent with the action.").optional()
  }).describe("Reports a user-initiated action from a component.")
}).strict();
var CallAgentFunctionMessageSchema = external_exports.object({
  "version": external_exports.literal("1.0"),
  "callAgentFunction": external_exports.object({
    "surfaceId": external_exports.string().describe("The surface ID where the call originated."),
    "functionCallId": CallIdSchema,
    "callFunction": FunctionCallSchema
  }).strict().describe("Signals the agent to execute a function remotely on behalf of the renderer.")
}).strict();
var RendererFunctionResponseMessageSchema = external_exports.object({ "version": external_exports.literal("1.0"), "rendererFunctionResponse": FunctionResponseSchema }).strict();
var ErrorMessageSchema = external_exports.object({
  "version": external_exports.literal("1.0"),
  "error": external_exports.union([
    external_exports.object({
      "code": external_exports.enum(["VALIDATION_FAILED", "UNALLOWED_PARENT", "UNALLOWED_CHILD"]),
      "surfaceId": external_exports.string().describe("The id of the surface where the error occurred. It must be globally unique for the renderer's lifetime."),
      "path": external_exports.string().describe("The JSON pointer to the field that failed validation (e.g. '/components/0/text')."),
      "message": external_exports.string().describe("A short one or two sentence description of why validation failed.")
    }).strict(),
    external_exports.object({
      "code": external_exports.any().refine((value) => !external_exports.enum(["VALIDATION_FAILED", "UNALLOWED_PARENT", "UNALLOWED_CHILD"]).safeParse(value).success, "Invalid input: Should NOT be valid against schema"),
      "message": external_exports.string().describe("A short one or two sentence description of why the error occurred."),
      "surfaceId": external_exports.string().describe("The id of the surface where the error occurred. It must be globally unique for the renderer's lifetime.").optional(),
      "functionCallId": CallIdSchema.optional()
    }).catchall(external_exports.any()).and(external_exports.union([
      external_exports.object({ "surfaceId": external_exports.string(), "functionCallId": external_exports.never().optional() }),
      external_exports.object({ "functionCallId": CallIdSchema, "surfaceId": external_exports.never().optional() })
    ]))
  ]).describe("Reports a renderer-side error.")
}).strict();
var RendererToAgentMessageSchema = external_exports.union([
  ActionMessageSchema,
  CallAgentFunctionMessageSchema,
  RendererFunctionResponseMessageSchema,
  ErrorMessageSchema
]);

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/catalogs/basic/v1/functions/basic_functions_api.js
var RequiredApi = {
  name: "required",
  returnType: "validationResult",
  description: "Checks that the value is not null, undefined, or empty.",
  schema: spec(external_exports.object({
    "value": external_exports.any().refine((v) => v !== void 0, "Required").describe("The value to check.")
  }).strict(), { closure: "unevaluatedProperties" })
};
var RegexApi = {
  name: "regex",
  returnType: "validationResult",
  description: "Checks that the value matches a regular expression string.",
  schema: spec(external_exports.object({
    "value": DynamicStringSchema.describe("REF:#/$defs/DynamicString"),
    "pattern": external_exports.string().describe("The regular expression to search for in the value. Uses the A2UI regex dialect: a portable subset of ECMAScript pattern syntax in Unicode mode with no flags. Matching is case-sensitive, '.' excludes line terminators, and '^' and '$' match only at the ends of the value. Backreferences, lookbehind, named groups and '\\p{...}' are not allowed. Patterns longer than 256 code points or that could backtrack catastrophically are rejected.")
  }).strict(), { closure: "unevaluatedProperties" })
};
var LengthApi = {
  name: "length",
  returnType: "validationResult",
  description: "Checks string length constraints.",
  schema: spec(external_exports.object({
    "value": DynamicStringSchema.describe("REF:#/$defs/DynamicString"),
    "min": external_exports.number().int().min(0).describe("The minimum allowed length.").optional(),
    "max": external_exports.number().int().min(0).describe("The maximum allowed length.").optional()
  }).strict().refine((args) => args["min"] !== void 0 || args["max"] !== void 0, {
    message: "At least one of 'min', 'max' must be provided."
  }), {
    closure: "unevaluatedProperties",
    keywords: { anyOf: [{ required: ["min"] }, { required: ["max"] }] }
  })
};
var NumericApi = {
  name: "numeric",
  returnType: "validationResult",
  description: "Checks numeric range constraints.",
  schema: spec(external_exports.object({
    "value": DynamicNumberSchema.describe("REF:#/$defs/DynamicNumber"),
    "min": external_exports.number().describe("The minimum allowed value.").optional(),
    "max": external_exports.number().describe("The maximum allowed value.").optional()
  }).strict().refine((args) => args["min"] !== void 0 || args["max"] !== void 0, {
    message: "At least one of 'min', 'max' must be provided."
  }), {
    closure: "unevaluatedProperties",
    keywords: { anyOf: [{ required: ["min"] }, { required: ["max"] }] }
  })
};
var EmailApi = {
  name: "email",
  returnType: "validationResult",
  description: "Checks that the value is a valid email address.",
  schema: spec(external_exports.object({
    "value": DynamicStringSchema.describe("REF:#/$defs/DynamicString")
  }).strict(), { closure: "unevaluatedProperties" })
};
var FormatStringApi = {
  name: "formatString",
  returnType: "string",
  description: "Performs string interpolation of data model values and other functions in the catalog functions list and returns the resulting string. The value string can contain interpolated expressions in the `${expression}` format. Supported expression types include: JSON Pointer paths to the data model (e.g., `${/absolute/path}` or `${relative/path}`), and renderer-side function calls (e.g., `${now()}`). Function arguments must be named (e.g., `${formatDate(value:${/currentDate}, format:'MM-dd')}`). To include a literal `${` sequence, escape it as `\\${`.",
  schema: spec(external_exports.object({
    "value": DynamicStringSchema.describe("REF:#/$defs/DynamicString")
  }).strict(), { closure: "unevaluatedProperties" })
};
var FormatNumberApi = {
  name: "formatNumber",
  returnType: "string",
  description: "Formats a number with the specified grouping and decimal precision.",
  schema: spec(external_exports.object({
    "value": DynamicNumberSchema.describe("REF:#/$defs/DynamicNumber|The number to format."),
    "decimals": DynamicNumberSchema.describe("REF:#/$defs/DynamicNumber|Optional. The number of decimal places to show. Defaults to 0 or 2 depending on locale.").optional(),
    "grouping": DynamicBooleanSchema.describe("REF:#/$defs/DynamicBoolean|Optional. If true, uses locale-specific grouping separators (e.g. '1,000'). If false, returns raw digits (e.g. '1000'). Defaults to true.").optional()
  }).strict(), { closure: "unevaluatedProperties" })
};
var FormatCurrencyApi = {
  name: "formatCurrency",
  returnType: "string",
  description: "Formats a number as a currency string.",
  schema: spec(external_exports.object({
    "value": DynamicNumberSchema.describe("REF:#/$defs/DynamicNumber|The monetary amount."),
    "currency": DynamicStringSchema.describe("REF:#/$defs/DynamicString|The ISO 4217 currency code (e.g., 'USD', 'EUR')."),
    "decimals": DynamicNumberSchema.describe("REF:#/$defs/DynamicNumber|Optional. The number of decimal places to show. Defaults to 0 or 2 depending on locale.").optional(),
    "grouping": DynamicBooleanSchema.describe("REF:#/$defs/DynamicBoolean|Optional. If true, uses locale-specific grouping separators (e.g. '1,000'). If false, returns raw digits (e.g. '1000'). Defaults to true.").optional()
  }).strict(), { required: ["currency", "value"], closure: "unevaluatedProperties" })
};
var FormatDateApi = {
  name: "formatDate",
  returnType: "string",
  description: "Formats a timestamp into a string using a pattern.",
  schema: spec(external_exports.object({
    "value": DynamicValueSchema.describe("REF:#/$defs/DynamicValue|The date to format."),
    "format": DynamicStringSchema.describe("REF:#/$defs/DynamicString|A Unicode TR35 date pattern string.\n\nToken Reference:\n- Year: 'yy' (26), 'yyyy' (2026)\n- Month: 'M' (1), 'MM' (01), 'MMM' (Jan), 'MMMM' (January)\n- Day: 'd' (1), 'dd' (01), 'E' (Tue), 'EEEE' (Tuesday)\n- Hour (12h): 'h' (1-12), 'hh' (01-12) - requires 'a' for AM/PM\n- Hour (24h): 'H' (0-23), 'HH' (00-23) - Military Time\n- Minute: 'mm' (00-59)\n- Second: 'ss' (00-59)\n- Period: 'a' (AM/PM)\n\nExamples:\n- 'MMM dd, yyyy' -> 'Jan 16, 2026'\n- 'HH:mm' -> '14:30' (Military)\n- 'h:mm a' -> '2:30 PM'\n- 'EEEE, d MMMM' -> 'Friday, 16 January'")
  }).strict(), { required: ["format", "value"], closure: "unevaluatedProperties" })
};
var PluralizeApi = {
  name: "pluralize",
  returnType: "string",
  description: "Returns a localized string based on the Common Locale Data Repository (CLDR) plural category of the count (zero, one, two, few, many, other). Requires an 'other' fallback. For English, just use 'one' and 'other'.",
  schema: spec(external_exports.object({
    "value": DynamicNumberSchema.describe("REF:#/$defs/DynamicNumber|The numeric value used to determine the plural category."),
    "zero": DynamicStringSchema.describe("REF:#/$defs/DynamicString|String for the 'zero' category (e.g., 0 items).").optional(),
    "one": DynamicStringSchema.describe("REF:#/$defs/DynamicString|String for the 'one' category (e.g., 1 item).").optional(),
    "two": DynamicStringSchema.describe("REF:#/$defs/DynamicString|String for the 'two' category (used in Arabic, Welsh, etc.).").optional(),
    "few": DynamicStringSchema.describe("REF:#/$defs/DynamicString|String for the 'few' category (e.g., small groups in Slavic languages).").optional(),
    "many": DynamicStringSchema.describe("REF:#/$defs/DynamicString|String for the 'many' category (e.g., large groups in various languages).").optional(),
    "other": DynamicStringSchema.describe("REF:#/$defs/DynamicString|The default/fallback string (used for general plural cases).")
  }).strict(), { closure: "unevaluatedProperties" })
};
var OpenUrlApi = {
  name: "openUrl",
  returnType: "void",
  requiresUserActivation: true,
  description: "Opens the specified URL in a browser or handler (requires user activation). This function has no return value.",
  schema: spec(external_exports.object({
    "url": external_exports.union([
      spec(external_exports.string().refine((v) => v.trim().length > 0 && !/\s/.test(v.trim()), "Invalid URI"), { keywords: { format: "uri" } }),
      DataBindingSchema.describe("REF:#/$defs/DataBinding"),
      FunctionCallSchema.describe("REF:#/$defs/FunctionCall")
    ]).describe("The URL to open.")
  }).strict(), { closure: "unevaluatedProperties" })
};
var AndApi = {
  name: "and",
  returnType: "boolean",
  description: "Performs a logical AND operation on a list of boolean values.",
  schema: spec(external_exports.object({
    "values": external_exports.array(DynamicBooleanSchema.describe("REF:#/$defs/DynamicBoolean")).min(2).describe("The list of boolean values to evaluate.")
  }).strict(), { closure: "unevaluatedProperties" })
};
var OrApi = {
  name: "or",
  returnType: "boolean",
  description: "Performs a logical OR operation on a list of boolean values.",
  schema: spec(external_exports.object({
    "values": external_exports.array(DynamicBooleanSchema.describe("REF:#/$defs/DynamicBoolean")).min(2).describe("The list of boolean values to evaluate.")
  }).strict(), { closure: "unevaluatedProperties" })
};
var NotApi = {
  name: "not",
  returnType: "boolean",
  description: "Performs a logical NOT operation on a boolean value.",
  schema: spec(external_exports.object({
    "value": DynamicBooleanSchema.describe("REF:#/$defs/DynamicBoolean|The boolean value to negate.")
  }).strict(), { closure: "unevaluatedProperties" })
};
var BASIC_FUNCTION_APIS = [
  RequiredApi,
  RegexApi,
  LengthApi,
  NumericApi,
  EmailApi,
  FormatStringApi,
  FormatNumberApi,
  FormatCurrencyApi,
  FormatDateApi,
  PluralizeApi,
  OpenUrlApi,
  AndApi,
  OrApi,
  NotApi
];
var V10_SPEC_FUNCTION_APIS = BASIC_FUNCTION_APIS;

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/v1_0/functions/validation_functions_api.js
var RequiredV1Point0Api = RequiredApi;
var RegexV1Point0Api = RegexApi;
var LengthV1Point0Api = LengthApi;
var NumericV1Point0Api = NumericApi;
var EmailV1Point0Api = EmailApi;
var V10_VALIDATION_FUNCTION_APIS = [
  RequiredV1Point0Api,
  RegexV1Point0Api,
  LengthV1Point0Api,
  NumericV1Point0Api,
  EmailV1Point0Api
];

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/common/basic_functions.js
var DEFAULT_LOCALE = "en-US";
function resolveLocale(locale) {
  if (!locale)
    return DEFAULT_LOCALE;
  try {
    return Intl.NumberFormat.supportedLocalesOf(locale).length > 0 ? locale : DEFAULT_LOCALE;
  } catch {
    return DEFAULT_LOCALE;
  }
}
function coerceToString(value) {
  if (value === null || value === void 0)
    return "";
  if (typeof value === "object") {
    try {
      return JSON.stringify(value) ?? String(value);
    } catch {
      return String(value);
    }
  }
  return String(value);
}
function validateRequired(val) {
  let isValid = true;
  if (val === null || val === void 0)
    isValid = false;
  else if (typeof val === "string" && val === "")
    isValid = false;
  else if (Array.isArray(val) && val.length === 0)
    isValid = false;
  return {
    valid: isValid,
    ...isValid ? {} : { message: "This field is required." }
  };
}
var MAX_REGEX_CACHE_ENTRIES = 256;
var compiledRegexCache = /* @__PURE__ */ new Map();
function getCompiledRegex(pattern) {
  const cached = compiledRegexCache.get(pattern);
  if (cached !== void 0) {
    compiledRegexCache.delete(pattern);
    compiledRegexCache.set(pattern, cached);
    return cached;
  }
  const analysis = analyzeRegex(pattern);
  if (!analysis.ok) {
    throw new A2uiExpressionError(`Invalid or unsafe regex pattern (${analysis.reason}): ${pattern}`, "regex");
  }
  let compiled;
  try {
    compiled = new RegExp(pattern, "u");
  } catch (e) {
    throw new A2uiExpressionError(`Invalid regex pattern (UNSUPPORTED_SYNTAX): ${pattern}`, "regex", e);
  }
  if (compiledRegexCache.size >= MAX_REGEX_CACHE_ENTRIES) {
    const oldestKey = compiledRegexCache.keys().next().value;
    if (oldestKey !== void 0) {
      compiledRegexCache.delete(oldestKey);
    }
  }
  compiledRegexCache.set(pattern, compiled);
  return compiled;
}
function validateRegex(val, pattern) {
  const compiled = getCompiledRegex(pattern);
  const strVal = String(val ?? "");
  if (countCodePoints(strVal) > MAX_REGEX_VALUE_CODE_POINTS) {
    return {
      valid: false,
      message: "Value exceeds the maximum length for pattern matching."
    };
  }
  const isValid = compiled.test(strVal);
  return {
    valid: isValid,
    ...isValid ? {} : { message: "Value does not match required pattern." }
  };
}
function validateLength(val, min, max) {
  let len = 0;
  if (typeof val === "string" || Array.isArray(val)) {
    len = val.length;
  }
  let isValid = true;
  let message;
  if (min !== void 0 && !isNaN(min) && len < min) {
    isValid = false;
    message = `Minimum length is ${min}.`;
  } else if (max !== void 0 && !isNaN(max) && len > max) {
    isValid = false;
    message = `Maximum length is ${max}.`;
  }
  return {
    valid: isValid,
    ...message ? { message } : {}
  };
}
var DECIMAL_NUMBER_REGEX = /^[+-]?(?:[0-9]+\.?[0-9]*|\.[0-9]+)(?:[eE][+-]?[0-9]+)?$/;
function parseNumericValue(val) {
  if (typeof val === "number")
    return val;
  if (typeof val === "boolean")
    return val ? 1 : 0;
  if (typeof val === "string") {
    const trimmed = val.trim();
    return DECIMAL_NUMBER_REGEX.test(trimmed) ? Number(trimmed) : Number.NaN;
  }
  return Number.NaN;
}
function withStringValue(impl) {
  const effects = [];
  let inner = impl.schema;
  while (inner instanceof external_exports.ZodEffects) {
    effects.push(inner._def.effect);
    inner = inner._def.schema;
  }
  if (!(inner instanceof external_exports.ZodObject) || !("value" in inner.shape)) {
    return impl;
  }
  const valueSchema = inner.shape["value"];
  let widenedValue = external_exports.union([valueSchema, external_exports.string(), external_exports.null(), external_exports.undefined()]);
  if (valueSchema.description !== void 0) {
    widenedValue = widenedValue.describe(valueSchema.description);
  }
  const baseObj = external_exports.object({ ...inner.shape, value: widenedValue });
  let widened = inner._def.unknownKeys === "strict" ? baseObj.strict() : inner._def.unknownKeys === "passthrough" ? baseObj.passthrough() : baseObj;
  if (inner.description !== void 0) {
    widened = widened.describe(inner.description);
  }
  if (!valueSchema.isOptional()) {
    widened = widened.superRefine((args, ctx) => {
      if (!Object.hasOwn(args, "value")) {
        ctx.addIssue({
          code: external_exports.ZodIssueCode.custom,
          path: ["value"],
          message: "Required"
        });
      }
    });
  }
  for (let i = effects.length - 1; i >= 0; i--) {
    widened = new external_exports.ZodEffects({
      schema: widened,
      typeName: external_exports.ZodFirstPartyTypeKind.ZodEffects,
      effect: effects[i]
    });
  }
  registerRuntimeArgumentSchema(impl, widened);
  return impl;
}
function validateNumeric(val, min, max) {
  const num = parseNumericValue(val);
  if (!Number.isFinite(num)) {
    return { valid: false, message: "Value must be a valid number." };
  }
  let isValid = true;
  let message;
  if (min !== void 0 && !isNaN(min) && num < min) {
    isValid = false;
    message = `Minimum value is ${min}.`;
  } else if (max !== void 0 && !isNaN(max) && num > max) {
    isValid = false;
    message = `Maximum value is ${max}.`;
  }
  return {
    valid: isValid,
    ...message ? { message } : {}
  };
}
var EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
function validateEmail(val) {
  const isValid = typeof val === "string" && EMAIL_REGEX.test(val);
  return {
    valid: isValid,
    ...isValid ? {} : {
      code: "INVALID_EMAIL",
      severity: "error",
      message: "Please enter a valid email address (e.g. user@example.com)."
    }
  };
}
var numberFormatCache = /* @__PURE__ */ new Map();
function getNumberFormat(locale, decimals, grouping) {
  const key = `${locale}:${decimals ?? "undef"}:${grouping ?? "true"}`;
  let formatter = numberFormatCache.get(key);
  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
      useGrouping: grouping
    });
    numberFormatCache.set(key, formatter);
  }
  return formatter;
}
var currencyFormatCache = /* @__PURE__ */ new Map();
function getCurrencyFormat(locale, currency, decimals, grouping) {
  const key = `${locale}:${currency}:${decimals ?? "undef"}:${grouping ?? "true"}`;
  let formatter = currencyFormatCache.get(key);
  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
      useGrouping: grouping
    });
    currencyFormatCache.set(key, formatter);
  }
  return formatter;
}
var PLACEHOLDER_CURRENCY = "USD";
var currencyCodeFormatCache = /* @__PURE__ */ new Map();
function getCurrencyCodeFormat(locale, decimals, grouping) {
  const key = `${locale}:${decimals ?? "undef"}:${grouping ?? "true"}`;
  let formatter = currencyCodeFormatCache.get(key);
  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, {
      style: "currency",
      currency: PLACEHOLDER_CURRENCY,
      currencyDisplay: "code",
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
      useGrouping: grouping
    });
    currencyCodeFormatCache.set(key, formatter);
  }
  return formatter;
}
var dateNamesCache = /* @__PURE__ */ new Map();
function getDateNames(locale) {
  let names = dateNamesCache.get(locale);
  if (!names) {
    const render2 = (options, dates) => {
      const formatter = new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" });
      return dates.map((d2) => formatter.format(d2));
    };
    const months = Array.from({ length: 12 }, (_, i) => new Date(Date.UTC(2021, i, 15)));
    const weekdays = Array.from({ length: 7 }, (_, i) => new Date(Date.UTC(2021, 2, 1 + i)));
    names = {
      monthsLong: render2({ month: "long" }, months),
      monthsShort: render2({ month: "short" }, months),
      weekdaysLong: render2({ weekday: "long" }, weekdays),
      weekdaysShort: render2({ weekday: "short" }, weekdays)
    };
    dateNamesCache.set(locale, names);
  }
  return names;
}
var DATE_TOKENS = /yyyy|yy|MMMM|MMM|MM|M|EEEE|E|dd|d|HH|H|hh|h|mm|ss|a/g;
var ISO_OFFSET = /(?:Z|[+-]\d{2}:?\d{2})$/;
var WRITTEN_FIELDS = /^([+-]?\d{4,6})-(\d{2})-(\d{2})(?:[T ](\d{2})(?::(\d{2})(?::(\d{2}))?)?)?/;
function parseTimestamp(value) {
  const hasOffset = ISO_OFFSET.test(value);
  const instant = new Date(hasOffset ? value : `${value}Z`);
  if (isNaN(instant.getTime()))
    return null;
  let offsetMinutes = 0;
  const match = /([+-])(\d{2}):?(\d{2})$/.exec(value);
  if (match) {
    const sign = match[1] === "-" ? -1 : 1;
    offsetMinutes = sign * (Number(match[2]) * 60 + Number(match[3]));
  }
  const shifted = new Date(instant.getTime() + offsetMinutes * 6e4);
  if (!fieldsRoundTrip(value, shifted))
    return null;
  return { shifted, instant };
}
function fieldsRoundTrip(value, shifted) {
  const written = WRITTEN_FIELDS.exec(value);
  if (!written)
    return false;
  const field = (group) => written[group] === void 0 ? void 0 : Number(written[group]);
  return field(1) === shifted.getUTCFullYear() && field(2) === shifted.getUTCMonth() + 1 && field(3) === shifted.getUTCDate() && (field(4) ?? shifted.getUTCHours()) === shifted.getUTCHours() && (field(5) ?? shifted.getUTCMinutes()) === shifted.getUTCMinutes() && (field(6) ?? shifted.getUTCSeconds()) === shifted.getUTCSeconds();
}
var pluralRulesCache = /* @__PURE__ */ new Map();
function getPluralRules(locale) {
  let rules = pluralRulesCache.get(locale);
  if (!rules) {
    rules = new Intl.PluralRules(locale);
    pluralRulesCache.set(locale, rules);
  }
  return rules;
}
var isTruthyOrValid = coerceDynamicBoolean;
function executeAnd(values, truthy = coerceDynamicBoolean) {
  if (!Array.isArray(values) || values.length < 2) {
    throw new A2uiExpressionError("and requires at least 2 values", "and");
  }
  return values.every(truthy);
}
function executeOr(values, truthy = coerceDynamicBoolean) {
  if (!Array.isArray(values) || values.length < 2) {
    throw new A2uiExpressionError("or requires at least 2 values", "or");
  }
  return values.some(truthy);
}
function executeNot(value, truthy = coerceDynamicBoolean) {
  return !truthy(value);
}
function defineOwn(target, key, value) {
  Object.defineProperty(target, key, { value, enumerable: true, writable: true, configurable: true });
}
function adaptAstPartForV10(part, catalogId) {
  if (Array.isArray(part)) {
    return part.map((item) => adaptAstPartForV10(item, catalogId));
  }
  if (typeof part !== "object" || part === null) {
    return part;
  }
  if (typeof part.path === "string" && part.componentId === void 0 && part["@path"] === void 0) {
    return { "@path": part.path };
  }
  const hasCall = typeof part.call === "string";
  const hasAtCall = typeof part["@call"] === "string";
  const callName = hasCall && !hasAtCall ? part.call : hasAtCall ? part["@call"] : void 0;
  if (callName !== void 0) {
    const args = {};
    if (part.args && typeof part.args === "object" && !Array.isArray(part.args)) {
      for (const [k, v] of Object.entries(part.args)) {
        defineOwn(args, k, adaptAstPartForV10(v, catalogId));
      }
    }
    const resolvedCatalogId = part.catalogId !== void 0 && part.catalogId !== null ? part.catalogId : catalogId !== void 0 && !callName.startsWith("@") ? catalogId : void 0;
    return resolvedCatalogId !== void 0 ? { "@call": callName, args, catalogId: resolvedCatalogId } : { "@call": callName, args };
  }
  const adaptedObj = {};
  for (const [k, v] of Object.entries(part)) {
    defineOwn(adaptedObj, k, adaptAstPartForV10(v, catalogId));
  }
  return adaptedObj;
}
function executeFormatString(template, context) {
  var _a4, _b3, _c;
  const parser = new ExpressionParser();
  const parts = parser.parse(template);
  if (parts.length === 0)
    return "";
  const atLeastV10 = typeof context.atLeastV10 === "boolean" ? context.atLeastV10 : isAtLeastVersion(((_a4 = context.surface) == null ? void 0 : _a4.protocolVersion) ?? ((_c = (_b3 = context.surface) == null ? void 0 : _b3.defaultCatalog) == null ? void 0 : _c.protocolVersion), "1.0");
  const catalogId = atLeastV10 ? activeCallCatalogId(context) : void 0;
  const partContext = atLeastV10 ? withoutAgentRouting(context) : context;
  const dynamicParts = parts.map((part) => {
    if (typeof part !== "object" || part === null || Array.isArray(part)) {
      return part;
    }
    const adapted = atLeastV10 ? adaptAstPartForV10(part, catalogId) : part;
    return partContext.resolveSignal(adapted);
  });
  return computed(() => {
    return dynamicParts.map((p) => coerceToString(isSignal(p) ? getValue(p) : p)).join("");
  });
}
function executeFormatNumber(value, decimals, grouping, locale = DEFAULT_LOCALE) {
  const num = parseNumericValue(value);
  if (!Number.isFinite(num))
    return "";
  return getNumberFormat(locale, decimals, grouping).format(num);
}
function executeFormatCurrency(value, currencyInput, decimals = 2, grouping, locale = DEFAULT_LOCALE) {
  const num = parseNumericValue(value);
  if (!Number.isFinite(num))
    return "";
  const currency = String(currencyInput).toUpperCase();
  try {
    return getCurrencyFormat(locale, currency, decimals, grouping).format(num);
  } catch {
    return getCurrencyCodeFormat(locale, decimals, grouping).formatToParts(num).map((part) => part.type === "currency" ? currency : part.value).join("");
  }
}
function executeFormatDate(value, formatPattern = "yyyy-MM-dd", locale = DEFAULT_LOCALE) {
  if (!value)
    return "";
  const parsed = parseTimestamp(String(value));
  if (!parsed)
    return "";
  const { shifted, instant } = parsed;
  const pattern = formatPattern || "yyyy-MM-dd";
  if (pattern === "ISO")
    return instant.toISOString();
  const names = getDateNames(locale);
  const weekdayIndex = (shifted.getUTCDay() + 6) % 7;
  const hours = shifted.getUTCHours();
  const hours12 = hours % 12 || 12;
  return pattern.replace(DATE_TOKENS, (token) => {
    switch (token) {
      case "yyyy":
        return String(shifted.getUTCFullYear());
      case "yy":
        return String(shifted.getUTCFullYear()).slice(-2);
      case "MMMM":
        return names.monthsLong[shifted.getUTCMonth()];
      case "MMM":
        return names.monthsShort[shifted.getUTCMonth()];
      case "MM":
        return String(shifted.getUTCMonth() + 1).padStart(2, "0");
      case "M":
        return String(shifted.getUTCMonth() + 1);
      case "EEEE":
        return names.weekdaysLong[weekdayIndex];
      case "E":
        return names.weekdaysShort[weekdayIndex];
      case "dd":
        return String(shifted.getUTCDate()).padStart(2, "0");
      case "d":
        return String(shifted.getUTCDate());
      case "HH":
        return String(hours).padStart(2, "0");
      case "H":
        return String(hours);
      case "hh":
        return String(hours12).padStart(2, "0");
      case "h":
        return String(hours12);
      case "mm":
        return String(shifted.getUTCMinutes()).padStart(2, "0");
      case "ss":
        return String(shifted.getUTCSeconds()).padStart(2, "0");
      case "a":
        return hours < 12 ? "AM" : "PM";
      default:
        return token;
    }
  });
}
function executePluralize(value, forms, locale = DEFAULT_LOCALE) {
  const num = parseNumericValue(value);
  let category;
  if (num === 0 && forms["zero"] !== void 0)
    category = "zero";
  else if (num === 1 && forms["one"] !== void 0)
    category = "one";
  else if (num === 2 && forms["two"] !== void 0)
    category = "two";
  else if (!Number.isFinite(num))
    category = "other";
  else
    category = getPluralRules(locale).select(num);
  return String(forms[category] ?? forms["other"] ?? "");
}
function executeOpenUrl(urlInput) {
  const target = typeof urlInput === "string" ? urlInput : void 0;
  if (!target || typeof window === "undefined" || typeof window["open"] !== "function")
    return;
  const baseHref = typeof window !== "undefined" && typeof window.location !== "undefined" && window.location.href ? window.location.href : void 0;
  let url;
  try {
    url = baseHref ? new URL(target, baseHref) : new URL(target);
  } catch (e) {
    throw new A2uiExpressionError(`Invalid URL specified: ${target}`, "openUrl", e);
  }
  if (url.protocol !== "https:" && url.protocol !== "http:" && url.protocol !== "mailto:" && url.protocol !== "tel:") {
    throw new A2uiExpressionError(`Unsupported URL scheme: ${url.protocol}`, "openUrl");
  }
  window.open(url.href, "_blank", "noopener,noreferrer");
}
function createAndImplementation(api, { truthy = coerceDynamicBoolean } = {}) {
  return createFunctionImplementation(api, (args) => executeAnd(args.values, truthy));
}
function createOrImplementation(api, { truthy = coerceDynamicBoolean } = {}) {
  return createFunctionImplementation(api, (args) => executeOr(args.values, truthy));
}
function createNotImplementation(api, { truthy = coerceDynamicBoolean } = {}) {
  return createFunctionImplementation(api, (args) => executeNot(args.value, truthy));
}
function createFormatStringImplementation(api) {
  return createFunctionImplementation(api, (args, context) => executeFormatString(args.value, context));
}
function createFormatNumberImplementation(api, locale) {
  const resolvedLocale = resolveLocale(locale);
  return withStringValue(createFunctionImplementation(api, (args) => executeFormatNumber(args.value, args.decimals, args.grouping, resolvedLocale)));
}
function createFormatCurrencyImplementation(api, locale) {
  const resolvedLocale = resolveLocale(locale);
  return withStringValue(createFunctionImplementation(api, (args) => executeFormatCurrency(args.value, args.currency, args.decimals ?? 2, args.grouping, resolvedLocale)));
}
function createFormatDateImplementation(api, locale) {
  const resolvedLocale = resolveLocale(locale);
  return createFunctionImplementation(api, (args) => executeFormatDate(args.value, args.format, resolvedLocale));
}
function createPluralizeImplementation(api, locale) {
  const resolvedLocale = resolveLocale(locale);
  return withStringValue(createFunctionImplementation(api, (args) => executePluralize(args.value, args, resolvedLocale)));
}
function createOpenUrlImplementation(api) {
  return createFunctionImplementation(api, (args) => executeOpenUrl(args.url));
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/v1_0/functions/validation_functions.js
var RequiredV1Point0Implementation = createFunctionImplementation(RequiredV1Point0Api, (args) => validateRequired(args.value));
var RegexV1Point0Implementation = createFunctionImplementation(RegexV1Point0Api, (args) => validateRegex(args.value, args.pattern));
var LengthV1Point0Implementation = createFunctionImplementation(LengthV1Point0Api, (args) => validateLength(args.value, args.min, args.max));
var NumericV1Point0Implementation = withStringValue(createFunctionImplementation(NumericV1Point0Api, (args) => validateNumeric(args.value, args.min, args.max)));
var EmailV1Point0Implementation = createFunctionImplementation(EmailV1Point0Api, (args) => validateEmail(args.value));
var V10_VALIDATION_FUNCTION_IMPLEMENTATIONS = [
  RequiredV1Point0Implementation,
  RegexV1Point0Implementation,
  LengthV1Point0Implementation,
  NumericV1Point0Implementation,
  EmailV1Point0Implementation
];

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/to_web_component_implementation.js
function toWebComponentImplementation(element, api) {
  return { ...api, tagName: element.tagName, element };
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/a2ui-controller.js
function isPlainObject(value) {
  if (!value || typeof value !== "object") {
    return false;
  }
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}
function toControllerValue(parent, value) {
  if (isComponentNode(value)) {
    return value.dataPath !== parent.dataPath ? { id: value.componentId, basePath: value.dataPath } : value.componentId;
  }
  if (value instanceof ResolvedBinding) {
    return toControllerValue(parent, value.value);
  }
  if (Array.isArray(value)) {
    return value.map((item) => toControllerValue(parent, item));
  }
  if (isPlainObject(value)) {
    return nodePropsToControllerProps(parent, value);
  }
  return value;
}
function nodePropsToControllerProps(parent, props) {
  const result = {};
  for (const [key, inner] of Object.entries(props)) {
    if (inner instanceof ResolvedBinding) {
      result[key] = toControllerValue(parent, inner.value);
      result[`set${key.charAt(0).toUpperCase()}${key.slice(1)}`] = isWritable(inner) ? inner.set : () => {
      };
    } else {
      result[key] = toControllerValue(parent, inner);
    }
  }
  return result;
}
var A2uiController = class {
  /**
   * The current reactive properties of the A2UI component, matching the expected output schema.
   */
  get props() {
    return this._props;
  }
  /**
   * The current envelope metadata of the A2UI component, lazily subscribing
   * to metadata changes on first access so standard components that do not
   * read metadata skip metadata-only re-renders.
   */
  get metadata() {
    var _a4, _b3;
    this.metadataSubscribed = true;
    if (this.host.isConnected) {
      this.ensureMetadataSubscription();
    }
    if (this.host.node) {
      return peekValue(this.host.node.metadata);
    }
    return (_b3 = (_a4 = this.host.context) == null ? void 0 : _a4.componentModel) == null ? void 0 : _b3.metadata;
  }
  /**
   * The current `extensions` map of the A2UI component's metadata envelope,
   * lazily subscribing to metadata changes on first access.
   */
  get extensions() {
    var _a4;
    return (_a4 = this.metadata) == null ? void 0 : _a4.extensions;
  }
  /**
   * The current surface-level metadata envelope of the containing surface,
   * lazily subscribing to surface metadata changes on first access.
   */
  get surfaceMetadata() {
    var _a4, _b3, _c;
    this.surfaceMetadataSubscribed = true;
    if (this.host.isConnected) {
      this.ensureSurfaceMetadataSubscription();
    }
    const surface = ((_b3 = (_a4 = this.host.node) == null ? void 0 : _a4.context) == null ? void 0 : _b3.dataContext.surface) ?? ((_c = this.host.context) == null ? void 0 : _c.dataContext.surface);
    return surface == null ? void 0 : surface.metadata;
  }
  /**
   * The current surface-level `extensions` map of the containing surface,
   * lazily subscribing to surface metadata changes on first access.
   */
  get surfaceExtensions() {
    var _a4;
    return (_a4 = this.surfaceMetadata) == null ? void 0 : _a4.extensions;
  }
  /**
   * Initializes the controller, binding it to the given Lit element and API schema.
   *
   * @param host The A2uiLitElement acting as the component host.
   * @param api The A2UI component API defining the schema for this element.
   */
  constructor(host, api) {
    this.host = host;
    this.metadataSubscribed = false;
    this.surfaceMetadataSubscribed = false;
    if (this.host.node) {
      this._props = nodePropsToControllerProps(this.host.node, peekValue(this.host.node.props));
    } else {
      this.binder = new GenericBinder(this.host.context, api.schema);
      this._props = this.binder.snapshot;
    }
    this.host.addController(this);
    if (this.host.isConnected) {
      this.hostConnected();
    }
  }
  /**
   * Subscribes to `host.node.props` (or `GenericBinder` when no node is set)
   * when the host connects, triggering `requestUpdate()` on changes.
   */
  hostConnected() {
    var _a4, _b3;
    this.ensureMetadataSubscription();
    this.ensureSurfaceMetadataSubscription();
    if (this.host.node) {
      if (!this.nodeEffectCleanup) {
        const node = this.host.node;
        this.nodeEffectCleanup = effect(() => {
          this._props = nodePropsToControllerProps(node, getValue(node.props));
          this.host.requestUpdate();
        });
      }
      return;
    }
    if (!this.subscription && this.binder) {
      this.subscription = this.binder.subscribe((newProps) => {
        this._props = newProps;
        this.host.requestUpdate();
      });
    }
    if (!this.componentsSubscription) {
      this.componentsSubscription = (_b3 = (_a4 = this.host.context.dataContext.surface) == null ? void 0 : _a4.componentsModel) == null ? void 0 : _b3.onCreated.subscribe(() => {
        this.host.requestUpdate();
      });
    }
  }
  ensureMetadataSubscription() {
    var _a4;
    if (!this.metadataSubscribed) {
      return;
    }
    if (this.host.node) {
      if (!this.metadataEffectCleanup) {
        const node = this.host.node;
        let isFirstRun = true;
        this.metadataEffectCleanup = effect(() => {
          getValue(node.metadata);
          if (isFirstRun) {
            isFirstRun = false;
            return;
          }
          this.host.requestUpdate();
        });
      }
      return;
    }
    if (!this.metadataSubscription && ((_a4 = this.host.context) == null ? void 0 : _a4.componentModel)) {
      this.metadataSubscription = this.host.context.componentModel.onMetadataChanged.subscribe(() => {
        this.host.requestUpdate();
      });
    }
  }
  ensureSurfaceMetadataSubscription() {
    var _a4, _b3, _c;
    if (!this.surfaceMetadataSubscribed) {
      return;
    }
    const surface = ((_b3 = (_a4 = this.host.node) == null ? void 0 : _a4.context) == null ? void 0 : _b3.dataContext.surface) ?? ((_c = this.host.context) == null ? void 0 : _c.dataContext.surface);
    if (!this.surfaceMetadataSubscription && surface) {
      this.surfaceMetadataSubscription = surface.onMetadataChanged.subscribe(() => {
        this.host.requestUpdate();
      });
    }
  }
  /**
   * Unsubscribes from `node.props` or `GenericBinder` updates when the host disconnects.
   */
  hostDisconnected() {
    var _a4, _b3, _c, _d, _e, _f;
    (_a4 = this.nodeEffectCleanup) == null ? void 0 : _a4.call(this);
    this.nodeEffectCleanup = void 0;
    (_b3 = this.metadataEffectCleanup) == null ? void 0 : _b3.call(this);
    this.metadataEffectCleanup = void 0;
    (_c = this.metadataSubscription) == null ? void 0 : _c.unsubscribe();
    this.metadataSubscription = void 0;
    (_d = this.surfaceMetadataSubscription) == null ? void 0 : _d.unsubscribe();
    this.surfaceMetadataSubscription = void 0;
    (_e = this.subscription) == null ? void 0 : _e.unsubscribe();
    this.subscription = void 0;
    (_f = this.componentsSubscription) == null ? void 0 : _f.unsubscribe();
    this.componentsSubscription = void 0;
  }
  /**
   * Unsubscribes host listeners and disposes the underlying GenericBinder, if any.
   */
  dispose() {
    var _a4;
    this.hostDisconnected();
    (_a4 = this.binder) == null ? void 0 : _a4.dispose();
  }
};

// ../node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/development/css-tag.js
var NODE_MODE = false;
var global = globalThis;
var supportsAdoptingStyleSheets = global.ShadowRoot && (global.ShadyCSS === void 0 || global.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype;
var constructionToken = Symbol();
var cssTagCache = /* @__PURE__ */ new WeakMap();
var CSSResult = class {
  constructor(cssText, strings, safeToken) {
    this["_$cssResult$"] = true;
    if (safeToken !== constructionToken) {
      throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    }
    this.cssText = cssText;
    this._strings = strings;
  }
  // This is a getter so that it's lazy. In practice, this means stylesheets
  // are not created until the first element instance is made.
  get styleSheet() {
    let styleSheet = this._styleSheet;
    const strings = this._strings;
    if (supportsAdoptingStyleSheets && styleSheet === void 0) {
      const cacheable = strings !== void 0 && strings.length === 1;
      if (cacheable) {
        styleSheet = cssTagCache.get(strings);
      }
      if (styleSheet === void 0) {
        (this._styleSheet = styleSheet = new CSSStyleSheet()).replaceSync(this.cssText);
        if (cacheable) {
          cssTagCache.set(strings, styleSheet);
        }
      }
    }
    return styleSheet;
  }
  toString() {
    return this.cssText;
  }
};
var textFromCSSResult = (value) => {
  if (value["_$cssResult$"] === true) {
    return value.cssText;
  } else if (typeof value === "number") {
    return value;
  } else {
    throw new Error(`Value passed to 'css' function must be a 'css' function result: ${value}. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`);
  }
};
var unsafeCSS = (value) => new CSSResult(typeof value === "string" ? value : String(value), void 0, constructionToken);
var css = (strings, ...values) => {
  const cssText = strings.length === 1 ? strings[0] : values.reduce((acc, v, idx) => acc + textFromCSSResult(v) + strings[idx + 1], strings[0]);
  return new CSSResult(cssText, strings, constructionToken);
};
var adoptStyles = (renderRoot, styles) => {
  if (supportsAdoptingStyleSheets) {
    renderRoot.adoptedStyleSheets = styles.map((s) => s instanceof CSSStyleSheet ? s : s.styleSheet);
  } else {
    for (const s of styles) {
      const style = document.createElement("style");
      const nonce = global["litNonce"];
      if (nonce !== void 0) {
        style.setAttribute("nonce", nonce);
      }
      style.textContent = s.cssText;
      renderRoot.appendChild(style);
    }
  }
};
var cssResultFromStyleSheet = (sheet) => {
  let cssText = "";
  for (const rule of sheet.cssRules) {
    cssText += rule.cssText;
  }
  return unsafeCSS(cssText);
};
var getCompatibleStyle = supportsAdoptingStyleSheets || NODE_MODE && global.CSSStyleSheet === void 0 ? (s) => s : (s) => s instanceof CSSStyleSheet ? cssResultFromStyleSheet(s) : s;

// ../node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/development/reactive-element.js
var { is, defineProperty, getOwnPropertyDescriptor, getOwnPropertyNames, getOwnPropertySymbols, getPrototypeOf } = Object;
var NODE_MODE2 = false;
var global2 = globalThis;
if (NODE_MODE2) {
  global2.customElements ?? (global2.customElements = customElements);
}
var DEV_MODE = true;
var issueWarning;
var trustedTypes = global2.trustedTypes;
var emptyStringForBooleanAttribute = trustedTypes ? trustedTypes.emptyScript : "";
var polyfillSupport = DEV_MODE ? global2.reactiveElementPolyfillSupportDevMode : global2.reactiveElementPolyfillSupport;
if (DEV_MODE) {
  global2.litIssuedWarnings ?? (global2.litIssuedWarnings = /* @__PURE__ */ new Set());
  issueWarning = (code, warning) => {
    warning += ` See https://lit.dev/msg/${code} for more information.`;
    if (!global2.litIssuedWarnings.has(warning) && !global2.litIssuedWarnings.has(code)) {
      console.warn(warning);
      global2.litIssuedWarnings.add(warning);
    }
  };
  queueMicrotask(() => {
    var _a4;
    issueWarning("dev-mode", `Lit is in dev mode. Not recommended for production!`);
    if (((_a4 = global2.ShadyDOM) == null ? void 0 : _a4.inUse) && polyfillSupport === void 0) {
      issueWarning("polyfill-support-missing", `Shadow DOM is being polyfilled via \`ShadyDOM\` but the \`polyfill-support\` module has not been loaded.`);
    }
  });
}
var debugLogEvent = DEV_MODE ? (event) => {
  const shouldEmit = global2.emitLitDebugLogEvents;
  if (!shouldEmit) {
    return;
  }
  global2.dispatchEvent(new CustomEvent("lit-debug", {
    detail: event
  }));
} : void 0;
var JSCompiler_renameProperty = (prop, _obj) => prop;
var defaultConverter = {
  toAttribute(value, type) {
    switch (type) {
      case Boolean:
        value = value ? emptyStringForBooleanAttribute : null;
        break;
      case Object:
      case Array:
        value = value == null ? value : JSON.stringify(value);
        break;
    }
    return value;
  },
  fromAttribute(value, type) {
    let fromValue = value;
    switch (type) {
      case Boolean:
        fromValue = value !== null;
        break;
      case Number:
        fromValue = value === null ? null : Number(value);
        break;
      case Object:
      case Array:
        try {
          fromValue = JSON.parse(value);
        } catch (e) {
          fromValue = null;
        }
        break;
    }
    return fromValue;
  }
};
var notEqual = (value, old) => !is(value, old);
var defaultPropertyDeclaration = {
  attribute: true,
  type: String,
  converter: defaultConverter,
  reflect: false,
  useDefault: false,
  hasChanged: notEqual
};
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata"));
global2.litPropertyMetadata ?? (global2.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
var ReactiveElement = class extends HTMLElement {
  /**
   * Adds an initializer function to the class that is called during instance
   * construction.
   *
   * This is useful for code that runs against a `ReactiveElement`
   * subclass, such as a decorator, that needs to do work for each
   * instance, such as setting up a `ReactiveController`.
   *
   * ```ts
   * const myDecorator = (target: typeof ReactiveElement, key: string) => {
   *   target.addInitializer((instance: ReactiveElement) => {
   *     // This is run during construction of the element
   *     new MyController(instance);
   *   });
   * }
   * ```
   *
   * Decorating a field will then cause each instance to run an initializer
   * that adds a controller:
   *
   * ```ts
   * class MyElement extends LitElement {
   *   @myDecorator foo;
   * }
   * ```
   *
   * Initializers are stored per-constructor. Adding an initializer to a
   * subclass does not add it to a superclass. Since initializers are run in
   * constructors, initializers will run in order of the class hierarchy,
   * starting with superclasses and progressing to the instance's class.
   *
   * @nocollapse
   */
  static addInitializer(initializer) {
    this.__prepare();
    (this._initializers ?? (this._initializers = [])).push(initializer);
  }
  /**
   * Returns a list of attributes corresponding to the registered properties.
   * @nocollapse
   * @category attributes
   */
  static get observedAttributes() {
    this.finalize();
    return this.__attributeToPropertyMap && [...this.__attributeToPropertyMap.keys()];
  }
  /**
   * Creates a property accessor on the element prototype if one does not exist
   * and stores a {@linkcode PropertyDeclaration} for the property with the
   * given options. The property setter calls the property's `hasChanged`
   * property option or uses a strict identity check to determine whether or not
   * to request an update.
   *
   * This method may be overridden to customize properties; however,
   * when doing so, it's important to call `super.createProperty` to ensure
   * the property is setup correctly. This method calls
   * `getPropertyDescriptor` internally to get a descriptor to install.
   * To customize what properties do when they are get or set, override
   * `getPropertyDescriptor`. To customize the options for a property,
   * implement `createProperty` like this:
   *
   * ```ts
   * static createProperty(name, options) {
   *   options = Object.assign(options, {myOption: true});
   *   super.createProperty(name, options);
   * }
   * ```
   *
   * @nocollapse
   * @category properties
   */
  static createProperty(name, options = defaultPropertyDeclaration) {
    if (options.state) {
      options.attribute = false;
    }
    this.__prepare();
    if (this.prototype.hasOwnProperty(name)) {
      options = Object.create(options);
      options.wrapped = true;
    }
    this.elementProperties.set(name, options);
    if (!options.noAccessor) {
      const key = DEV_MODE ? (
        // Use Symbol.for in dev mode to make it easier to maintain state
        // when doing HMR.
        Symbol.for(`${String(name)} (@property() cache)`)
      ) : Symbol();
      const descriptor = this.getPropertyDescriptor(name, key, options);
      if (descriptor !== void 0) {
        defineProperty(this.prototype, name, descriptor);
      }
    }
  }
  /**
   * Returns a property descriptor to be defined on the given named property.
   * If no descriptor is returned, the property will not become an accessor.
   * For example,
   *
   * ```ts
   * class MyElement extends LitElement {
   *   static getPropertyDescriptor(name, key, options) {
   *     const defaultDescriptor =
   *         super.getPropertyDescriptor(name, key, options);
   *     const setter = defaultDescriptor.set;
   *     return {
   *       get: defaultDescriptor.get,
   *       set(value) {
   *         setter.call(this, value);
   *         // custom action.
   *       },
   *       configurable: true,
   *       enumerable: true
   *     }
   *   }
   * }
   * ```
   *
   * @nocollapse
   * @category properties
   */
  static getPropertyDescriptor(name, key, options) {
    const { get, set } = getOwnPropertyDescriptor(this.prototype, name) ?? {
      get() {
        return this[key];
      },
      set(v) {
        this[key] = v;
      }
    };
    if (DEV_MODE && get == null) {
      if ("value" in (getOwnPropertyDescriptor(this.prototype, name) ?? {})) {
        throw new Error(`Field ${JSON.stringify(String(name))} on ${this.name} was declared as a reactive property but it's actually declared as a value on the prototype. Usually this is due to using @property or @state on a method.`);
      }
      issueWarning("reactive-property-without-getter", `Field ${JSON.stringify(String(name))} on ${this.name} was declared as a reactive property but it does not have a getter. This will be an error in a future version of Lit.`);
    }
    return {
      get,
      set(value) {
        const oldValue = get == null ? void 0 : get.call(this);
        set == null ? void 0 : set.call(this, value);
        this.requestUpdate(name, oldValue, options);
      },
      configurable: true,
      enumerable: true
    };
  }
  /**
   * Returns the property options associated with the given property.
   * These options are defined with a `PropertyDeclaration` via the `properties`
   * object or the `@property` decorator and are registered in
   * `createProperty(...)`.
   *
   * Note, this method should be considered "final" and not overridden. To
   * customize the options for a given property, override
   * {@linkcode createProperty}.
   *
   * @nocollapse
   * @final
   * @category properties
   */
  static getPropertyOptions(name) {
    return this.elementProperties.get(name) ?? defaultPropertyDeclaration;
  }
  /**
   * Initializes static own properties of the class used in bookkeeping
   * for element properties, initializers, etc.
   *
   * Can be called multiple times by code that needs to ensure these
   * properties exist before using them.
   *
   * This method ensures the superclass is finalized so that inherited
   * property metadata can be copied down.
   * @nocollapse
   */
  static __prepare() {
    if (this.hasOwnProperty(JSCompiler_renameProperty("elementProperties", this))) {
      return;
    }
    const superCtor = getPrototypeOf(this);
    superCtor.finalize();
    if (superCtor._initializers !== void 0) {
      this._initializers = [...superCtor._initializers];
    }
    this.elementProperties = new Map(superCtor.elementProperties);
  }
  /**
   * Finishes setting up the class so that it's ready to be registered
   * as a custom element and instantiated.
   *
   * This method is called by the ReactiveElement.observedAttributes getter.
   * If you override the observedAttributes getter, you must either call
   * super.observedAttributes to trigger finalization, or call finalize()
   * yourself.
   *
   * @nocollapse
   */
  static finalize() {
    if (this.hasOwnProperty(JSCompiler_renameProperty("finalized", this))) {
      return;
    }
    this.finalized = true;
    this.__prepare();
    if (this.hasOwnProperty(JSCompiler_renameProperty("properties", this))) {
      const props = this.properties;
      const propKeys = [
        ...getOwnPropertyNames(props),
        ...getOwnPropertySymbols(props)
      ];
      for (const p of propKeys) {
        this.createProperty(p, props[p]);
      }
    }
    const metadata = this[Symbol.metadata];
    if (metadata !== null) {
      const properties = litPropertyMetadata.get(metadata);
      if (properties !== void 0) {
        for (const [p, options] of properties) {
          this.elementProperties.set(p, options);
        }
      }
    }
    this.__attributeToPropertyMap = /* @__PURE__ */ new Map();
    for (const [p, options] of this.elementProperties) {
      const attr = this.__attributeNameForProperty(p, options);
      if (attr !== void 0) {
        this.__attributeToPropertyMap.set(attr, p);
      }
    }
    this.elementStyles = this.finalizeStyles(this.styles);
    if (DEV_MODE) {
      if (this.hasOwnProperty("createProperty")) {
        issueWarning("no-override-create-property", "Overriding ReactiveElement.createProperty() is deprecated. The override will not be called with standard decorators");
      }
      if (this.hasOwnProperty("getPropertyDescriptor")) {
        issueWarning("no-override-get-property-descriptor", "Overriding ReactiveElement.getPropertyDescriptor() is deprecated. The override will not be called with standard decorators");
      }
    }
  }
  /**
   * Takes the styles the user supplied via the `static styles` property and
   * returns the array of styles to apply to the element.
   * Override this method to integrate into a style management system.
   *
   * Styles are deduplicated preserving the _last_ instance in the list. This
   * is a performance optimization to avoid duplicated styles that can occur
   * especially when composing via subclassing. The last item is kept to try
   * to preserve the cascade order with the assumption that it's most important
   * that last added styles override previous styles.
   *
   * @nocollapse
   * @category styles
   */
  static finalizeStyles(styles) {
    const elementStyles = [];
    if (Array.isArray(styles)) {
      const set = new Set(styles.flat(Infinity).reverse());
      for (const s of set) {
        elementStyles.unshift(getCompatibleStyle(s));
      }
    } else if (styles !== void 0) {
      elementStyles.push(getCompatibleStyle(styles));
    }
    return elementStyles;
  }
  /**
   * Returns the property name for the given attribute `name`.
   * @nocollapse
   */
  static __attributeNameForProperty(name, options) {
    const attribute = options.attribute;
    return attribute === false ? void 0 : typeof attribute === "string" ? attribute : typeof name === "string" ? name.toLowerCase() : void 0;
  }
  constructor() {
    super();
    this.__instanceProperties = void 0;
    this.isUpdatePending = false;
    this.hasUpdated = false;
    this.__reflectingProperty = null;
    this.__initialize();
  }
  /**
   * Internal only override point for customizing work done when elements
   * are constructed.
   */
  __initialize() {
    var _a4;
    this.__updatePromise = new Promise((res) => this.enableUpdating = res);
    this._$changedProperties = /* @__PURE__ */ new Map();
    this.__saveInstanceProperties();
    this.requestUpdate();
    (_a4 = this.constructor._initializers) == null ? void 0 : _a4.forEach((i) => i(this));
  }
  /**
   * Registers a `ReactiveController` to participate in the element's reactive
   * update cycle. The element automatically calls into any registered
   * controllers during its lifecycle callbacks.
   *
   * If the element is connected when `addController()` is called, the
   * controller's `hostConnected()` callback will be immediately called.
   * @category controllers
   */
  addController(controller) {
    var _a4;
    (this.__controllers ?? (this.__controllers = /* @__PURE__ */ new Set())).add(controller);
    if (this.renderRoot !== void 0 && this.isConnected) {
      (_a4 = controller.hostConnected) == null ? void 0 : _a4.call(controller);
    }
  }
  /**
   * Removes a `ReactiveController` from the element.
   * @category controllers
   */
  removeController(controller) {
    var _a4;
    (_a4 = this.__controllers) == null ? void 0 : _a4.delete(controller);
  }
  /**
   * Fixes any properties set on the instance before upgrade time.
   * Otherwise these would shadow the accessor and break these properties.
   * The properties are stored in a Map which is played back after the
   * constructor runs.
   */
  __saveInstanceProperties() {
    const instanceProperties = /* @__PURE__ */ new Map();
    const elementProperties = this.constructor.elementProperties;
    for (const p of elementProperties.keys()) {
      if (this.hasOwnProperty(p)) {
        instanceProperties.set(p, this[p]);
        delete this[p];
      }
    }
    if (instanceProperties.size > 0) {
      this.__instanceProperties = instanceProperties;
    }
  }
  /**
   * Returns the node into which the element should render and by default
   * creates and returns an open shadowRoot. Implement to customize where the
   * element's DOM is rendered. For example, to render into the element's
   * childNodes, return `this`.
   *
   * @return Returns a node into which to render.
   * @category rendering
   */
  createRenderRoot() {
    const renderRoot = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    adoptStyles(renderRoot, this.constructor.elementStyles);
    return renderRoot;
  }
  /**
   * On first connection, creates the element's renderRoot, sets up
   * element styling, and enables updating.
   * @category lifecycle
   */
  connectedCallback() {
    var _a4;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot());
    this.enableUpdating(true);
    (_a4 = this.__controllers) == null ? void 0 : _a4.forEach((c) => {
      var _a5;
      return (_a5 = c.hostConnected) == null ? void 0 : _a5.call(c);
    });
  }
  /**
   * Note, this method should be considered final and not overridden. It is
   * overridden on the element instance with a function that triggers the first
   * update.
   * @category updates
   */
  enableUpdating(_requestedUpdate) {
  }
  /**
   * Allows for `super.disconnectedCallback()` in extensions while
   * reserving the possibility of making non-breaking feature additions
   * when disconnecting at some point in the future.
   * @category lifecycle
   */
  disconnectedCallback() {
    var _a4;
    (_a4 = this.__controllers) == null ? void 0 : _a4.forEach((c) => {
      var _a5;
      return (_a5 = c.hostDisconnected) == null ? void 0 : _a5.call(c);
    });
  }
  /**
   * Synchronizes property values when attributes change.
   *
   * Specifically, when an attribute is set, the corresponding property is set.
   * You should rarely need to implement this callback. If this method is
   * overridden, `super.attributeChangedCallback(name, _old, value)` must be
   * called.
   *
   * See [responding to attribute changes](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements#responding_to_attribute_changes)
   * on MDN for more information about the `attributeChangedCallback`.
   * @category attributes
   */
  attributeChangedCallback(name, _old, value) {
    this._$attributeToProperty(name, value);
  }
  __propertyToAttribute(name, value) {
    var _a4;
    const elemProperties = this.constructor.elementProperties;
    const options = elemProperties.get(name);
    const attr = this.constructor.__attributeNameForProperty(name, options);
    if (attr !== void 0 && options.reflect === true) {
      const converter = ((_a4 = options.converter) == null ? void 0 : _a4.toAttribute) !== void 0 ? options.converter : defaultConverter;
      const attrValue = converter.toAttribute(value, options.type);
      if (DEV_MODE && this.constructor.enabledWarnings.includes("migration") && attrValue === void 0) {
        issueWarning("undefined-attribute-value", `The attribute value for the ${name} property is undefined on element ${this.localName}. The attribute will be removed, but in the previous version of \`ReactiveElement\`, the attribute would not have changed.`);
      }
      this.__reflectingProperty = name;
      if (attrValue == null) {
        this.removeAttribute(attr);
      } else {
        this.setAttribute(attr, attrValue);
      }
      this.__reflectingProperty = null;
    }
  }
  /** @internal */
  _$attributeToProperty(name, value) {
    var _a4, _b3;
    const ctor = this.constructor;
    const propName = ctor.__attributeToPropertyMap.get(name);
    if (propName !== void 0 && this.__reflectingProperty !== propName) {
      const options = ctor.getPropertyOptions(propName);
      const converter = typeof options.converter === "function" ? { fromAttribute: options.converter } : ((_a4 = options.converter) == null ? void 0 : _a4.fromAttribute) !== void 0 ? options.converter : defaultConverter;
      this.__reflectingProperty = propName;
      const convertedValue = converter.fromAttribute(value, options.type);
      this[propName] = convertedValue ?? ((_b3 = this.__defaultValues) == null ? void 0 : _b3.get(propName)) ?? // eslint-disable-next-line @typescript-eslint/no-explicit-any
      convertedValue;
      this.__reflectingProperty = null;
    }
  }
  /**
   * Requests an update which is processed asynchronously. This should be called
   * when an element should update based on some state not triggered by setting
   * a reactive property. In this case, pass no arguments. It should also be
   * called when manually implementing a property setter. In this case, pass the
   * property `name` and `oldValue` to ensure that any configured property
   * options are honored.
   *
   * @param name name of requesting property
   * @param oldValue old value of requesting property
   * @param options property options to use instead of the previously
   *     configured options
   * @param useNewValue if true, the newValue argument is used instead of
   *     reading the property value. This is important to use if the reactive
   *     property is a standard private accessor, as opposed to a plain
   *     property, since private members can't be dynamically read by name.
   * @param newValue the new value of the property. This is only used if
   *     `useNewValue` is true.
   * @category updates
   */
  requestUpdate(name, oldValue, options, useNewValue = false, newValue) {
    var _a4;
    if (name !== void 0) {
      if (DEV_MODE && name instanceof Event) {
        issueWarning(``, `The requestUpdate() method was called with an Event as the property name. This is probably a mistake caused by binding this.requestUpdate as an event listener. Instead bind a function that will call it with no arguments: () => this.requestUpdate()`);
      }
      const ctor = this.constructor;
      if (useNewValue === false) {
        newValue = this[name];
      }
      options ?? (options = ctor.getPropertyOptions(name));
      const changed = (options.hasChanged ?? notEqual)(newValue, oldValue) || // When there is no change, check a corner case that can occur when
      // 1. there's a initial value which was not reflected
      // 2. the property is subsequently set to this value.
      // For example, `prop: {useDefault: true, reflect: true}`
      // and el.prop = 'foo'. This should be considered a change if the
      // attribute is not set because we will now reflect the property to the attribute.
      options.useDefault && options.reflect && newValue === ((_a4 = this.__defaultValues) == null ? void 0 : _a4.get(name)) && !this.hasAttribute(ctor.__attributeNameForProperty(name, options));
      if (changed) {
        this._$changeProperty(name, oldValue, options);
      } else {
        return;
      }
    }
    if (this.isUpdatePending === false) {
      this.__updatePromise = this.__enqueueUpdate();
    }
  }
  /**
   * @internal
   */
  _$changeProperty(name, oldValue, { useDefault, reflect, wrapped }, initializeValue) {
    if (useDefault && !(this.__defaultValues ?? (this.__defaultValues = /* @__PURE__ */ new Map())).has(name)) {
      this.__defaultValues.set(name, initializeValue ?? oldValue ?? this[name]);
      if (wrapped !== true || initializeValue !== void 0) {
        return;
      }
    }
    if (!this._$changedProperties.has(name)) {
      if (!this.hasUpdated && !useDefault) {
        oldValue = void 0;
      }
      this._$changedProperties.set(name, oldValue);
    }
    if (reflect === true && this.__reflectingProperty !== name) {
      (this.__reflectingProperties ?? (this.__reflectingProperties = /* @__PURE__ */ new Set())).add(name);
    }
  }
  /**
   * Sets up the element to asynchronously update.
   */
  async __enqueueUpdate() {
    this.isUpdatePending = true;
    try {
      await this.__updatePromise;
    } catch (e) {
      Promise.reject(e);
    }
    const result = this.scheduleUpdate();
    if (result != null) {
      await result;
    }
    return !this.isUpdatePending;
  }
  /**
   * Schedules an element update. You can override this method to change the
   * timing of updates by returning a Promise. The update will await the
   * returned Promise, and you should resolve the Promise to allow the update
   * to proceed. If this method is overridden, `super.scheduleUpdate()`
   * must be called.
   *
   * For instance, to schedule updates to occur just before the next frame:
   *
   * ```ts
   * override protected async scheduleUpdate(): Promise<unknown> {
   *   await new Promise((resolve) => requestAnimationFrame(() => resolve()));
   *   super.scheduleUpdate();
   * }
   * ```
   * @category updates
   */
  scheduleUpdate() {
    const result = this.performUpdate();
    if (DEV_MODE && this.constructor.enabledWarnings.includes("async-perform-update") && typeof (result == null ? void 0 : result.then) === "function") {
      issueWarning("async-perform-update", `Element ${this.localName} returned a Promise from performUpdate(). This behavior is deprecated and will be removed in a future version of ReactiveElement.`);
    }
    return result;
  }
  /**
   * Performs an element update. Note, if an exception is thrown during the
   * update, `firstUpdated` and `updated` will not be called.
   *
   * Call `performUpdate()` to immediately process a pending update. This should
   * generally not be needed, but it can be done in rare cases when you need to
   * update synchronously.
   *
   * @category updates
   */
  performUpdate() {
    var _a4;
    if (!this.isUpdatePending) {
      return;
    }
    debugLogEvent == null ? void 0 : debugLogEvent({ kind: "update" });
    if (!this.hasUpdated) {
      this.renderRoot ?? (this.renderRoot = this.createRenderRoot());
      if (DEV_MODE) {
        const ctor = this.constructor;
        const shadowedProperties = [...ctor.elementProperties.keys()].filter((p) => this.hasOwnProperty(p) && p in getPrototypeOf(this));
        if (shadowedProperties.length) {
          throw new Error(`The following properties on element ${this.localName} will not trigger updates as expected because they are set using class fields: ${shadowedProperties.join(", ")}. Native class fields and some compiled output will overwrite accessors used for detecting changes. See https://lit.dev/msg/class-field-shadowing for more information.`);
        }
      }
      if (this.__instanceProperties) {
        for (const [p, value] of this.__instanceProperties) {
          this[p] = value;
        }
        this.__instanceProperties = void 0;
      }
      const elementProperties = this.constructor.elementProperties;
      if (elementProperties.size > 0) {
        for (const [p, options] of elementProperties) {
          const { wrapped } = options;
          const value = this[p];
          if (wrapped === true && !this._$changedProperties.has(p) && value !== void 0) {
            this._$changeProperty(p, void 0, options, value);
          }
        }
      }
    }
    let shouldUpdate = false;
    const changedProperties = this._$changedProperties;
    try {
      shouldUpdate = this.shouldUpdate(changedProperties);
      if (shouldUpdate) {
        this.willUpdate(changedProperties);
        (_a4 = this.__controllers) == null ? void 0 : _a4.forEach((c) => {
          var _a5;
          return (_a5 = c.hostUpdate) == null ? void 0 : _a5.call(c);
        });
        this.update(changedProperties);
      } else {
        this.__markUpdated();
      }
    } catch (e) {
      shouldUpdate = false;
      this.__markUpdated();
      throw e;
    }
    if (shouldUpdate) {
      this._$didUpdate(changedProperties);
    }
  }
  /**
   * Invoked before `update()` to compute values needed during the update.
   *
   * Implement `willUpdate` to compute property values that depend on other
   * properties and are used in the rest of the update process.
   *
   * ```ts
   * willUpdate(changedProperties) {
   *   // only need to check changed properties for an expensive computation.
   *   if (changedProperties.has('firstName') || changedProperties.has('lastName')) {
   *     this.sha = computeSHA(`${this.firstName} ${this.lastName}`);
   *   }
   * }
   *
   * render() {
   *   return html`SHA: ${this.sha}`;
   * }
   * ```
   *
   * @category updates
   */
  willUpdate(_changedProperties) {
  }
  // Note, this is an override point for polyfill-support.
  // @internal
  _$didUpdate(changedProperties) {
    var _a4;
    (_a4 = this.__controllers) == null ? void 0 : _a4.forEach((c) => {
      var _a5;
      return (_a5 = c.hostUpdated) == null ? void 0 : _a5.call(c);
    });
    if (!this.hasUpdated) {
      this.hasUpdated = true;
      this.firstUpdated(changedProperties);
    }
    this.updated(changedProperties);
    if (DEV_MODE && this.isUpdatePending && this.constructor.enabledWarnings.includes("change-in-update")) {
      issueWarning("change-in-update", `Element ${this.localName} scheduled an update (generally because a property was set) after an update completed, causing a new update to be scheduled. This is inefficient and should be avoided unless the next update can only be scheduled as a side effect of the previous update.`);
    }
  }
  __markUpdated() {
    this._$changedProperties = /* @__PURE__ */ new Map();
    this.isUpdatePending = false;
  }
  /**
   * Returns a Promise that resolves when the element has completed updating.
   * The Promise value is a boolean that is `true` if the element completed the
   * update without triggering another update. The Promise result is `false` if
   * a property was set inside `updated()`. If the Promise is rejected, an
   * exception was thrown during the update.
   *
   * To await additional asynchronous work, override the `getUpdateComplete`
   * method. For example, it is sometimes useful to await a rendered element
   * before fulfilling this Promise. To do this, first await
   * `super.getUpdateComplete()`, then any subsequent state.
   *
   * @return A promise of a boolean that resolves to true if the update completed
   *     without triggering another update.
   * @category updates
   */
  get updateComplete() {
    return this.getUpdateComplete();
  }
  /**
   * Override point for the `updateComplete` promise.
   *
   * It is not safe to override the `updateComplete` getter directly due to a
   * limitation in TypeScript which means it is not possible to call a
   * superclass getter (e.g. `super.updateComplete.then(...)`) when the target
   * language is ES5 (https://github.com/microsoft/TypeScript/issues/338).
   * This method should be overridden instead. For example:
   *
   * ```ts
   * class MyElement extends LitElement {
   *   override async getUpdateComplete() {
   *     const result = await super.getUpdateComplete();
   *     await this._myChild.updateComplete;
   *     return result;
   *   }
   * }
   * ```
   *
   * @return A promise of a boolean that resolves to true if the update completed
   *     without triggering another update.
   * @category updates
   */
  getUpdateComplete() {
    return this.__updatePromise;
  }
  /**
   * Controls whether or not `update()` should be called when the element requests
   * an update. By default, this method always returns `true`, but this can be
   * customized to control when to update.
   *
   * @param _changedProperties Map of changed properties with old values
   * @category updates
   */
  shouldUpdate(_changedProperties) {
    return true;
  }
  /**
   * Updates the element. This method reflects property values to attributes.
   * It can be overridden to render and keep updated element DOM.
   * Setting properties inside this method will *not* trigger
   * another update.
   *
   * @param _changedProperties Map of changed properties with old values
   * @category updates
   */
  update(_changedProperties) {
    this.__reflectingProperties && (this.__reflectingProperties = this.__reflectingProperties.forEach((p) => this.__propertyToAttribute(p, this[p])));
    this.__markUpdated();
  }
  /**
   * Invoked whenever the element is updated. Implement to perform
   * post-updating tasks via DOM APIs, for example, focusing an element.
   *
   * Setting properties inside this method will trigger the element to update
   * again after this update cycle completes.
   *
   * @param _changedProperties Map of changed properties with old values
   * @category updates
   */
  updated(_changedProperties) {
  }
  /**
   * Invoked when the element is first updated. Implement to perform one time
   * work on the element after update.
   *
   * ```ts
   * firstUpdated() {
   *   this.renderRoot.getElementById('my-text-area').focus();
   * }
   * ```
   *
   * Setting properties inside this method will trigger the element to update
   * again after this update cycle completes.
   *
   * @param _changedProperties Map of changed properties with old values
   * @category updates
   */
  firstUpdated(_changedProperties) {
  }
};
ReactiveElement.elementStyles = [];
ReactiveElement.shadowRootOptions = { mode: "open" };
ReactiveElement[JSCompiler_renameProperty("elementProperties", ReactiveElement)] = /* @__PURE__ */ new Map();
ReactiveElement[JSCompiler_renameProperty("finalized", ReactiveElement)] = /* @__PURE__ */ new Map();
polyfillSupport == null ? void 0 : polyfillSupport({ ReactiveElement });
if (DEV_MODE) {
  ReactiveElement.enabledWarnings = [
    "change-in-update",
    "async-perform-update"
  ];
  const ensureOwnWarnings = function(ctor) {
    if (!ctor.hasOwnProperty(JSCompiler_renameProperty("enabledWarnings", ctor))) {
      ctor.enabledWarnings = ctor.enabledWarnings.slice();
    }
  };
  ReactiveElement.enableWarning = function(warning) {
    ensureOwnWarnings(this);
    if (!this.enabledWarnings.includes(warning)) {
      this.enabledWarnings.push(warning);
    }
  };
  ReactiveElement.disableWarning = function(warning) {
    ensureOwnWarnings(this);
    const i = this.enabledWarnings.indexOf(warning);
    if (i >= 0) {
      this.enabledWarnings.splice(i, 1);
    }
  };
}
(global2.reactiveElementVersions ?? (global2.reactiveElementVersions = [])).push("2.1.2");
if (DEV_MODE && global2.reactiveElementVersions.length > 1) {
  queueMicrotask(() => {
    issueWarning("multiple-versions", `Multiple versions of Lit loaded. Loading multiple versions is not recommended.`);
  });
}

// ../node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/development/lit-html.js
var DEV_MODE2 = true;
var ENABLE_EXTRA_SECURITY_HOOKS = true;
var ENABLE_SHADYDOM_NOPATCH = true;
var NODE_MODE3 = false;
var global3 = globalThis;
var debugLogEvent2 = DEV_MODE2 ? (event) => {
  const shouldEmit = global3.emitLitDebugLogEvents;
  if (!shouldEmit) {
    return;
  }
  global3.dispatchEvent(new CustomEvent("lit-debug", {
    detail: event
  }));
} : void 0;
var debugLogRenderId = 0;
var issueWarning2;
if (DEV_MODE2) {
  global3.litIssuedWarnings ?? (global3.litIssuedWarnings = /* @__PURE__ */ new Set());
  issueWarning2 = (code, warning) => {
    warning += code ? ` See https://lit.dev/msg/${code} for more information.` : "";
    if (!global3.litIssuedWarnings.has(warning) && !global3.litIssuedWarnings.has(code)) {
      console.warn(warning);
      global3.litIssuedWarnings.add(warning);
    }
  };
  queueMicrotask(() => {
    issueWarning2("dev-mode", `Lit is in dev mode. Not recommended for production!`);
  });
}
var _a, _b;
var wrap = ENABLE_SHADYDOM_NOPATCH && ((_a = global3.ShadyDOM) == null ? void 0 : _a.inUse) && ((_b = global3.ShadyDOM) == null ? void 0 : _b.noPatch) === true ? global3.ShadyDOM.wrap : (node) => node;
var trustedTypes2 = global3.trustedTypes;
var policy = trustedTypes2 ? trustedTypes2.createPolicy("lit-html", {
  createHTML: (s) => s
}) : void 0;
var identityFunction = (value) => value;
var noopSanitizer = (_node, _name, _type) => identityFunction;
var setSanitizer = (newSanitizer) => {
  if (!ENABLE_EXTRA_SECURITY_HOOKS) {
    return;
  }
  if (sanitizerFactoryInternal !== noopSanitizer) {
    throw new Error(`Attempted to overwrite existing lit-html security policy. setSanitizeDOMValueFactory should be called at most once.`);
  }
  sanitizerFactoryInternal = newSanitizer;
};
var _testOnlyClearSanitizerFactoryDoNotCallOrElse = () => {
  sanitizerFactoryInternal = noopSanitizer;
};
var createSanitizer = (node, name, type) => {
  return sanitizerFactoryInternal(node, name, type);
};
var boundAttributeSuffix = "$lit$";
var marker = `lit$${Math.random().toFixed(9).slice(2)}$`;
var markerMatch = "?" + marker;
var nodeMarker = `<${markerMatch}>`;
var d = NODE_MODE3 && global3.document === void 0 ? {
  createTreeWalker() {
    return {};
  }
} : document;
var createMarker = () => d.createComment("");
var isPrimitive = (value) => value === null || typeof value != "object" && typeof value != "function";
var isArray = Array.isArray;
var isIterable = (value) => isArray(value) || // eslint-disable-next-line @typescript-eslint/no-explicit-any
typeof (value == null ? void 0 : value[Symbol.iterator]) === "function";
var SPACE_CHAR = `[ 	
\f\r]`;
var ATTR_VALUE_CHAR = `[^ 	
\f\r"'\`<>=]`;
var NAME_CHAR = `[^\\s"'>=/]`;
var textEndRegex = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;
var COMMENT_START = 1;
var TAG_NAME = 2;
var DYNAMIC_TAG_NAME = 3;
var commentEndRegex = /-->/g;
var comment2EndRegex = />/g;
var tagEndRegex = new RegExp(`>|${SPACE_CHAR}(?:(${NAME_CHAR}+)(${SPACE_CHAR}*=${SPACE_CHAR}*(?:${ATTR_VALUE_CHAR}|("|')|))|$)`, "g");
var ENTIRE_MATCH = 0;
var ATTRIBUTE_NAME = 1;
var SPACES_AND_EQUALS = 2;
var QUOTE_CHAR = 3;
var singleQuoteAttrEndRegex = /'/g;
var doubleQuoteAttrEndRegex = /"/g;
var rawTextElement = /^(?:script|style|textarea|title)$/i;
var HTML_RESULT = 1;
var SVG_RESULT = 2;
var MATHML_RESULT = 3;
var ATTRIBUTE_PART = 1;
var CHILD_PART = 2;
var PROPERTY_PART = 3;
var BOOLEAN_ATTRIBUTE_PART = 4;
var EVENT_PART = 5;
var ELEMENT_PART = 6;
var COMMENT_PART = 7;
var tag = (type) => (strings, ...values) => {
  if (DEV_MODE2 && strings.some((s) => s === void 0)) {
    console.warn("Some template strings are undefined.\nThis is probably caused by illegal octal escape sequences.");
  }
  if (DEV_MODE2) {
    if (values.some((val) => val == null ? void 0 : val["_$litStatic$"])) {
      issueWarning2("", `Static values 'literal' or 'unsafeStatic' cannot be used as values to non-static templates.
Please use the static 'html' tag function. See https://lit.dev/docs/templates/expressions/#static-expressions`);
    }
  }
  return {
    // This property needs to remain unminified.
    ["_$litType$"]: type,
    strings,
    values
  };
};
var html = tag(HTML_RESULT);
var svg = tag(SVG_RESULT);
var mathml = tag(MATHML_RESULT);
var noChange = Symbol.for("lit-noChange");
var nothing = Symbol.for("lit-nothing");
var templateCache = /* @__PURE__ */ new WeakMap();
var walker = d.createTreeWalker(
  d,
  129
  /* NodeFilter.SHOW_{ELEMENT|COMMENT} */
);
var sanitizerFactoryInternal = noopSanitizer;
function trustFromTemplateString(tsa, stringFromTSA) {
  if (!isArray(tsa) || !tsa.hasOwnProperty("raw")) {
    let message = "invalid template strings array";
    if (DEV_MODE2) {
      message = `
          Internal Error: expected template strings to be an array
          with a 'raw' field. Faking a template strings array by
          calling html or svg like an ordinary function is effectively
          the same as calling unsafeHtml and can lead to major security
          issues, e.g. opening your code up to XSS attacks.
          If you're using the html or svg tagged template functions normally
          and still seeing this error, please file a bug at
          https://github.com/lit/lit/issues/new?template=bug_report.md
          and include information about your build tooling, if any.
        `.trim().replace(/\n */g, "\n");
    }
    throw new Error(message);
  }
  return policy !== void 0 ? policy.createHTML(stringFromTSA) : stringFromTSA;
}
var getTemplateHtml = (strings, type) => {
  const l = strings.length - 1;
  const attrNames = [];
  let html2 = type === SVG_RESULT ? "<svg>" : type === MATHML_RESULT ? "<math>" : "";
  let rawTextEndRegex;
  let regex = textEndRegex;
  for (let i = 0; i < l; i++) {
    const s = strings[i];
    let attrNameEndIndex = -1;
    let attrName;
    let lastIndex = 0;
    let match;
    while (lastIndex < s.length) {
      regex.lastIndex = lastIndex;
      match = regex.exec(s);
      if (match === null) {
        break;
      }
      lastIndex = regex.lastIndex;
      if (regex === textEndRegex) {
        if (match[COMMENT_START] === "!--") {
          regex = commentEndRegex;
        } else if (match[COMMENT_START] !== void 0) {
          regex = comment2EndRegex;
        } else if (match[TAG_NAME] !== void 0) {
          if (rawTextElement.test(match[TAG_NAME])) {
            rawTextEndRegex = new RegExp(`</${match[TAG_NAME]}`, "g");
          }
          regex = tagEndRegex;
        } else if (match[DYNAMIC_TAG_NAME] !== void 0) {
          if (DEV_MODE2) {
            throw new Error("Bindings in tag names are not supported. Please use static templates instead. See https://lit.dev/docs/templates/expressions/#static-expressions");
          }
          regex = tagEndRegex;
        }
      } else if (regex === tagEndRegex) {
        if (match[ENTIRE_MATCH] === ">") {
          regex = rawTextEndRegex ?? textEndRegex;
          attrNameEndIndex = -1;
        } else if (match[ATTRIBUTE_NAME] === void 0) {
          attrNameEndIndex = -2;
        } else {
          attrNameEndIndex = regex.lastIndex - match[SPACES_AND_EQUALS].length;
          attrName = match[ATTRIBUTE_NAME];
          regex = match[QUOTE_CHAR] === void 0 ? tagEndRegex : match[QUOTE_CHAR] === '"' ? doubleQuoteAttrEndRegex : singleQuoteAttrEndRegex;
        }
      } else if (regex === doubleQuoteAttrEndRegex || regex === singleQuoteAttrEndRegex) {
        regex = tagEndRegex;
      } else if (regex === commentEndRegex || regex === comment2EndRegex) {
        regex = textEndRegex;
      } else {
        regex = tagEndRegex;
        rawTextEndRegex = void 0;
      }
    }
    if (DEV_MODE2) {
      console.assert(attrNameEndIndex === -1 || regex === tagEndRegex || regex === singleQuoteAttrEndRegex || regex === doubleQuoteAttrEndRegex, "unexpected parse state B");
    }
    const end = regex === tagEndRegex && strings[i + 1].startsWith("/>") ? " " : "";
    html2 += regex === textEndRegex ? s + nodeMarker : attrNameEndIndex >= 0 ? (attrNames.push(attrName), s.slice(0, attrNameEndIndex) + boundAttributeSuffix + s.slice(attrNameEndIndex)) + marker + end : s + marker + (attrNameEndIndex === -2 ? i : end);
  }
  const htmlResult = html2 + (strings[l] || "<?>") + (type === SVG_RESULT ? "</svg>" : type === MATHML_RESULT ? "</math>" : "");
  return [trustFromTemplateString(strings, htmlResult), attrNames];
};
var Template = class _Template {
  constructor({ strings, ["_$litType$"]: type }, options) {
    this.parts = [];
    let node;
    let nodeIndex = 0;
    let attrNameIndex = 0;
    const partCount = strings.length - 1;
    const parts = this.parts;
    const [html2, attrNames] = getTemplateHtml(strings, type);
    this.el = _Template.createElement(html2, options);
    walker.currentNode = this.el.content;
    if (type === SVG_RESULT || type === MATHML_RESULT) {
      const wrapper = this.el.content.firstChild;
      wrapper.replaceWith(...wrapper.childNodes);
    }
    while ((node = walker.nextNode()) !== null && parts.length < partCount) {
      if (node.nodeType === 1) {
        if (DEV_MODE2) {
          const tag2 = node.localName;
          if (/^(?:textarea|template)$/i.test(tag2) && node.innerHTML.includes(marker)) {
            const m = `Expressions are not supported inside \`${tag2}\` elements. See https://lit.dev/msg/expression-in-${tag2} for more information.`;
            if (tag2 === "template") {
              throw new Error(m);
            } else
              issueWarning2("", m);
          }
        }
        if (node.hasAttributes()) {
          for (const name of node.getAttributeNames()) {
            if (name.endsWith(boundAttributeSuffix)) {
              const realName = attrNames[attrNameIndex++];
              const value = node.getAttribute(name);
              const statics = value.split(marker);
              const m = /([.?@])?(.*)/.exec(realName);
              parts.push({
                type: ATTRIBUTE_PART,
                index: nodeIndex,
                name: m[2],
                strings: statics,
                ctor: m[1] === "." ? PropertyPart : m[1] === "?" ? BooleanAttributePart : m[1] === "@" ? EventPart : AttributePart
              });
              node.removeAttribute(name);
            } else if (name.startsWith(marker)) {
              parts.push({
                type: ELEMENT_PART,
                index: nodeIndex
              });
              node.removeAttribute(name);
            }
          }
        }
        if (rawTextElement.test(node.tagName)) {
          const strings2 = node.textContent.split(marker);
          const lastIndex = strings2.length - 1;
          if (lastIndex > 0) {
            node.textContent = trustedTypes2 ? trustedTypes2.emptyScript : "";
            for (let i = 0; i < lastIndex; i++) {
              node.append(strings2[i], createMarker());
              walker.nextNode();
              parts.push({ type: CHILD_PART, index: ++nodeIndex });
            }
            node.append(strings2[lastIndex], createMarker());
          }
        }
      } else if (node.nodeType === 8) {
        const data = node.data;
        if (data === markerMatch) {
          parts.push({ type: CHILD_PART, index: nodeIndex });
        } else {
          let i = -1;
          while ((i = node.data.indexOf(marker, i + 1)) !== -1) {
            parts.push({ type: COMMENT_PART, index: nodeIndex });
            i += marker.length - 1;
          }
        }
      }
      nodeIndex++;
    }
    if (DEV_MODE2) {
      if (attrNames.length !== attrNameIndex) {
        throw new Error(`Detected duplicate attribute bindings. This occurs if your template has duplicate attributes on an element tag. For example "<input ?disabled=\${true} ?disabled=\${false}>" contains a duplicate "disabled" attribute. The error was detected in the following template: 
\`` + strings.join("${...}") + "`");
      }
    }
    debugLogEvent2 && debugLogEvent2({
      kind: "template prep",
      template: this,
      clonableTemplate: this.el,
      parts: this.parts,
      strings
    });
  }
  // Overridden via `litHtmlPolyfillSupport` to provide platform support.
  /** @nocollapse */
  static createElement(html2, _options) {
    const el = d.createElement("template");
    el.innerHTML = html2;
    return el;
  }
};
function resolveDirective(part, value, parent = part, attributeIndex) {
  var _a4, _b3;
  if (value === noChange) {
    return value;
  }
  let currentDirective = attributeIndex !== void 0 ? (_a4 = parent.__directives) == null ? void 0 : _a4[attributeIndex] : parent.__directive;
  const nextDirectiveConstructor = isPrimitive(value) ? void 0 : (
    // This property needs to remain unminified.
    value["_$litDirective$"]
  );
  if ((currentDirective == null ? void 0 : currentDirective.constructor) !== nextDirectiveConstructor) {
    (_b3 = currentDirective == null ? void 0 : currentDirective["_$notifyDirectiveConnectionChanged"]) == null ? void 0 : _b3.call(currentDirective, false);
    if (nextDirectiveConstructor === void 0) {
      currentDirective = void 0;
    } else {
      currentDirective = new nextDirectiveConstructor(part);
      currentDirective._$initialize(part, parent, attributeIndex);
    }
    if (attributeIndex !== void 0) {
      (parent.__directives ?? (parent.__directives = []))[attributeIndex] = currentDirective;
    } else {
      parent.__directive = currentDirective;
    }
  }
  if (currentDirective !== void 0) {
    value = resolveDirective(part, currentDirective._$resolve(part, value.values), currentDirective, attributeIndex);
  }
  return value;
}
var TemplateInstance = class {
  constructor(template, parent) {
    this._$parts = [];
    this._$disconnectableChildren = void 0;
    this._$template = template;
    this._$parent = parent;
  }
  // Called by ChildPart parentNode getter
  get parentNode() {
    return this._$parent.parentNode;
  }
  // See comment in Disconnectable interface for why this is a getter
  get _$isConnected() {
    return this._$parent._$isConnected;
  }
  // This method is separate from the constructor because we need to return a
  // DocumentFragment and we don't want to hold onto it with an instance field.
  _clone(options) {
    const { el: { content }, parts } = this._$template;
    const fragment = ((options == null ? void 0 : options.creationScope) ?? d).importNode(content, true);
    walker.currentNode = fragment;
    let node = walker.nextNode();
    let nodeIndex = 0;
    let partIndex = 0;
    let templatePart = parts[0];
    while (templatePart !== void 0) {
      if (nodeIndex === templatePart.index) {
        let part;
        if (templatePart.type === CHILD_PART) {
          part = new ChildPart(node, node.nextSibling, this, options);
        } else if (templatePart.type === ATTRIBUTE_PART) {
          part = new templatePart.ctor(node, templatePart.name, templatePart.strings, this, options);
        } else if (templatePart.type === ELEMENT_PART) {
          part = new ElementPart(node, this, options);
        }
        this._$parts.push(part);
        templatePart = parts[++partIndex];
      }
      if (nodeIndex !== (templatePart == null ? void 0 : templatePart.index)) {
        node = walker.nextNode();
        nodeIndex++;
      }
    }
    walker.currentNode = d;
    return fragment;
  }
  _update(values) {
    let i = 0;
    for (const part of this._$parts) {
      if (part !== void 0) {
        debugLogEvent2 && debugLogEvent2({
          kind: "set part",
          part,
          value: values[i],
          valueIndex: i,
          values,
          templateInstance: this
        });
        if (part.strings !== void 0) {
          part._$setValue(values, part, i);
          i += part.strings.length - 2;
        } else {
          part._$setValue(values[i]);
        }
      }
      i++;
    }
  }
};
var ChildPart = class _ChildPart {
  // See comment in Disconnectable interface for why this is a getter
  get _$isConnected() {
    var _a4;
    return ((_a4 = this._$parent) == null ? void 0 : _a4._$isConnected) ?? this.__isConnected;
  }
  constructor(startNode, endNode, parent, options) {
    this.type = CHILD_PART;
    this._$committedValue = nothing;
    this._$disconnectableChildren = void 0;
    this._$startNode = startNode;
    this._$endNode = endNode;
    this._$parent = parent;
    this.options = options;
    this.__isConnected = (options == null ? void 0 : options.isConnected) ?? true;
    if (ENABLE_EXTRA_SECURITY_HOOKS) {
      this._textSanitizer = void 0;
    }
  }
  /**
   * The parent node into which the part renders its content.
   *
   * A ChildPart's content consists of a range of adjacent child nodes of
   * `.parentNode`, possibly bordered by 'marker nodes' (`.startNode` and
   * `.endNode`).
   *
   * - If both `.startNode` and `.endNode` are non-null, then the part's content
   * consists of all siblings between `.startNode` and `.endNode`, exclusively.
   *
   * - If `.startNode` is non-null but `.endNode` is null, then the part's
   * content consists of all siblings following `.startNode`, up to and
   * including the last child of `.parentNode`. If `.endNode` is non-null, then
   * `.startNode` will always be non-null.
   *
   * - If both `.endNode` and `.startNode` are null, then the part's content
   * consists of all child nodes of `.parentNode`.
   */
  get parentNode() {
    let parentNode = wrap(this._$startNode).parentNode;
    const parent = this._$parent;
    if (parent !== void 0 && (parentNode == null ? void 0 : parentNode.nodeType) === 11) {
      parentNode = parent.parentNode;
    }
    return parentNode;
  }
  /**
   * The part's leading marker node, if any. See `.parentNode` for more
   * information.
   */
  get startNode() {
    return this._$startNode;
  }
  /**
   * The part's trailing marker node, if any. See `.parentNode` for more
   * information.
   */
  get endNode() {
    return this._$endNode;
  }
  _$setValue(value, directiveParent = this) {
    var _a4;
    if (DEV_MODE2 && this.parentNode === null) {
      throw new Error(`This \`ChildPart\` has no \`parentNode\` and therefore cannot accept a value. This likely means the element containing the part was manipulated in an unsupported way outside of Lit's control such that the part's marker nodes were ejected from DOM. For example, setting the element's \`innerHTML\` or \`textContent\` can do this.`);
    }
    value = resolveDirective(this, value, directiveParent);
    if (isPrimitive(value)) {
      if (value === nothing || value == null || value === "") {
        if (this._$committedValue !== nothing) {
          debugLogEvent2 && debugLogEvent2({
            kind: "commit nothing to child",
            start: this._$startNode,
            end: this._$endNode,
            parent: this._$parent,
            options: this.options
          });
          this._$clear();
        }
        this._$committedValue = nothing;
      } else if (value !== this._$committedValue && value !== noChange) {
        this._commitText(value);
      }
    } else if (value["_$litType$"] !== void 0) {
      this._commitTemplateResult(value);
    } else if (value.nodeType !== void 0) {
      if (DEV_MODE2 && ((_a4 = this.options) == null ? void 0 : _a4.host) === value) {
        this._commitText(`[probable mistake: rendered a template's host in itself (commonly caused by writing \${this} in a template]`);
        console.warn(`Attempted to render the template host`, value, `inside itself. This is almost always a mistake, and in dev mode `, `we render some warning text. In production however, we'll `, `render it, which will usually result in an error, and sometimes `, `in the element disappearing from the DOM.`);
        return;
      }
      this._commitNode(value);
    } else if (isIterable(value)) {
      this._commitIterable(value);
    } else {
      this._commitText(value);
    }
  }
  _insert(node) {
    return wrap(wrap(this._$startNode).parentNode).insertBefore(node, this._$endNode);
  }
  _commitNode(value) {
    var _a4;
    if (this._$committedValue !== value) {
      this._$clear();
      if (ENABLE_EXTRA_SECURITY_HOOKS && sanitizerFactoryInternal !== noopSanitizer) {
        const parentNodeName = (_a4 = this._$startNode.parentNode) == null ? void 0 : _a4.nodeName;
        if (parentNodeName === "STYLE" || parentNodeName === "SCRIPT") {
          let message = "Forbidden";
          if (DEV_MODE2) {
            if (parentNodeName === "STYLE") {
              message = `Lit does not support binding inside style nodes. This is a security risk, as style injection attacks can exfiltrate data and spoof UIs. Consider instead using css\`...\` literals to compose styles, and do dynamic styling with css custom properties, ::parts, <slot>s, and by mutating the DOM rather than stylesheets.`;
            } else {
              message = `Lit does not support binding inside script nodes. This is a security risk, as it could allow arbitrary code execution.`;
            }
          }
          throw new Error(message);
        }
      }
      debugLogEvent2 && debugLogEvent2({
        kind: "commit node",
        start: this._$startNode,
        parent: this._$parent,
        value,
        options: this.options
      });
      this._$committedValue = this._insert(value);
    }
  }
  _commitText(value) {
    if (this._$committedValue !== nothing && isPrimitive(this._$committedValue)) {
      const node = wrap(this._$startNode).nextSibling;
      if (ENABLE_EXTRA_SECURITY_HOOKS) {
        if (this._textSanitizer === void 0) {
          this._textSanitizer = createSanitizer(node, "data", "property");
        }
        value = this._textSanitizer(value);
      }
      debugLogEvent2 && debugLogEvent2({
        kind: "commit text",
        node,
        value,
        options: this.options
      });
      node.data = value;
    } else {
      if (ENABLE_EXTRA_SECURITY_HOOKS) {
        const textNode = d.createTextNode("");
        this._commitNode(textNode);
        if (this._textSanitizer === void 0) {
          this._textSanitizer = createSanitizer(textNode, "data", "property");
        }
        value = this._textSanitizer(value);
        debugLogEvent2 && debugLogEvent2({
          kind: "commit text",
          node: textNode,
          value,
          options: this.options
        });
        textNode.data = value;
      } else {
        this._commitNode(d.createTextNode(value));
        debugLogEvent2 && debugLogEvent2({
          kind: "commit text",
          node: wrap(this._$startNode).nextSibling,
          value,
          options: this.options
        });
      }
    }
    this._$committedValue = value;
  }
  _commitTemplateResult(result) {
    var _a4;
    const { values, ["_$litType$"]: type } = result;
    const template = typeof type === "number" ? this._$getTemplate(result) : (type.el === void 0 && (type.el = Template.createElement(trustFromTemplateString(type.h, type.h[0]), this.options)), type);
    if (((_a4 = this._$committedValue) == null ? void 0 : _a4._$template) === template) {
      debugLogEvent2 && debugLogEvent2({
        kind: "template updating",
        template,
        instance: this._$committedValue,
        parts: this._$committedValue._$parts,
        options: this.options,
        values
      });
      this._$committedValue._update(values);
    } else {
      const instance = new TemplateInstance(template, this);
      const fragment = instance._clone(this.options);
      debugLogEvent2 && debugLogEvent2({
        kind: "template instantiated",
        template,
        instance,
        parts: instance._$parts,
        options: this.options,
        fragment,
        values
      });
      instance._update(values);
      debugLogEvent2 && debugLogEvent2({
        kind: "template instantiated and updated",
        template,
        instance,
        parts: instance._$parts,
        options: this.options,
        fragment,
        values
      });
      this._commitNode(fragment);
      this._$committedValue = instance;
    }
  }
  // Overridden via `litHtmlPolyfillSupport` to provide platform support.
  /** @internal */
  _$getTemplate(result) {
    let template = templateCache.get(result.strings);
    if (template === void 0) {
      templateCache.set(result.strings, template = new Template(result));
    }
    return template;
  }
  _commitIterable(value) {
    if (!isArray(this._$committedValue)) {
      this._$committedValue = [];
      this._$clear();
    }
    const itemParts = this._$committedValue;
    let partIndex = 0;
    let itemPart;
    for (const item of value) {
      if (partIndex === itemParts.length) {
        itemParts.push(itemPart = new _ChildPart(this._insert(createMarker()), this._insert(createMarker()), this, this.options));
      } else {
        itemPart = itemParts[partIndex];
      }
      itemPart._$setValue(item);
      partIndex++;
    }
    if (partIndex < itemParts.length) {
      this._$clear(itemPart && wrap(itemPart._$endNode).nextSibling, partIndex);
      itemParts.length = partIndex;
    }
  }
  /**
   * Removes the nodes contained within this Part from the DOM.
   *
   * @param start Start node to clear from, for clearing a subset of the part's
   *     DOM (used when truncating iterables)
   * @param from  When `start` is specified, the index within the iterable from
   *     which ChildParts are being removed, used for disconnecting directives
   *     in those Parts.
   *
   * @internal
   */
  _$clear(start = wrap(this._$startNode).nextSibling, from) {
    var _a4;
    (_a4 = this._$notifyConnectionChanged) == null ? void 0 : _a4.call(this, false, true, from);
    while (start !== this._$endNode) {
      const n = wrap(start).nextSibling;
      wrap(start).remove();
      start = n;
    }
  }
  /**
   * Implementation of RootPart's `isConnected`. Note that this method
   * should only be called on `RootPart`s (the `ChildPart` returned from a
   * top-level `render()` call). It has no effect on non-root ChildParts.
   * @param isConnected Whether to set
   * @internal
   */
  setConnected(isConnected) {
    var _a4;
    if (this._$parent === void 0) {
      this.__isConnected = isConnected;
      (_a4 = this._$notifyConnectionChanged) == null ? void 0 : _a4.call(this, isConnected);
    } else if (DEV_MODE2) {
      throw new Error("part.setConnected() may only be called on a RootPart returned from render().");
    }
  }
};
var AttributePart = class {
  get tagName() {
    return this.element.tagName;
  }
  // See comment in Disconnectable interface for why this is a getter
  get _$isConnected() {
    return this._$parent._$isConnected;
  }
  constructor(element, name, strings, parent, options) {
    this.type = ATTRIBUTE_PART;
    this._$committedValue = nothing;
    this._$disconnectableChildren = void 0;
    this.element = element;
    this.name = name;
    this._$parent = parent;
    this.options = options;
    if (strings.length > 2 || strings[0] !== "" || strings[1] !== "") {
      this._$committedValue = new Array(strings.length - 1).fill(new String());
      this.strings = strings;
    } else {
      this._$committedValue = nothing;
    }
    if (ENABLE_EXTRA_SECURITY_HOOKS) {
      this._sanitizer = void 0;
    }
  }
  /**
   * Sets the value of this part by resolving the value from possibly multiple
   * values and static strings and committing it to the DOM.
   * If this part is single-valued, `this._strings` will be undefined, and the
   * method will be called with a single value argument. If this part is
   * multi-value, `this._strings` will be defined, and the method is called
   * with the value array of the part's owning TemplateInstance, and an offset
   * into the value array from which the values should be read.
   * This method is overloaded this way to eliminate short-lived array slices
   * of the template instance values, and allow a fast-path for single-valued
   * parts.
   *
   * @param value The part value, or an array of values for multi-valued parts
   * @param valueIndex the index to start reading values from. `undefined` for
   *   single-valued parts
   * @param noCommit causes the part to not commit its value to the DOM. Used
   *   in hydration to prime attribute parts with their first-rendered value,
   *   but not set the attribute, and in SSR to no-op the DOM operation and
   *   capture the value for serialization.
   *
   * @internal
   */
  _$setValue(value, directiveParent = this, valueIndex, noCommit) {
    const strings = this.strings;
    let change = false;
    if (strings === void 0) {
      value = resolveDirective(this, value, directiveParent, 0);
      change = !isPrimitive(value) || value !== this._$committedValue && value !== noChange;
      if (change) {
        this._$committedValue = value;
      }
    } else {
      const values = value;
      value = strings[0];
      let i, v;
      for (i = 0; i < strings.length - 1; i++) {
        v = resolveDirective(this, values[valueIndex + i], directiveParent, i);
        if (v === noChange) {
          v = this._$committedValue[i];
        }
        change || (change = !isPrimitive(v) || v !== this._$committedValue[i]);
        if (v === nothing) {
          value = nothing;
        } else if (value !== nothing) {
          value += (v ?? "") + strings[i + 1];
        }
        this._$committedValue[i] = v;
      }
    }
    if (change && !noCommit) {
      this._commitValue(value);
    }
  }
  /** @internal */
  _commitValue(value) {
    if (value === nothing) {
      wrap(this.element).removeAttribute(this.name);
    } else {
      if (ENABLE_EXTRA_SECURITY_HOOKS) {
        if (this._sanitizer === void 0) {
          this._sanitizer = sanitizerFactoryInternal(this.element, this.name, "attribute");
        }
        value = this._sanitizer(value ?? "");
      }
      debugLogEvent2 && debugLogEvent2({
        kind: "commit attribute",
        element: this.element,
        name: this.name,
        value,
        options: this.options
      });
      wrap(this.element).setAttribute(this.name, value ?? "");
    }
  }
};
var PropertyPart = class extends AttributePart {
  constructor() {
    super(...arguments);
    this.type = PROPERTY_PART;
  }
  /** @internal */
  _commitValue(value) {
    if (ENABLE_EXTRA_SECURITY_HOOKS) {
      if (this._sanitizer === void 0) {
        this._sanitizer = sanitizerFactoryInternal(this.element, this.name, "property");
      }
      value = this._sanitizer(value);
    }
    debugLogEvent2 && debugLogEvent2({
      kind: "commit property",
      element: this.element,
      name: this.name,
      value,
      options: this.options
    });
    this.element[this.name] = value === nothing ? void 0 : value;
  }
};
var BooleanAttributePart = class extends AttributePart {
  constructor() {
    super(...arguments);
    this.type = BOOLEAN_ATTRIBUTE_PART;
  }
  /** @internal */
  _commitValue(value) {
    debugLogEvent2 && debugLogEvent2({
      kind: "commit boolean attribute",
      element: this.element,
      name: this.name,
      value: !!(value && value !== nothing),
      options: this.options
    });
    wrap(this.element).toggleAttribute(this.name, !!value && value !== nothing);
  }
};
var EventPart = class extends AttributePart {
  constructor(element, name, strings, parent, options) {
    super(element, name, strings, parent, options);
    this.type = EVENT_PART;
    if (DEV_MODE2 && this.strings !== void 0) {
      throw new Error(`A \`<${element.localName}>\` has a \`@${name}=...\` listener with invalid content. Event listeners in templates must have exactly one expression and no surrounding text.`);
    }
  }
  // EventPart does not use the base _$setValue/_resolveValue implementation
  // since the dirty checking is more complex
  /** @internal */
  _$setValue(newListener, directiveParent = this) {
    newListener = resolveDirective(this, newListener, directiveParent, 0) ?? nothing;
    if (newListener === noChange) {
      return;
    }
    const oldListener = this._$committedValue;
    const shouldRemoveListener = newListener === nothing && oldListener !== nothing || newListener.capture !== oldListener.capture || newListener.once !== oldListener.once || newListener.passive !== oldListener.passive;
    const shouldAddListener = newListener !== nothing && (oldListener === nothing || shouldRemoveListener);
    debugLogEvent2 && debugLogEvent2({
      kind: "commit event listener",
      element: this.element,
      name: this.name,
      value: newListener,
      options: this.options,
      removeListener: shouldRemoveListener,
      addListener: shouldAddListener,
      oldListener
    });
    if (shouldRemoveListener) {
      this.element.removeEventListener(this.name, this, oldListener);
    }
    if (shouldAddListener) {
      this.element.addEventListener(this.name, this, newListener);
    }
    this._$committedValue = newListener;
  }
  handleEvent(event) {
    var _a4;
    if (typeof this._$committedValue === "function") {
      this._$committedValue.call(((_a4 = this.options) == null ? void 0 : _a4.host) ?? this.element, event);
    } else {
      this._$committedValue.handleEvent(event);
    }
  }
};
var ElementPart = class {
  constructor(element, parent, options) {
    this.element = element;
    this.type = ELEMENT_PART;
    this._$disconnectableChildren = void 0;
    this._$parent = parent;
    this.options = options;
  }
  // See comment in Disconnectable interface for why this is a getter
  get _$isConnected() {
    return this._$parent._$isConnected;
  }
  _$setValue(value) {
    debugLogEvent2 && debugLogEvent2({
      kind: "commit to element binding",
      element: this.element,
      value,
      options: this.options
    });
    resolveDirective(this, value);
  }
};
var _$LH = {
  // Used in lit-ssr
  _boundAttributeSuffix: boundAttributeSuffix,
  _marker: marker,
  _markerMatch: markerMatch,
  _HTML_RESULT: HTML_RESULT,
  _getTemplateHtml: getTemplateHtml,
  // Used in tests and private-ssr-support
  _TemplateInstance: TemplateInstance,
  _isIterable: isIterable,
  _resolveDirective: resolveDirective,
  _ChildPart: ChildPart,
  _AttributePart: AttributePart,
  _BooleanAttributePart: BooleanAttributePart,
  _EventPart: EventPart,
  _PropertyPart: PropertyPart,
  _ElementPart: ElementPart
};
var polyfillSupport2 = DEV_MODE2 ? global3.litHtmlPolyfillSupportDevMode : global3.litHtmlPolyfillSupport;
polyfillSupport2 == null ? void 0 : polyfillSupport2(Template, ChildPart);
(global3.litHtmlVersions ?? (global3.litHtmlVersions = [])).push("3.3.3");
if (DEV_MODE2 && global3.litHtmlVersions.length > 1) {
  queueMicrotask(() => {
    issueWarning2("multiple-versions", `Multiple versions of Lit loaded. Loading multiple versions is not recommended.`);
  });
}
var render = (value, container, options) => {
  if (DEV_MODE2 && container == null) {
    throw new TypeError(`The container to render into may not be ${container}`);
  }
  const renderId = DEV_MODE2 ? debugLogRenderId++ : 0;
  const partOwnerNode = (options == null ? void 0 : options.renderBefore) ?? container;
  let part = partOwnerNode["_$litPart$"];
  debugLogEvent2 && debugLogEvent2({
    kind: "begin render",
    id: renderId,
    value,
    container,
    options,
    part
  });
  if (part === void 0) {
    const endNode = (options == null ? void 0 : options.renderBefore) ?? null;
    partOwnerNode["_$litPart$"] = part = new ChildPart(container.insertBefore(createMarker(), endNode), endNode, void 0, options ?? {});
  }
  part._$setValue(value);
  debugLogEvent2 && debugLogEvent2({
    kind: "end render",
    id: renderId,
    value,
    container,
    options,
    part
  });
  return part;
};
if (ENABLE_EXTRA_SECURITY_HOOKS) {
  render.setSanitizer = setSanitizer;
  render.createSanitizer = createSanitizer;
  if (DEV_MODE2) {
    render._testOnlyClearSanitizerFactoryDoNotCallOrElse = _testOnlyClearSanitizerFactoryDoNotCallOrElse;
  }
}

// ../node_modules/.pnpm/lit-element@4.2.2/node_modules/lit-element/development/lit-element.js
var JSCompiler_renameProperty2 = (prop, _obj) => prop;
var DEV_MODE3 = true;
var global4 = globalThis;
var issueWarning3;
if (DEV_MODE3) {
  global4.litIssuedWarnings ?? (global4.litIssuedWarnings = /* @__PURE__ */ new Set());
  issueWarning3 = (code, warning) => {
    warning += ` See https://lit.dev/msg/${code} for more information.`;
    if (!global4.litIssuedWarnings.has(warning) && !global4.litIssuedWarnings.has(code)) {
      console.warn(warning);
      global4.litIssuedWarnings.add(warning);
    }
  };
}
var LitElement = class extends ReactiveElement {
  constructor() {
    super(...arguments);
    this.renderOptions = { host: this };
    this.__childPart = void 0;
  }
  /**
   * @category rendering
   */
  createRenderRoot() {
    var _a4;
    const renderRoot = super.createRenderRoot();
    (_a4 = this.renderOptions).renderBefore ?? (_a4.renderBefore = renderRoot.firstChild);
    return renderRoot;
  }
  /**
   * Updates the element. This method reflects property values to attributes
   * and calls `render` to render DOM via lit-html. Setting properties inside
   * this method will *not* trigger another update.
   * @param changedProperties Map of changed properties with old values
   * @category updates
   */
  update(changedProperties) {
    const value = this.render();
    if (!this.hasUpdated) {
      this.renderOptions.isConnected = this.isConnected;
    }
    super.update(changedProperties);
    this.__childPart = render(value, this.renderRoot, this.renderOptions);
  }
  /**
   * Invoked when the component is added to the document's DOM.
   *
   * In `connectedCallback()` you should setup tasks that should only occur when
   * the element is connected to the document. The most common of these is
   * adding event listeners to nodes external to the element, like a keydown
   * event handler added to the window.
   *
   * ```ts
   * connectedCallback() {
   *   super.connectedCallback();
   *   addEventListener('keydown', this._handleKeydown);
   * }
   * ```
   *
   * Typically, anything done in `connectedCallback()` should be undone when the
   * element is disconnected, in `disconnectedCallback()`.
   *
   * @category lifecycle
   */
  connectedCallback() {
    var _a4;
    super.connectedCallback();
    (_a4 = this.__childPart) == null ? void 0 : _a4.setConnected(true);
  }
  /**
   * Invoked when the component is removed from the document's DOM.
   *
   * This callback is the main signal to the element that it may no longer be
   * used. `disconnectedCallback()` should ensure that nothing is holding a
   * reference to the element (such as event listeners added to nodes external
   * to the element), so that it is free to be garbage collected.
   *
   * ```ts
   * disconnectedCallback() {
   *   super.disconnectedCallback();
   *   window.removeEventListener('keydown', this._handleKeydown);
   * }
   * ```
   *
   * An element may be re-connected after being disconnected.
   *
   * @category lifecycle
   */
  disconnectedCallback() {
    var _a4;
    super.disconnectedCallback();
    (_a4 = this.__childPart) == null ? void 0 : _a4.setConnected(false);
  }
  /**
   * Invoked on each update to perform rendering tasks. This method may return
   * any value renderable by lit-html's `ChildPart` - typically a
   * `TemplateResult`. Setting properties inside this method will *not* trigger
   * the element to update.
   * @category rendering
   */
  render() {
    return noChange;
  }
};
LitElement["_$litElement$"] = true;
LitElement[JSCompiler_renameProperty2("finalized", LitElement)] = true;
var _a2;
(_a2 = global4.litElementHydrateSupport) == null ? void 0 : _a2.call(global4, { LitElement });
var polyfillSupport3 = DEV_MODE3 ? global4.litElementPolyfillSupportDevMode : global4.litElementPolyfillSupport;
polyfillSupport3 == null ? void 0 : polyfillSupport3({ LitElement });
(global4.litElementVersions ?? (global4.litElementVersions = [])).push("4.2.2");
if (DEV_MODE3 && global4.litElementVersions.length > 1) {
  queueMicrotask(() => {
    issueWarning3("multiple-versions", `Multiple versions of Lit loaded. Loading multiple versions is not recommended.`);
  });
}

// ../node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/development/decorators/property.js
var DEV_MODE4 = true;
var issueWarning4;
if (DEV_MODE4) {
  globalThis.litIssuedWarnings ?? (globalThis.litIssuedWarnings = /* @__PURE__ */ new Set());
  issueWarning4 = (code, warning) => {
    warning += ` See https://lit.dev/msg/${code} for more information.`;
    if (!globalThis.litIssuedWarnings.has(warning) && !globalThis.litIssuedWarnings.has(code)) {
      console.warn(warning);
      globalThis.litIssuedWarnings.add(warning);
    }
  };
}
var legacyProperty = (options, proto, name) => {
  const hasOwnProperty = proto.hasOwnProperty(name);
  proto.constructor.createProperty(name, options);
  return hasOwnProperty ? Object.getOwnPropertyDescriptor(proto, name) : void 0;
};
var defaultPropertyDeclaration2 = {
  attribute: true,
  type: String,
  converter: defaultConverter,
  reflect: false,
  hasChanged: notEqual
};
var standardProperty = (options = defaultPropertyDeclaration2, target, context) => {
  const { kind, metadata } = context;
  if (DEV_MODE4 && metadata == null) {
    issueWarning4("missing-class-metadata", `The class ${target} is missing decorator metadata. This could mean that you're using a compiler that supports decorators but doesn't support decorator metadata, such as TypeScript 5.1. Please update your compiler.`);
  }
  let properties = globalThis.litPropertyMetadata.get(metadata);
  if (properties === void 0) {
    globalThis.litPropertyMetadata.set(metadata, properties = /* @__PURE__ */ new Map());
  }
  if (kind === "setter") {
    options = Object.create(options);
    options.wrapped = true;
  }
  properties.set(context.name, options);
  if (kind === "accessor") {
    const { name } = context;
    return {
      set(v) {
        const oldValue = target.get.call(this);
        target.set.call(this, v);
        this.requestUpdate(name, oldValue, options, true, v);
      },
      init(v) {
        if (v !== void 0) {
          this._$changeProperty(name, void 0, options, v);
        }
        return v;
      }
    };
  } else if (kind === "setter") {
    const { name } = context;
    return function(value) {
      const oldValue = this[name];
      target.call(this, value);
      this.requestUpdate(name, oldValue, options, true, value);
    };
  }
  throw new Error(`Unsupported decorator location: ${kind}`);
};
function property(options) {
  return (protoOrTarget, nameOrContext) => {
    return typeof nameOrContext === "object" ? standardProperty(options, protoOrTarget, nameOrContext) : legacyProperty(options, protoOrTarget, nameOrContext);
  };
}

// ../node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/development/decorators/state.js
function state(options) {
  return property({
    ...options,
    // Add both `state` and `attribute` because we found a third party
    // controller that is keying off of PropertyOptions.state to determine
    // whether a field is a private internal property or not.
    state: true,
    attribute: false
  });
}

// ../node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/development/decorators/query.js
var DEV_MODE5 = true;
var issueWarning5;
if (DEV_MODE5) {
  globalThis.litIssuedWarnings ?? (globalThis.litIssuedWarnings = /* @__PURE__ */ new Set());
  issueWarning5 = (code, warning) => {
    warning += code ? ` See https://lit.dev/msg/${code} for more information.` : "";
    if (!globalThis.litIssuedWarnings.has(warning) && !globalThis.litIssuedWarnings.has(code)) {
      console.warn(warning);
      globalThis.litIssuedWarnings.add(warning);
    }
  };
}

// ../node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/development/directive.js
var PartType = {
  ATTRIBUTE: 1,
  CHILD: 2,
  PROPERTY: 3,
  BOOLEAN_ATTRIBUTE: 4,
  EVENT: 5,
  ELEMENT: 6
};
var directive = (c) => (...values) => ({
  // This property needs to remain unminified.
  ["_$litDirective$"]: c,
  values
});
var Directive = class {
  constructor(_partInfo) {
  }
  // See comment in Disconnectable interface for why this is a getter
  get _$isConnected() {
    return this._$parent._$isConnected;
  }
  /** @internal */
  _$initialize(part, parent, attributeIndex) {
    this.__part = part;
    this._$parent = parent;
    this.__attributeIndex = attributeIndex;
  }
  /** @internal */
  _$resolve(part, props) {
    return this.update(part, props);
  }
  update(_part, props) {
    return this.render(...props);
  }
};

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/render-a2ui-node.js
var A2uiElementDirective = class extends Directive {
  render(tagName, context, node) {
    if (!this.element || this.tagName !== tagName) {
      this.tagName = tagName;
      this.element = document.createElement(tagName);
    }
    this.element.node = node;
    if (!node && context !== void 0) {
      this.element.context = context;
    }
    const element = this.element;
    queueMicrotask(() => dispatchA2uiElementConnected(element));
    return this.element;
  }
};
var a2uiElement = directive(A2uiElementDirective);
function renderA2uiNode(source, catalog) {
  if (isComponentNode(source)) {
    return renderNode(source);
  }
  const type = source.componentModel.type;
  const implementation = catalog == null ? void 0 : catalog.components.get(type);
  if (!implementation || !implementation.tagName) {
    console.warn(`Component implementation not found or missing tagName for type: ${type}`);
    return nothing;
  }
  if (isWebComponentImplementation(implementation) && typeof customElements !== "undefined" && !customElements.get(implementation.tagName)) {
    registerUniversalElement(implementation);
  }
  return a2uiElement(implementation.tagName, source);
}
function canRenderA2uiNode(node) {
  var _a4;
  return !node.isPlaceholder && !node.disposed && !!node.context && !!((_a4 = node.impl) == null ? void 0 : _a4.tagName);
}
function renderNode(node) {
  if (!canRenderA2uiNode(node)) {
    if (!node.isPlaceholder && !node.disposed && node.context) {
      console.warn(`Component implementation not found or missing tagName for type: ${node.type}`);
    }
    return nothing;
  }
  const implementation = node.impl;
  if (isWebComponentImplementation(implementation)) {
    registerUniversalElement(implementation);
  }
  return a2uiElement(implementation.tagName, void 0, node);
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/a2ui-lit-element.js
var __decorate = function(decorators, target, key, desc2) {
  var c = arguments.length, r = c < 3 ? target : desc2 === null ? desc2 = Object.getOwnPropertyDescriptor(target, key) : desc2, d2;
  if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc2);
  else for (var i = decorators.length - 1; i >= 0; i--) if (d2 = decorators[i]) r = (c < 3 ? d2(r) : c > 3 ? d2(target, key, r) : d2(target, key)) || r;
  return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var lightDomStyleCache = /* @__PURE__ */ new WeakMap();
var A2uiLitElement = class extends LitElement {
  constructor() {
    super(...arguments);
    this._hostAccessibility = new HostAccessibility(this);
  }
  /**
   * Document-unique ID prefix for associating internal labels, controls, and error messages.
   *
   * Reads `ComponentNode.id` when rendered through a `NodeResolver`; an element mounted
   * with only a `ComponentContext` draws one lazily from the same ID sequence.
   */
  get domId() {
    var _a4;
    return ((_a4 = this.node) == null ? void 0 : _a4.id) ?? (this.fallbackDomId ?? (this.fallbackDomId = nextNodeId()));
  }
  /**
   * Returns the inner semantic element that should receive `accessibility.label`,
   * `accessibility.description`, and validation error attributes (`aria-invalid` and
   * `aria-describedby`), or `null` when no inner control targets those attributes.
   *
   * When this method returns `null` and an accessibility `label` or `description` is
   * present, `applyAccessibilityAttributes` falls back to setting `role="group"` on the
   * host element (unless an explicit `role` attribute is already set) along with
   * `aria-label` and `aria-description`.
   */
  accessibilityTarget() {
    return null;
  }
  /**
   * Renders the validation error messages block (`#${this.domId}-error`) when the
   * component fails one or more validation checks, or `nothing` when valid.
   *
   * @param props Optional resolved checkable props; defaults to `this.controller?.props`.
   */
  renderValidationErrors(props) {
    var _a4;
    const resolvedProps = props ?? ((_a4 = this.controller) == null ? void 0 : _a4.props);
    if (hasValidationErrors(resolvedProps)) {
      return html`
        <div id="${this.domId}-error" class="a2ui-validation-errors">
          ${resolvedProps.validationErrors.map((msg) => html`<div class="a2ui-error-message">${msg}</div>`)}
        </div>
      `;
    }
    return nothing;
  }
  /**
   * Applies host-level and target-level accessibility and validation attributes after render.
   *
   * Sets `aria-live`, `aria-hidden`, and `inert` on the host element. When
   * `accessibilityTarget()` returns an element, applies `aria-label`, `aria-description`,
   * `aria-invalid`, and `aria-describedby` (merging `#${this.domId}-error` when the error
   * element is rendered) onto that element while preserving component-authored attributes.
   * When `accessibilityTarget()` returns `null` and a `label` or `description` is present,
   * sets `role="group"` on the host (preserving any existing `role` attribute) together
   * with `aria-label` and `aria-description`.
   */
  applyAccessibilityAttributes(accessibility, checkable) {
    const errorId = `${this.domId}-error`;
    const errors = this.renderRoot.querySelector(`[id=${JSON.stringify(errorId)}]`);
    this._hostAccessibility.apply({
      accessibility,
      isValid: checkable == null ? void 0 : checkable.isValid,
      validationErrors: checkable == null ? void 0 : checkable.validationErrors
    }, this.accessibilityTarget(), errors, errorId);
  }
  /**
   * The reactive controller instance managing property bindings and state subscriptions.
   */
  get controller() {
    return this._controller;
  }
  /**
   * The component's current metadata envelope, lazily subscribing on first read.
   */
  get metadata() {
    var _a4;
    return (_a4 = this._controller) == null ? void 0 : _a4.metadata;
  }
  /**
   * The component's current `extensions` map, lazily subscribing on first read.
   */
  get extensions() {
    var _a4;
    return (_a4 = this._controller) == null ? void 0 : _a4.extensions;
  }
  /**
   * The containing surface's metadata envelope, lazily subscribing on first read.
   */
  get surfaceMetadata() {
    var _a4;
    return (_a4 = this._controller) == null ? void 0 : _a4.surfaceMetadata;
  }
  /**
   * The containing surface's `extensions` map, lazily subscribing on first read.
   */
  get surfaceExtensions() {
    var _a4;
    return (_a4 = this._controller) == null ? void 0 : _a4.surfaceExtensions;
  }
  /**
   * Renders into Light DOM by default. Subclasses that require Shadow DOM can override
   * this method (for example `return this.attachShadow({mode: 'open'})`).
   */
  createRenderRoot() {
    return this;
  }
  /**
   * Adopts and scopes component CSS rules into the containing document or host shadow root.
   *
   * Because `A2uiLitElement` renders into Light DOM by default (`createRenderRoot()`
   * returning `this`), it has no shadow root of its own, so this method locates the nearest
   * enclosing `Document` or `ShadowRoot` and adopts the stylesheet once per root, scoping
   * `:host` and descendant selectors to the element's `tagName`.
   *
   * Does nothing when a subclass opts into Shadow DOM (for example by overriding
   * `createRenderRoot()` to return `this.attachShadow({mode: 'open'})`), because Lit already
   * adopts `static styles` into that `ShadowRoot`.
   */
  adoptLightDomStyles() {
    if (typeof document === "undefined")
      return;
    if (this.renderRoot !== this)
      return;
    const root = this.getRootNode();
    const constructor = this.constructor;
    const styles = constructor.styles;
    if (!styles)
      return;
    const tagName = this.tagName.toLowerCase();
    let cacheEntry = lightDomStyleCache.get(constructor);
    if (!cacheEntry) {
      const styleList = Array.isArray(styles) ? styles : [styles];
      const rawCss = styleList.map((s) => s && typeof s === "object" && "cssText" in s ? String(s.cssText) : String(s)).join("\n");
      const baseCss = rawCss.replace(/:where\(:host\)/g, `:where(${tagName})`).replace(/:host\(([^)]+)\)/g, `${tagName}$1`).replace(/:host/g, tagName);
      let processedCss = baseCss;
      let processedSheet;
      try {
        const sheet = new CSSStyleSheet();
        sheet.replaceSync(baseCss);
        const scopeRule = (rule) => {
          if (typeof CSSStyleRule !== "undefined" && rule instanceof CSSStyleRule) {
            const scopedSelectors = rule.selectorText.split(",").map((sel) => {
              sel = sel.trim();
              if (sel === tagName || sel.startsWith(tagName + " ") || sel.startsWith(tagName + ".") || sel.startsWith(tagName + ":") || sel.startsWith(tagName + "[") || sel.startsWith(`:where(${tagName}`) || sel.startsWith(`:is(${tagName}`)) {
                return sel;
              }
              return `${tagName} ${sel}`;
            }).join(", ");
            return `${scopedSelectors} { ${rule.style.cssText} }`;
          } else if (typeof CSSMediaRule !== "undefined" && rule instanceof CSSMediaRule) {
            const inner = Array.from(rule.cssRules).map(scopeRule).join("\n");
            return `@media ${rule.conditionText} {
${inner}
}`;
          }
          return rule.cssText;
        };
        processedCss = Array.from(sheet.cssRules).map(scopeRule).join("\n");
        const scopedSheet = new CSSStyleSheet();
        scopedSheet.replaceSync(processedCss);
        processedSheet = scopedSheet;
      } catch {
      }
      cacheEntry = {
        processedSheet,
        processedCss,
        processedStyle: css([processedCss]),
        adoptedRoots: /* @__PURE__ */ new WeakSet()
      };
      lightDomStyleCache.set(constructor, cacheEntry);
    }
    const target = typeof ShadowRoot !== "undefined" && root instanceof ShadowRoot ? root : typeof document !== "undefined" ? document : void 0;
    if (target && !cacheEntry.adoptedRoots.has(target)) {
      cacheEntry.adoptedRoots.add(target);
      if (cacheEntry.processedSheet && target.adoptedStyleSheets) {
        target.adoptedStyleSheets = [
          ...target.adoptedStyleSheets,
          cacheEntry.processedSheet
        ];
      }
    }
  }
  /**
   * Lifecycle hook invoked when the element is connected to the DOM.
   * Scopes and adopts component styles into the document or host shadow root.
   */
  connectedCallback() {
    super.connectedCallback();
    this.adoptLightDomStyles();
    dispatchA2uiElementConnected(this);
  }
  /**
   * Instantiates the controller for this element's specific bound API.
   *
   * Uses the instance `api` property when a subclass defines it. Otherwise it
   * uses the API of the catalog entry the component was rendered from (see
   * `findCatalogApi`). Subclasses can override this method if custom
   * controller initialization is required.
   *
   * @return A new instance of `A2uiController` matching the component API.
   */
  createController() {
    const activeApi = this.api ?? this.findCatalogApi();
    if (!activeApi) {
      throw new Error(`[A2uiLitElement] Either define 'protected readonly api = ...' on ${this.constructor.name} or override 'createController()'.`);
    }
    return new A2uiController(this, activeApi);
  }
  /**
   * Finds the API of the catalog entry this element was rendered from.
   *
   * Version-agnostic elements, such as the basic catalog's, leave `api` unset:
   * one element class is registered in the catalogs of several protocol
   * versions, and the props schema has to match the catalog the component
   * came from. That entry is the resolved node's implementation, or the
   * component's entry in its own catalog.
   */
  findCatalogApi() {
    var _a4, _b3;
    if ((_a4 = this.node) == null ? void 0 : _a4.impl) {
      return this.node.impl;
    }
    const componentModel = (_b3 = this.context) == null ? void 0 : _b3.componentModel;
    if (!componentModel)
      return void 0;
    const catalog = componentModel.catalog;
    return catalog.components.get(componentModel.type);
  }
  /**
   * Helper method to render a child A2UI node.
   * Abstracts away the need to manually create a ComponentContext.
   *
   * @param childRef The reference to the child component to render. Either a string ID
   *                 or a reference object containing `{id, basePath}`.
   * @param customPath An explicit data model path to bind the child to. If provided,
   *                   this overrides any path defined in the `childRef` object. If omitted,
   *                   falls back to the `childRef`'s `basePath`, or the current component's path.
   *
   * @return A Lit template result containing the rendered child component, or `nothing` if the reference is empty.
   */
  renderNode(childRef, customPath) {
    const child = this.resolveChild(childRef, customPath);
    if (!child)
      return nothing;
    if ("node" in child)
      return renderA2uiNode(child.node);
    const childContext = new ComponentContext(child.surface, child.componentId, child.path);
    const childCatalog = childContext.componentModel.catalog;
    return renderA2uiNode(childContext, childCatalog);
  }
  /**
   * Whether the child `renderNode(childRef, customPath)` would render has resolved: its
   * component has arrived and its type has an implementation. An unresolved child (pending,
   * unknown type or cyclic) renders nothing.
   *
   * Containers that give each child a slot of their own (an `<li>`, an item `div`) use this to
   * leave unresolved children out entirely, wrapper included, so they take no marker or gap.
   * It shares `renderNode`'s lookup, so the two always agree.
   */
  isChildResolved(childRef, customPath) {
    var _a4;
    const child = this.resolveChild(childRef, customPath);
    if (!child)
      return false;
    if ("node" in child)
      return canRenderA2uiNode(child.node);
    const model = child.surface.componentsModel.get(child.componentId);
    const catalog = model == null ? void 0 : model.catalog;
    return !!model && !!((_a4 = catalog == null ? void 0 : catalog.components.get(model.type)) == null ? void 0 : _a4.tagName);
  }
  /**
   * Finds what `renderNode` renders for a child reference: the child's `ComponentNode` when the
   * node tree has one, otherwise the surface, component id and data path to build a context
   * from. Returns `undefined` when there is nothing to render.
   */
  resolveChild(childRef, customPath) {
    var _a4, _b3, _c;
    if (!childRef || !((_a4 = this.context) == null ? void 0 : _a4.dataContext))
      return void 0;
    const { surface, path: parentPath } = this.context.dataContext;
    if (!surface) {
      return void 0;
    }
    const surfaceContainsComponent = !!((_b3 = surface.componentsModel) == null ? void 0 : _b3.get(this.context.componentModel.id));
    if (!surfaceContainsComponent) {
      return void 0;
    }
    if (isComponentNode(childRef) && !customPath) {
      return { node: childRef };
    }
    let componentId2;
    let path = customPath;
    if (typeof childRef === "object") {
      componentId2 = childRef.id || childRef.componentId;
      path = path ?? childRef.basePath ?? childRef.path;
    } else {
      componentId2 = childRef;
    }
    if (!componentId2 || !((_c = surface.componentsModel) == null ? void 0 : _c.get(componentId2))) {
      return void 0;
    }
    path = path ?? parentPath;
    if (this.node) {
      const childNode = findChildNode(this.node, componentId2, path);
      if (childNode) {
        return { node: childNode };
      }
    }
    return { surface, componentId: componentId2, path };
  }
  /**
   * Reacts to changes in the component's properties.
   *
   * Specifically, when the `node` or `context` property changes or is initialized,
   * this method cleans up any existing controller and invokes `createController()`
   * to bind to the new node or context.
   *
   * @param changedProperties Map of changed properties with their previous values.
   */
  willUpdate(changedProperties) {
    var _a4;
    super.willUpdate(changedProperties);
    const nodeChanged = changedProperties.has("node") && this.node !== this._controllerNode;
    let contextChanged = changedProperties.has("context");
    if (changedProperties.has("node") && ((_a4 = this.node) == null ? void 0 : _a4.context) && this.node.context !== this.context) {
      this.context = this.node.context;
      contextChanged = true;
    }
    if ((contextChanged || nodeChanged) && this.context) {
      if (this._controller && !nodeChanged && bindsSameComponent(this._controllerContext, this.context)) {
        this._controllerContext = this.context;
        return;
      }
      if (this._controller) {
        this.removeController(this._controller);
        this._controller.dispose();
      }
      this._controller = this.createController();
      this._controllerContext = this.context;
      this._controllerNode = this.node;
    }
  }
  update(changedProperties) {
    if (!this._controller) {
      return;
    }
    super.update(changedProperties);
  }
  updated(changedProperties) {
    var _a4;
    super.updated(changedProperties);
    dispatchA2uiElementConnected(this);
    const props = (_a4 = this.controller) == null ? void 0 : _a4.props;
    const atLeastV10 = isNodeAtLeastV10(this.node, this.context);
    this.applyAccessibilityAttributes(resolveAccessibilityProps(props, atLeastV10), props);
  }
};
__decorate([
  property({ type: Object })
], A2uiLitElement.prototype, "context", void 0);
__decorate([
  property({ type: Object })
], A2uiLitElement.prototype, "node", void 0);
function bindsSameComponent(a, b) {
  if (a === b)
    return true;
  if (!(a == null ? void 0 : a.componentModel) || !(b == null ? void 0 : b.componentModel) || !a.dataContext || !b.dataContext) {
    return false;
  }
  return a.componentModel === b.componentModel && a.surfaceComponents === b.surfaceComponents && a.theme === b.theme && a.dataContext.surface === b.dataContext.surface && a.dataContext.dataModel === b.dataContext.dataModel && a.dataContext.path === b.dataContext.path && a.dataContext.explicitIndex === b.dataContext.explicitIndex && a.dataContext.parent === b.dataContext.parent;
}
function findChildNode(parent, componentId2, dataPath) {
  const visit = (value) => {
    if (isComponentNode(value)) {
      return value.componentId === componentId2 && value.dataPath === dataPath ? value : void 0;
    }
    if (value instanceof ResolvedBinding) {
      return visit(value.value);
    }
    if (Array.isArray(value)) {
      for (const item of value) {
        const found = visit(item);
        if (found)
          return found;
      }
      return void 0;
    }
    if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype) {
      for (const item of Object.values(value)) {
        const found = visit(item);
        if (found)
          return found;
      }
    }
    return void 0;
  };
  return visit(peekValue(parent.props));
}

// ../node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/development/directive-helpers.js
var { _ChildPart: ChildPart2 } = _$LH;
var ENABLE_SHADYDOM_NOPATCH2 = true;
var _a3, _b2;
var wrap2 = ENABLE_SHADYDOM_NOPATCH2 && ((_a3 = window.ShadyDOM) == null ? void 0 : _a3.inUse) && ((_b2 = window.ShadyDOM) == null ? void 0 : _b2.noPatch) === true ? window.ShadyDOM.wrap : (node) => node;
var isSingleExpression = (part) => part.strings === void 0;
var createMarker2 = () => document.createComment("");
var insertPart = (containerPart, refPart, part) => {
  var _a4;
  const container = wrap2(containerPart._$startNode).parentNode;
  const refNode = refPart === void 0 ? containerPart._$endNode : refPart._$startNode;
  if (part === void 0) {
    const startNode = wrap2(container).insertBefore(createMarker2(), refNode);
    const endNode = wrap2(container).insertBefore(createMarker2(), refNode);
    part = new ChildPart2(startNode, endNode, containerPart, containerPart.options);
  } else {
    const endNode = wrap2(part._$endNode).nextSibling;
    const oldParent = part._$parent;
    const parentChanged = oldParent !== containerPart;
    if (parentChanged) {
      (_a4 = part._$reparentDisconnectables) == null ? void 0 : _a4.call(part, containerPart);
      part._$parent = containerPart;
      let newConnectionState;
      if (part._$notifyConnectionChanged !== void 0 && (newConnectionState = containerPart._$isConnected) !== oldParent._$isConnected) {
        part._$notifyConnectionChanged(newConnectionState);
      }
    }
    if (endNode !== refNode || parentChanged) {
      let start = part._$startNode;
      while (start !== endNode) {
        const n = wrap2(start).nextSibling;
        wrap2(container).insertBefore(start, refNode);
        start = n;
      }
    }
  }
  return part;
};
var setChildPartValue = (part, value, directiveParent = part) => {
  part._$setValue(value, directiveParent);
  return part;
};
var RESET_VALUE = {};
var setCommittedValue = (part, value = RESET_VALUE) => part._$committedValue = value;
var getCommittedValue = (part) => part._$committedValue;
var removePart = (part) => {
  part._$clear();
  part._$startNode.remove();
};

// ../node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/development/async-directive.js
var DEV_MODE6 = true;
var notifyChildrenConnectedChanged = (parent, isConnected) => {
  var _a4;
  const children = parent._$disconnectableChildren;
  if (children === void 0) {
    return false;
  }
  for (const obj of children) {
    (_a4 = obj["_$notifyDirectiveConnectionChanged"]) == null ? void 0 : _a4.call(obj, isConnected, false);
    notifyChildrenConnectedChanged(obj, isConnected);
  }
  return true;
};
var removeDisconnectableFromParent = (obj) => {
  let parent, children;
  do {
    if ((parent = obj._$parent) === void 0) {
      break;
    }
    children = parent._$disconnectableChildren;
    children.delete(obj);
    obj = parent;
  } while ((children == null ? void 0 : children.size) === 0);
};
var addDisconnectableToParent = (obj) => {
  for (let parent; parent = obj._$parent; obj = parent) {
    let children = parent._$disconnectableChildren;
    if (children === void 0) {
      parent._$disconnectableChildren = children = /* @__PURE__ */ new Set();
    } else if (children.has(obj)) {
      break;
    }
    children.add(obj);
    installDisconnectAPI(parent);
  }
};
function reparentDisconnectables(newParent) {
  if (this._$disconnectableChildren !== void 0) {
    removeDisconnectableFromParent(this);
    this._$parent = newParent;
    addDisconnectableToParent(this);
  } else {
    this._$parent = newParent;
  }
}
function notifyChildPartConnectedChanged(isConnected, isClearingValue = false, fromPartIndex = 0) {
  const value = this._$committedValue;
  const children = this._$disconnectableChildren;
  if (children === void 0 || children.size === 0) {
    return;
  }
  if (isClearingValue) {
    if (Array.isArray(value)) {
      for (let i = fromPartIndex; i < value.length; i++) {
        notifyChildrenConnectedChanged(value[i], false);
        removeDisconnectableFromParent(value[i]);
      }
    } else if (value != null) {
      notifyChildrenConnectedChanged(value, false);
      removeDisconnectableFromParent(value);
    }
  } else {
    notifyChildrenConnectedChanged(this, isConnected);
  }
}
var installDisconnectAPI = (obj) => {
  if (obj.type == PartType.CHILD) {
    obj._$notifyConnectionChanged ?? (obj._$notifyConnectionChanged = notifyChildPartConnectedChanged);
    obj._$reparentDisconnectables ?? (obj._$reparentDisconnectables = reparentDisconnectables);
  }
};
var AsyncDirective = class extends Directive {
  constructor() {
    super(...arguments);
    this._$disconnectableChildren = void 0;
  }
  /**
   * Initialize the part with internal fields
   * @param part
   * @param parent
   * @param attributeIndex
   */
  _$initialize(part, parent, attributeIndex) {
    super._$initialize(part, parent, attributeIndex);
    addDisconnectableToParent(this);
    this.isConnected = part._$isConnected;
  }
  // This property needs to remain unminified.
  /**
   * Called from the core code when a directive is going away from a part (in
   * which case `shouldRemoveFromParent` should be true), and from the
   * `setChildrenConnected` helper function when recursively changing the
   * connection state of a tree (in which case `shouldRemoveFromParent` should
   * be false).
   *
   * @param isConnected
   * @param isClearingDirective - True when the directive itself is being
   *     removed; false when the tree is being disconnected
   * @internal
   */
  ["_$notifyDirectiveConnectionChanged"](isConnected, isClearingDirective = true) {
    var _a4, _b3;
    if (isConnected !== this.isConnected) {
      this.isConnected = isConnected;
      if (isConnected) {
        (_a4 = this.reconnected) == null ? void 0 : _a4.call(this);
      } else {
        (_b3 = this.disconnected) == null ? void 0 : _b3.call(this);
      }
    }
    if (isClearingDirective) {
      notifyChildrenConnectedChanged(this, isConnected);
      removeDisconnectableFromParent(this);
    }
  }
  /**
   * Sets the value of the directive's Part outside the normal `update`/`render`
   * lifecycle of a directive.
   *
   * This method should not be called synchronously from a directive's `update`
   * or `render`.
   *
   * @param directive The directive to update
   * @param value The value to set
   */
  setValue(value) {
    if (isSingleExpression(this.__part)) {
      this.__part._$setValue(value, this);
    } else {
      if (DEV_MODE6 && this.__attributeIndex === void 0) {
        throw new Error(`Expected this.__attributeIndex to be a number`);
      }
      const newValues = [...this.__part._$committedValue];
      newValues[this.__attributeIndex] = value;
      this.__part._$setValue(newValues, this, 0);
    }
  }
  /**
   * User callbacks for implementing logic to release any resources/subscriptions
   * that may have been retained by this directive. Since directives may also be
   * re-connected, `reconnected` should also be implemented to restore the
   * working state of the directive prior to the next render.
   */
  disconnected() {
  }
  reconnected() {
  }
};

// ../node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/development/directives/unsafe-html.js
var HTML_RESULT2 = 1;
var UnsafeHTMLDirective = class extends Directive {
  constructor(partInfo) {
    super(partInfo);
    this._value = nothing;
    if (partInfo.type !== PartType.CHILD) {
      throw new Error(`${this.constructor.directiveName}() can only be used in child bindings`);
    }
  }
  render(value) {
    if (value === nothing || value == null) {
      this._templateResult = void 0;
      return this._value = value;
    }
    if (value === noChange) {
      return value;
    }
    if (typeof value != "string") {
      throw new Error(`${this.constructor.directiveName}() called with a non-string value`);
    }
    if (value === this._value) {
      return this._templateResult;
    }
    this._value = value;
    const strings = [value];
    strings.raw = strings;
    return this._templateResult = {
      // Cast to a known set of integers that satisfy ResultType so that we
      // don't have to export ResultType and possibly encourage this pattern.
      // This property needs to remain unminified.
      ["_$litType$"]: this.constructor.resultType,
      strings,
      values: []
    };
  }
};
UnsafeHTMLDirective.directiveName = "unsafeHTML";
UnsafeHTMLDirective.resultType = HTML_RESULT2;
var unsafeHTML = directive(UnsafeHTMLDirective);

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/basic_catalog/directives/markdown.js
var MarkdownDirective = class _MarkdownDirective extends AsyncDirective {
  constructor() {
    super(...arguments);
    this.renderToken = 0;
    this.lastValue = null;
    this.lastRenderer = void 0;
    this.lastTagClassMap = null;
  }
  /** @internal For testing purposes only */
  static resetWarningForTesting() {
    _MarkdownDirective.defaultMarkdownWarningLogged = false;
  }
  update(_part, [value, markdownRenderer, markdownOptions]) {
    const effectiveRenderer = markdownRenderer ?? getMarkdownRenderer();
    const jsonTagClassMap = JSON.stringify(markdownOptions == null ? void 0 : markdownOptions.tagClassMap);
    if (this.lastValue === value && this.lastRenderer === effectiveRenderer && jsonTagClassMap === this.lastTagClassMap) {
      return noChange;
    }
    this.lastValue = value;
    this.lastRenderer = effectiveRenderer;
    this.lastTagClassMap = jsonTagClassMap;
    return this.render(value, effectiveRenderer, markdownOptions);
  }
  render(value, markdownRenderer, markdownOptions) {
    const effectiveRenderer = markdownRenderer ?? getMarkdownRenderer();
    if (effectiveRenderer) {
      const token = ++this.renderToken;
      try {
        Promise.resolve(effectiveRenderer(value, markdownOptions)).then((renderedStr) => {
          if (this.isConnected && token === this.renderToken) {
            this.setValue(unsafeHTML(renderedStr));
          }
        }).catch((err) => {
          console.error("[MarkdownDirective] Error rendering markdown:", err);
        });
      } catch (err) {
        console.error("[MarkdownDirective] Synchronous error rendering markdown:", err);
      }
      return html`<span class="no-markdown-renderer">${value}</span>`;
    }
    if (!_MarkdownDirective.defaultMarkdownWarningLogged) {
      console.warn("[MarkdownDirective]", "can't render markdown because no markdown renderer is configured.\n", "Use `@a2ui/markdown-it`, or your own markdown renderer.");
      _MarkdownDirective.defaultMarkdownWarningLogged = true;
    }
    return html`<span class="no-markdown-renderer">${value}</span>`;
  }
};
MarkdownDirective.defaultMarkdownWarningLogged = false;
var markdown = directive(MarkdownDirective);

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/basic_catalog/styles/default.js
var DEFAULT_CSS = `
  :where(:root) {
    color-scheme: light dark;
  }

  :where(.a2ui-dark) {
    color-scheme: dark;
  }

  :where(.a2ui-light) {
    color-scheme: light;
  }

  :where(:root), :where(.a2ui-dark), :where(.a2ui-light) {
    --a2ui-color-background: light-dark(#eee, #111);
    --a2ui-color-on-background: light-dark(#333, #eee);

    --a2ui-color-surface: light-dark(
      color-mix(in oklab, var(--a2ui-color-background) 85%, white),
      color-mix(in oklab, var(--a2ui-color-background) 95%, white)
    );
    --a2ui-color-on-surface: light-dark(#333, #eee);

    --a2ui-color-primary: #17e;
    --a2ui-color-primary-light: ${computeColorVariant("light", { colorVar: "--a2ui-color-primary" })};
    --a2ui-color-primary-dark: ${computeColorVariant("dark", { colorVar: "--a2ui-color-primary" })};
    --a2ui-color-primary-hover: ${computeColorVariant("hover", { darkVar: "--a2ui-color-primary-dark", lightVar: "--a2ui-color-primary-light" })};
    --a2ui-color-on-primary: #fff;

    --a2ui-color-secondary: light-dark(#ddd, #333);
    --a2ui-color-secondary-light: ${computeColorVariant("light", { colorVar: "--a2ui-color-secondary" })};
    --a2ui-color-secondary-dark: ${computeColorVariant("dark", { colorVar: "--a2ui-color-secondary", percentage: 95 })};
    --a2ui-color-secondary-hover: ${computeColorVariant("hover", { darkVar: "--a2ui-color-secondary-dark", lightVar: "--a2ui-color-secondary-light" })};
    --a2ui-color-on-secondary: light-dark(#333, #eee);

    --a2ui-border-radius: 0.25rem;
    --a2ui-color-border: light-dark(#ccc, #444);
    --a2ui-border-width: 1px;
    --a2ui-border: 1px solid var(--a2ui-color-border, #ccc);

    --a2ui-font-family-title: inherit;
    --a2ui-font-family-monospace: monospace;
    --a2ui-color-input: light-dark(#fff, #2a2a2a);
    --a2ui-color-on-input: light-dark(#333, #eee);

    --a2ui-grid-base: 0.5rem;
    --a2ui-spacing-xs: calc(var(--a2ui-spacing-s) / 2);
    --a2ui-spacing-s: calc(var(--a2ui-spacing-m) / 2);
    --a2ui-spacing-m: var(--a2ui-grid-base);
    --a2ui-spacing-l: calc(var(--a2ui-spacing-m) * 2);
    --a2ui-spacing-xl: calc(var(--a2ui-spacing-l) * 2);

    --a2ui-font-size: 1rem;
    --a2ui-font-scale: 1.2;
    --a2ui-font-size-xs: calc(var(--a2ui-font-size-s) / var(--a2ui-font-scale));
    --a2ui-font-size-s: calc(var(--a2ui-font-size-m) / var(--a2ui-font-scale));
    --a2ui-font-size-m: var(--a2ui-font-size);
    --a2ui-font-size-l: calc(var(--a2ui-font-size-m) * var(--a2ui-font-scale));
    --a2ui-font-size-xl: calc(var(--a2ui-font-size-l) * var(--a2ui-font-scale));
    --a2ui-font-size-2xl: calc(var(--a2ui-font-size-xl) * var(--a2ui-font-scale));

    --a2ui-line-height-headings: 1.2;
    --a2ui-line-height-body: 1.5;
  }
`;
var defaultStyleSheet;
function getDefaultStyleSheet() {
  if (!defaultStyleSheet) {
    defaultStyleSheet = new CSSStyleSheet();
    defaultStyleSheet.replaceSync(DEFAULT_CSS);
  }
  return defaultStyleSheet;
}
function injectBasicCatalogStyles(targetRoot) {
  if (typeof document === "undefined")
    return;
  const sheet = getDefaultStyleSheet();
  const docSheets = typeof document !== "undefined" ? document.adoptedStyleSheets : null;
  if (docSheets && typeof docSheets.includes === "function" && !docSheets.includes(sheet)) {
    try {
      document.adoptedStyleSheets = [...docSheets, sheet];
    } catch {
    }
  }
  if (targetRoot && targetRoot !== document) {
    const targetSheets = targetRoot.adoptedStyleSheets;
    if (targetSheets && typeof targetSheets.includes === "function" && !targetSheets.includes(sheet)) {
      try {
        targetRoot.adoptedStyleSheets = [...targetSheets, sheet];
      } catch {
      }
    }
  }
}
function computeColorVariant(type, options) {
  switch (type) {
    case "light": {
      const opt = options;
      return `color-mix(in oklab, var(${opt.colorVar}) ${opt.percentage ?? 85}%, ${opt.mixColor ?? "white"})`;
    }
    case "dark": {
      const opt = options;
      return `color-mix(in oklab, var(${opt.colorVar}) ${opt.percentage ?? 85}%, ${opt.mixColor ?? "black"})`;
    }
    case "hover": {
      const opt = options;
      return `light-dark(var(${opt.darkVar}), var(${opt.lightVar}))`;
    }
  }
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/basic_catalog/theme.js
var import_validate_color = __toESM(require_lib(), 1);
var CSS_VAR_REGEX = /^var\(\s*--[a-zA-Z0-9_-]+(?:\s*,\s*[^)]+)?\s*\)$/;
function isValidCssColor(color) {
  var _a4;
  if (typeof color !== "string" || !color.trim()) {
    return false;
  }
  const trimmed = color.trim();
  if (CSS_VAR_REGEX.test(trimmed)) {
    return true;
  }
  if (typeof CSS !== "undefined" && typeof CSS.supports === "function") {
    return CSS.supports("color", trimmed);
  }
  const fn = typeof import_validate_color.default === "function" ? import_validate_color.default : (_a4 = import_validate_color.default) == null ? void 0 : _a4.default;
  return typeof fn === "function" ? fn(trimmed) : false;
}
var BasicCatalogThemeSchema = external_exports.object({
  primaryColor: external_exports.string().refine((val) => isValidCssColor(val), "primaryColor must be a valid CSS color (e.g. '#00BFFF', '#17e', 'red', 'rgb(255, 0, 0)')").optional().describe("The primary brand color used for highlights (e.g., primary buttons, active borders). Renderers may generate variants of this color for different contexts. Format: Hexadecimal code, named color, or functional notation (e.g., '#00BFFF', 'red', 'rgb(255, 0, 0)')."),
  iconUrl: external_exports.string().optional().describe("A URL for an image that identifies the agent or tool associated with the surface."),
  agentDisplayName: external_exports.string().optional().describe("Text to be displayed next to the surface to identify the agent or tool that created it.")
}).passthrough();

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/basic_catalog/components/accessibility.js
function setContainerAccessibilityAttributes(host, a11y) {
  if (hasAttributeValue(a11y == null ? void 0 : a11y.label)) {
    host.setAttribute("role", "group");
    host.setAttribute("aria-label", String(a11y == null ? void 0 : a11y.label));
  } else {
    host.removeAttribute("role");
    host.removeAttribute("aria-label");
  }
  if (hasAttributeValue(a11y == null ? void 0 : a11y.description)) {
    host.setAttribute("aria-description", String(a11y == null ? void 0 : a11y.description));
  } else {
    host.removeAttribute("aria-description");
  }
}
function hasAttributeValue(value) {
  return value !== void 0 && value !== null && value !== "";
}
function getAccessibilityLabel(a11y) {
  return hasAttributeValue(a11y == null ? void 0 : a11y.label) ? String(a11y == null ? void 0 : a11y.label) : nothing;
}
function getAccessibilityDescription(a11y) {
  return hasAttributeValue(a11y == null ? void 0 : a11y.description) ? String(a11y == null ? void 0 : a11y.description) : nothing;
}
function getValidationErrorId(domId, props) {
  return hasValidationErrors(props) ? `${domId}-error` : nothing;
}
function renderValidationErrors(domId, props) {
  if (hasValidationErrors(props)) {
    return html`
      <div id="${domId}-error" class="a2ui-validation-errors">
        ${props.validationErrors.map((msg) => html`<div class="a2ui-error-message">${msg}</div>`)}
      </div>
    `;
  }
  return nothing;
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/basic_catalog/components/basic-catalog-a2ui-lit-element.js
var BasicCatalogA2uiLitElement = class extends A2uiLitElement {
  /**
   * Lifecycle hook invoked when the element is connected to the DOM.
   * Injects global basic catalog CSS.
   */
  connectedCallback() {
    super.connectedCallback();
    injectBasicCatalogStyles();
  }
  /**
   * Lifecycle hook invoked before rendering.
   * Resolves the component flex weight and calculates theme color CSS variables.
   *
   * @param changedProperties Map of changed properties with their previous values.
   */
  willUpdate(changedProperties) {
    var _a4, _b3, _c;
    super.willUpdate(changedProperties);
    const props = (_a4 = this.controller) == null ? void 0 : _a4.props;
    if (props && props.weight !== void 0) {
      this.style.flex = String(props.weight);
    } else {
      this.style.removeProperty("flex");
    }
    const primaryColor = (_c = (_b3 = this.context) == null ? void 0 : _b3.theme) == null ? void 0 : _c.primaryColor;
    if (typeof primaryColor === "string" && isValidCssColor(primaryColor)) {
      this.style.setProperty("--a2ui-color-primary", primaryColor);
      this.style.setProperty("--a2ui-color-primary-light", computeColorVariant("light", { colorVar: "--a2ui-color-primary" }));
      this.style.setProperty("--a2ui-color-primary-dark", computeColorVariant("dark", { colorVar: "--a2ui-color-primary" }));
      this.style.setProperty("--a2ui-color-primary-hover", computeColorVariant("hover", {
        darkVar: "--a2ui-color-primary-dark",
        lightVar: "--a2ui-color-primary-light"
      }));
    } else {
      this.style.removeProperty("--a2ui-color-primary");
      this.style.removeProperty("--a2ui-color-primary-light");
      this.style.removeProperty("--a2ui-color-primary-dark");
      this.style.removeProperty("--a2ui-color-primary-hover");
    }
  }
  /**
   * Built-in Basic Catalog components bind `accessibility.label`,
   * `accessibility.description`, and validation attributes directly in their
   * `render()` templates (or via `setContainerAccessibilityAttributes` on
   * `Column` and `Row`), so only host-level `aria-live` and `aria-hidden`
   * are applied on the host when `accessibilityTarget()` is not overridden.
   */
  applyAccessibilityAttributes(accessibility, checkable) {
    if (this.accessibilityTarget() !== null) {
      super.applyAccessibilityAttributes(accessibility, checkable);
      return;
    }
    setHostAccessibilityAttributes(this, accessibility);
  }
};

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/basic_catalog/components/AudioPlayer.js
var A2uiAudioPlayerElement = class extends BasicCatalogA2uiLitElement {
  render() {
    const props = this.controller.props;
    if (!props)
      return nothing;
    const safeUrl = sanitizeMediaUrl(props.url);
    const descId = `${this.domId}-desc`;
    const hasVisibleDescription = hasAttributeValue(props.description);
    const a11yLabel = getAccessibilityLabel(props.accessibility);
    const a11yDescription = getAccessibilityDescription(props.accessibility);
    return html`
      <div class="a2ui-audio-player">
        ${hasVisibleDescription ? html`<div id=${descId} class="a2ui-audio-description">${props.description}</div>` : nothing}
        <audio
          src=${safeUrl ?? nothing}
          controls
          class="a2ui-audio"
          aria-label=${a11yLabel}
          aria-labelledby=${a11yLabel === nothing && hasVisibleDescription ? descId : nothing}
          aria-description=${a11yDescription}
        >
          Your browser does not support the audio tag.
        </audio>
      </div>
    `;
  }
};
A2uiAudioPlayerElement.tagName = "a2ui-audioplayer";
A2uiAudioPlayerElement.styles = css`
    .a2ui-audio-player {
      display: flex;
      flex-direction: column;
      gap: var(--a2ui-spacing-xs, 0.25rem);
      background: var(--a2ui-audioplayer-background, transparent);
      border-radius: var(--a2ui-audioplayer-border-radius, 0);
      padding: var(--a2ui-audioplayer-padding, 0);
      width: 100%;
    }
    .a2ui-audio-description {
      font-size: var(--a2ui-font-size-s, 0.875rem);
      color: var(
        --a2ui-audioplayer-description-color,
        var(--a2ui-text-caption-color, light-dark(#666, #aaa))
      );
    }
    .a2ui-audio {
      width: 100%;
    }
  `;

// ../node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/development/directives/class-map.js
var ClassMapDirective = class extends Directive {
  constructor(partInfo) {
    var _a4;
    super(partInfo);
    if (partInfo.type !== PartType.ATTRIBUTE || partInfo.name !== "class" || ((_a4 = partInfo.strings) == null ? void 0 : _a4.length) > 2) {
      throw new Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.");
    }
  }
  render(classInfo) {
    return " " + Object.keys(classInfo).filter((key) => classInfo[key]).join(" ") + " ";
  }
  update(part, [classInfo]) {
    var _a4, _b3;
    if (this._previousClasses === void 0) {
      this._previousClasses = /* @__PURE__ */ new Set();
      if (part.strings !== void 0) {
        this._staticClasses = new Set(part.strings.join(" ").split(/\s/).filter((s) => s !== ""));
      }
      for (const name in classInfo) {
        if (classInfo[name] && !((_a4 = this._staticClasses) == null ? void 0 : _a4.has(name))) {
          this._previousClasses.add(name);
        }
      }
      return this.render(classInfo);
    }
    const classList = part.element.classList;
    for (const name of this._previousClasses) {
      if (!(name in classInfo)) {
        classList.remove(name);
        this._previousClasses.delete(name);
      }
    }
    for (const name in classInfo) {
      const value = !!classInfo[name];
      if (value !== this._previousClasses.has(name) && !((_b3 = this._staticClasses) == null ? void 0 : _b3.has(name))) {
        if (value) {
          classList.add(name);
          this._previousClasses.add(name);
        } else {
          classList.remove(name);
          this._previousClasses.delete(name);
        }
      }
    }
    return noChange;
  }
};
var classMap = directive(ClassMapDirective);

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/basic_catalog/components/Button.js
var A2uiBasicButtonElement = class extends BasicCatalogA2uiLitElement {
  render() {
    const props = this.controller.props;
    if (!props)
      return nothing;
    const isDisabled = props.isValid === false;
    const variant = props.variant ?? "default";
    const classes = {
      "a2ui-button": true,
      ["a2ui-button-" + variant]: true
    };
    return html`
      <button
        type="button"
        class=${classMap(classes)}
        aria-label=${getAccessibilityLabel(props.accessibility)}
        aria-description=${getAccessibilityDescription(props.accessibility)}
        @click=${() => {
      var _a4;
      if (isDisabled)
        return;
      (_a4 = props.action) == null ? void 0 : _a4.call(props);
    }}
        ?disabled=${isDisabled}
      >
        ${props.child ? html`${this.renderNode(props.child)}` : nothing}
      </button>
    `;
  }
};
A2uiBasicButtonElement.tagName = "a2ui-basic-button";
A2uiBasicButtonElement.styles = css`
    .a2ui-button {
      padding: var(
        --a2ui-button-padding,
        var(--a2ui-spacing-m, 0.5rem) var(--a2ui-spacing-l, 1rem)
      );
      border-radius: var(--a2ui-button-border-radius, var(--a2ui-spacing-s, 0.25rem));
      border: var(
        --a2ui-button-border,
        var(--a2ui-border-width, 1px) solid var(--a2ui-color-border, #ccc)
      );
      cursor: pointer;
      margin: var(--a2ui-button-margin, var(--a2ui-spacing-m, 0.5rem));
      background: var(--a2ui-button-background, var(--a2ui-color-surface, #fff));
      box-shadow: var(--a2ui-button-box-shadow, none);
      font-weight: var(--a2ui-button-font-weight, normal);
      --_a2ui-text-margin: 0;
      --_a2ui-text-color: var(--a2ui-color-on-secondary, #333);
      color: var(--_a2ui-text-color);
    }
    .a2ui-button:hover {
      background-color: var(--a2ui-color-secondary-hover, #ddd);
    }
    .a2ui-button.a2ui-button-primary {
      background: var(--a2ui-color-primary, #17e);
      --_a2ui-text-color: var(--a2ui-color-on-primary, #fff);
      color: var(--_a2ui-text-color);
      border: none;
    }
    .a2ui-button.a2ui-button-primary:hover {
      background-color: var(--a2ui-color-primary-hover, #fbd);
    }
    .a2ui-button.a2ui-button-borderless {
      background: none;
      border: none;
      padding: 0;
      color: var(--a2ui-color-primary, #17e);
    }
    .a2ui-button:disabled {
      cursor: not-allowed;
      opacity: 0.5;
    }
  `;

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/basic_catalog/components/Card.js
var A2uiCardElement = class extends BasicCatalogA2uiLitElement {
  render() {
    const props = this.controller.props;
    if (!props)
      return nothing;
    const a11yLabel = getAccessibilityLabel(props.accessibility);
    const a11yDescription = getAccessibilityDescription(props.accessibility);
    return html`
      <div
        class="a2ui-card"
        role=${a11yLabel !== nothing ? "region" : nothing}
        aria-label=${a11yLabel}
        aria-description=${a11yDescription}
      >
        ${props.child ? this.renderNode(props.child) : nothing}
      </div>
    `;
  }
};
A2uiCardElement.tagName = "a2ui-card";
A2uiCardElement.styles = css`
    .a2ui-card {
      padding: var(--a2ui-card-padding, var(--a2ui-spacing-m, 16px));
      border-radius: var(--a2ui-card-border-radius, var(--a2ui-border-radius, 8px));
      box-shadow: var(--a2ui-card-box-shadow, 0 2px 4px rgba(0, 0, 0, 0.1));
      background: var(--a2ui-card-background, var(--a2ui-color-surface, #fff));
      color: var(--a2ui-color-on-surface, #333);
      border: var(
        --a2ui-card-border,
        var(--a2ui-border-width, 1px) solid var(--a2ui-color-border, #ccc)
      );
      margin: var(--a2ui-card-margin, var(--a2ui-spacing-m, 16px));
    }
  `;

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/basic_catalog/components/CheckBox.js
var A2uiCheckBoxElement = class extends BasicCatalogA2uiLitElement {
  render() {
    const props = this.controller.props;
    if (!props)
      return nothing;
    const isInvalid = props.isValid === false;
    const labelClasses = { "a2ui-checkbox": true, "a2ui-invalid": isInvalid };
    const inputClasses = { "a2ui-invalid": isInvalid };
    return html`
      <div class="a2ui-checkbox-container">
        <label class=${classMap(labelClasses)}>
          <input
            type="checkbox"
            class=${classMap(inputClasses)}
            .checked=${props.value || false}
            aria-label=${getAccessibilityLabel(props.accessibility)}
            aria-description=${getAccessibilityDescription(props.accessibility)}
            aria-invalid=${isInvalid ? "true" : nothing}
            aria-describedby=${getValidationErrorId(this.domId, props)}
            @change=${(e) => {
      var _a4;
      return (_a4 = props.setValue) == null ? void 0 : _a4.call(props, e.target.checked);
    }}
          />
          <span class="a2ui-check-box-text">${props.label}</span>
        </label>
        ${renderValidationErrors(this.domId, props)}
      </div>
    `;
  }
};
A2uiCheckBoxElement.tagName = "a2ui-checkbox";
A2uiCheckBoxElement.styles = css`
    :host,
    a2ui-checkbox {
      display: block;
    }
    .a2ui-checkbox-container {
      display: flex;
      flex-direction: column;
      margin: var(--a2ui-checkbox-margin, var(--a2ui-spacing-m));
    }
    label.a2ui-checkbox {
      display: inline-flex;
      align-items: center;
      gap: var(--a2ui-checkbox-gap, var(--a2ui-spacing-s, 0.5rem));
      font-size: var(
        --a2ui-checkbox-label-font-size,
        var(--a2ui-label-font-size, var(--a2ui-font-size-s))
      );
      font-weight: var(--a2ui-checkbox-label-font-weight, var(--a2ui-label-font-weight, bold));
      cursor: pointer;
    }
    label.a2ui-invalid {
      color: var(--a2ui-checkbox-color-error, red);
    }
    input {
      width: var(--a2ui-checkbox-size, 1rem);
      height: var(--a2ui-checkbox-size, 1rem);
      background: var(--a2ui-checkbox-background, inherit);
      border: var(--a2ui-checkbox-border, var(--a2ui-border));
      border-radius: var(--a2ui-checkbox-border-radius, 4px);
    }
    input.a2ui-invalid {
      outline: 1px solid var(--a2ui-checkbox-color-error, red);
    }
    .a2ui-error-message {
      color: var(--a2ui-checkbox-color-error, red);
      font-size: var(--a2ui-font-size-xs, 0.75rem);
      margin-top: 4px;
    }
  `;

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/basic_catalog/components/ChoicePicker.js
var __decorate2 = function(decorators, target, key, desc2) {
  var c = arguments.length, r = c < 3 ? target : desc2 === null ? desc2 = Object.getOwnPropertyDescriptor(target, key) : desc2, d2;
  if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc2);
  else for (var i = decorators.length - 1; i >= 0; i--) if (d2 = decorators[i]) r = (c < 3 ? d2(r) : c > 3 ? d2(target, key, r) : d2(target, key)) || r;
  return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var A2uiChoicePickerElement = class extends BasicCatalogA2uiLitElement {
  constructor() {
    super(...arguments);
    this.filter = "";
  }
  render() {
    var _a4, _b3, _c, _d, _e, _f, _g, _h;
    const props = (_a4 = this.controller) == null ? void 0 : _a4.props;
    if (!props)
      return nothing;
    const rawVal = props.value;
    const selected = Array.isArray(rawVal) ? rawVal : typeof rawVal === "string" ? [rawVal] : [];
    const isMulti = props.variant === "multipleSelection";
    const isChips = props.displayStyle === "chips";
    const toggle = (val) => {
      const setter = props.setValue;
      if (typeof setter !== "function")
        return;
      if (isMulti) {
        if (selected.includes(val)) {
          setter(selected.filter((v) => v !== val));
        } else {
          setter([...selected, val]);
        }
      } else {
        setter([val]);
      }
    };
    const options = (props.options || []).filter((opt) => !props.filterable || this.filter === "" || String(opt.label).toLowerCase().includes(this.filter.toLowerCase()));
    const surfaceId = ((_d = (_c = (_b3 = this.context) == null ? void 0 : _b3.dataContext) == null ? void 0 : _c.surface) == null ? void 0 : _d.id) || "default";
    const componentId2 = ((_f = (_e = this.context) == null ? void 0 : _e.componentModel) == null ? void 0 : _f.id) || "choice-picker";
    const dataPath = ((_h = (_g = this.context) == null ? void 0 : _g.dataContext) == null ? void 0 : _h.path) || "/";
    const sanitizedPath = dataPath.replace(/[^a-zA-Z0-9-]/g, "_");
    const groupName = this.context ? `a2ui-choice-${surfaceId}-${componentId2}-${sanitizedPath}` : `${this.domId}-choices`;
    const labelId = `${this.domId}-label`;
    const hasVisibleLabel = hasAttributeValue(props.label);
    const a11yLabel = getAccessibilityLabel(props.accessibility);
    const a11yDescription = getAccessibilityDescription(props.accessibility);
    const isInvalid = props.isValid === false;
    const errorId = getValidationErrorId(this.domId, props);
    return html`
      ${hasVisibleLabel ? html`<label id=${labelId}>${props.label}</label>` : nothing}
      ${props.filterable ? html`
            <input
              type="text"
              class="a2ui-filter-input"
              placeholder="Filter options..."
              aria-label="Filter options"
              .value=${this.filter}
              @input=${(e) => this.filter = e.target.value}
            />
          ` : nothing}
      <div
        role=${!isChips && !isMulti ? "radiogroup" : "group"}
        aria-label=${a11yLabel}
        aria-labelledby=${a11yLabel === nothing && hasVisibleLabel ? labelId : nothing}
        aria-description=${a11yDescription}
        aria-invalid=${isInvalid ? "true" : nothing}
        aria-describedby=${errorId}
        class=${classMap({
      "a2ui-choice-picker": true,
      "a2ui-options-group": !isChips,
      "a2ui-chips-group": isChips
    })}
      >
        ${options.map((opt) => isChips ? html`
                <button
                  type="button"
                  class=${classMap({
      "a2ui-chip": true,
      "a2ui-chip-selected": selected.includes(opt.value)
    })}
                  aria-pressed=${selected.includes(opt.value)}
                  @click=${() => toggle(opt.value)}
                >
                  ${opt.label}
                </button>
              ` : html`
                <label class="a2ui-option-label">
                  <input
                    type=${isMulti ? "checkbox" : "radio"}
                    name=${isMulti ? nothing : groupName}
                    value=${opt.value}
                    .checked=${selected.includes(opt.value)}
                    @change=${() => toggle(opt.value)}
                    class="a2ui-option-input"
                  />
                  <span class="a2ui-option-text">${opt.label}</span>
                </label>
              `)}
      </div>
      ${renderValidationErrors(this.domId, props)}
    `;
  }
};
A2uiChoicePickerElement.tagName = "a2ui-choicepicker";
A2uiChoicePickerElement.styles = css`
    :host,
    .a2ui-choice-picker {
      display: flex;
      flex-direction: column;
      gap: var(--a2ui-choicepicker-gap, var(--a2ui-spacing-xs, 0.25rem));
      padding: var(--a2ui-choicepicker-padding, 0);
    }
    .a2ui-options-group {
      display: flex;
      flex-direction: column;
      gap: var(--a2ui-choicepicker-gap, var(--a2ui-spacing-xs, 0.25rem));
    }
    label,
    .a2ui-option-label {
      display: flex;
      align-items: center;
      gap: var(--a2ui-choicepicker-gap, var(--a2ui-spacing-xs, 0.25rem));
      cursor: pointer;
      color: var(--a2ui-text-color-text, var(--a2ui-choicepicker-label-color, inherit));
      font-size: var(--a2ui-choicepicker-label-font-size, inherit);
    }
    :host,
    a2ui-choicepicker > label {
      font-size: var(
        --a2ui-choicepicker-label-font-size,
        var(--a2ui-label-font-size, var(--a2ui-font-size-s))
      );
      font-weight: var(--a2ui-choicepicker-label-font-weight, var(--a2ui-label-font-weight, bold));
    }
    .a2ui-filter-input {
      background-color: var(--a2ui-color-input, #fff);
      color: var(--a2ui-color-on-input, #333);
      border: var(
        --a2ui-textfield-border,
        var(--a2ui-border, 1px solid var(--a2ui-color-border, #ccc))
      );
      border-radius: var(--a2ui-textfield-border-radius, var(--a2ui-spacing-m, 4px));
      padding: var(
        --a2ui-choicepicker-filter-padding,
        var(--a2ui-spacing-xs, 4px) var(--a2ui-spacing-s, 8px)
      );
      margin-bottom: var(--a2ui-choicepicker-filter-margin-bottom, var(--a2ui-spacing-s, 0.25rem));
      font-family: inherit;
    }
    .a2ui-filter-input:focus {
      outline: none;
      border-color: var(--a2ui-textfield-color-border-focus, var(--a2ui-color-primary, #17e));
    }
    .a2ui-option-input {
      width: var(--a2ui-choicepicker-checkbox-size, 1rem);
      height: var(--a2ui-choicepicker-checkbox-size, 1rem);
    }
    .a2ui-chips-group {
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      gap: var(--a2ui-choicepicker-gap, var(--a2ui-spacing-xs, 0.25rem));
    }
    .a2ui-chip {
      padding: var(
        --a2ui-choicepicker-chip-padding,
        var(--a2ui-spacing-s, 4px) var(--a2ui-spacing-m, 8px)
      );
      border-radius: var(--a2ui-choicepicker-chip-border-radius, 999px);
      border: var(--a2ui-choicepicker-chip-border, 1px solid var(--a2ui-color-border, #ccc));
      background-color: var(--a2ui-choicepicker-chip-background, var(--a2ui-color-surface, #fff));
      color: var(--a2ui-color-on-surface, inherit);
      cursor: pointer;
      font-size: var(--a2ui-choicepicker-chip-font-size, var(--a2ui-font-size-xs, 0.75rem));
      font-family: inherit;
      font-weight: var(--a2ui-choicepicker-chip-font-weight, normal);
      transition: all 0.2s;
    }
    .a2ui-chip.a2ui-chip-selected {
      background-color: var(
        --a2ui-choicepicker-chip-background-selected,
        var(--a2ui-color-primary, #007bff)
      );
      color: var(--a2ui-color-on-primary, #fff);
      border-color: var(
        --a2ui-choicepicker-chip-background-selected,
        var(--a2ui-color-primary, #007bff)
      );
    }
    .a2ui-error-message {
      color: var(--a2ui-choicepicker-color-error, red);
      font-size: var(--a2ui-font-size-xs, 0.75rem);
    }
  `;
__decorate2([
  state()
], A2uiChoicePickerElement.prototype, "filter", void 0);

// ../node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/development/directives/repeat.js
var generateMap = (list, start, end) => {
  const map = /* @__PURE__ */ new Map();
  for (let i = start; i <= end; i++) {
    map.set(list[i], i);
  }
  return map;
};
var RepeatDirective = class extends Directive {
  constructor(partInfo) {
    super(partInfo);
    if (partInfo.type !== PartType.CHILD) {
      throw new Error("repeat() can only be used in text expressions");
    }
  }
  _getValuesAndKeys(items, keyFnOrTemplate, template) {
    let keyFn;
    if (template === void 0) {
      template = keyFnOrTemplate;
    } else if (keyFnOrTemplate !== void 0) {
      keyFn = keyFnOrTemplate;
    }
    const keys = [];
    const values = [];
    let index = 0;
    for (const item of items) {
      keys[index] = keyFn ? keyFn(item, index) : index;
      values[index] = template(item, index);
      index++;
    }
    return {
      values,
      keys
    };
  }
  render(items, keyFnOrTemplate, template) {
    return this._getValuesAndKeys(items, keyFnOrTemplate, template).values;
  }
  update(containerPart, [items, keyFnOrTemplate, template]) {
    const oldParts = getCommittedValue(containerPart);
    const { values: newValues, keys: newKeys } = this._getValuesAndKeys(items, keyFnOrTemplate, template);
    if (!Array.isArray(oldParts)) {
      this._itemKeys = newKeys;
      return newValues;
    }
    const oldKeys = this._itemKeys ?? (this._itemKeys = []);
    const newParts = [];
    let newKeyToIndexMap;
    let oldKeyToIndexMap;
    let oldHead = 0;
    let oldTail = oldParts.length - 1;
    let newHead = 0;
    let newTail = newValues.length - 1;
    while (oldHead <= oldTail && newHead <= newTail) {
      if (oldParts[oldHead] === null) {
        oldHead++;
      } else if (oldParts[oldTail] === null) {
        oldTail--;
      } else if (oldKeys[oldHead] === newKeys[newHead]) {
        newParts[newHead] = setChildPartValue(oldParts[oldHead], newValues[newHead]);
        oldHead++;
        newHead++;
      } else if (oldKeys[oldTail] === newKeys[newTail]) {
        newParts[newTail] = setChildPartValue(oldParts[oldTail], newValues[newTail]);
        oldTail--;
        newTail--;
      } else if (oldKeys[oldHead] === newKeys[newTail]) {
        newParts[newTail] = setChildPartValue(oldParts[oldHead], newValues[newTail]);
        insertPart(containerPart, newParts[newTail + 1], oldParts[oldHead]);
        oldHead++;
        newTail--;
      } else if (oldKeys[oldTail] === newKeys[newHead]) {
        newParts[newHead] = setChildPartValue(oldParts[oldTail], newValues[newHead]);
        insertPart(containerPart, oldParts[oldHead], oldParts[oldTail]);
        oldTail--;
        newHead++;
      } else {
        if (newKeyToIndexMap === void 0) {
          newKeyToIndexMap = generateMap(newKeys, newHead, newTail);
          oldKeyToIndexMap = generateMap(oldKeys, oldHead, oldTail);
        }
        if (!newKeyToIndexMap.has(oldKeys[oldHead])) {
          removePart(oldParts[oldHead]);
          oldHead++;
        } else if (!newKeyToIndexMap.has(oldKeys[oldTail])) {
          removePart(oldParts[oldTail]);
          oldTail--;
        } else {
          const oldIndex = oldKeyToIndexMap.get(newKeys[newHead]);
          const oldPart = oldIndex !== void 0 ? oldParts[oldIndex] : null;
          if (oldPart === null) {
            const newPart = insertPart(containerPart, oldParts[oldHead]);
            setChildPartValue(newPart, newValues[newHead]);
            newParts[newHead] = newPart;
          } else {
            newParts[newHead] = setChildPartValue(oldPart, newValues[newHead]);
            insertPart(containerPart, oldParts[oldHead], oldPart);
            oldParts[oldIndex] = null;
          }
          newHead++;
        }
      }
    }
    while (newHead <= newTail) {
      const newPart = insertPart(containerPart, newParts[newTail + 1]);
      setChildPartValue(newPart, newValues[newHead]);
      newParts[newHead++] = newPart;
    }
    while (oldHead <= oldTail) {
      const oldPart = oldParts[oldHead++];
      if (oldPart !== null) {
        removePart(oldPart);
      }
    }
    this._itemKeys = newKeys;
    setCommittedValue(containerPart, newParts);
    return noChange;
  }
};
var repeat = directive(RepeatDirective);

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/basic_catalog/components/Column.js
var JUSTIFY_MAP = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  spaceBetween: "space-between",
  spaceAround: "space-around",
  spaceEvenly: "space-evenly",
  stretch: "stretch"
};
var ALIGN_MAP = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  stretch: "stretch",
  baseline: "baseline"
};
function getChildKey(child) {
  return typeof child === "object" && child !== null ? `${child.basePath ?? ""}/${child.id}` : String(child);
}
var A2uiBasicColumnElement = class extends BasicCatalogA2uiLitElement {
  updated(changedProperties) {
    super.updated(changedProperties);
    const props = this.controller.props;
    if (props) {
      if (props.justify) {
        this.style.justifyContent = JUSTIFY_MAP[props.justify] ?? "flex-start";
      } else {
        this.style.removeProperty("justify-content");
      }
      if (props.align) {
        this.style.alignItems = ALIGN_MAP[props.align] ?? "stretch";
      } else {
        this.style.removeProperty("align-items");
      }
    }
    setContainerAccessibilityAttributes(this, props == null ? void 0 : props.accessibility);
  }
  render() {
    const props = this.controller.props;
    if (!props)
      return nothing;
    const children = Array.isArray(props.children) ? props.children : [];
    return html` ${repeat(children, getChildKey, (child) => html`${this.renderNode(child)}`)} `;
  }
};
A2uiBasicColumnElement.tagName = "a2ui-basic-column";
A2uiBasicColumnElement.styles = css`
    :host,
    a2ui-basic-column {
      display: flex;
      flex-direction: column;
      width: var(--a2ui-column-width, 100%);
      gap: var(--a2ui-column-gap, var(--a2ui-spacing-m));
    }
  `;

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/basic_catalog/components/DateTimeInput.js
function getLocalIsoDate() {
  const now = /* @__PURE__ */ new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
function normalizeDateTimeValue(value, type) {
  if (!value)
    return "";
  const hasT = value.includes("T");
  if (hasT) {
    const [datePart, timePart] = value.split("T");
    switch (type) {
      case "date":
        return (datePart == null ? void 0 : datePart.substring(0, 10)) ?? "";
      case "time":
        return (timePart == null ? void 0 : timePart.substring(0, 5)) ?? "";
      case "datetime-local":
        return `${(datePart == null ? void 0 : datePart.substring(0, 10)) ?? ""}T${(timePart == null ? void 0 : timePart.substring(0, 5)) ?? ""}`;
    }
  }
  if (type === "date") {
    return value.includes("-") ? value.substring(0, 10) : "";
  }
  if (type === "time") {
    return value.includes(":") ? value.substring(0, 5) : "";
  }
  return "";
}
var A2uiDateTimeInputElement = class extends BasicCatalogA2uiLitElement {
  render() {
    const props = this.controller.props;
    if (!props)
      return nothing;
    const enableTime = props.enableTime ?? false;
    const enableDate = props.enableDate ?? !enableTime;
    const rawValue = typeof props.value === "string" ? props.value : props.value ? String(props.value) : "";
    const rawMin = typeof props.min === "string" ? props.min : props.min ? String(props.min) : "";
    const rawMax = typeof props.max === "string" ? props.max : props.max ? String(props.max) : "";
    const dateValue = normalizeDateTimeValue(rawValue, "date");
    const timeValue = normalizeDateTimeValue(rawValue, "time");
    const minDate = normalizeDateTimeValue(rawMin, "date");
    const maxDate = normalizeDateTimeValue(rawMax, "date");
    const minTime = normalizeDateTimeValue(rawMin, "time");
    const maxTime = normalizeDateTimeValue(rawMax, "time");
    const handleDateChange = (event) => {
      var _a4, _b3;
      const date = event.target.value;
      if (enableTime) {
        const time = rawValue.includes("T") ? rawValue.split("T")[1] : rawValue.includes(":") ? rawValue : "00:00:00";
        (_a4 = props.setValue) == null ? void 0 : _a4.call(props, `${date}T${time}`);
      } else {
        (_b3 = props.setValue) == null ? void 0 : _b3.call(props, date);
      }
    };
    const handleTimeChange = (event) => {
      var _a4, _b3;
      const time = event.target.value;
      if (enableDate) {
        const date = rawValue.includes("T") ? rawValue.split("T")[0] : rawValue.includes("-") ? rawValue : getLocalIsoDate();
        (_a4 = props.setValue) == null ? void 0 : _a4.call(props, `${date}T${time}:00`);
      } else {
        (_b3 = props.setValue) == null ? void 0 : _b3.call(props, time);
      }
    };
    const isInvalid = props.isValid === false;
    const isCombined = enableDate && enableTime;
    const labelId = `${this.domId}-label`;
    const dateInputId = `${this.domId}-date`;
    const timeInputId = `${this.domId}-time`;
    const primaryInputId = enableDate ? dateInputId : timeInputId;
    const hasVisibleLabel = hasAttributeValue(props.label);
    const a11yLabel = getAccessibilityLabel(props.accessibility);
    const a11yDescription = getAccessibilityDescription(props.accessibility);
    const errorId = getValidationErrorId(this.domId, props);
    return html`
      <div class="a2ui-date-time-container">
        ${hasVisibleLabel ? html`<label id=${labelId} class="a2ui-date-time-label" for=${primaryInputId}
              >${props.label}</label
            >` : nothing}
        <div
          class="a2ui-date-time-inputs"
          role=${isCombined ? "group" : nothing}
          aria-label=${isCombined ? a11yLabel : nothing}
          aria-labelledby=${isCombined && a11yLabel === nothing && hasVisibleLabel ? labelId : nothing}
          aria-description=${isCombined ? a11yDescription : nothing}
        >
          ${enableDate ? html`
                <input
                  id=${dateInputId}
                  type="date"
                  min=${minDate || nothing}
                  max=${maxDate || nothing}
                  aria-label=${a11yLabel}
                  aria-description=${!isCombined ? a11yDescription : nothing}
                  aria-invalid=${isInvalid ? "true" : nothing}
                  aria-describedby=${errorId}
                  .value=${dateValue}
                  @change=${handleDateChange}
                  class="a2ui-date-time-input"
                />
              ` : nothing}
          ${enableTime ? html`
                <input
                  id=${timeInputId}
                  type="time"
                  min=${minTime || nothing}
                  max=${maxTime || nothing}
                  aria-label=${a11yLabel}
                  aria-labelledby=${isCombined && a11yLabel === nothing && hasVisibleLabel ? labelId : nothing}
                  aria-description=${!isCombined ? a11yDescription : nothing}
                  aria-invalid=${isInvalid ? "true" : nothing}
                  aria-describedby=${errorId}
                  .value=${timeValue}
                  @change=${handleTimeChange}
                  class="a2ui-date-time-input"
                />
              ` : nothing}
        </div>
        ${renderValidationErrors(this.domId, props)}
      </div>
    `;
  }
};
A2uiDateTimeInputElement.tagName = "a2ui-datetimeinput";
A2uiDateTimeInputElement.styles = css`
    .a2ui-date-time-container {
      display: flex;
      flex-direction: column;
      gap: var(--a2ui-spacing-xs, 4px);
      width: var(--a2ui-datetimeinput-width, 100%);
    }
    input {
      box-sizing: border-box;
      width: 100%;
    }
    .a2ui-date-time-label {
      font-size: var(
        --a2ui-datetimeinput-label-font-size,
        var(--a2ui-label-font-size, var(--a2ui-font-size-s, 14px))
      );
      font-weight: var(--a2ui-datetimeinput-label-font-weight, bold);
      color: var(--a2ui-text-color-text, var(--a2ui-color-on-background, #333));
    }
    .a2ui-date-time-inputs {
      display: flex;
      gap: var(--a2ui-spacing-s, 8px);
      width: 100%;
    }
    .a2ui-date-time-input {
      padding: var(--a2ui-datetimeinput-padding, 8px);
      border-radius: var(--a2ui-datetimeinput-border-radius, 4px);
      border: var(--a2ui-datetimeinput-border, 1px solid var(--a2ui-color-border, #ccc));
      background-color: var(--a2ui-datetimeinput-background, var(--a2ui-color-input, #fff));
      color: var(--a2ui-datetimeinput-color, var(--a2ui-color-on-input, #333));
      font-family: inherit;
      flex: 1;
    }
    .a2ui-date-time-input::-webkit-datetime-edit,
    .a2ui-date-time-input::-webkit-datetime-edit-fields-wrapper {
      color: var(--a2ui-datetimeinput-color, var(--a2ui-color-on-input, #333));
    }
    .a2ui-error-message {
      color: var(--a2ui-datetimeinput-color-error, red);
      font-size: var(--a2ui-font-size-xs, 0.75rem);
    }
  `;

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/basic_catalog/components/Divider.js
var A2uiDividerElement = class extends BasicCatalogA2uiLitElement {
  render() {
    const props = this.controller.props;
    if (!props)
      return nothing;
    const axis = props.axis ?? "horizontal";
    const classes = {
      "a2ui-divider": true,
      ["a2ui-divider-" + axis]: true
    };
    return html`<hr
      class=${classMap(classes)}
      aria-orientation=${axis === "vertical" ? "vertical" : nothing}
      aria-label=${getAccessibilityLabel(props.accessibility)}
      aria-description=${getAccessibilityDescription(props.accessibility)}
    />`;
  }
};
A2uiDividerElement.tagName = "a2ui-divider";
A2uiDividerElement.styles = css`
    .a2ui-divider {
      border: 0;
      border-top: var(
        --a2ui-divider-border,
        var(--a2ui-border-width, 1px) solid var(--a2ui-color-border, #ccc)
      );
      margin: var(--a2ui-divider-spacing, var(--a2ui-spacing-m, 16px)) 0;
      width: 100%;
    }
    .a2ui-divider.a2ui-divider-vertical {
      width: var(--a2ui-border-width, 1px);
      height: 100%;
      margin: 0 var(--a2ui-divider-spacing, var(--a2ui-spacing-m, 16px));
      border-top: 0;
      border-left: var(
        --a2ui-divider-border,
        var(--a2ui-border-width, 1px) solid var(--a2ui-color-border, #ccc)
      );
    }
  `;

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/basic_catalog/components/Icon.js
var ICON_NAME_OVERRIDES = {
  play: "play_arrow",
  rewind: "fast_rewind",
  favoriteOff: "favorite_border",
  starOff: "star_border"
};
function toMaterialIconName(name) {
  if (ICON_NAME_OVERRIDES[name])
    return ICON_NAME_OVERRIDES[name];
  return name.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
}
var A2uiIconElement = class extends BasicCatalogA2uiLitElement {
  render() {
    const props = this.controller.props;
    if (!props)
      return nothing;
    const name = props.name;
    const isSvgPath = typeof name === "object" && name !== null && "svgPath" in name;
    const a11yLabel = getAccessibilityLabel(props.accessibility);
    const a11yDescription = getAccessibilityDescription(props.accessibility);
    const hasLabel = a11yLabel !== nothing;
    const isDecorative = !hasLabel && a11yDescription === nothing;
    if (isSvgPath) {
      const svgPath = name.svgPath;
      return html`
        <svg
          class="a2ui-icon a2ui-icon-svg"
          viewBox="0 0 24 24"
          role=${hasLabel ? "img" : nothing}
          aria-label=${a11yLabel}
          aria-description=${a11yDescription}
          aria-hidden=${isDecorative ? "true" : nothing}
        >
          <path d=${svgPath}></path>
        </svg>
      `;
    }
    const iconName = typeof name === "string" ? toMaterialIconName(name) : "";
    return html`<i
      class="material-icons a2ui-icon"
      role=${hasLabel ? "img" : nothing}
      aria-label=${a11yLabel}
      aria-description=${a11yDescription}
      aria-hidden=${isDecorative ? "true" : nothing}
      >${iconName}</i
    >`;
  }
};
A2uiIconElement.tagName = "a2ui-icon";
A2uiIconElement.styles = css`
    .a2ui-icon {
      display: inline-block;
      width: var(--a2ui-icon-size, 24px);
      height: var(--a2ui-icon-size, 24px);
      font-size: var(--a2ui-icon-size, 24px);
      font-style: normal;
      font-weight: normal;
      font-family: var(--a2ui-icon-font-family, 'Material Icons', 'Material Symbols Outlined');
      color: var(
        --a2ui-icon-color,
        var(--a2ui-text-color-text, var(--a2ui-color-on-background, #333))
      );
      font-variation-settings: var(--a2ui-icon-font-variation-settings, 'FILL' 1);
      line-height: 1;
      text-transform: none;
      letter-spacing: normal;
      word-wrap: normal;
      white-space: nowrap;
      direction: ltr;
      -webkit-font-smoothing: antialiased;
      text-rendering: optimizeLegibility;
      -moz-osx-font-smoothing: grayscale;
      font-feature-settings: 'liga';
      vertical-align: middle;
    }
    .a2ui-icon.a2ui-icon-svg {
      fill: currentColor;
    }
  `;

// ../node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/development/directives/style-map.js
var important = "important";
var importantFlag = " !" + important;
var flagTrim = 0 - importantFlag.length;
var StyleMapDirective = class extends Directive {
  constructor(partInfo) {
    var _a4;
    super(partInfo);
    if (partInfo.type !== PartType.ATTRIBUTE || partInfo.name !== "style" || ((_a4 = partInfo.strings) == null ? void 0 : _a4.length) > 2) {
      throw new Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
    }
  }
  render(styleInfo) {
    return Object.keys(styleInfo).reduce((style, prop) => {
      const value = styleInfo[prop];
      if (value == null) {
        return style;
      }
      prop = prop.includes("-") ? prop : prop.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase();
      return style + `${prop}:${value};`;
    }, "");
  }
  update(part, [styleInfo]) {
    const { style } = part.element;
    if (this._previousStyleProperties === void 0) {
      this._previousStyleProperties = new Set(Object.keys(styleInfo));
      return this.render(styleInfo);
    }
    for (const name of this._previousStyleProperties) {
      if (styleInfo[name] == null) {
        this._previousStyleProperties.delete(name);
        if (name.includes("-")) {
          style.removeProperty(name);
        } else {
          style[name] = null;
        }
      }
    }
    for (const name in styleInfo) {
      const value = styleInfo[name];
      if (value != null) {
        this._previousStyleProperties.add(name);
        const isImportant = typeof value === "string" && value.endsWith(importantFlag);
        if (name.includes("-") || isImportant) {
          style.setProperty(name, isImportant ? value.slice(0, flagTrim) : value, isImportant ? important : "");
        } else {
          style[name] = value;
        }
      }
    }
    return noChange;
  }
};
var styleMap = directive(StyleMapDirective);

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/basic_catalog/components/Image.js
var FIT_MAP = {
  contain: "contain",
  cover: "cover",
  fill: "fill",
  none: "none",
  scaleDown: "scale-down"
};
var A2uiImageElement = class extends BasicCatalogA2uiLitElement {
  render() {
    var _a4;
    const props = this.controller.props;
    if (!props)
      return nothing;
    const variant = props.variant || "default";
    const rawFit = props.fit || "cover";
    const fit = FIT_MAP[rawFit] ?? rawFit;
    const safeUrl = sanitizeMediaUrl(props.url);
    const altText = ((_a4 = props.accessibility) == null ? void 0 : _a4.label) ?? props.description ?? "";
    return html`<img
      src=${safeUrl ?? nothing}
      alt=${altText}
      aria-description=${getAccessibilityDescription(props.accessibility)}
      style=${styleMap({ objectFit: fit })}
      class="a2ui-image a2ui-image-${variant}"
    />`;
  }
};
A2uiImageElement.tagName = "a2ui-image";
A2uiImageElement.styles = css`
    .a2ui-image {
      display: block;
      max-width: 100%;
      height: auto;
      border-radius: var(--a2ui-image-border-radius, 0);
    }
    .a2ui-image.a2ui-image-icon {
      width: var(--a2ui-image-icon-size, 24px);
      height: var(--a2ui-image-icon-size, 24px);
    }
    .a2ui-image.a2ui-image-avatar {
      width: var(--a2ui-image-avatar-size, 40px);
      height: var(--a2ui-image-avatar-size, 40px);
      border-radius: 50%;
    }
    .a2ui-image.a2ui-image-smallFeature {
      max-width: var(--a2ui-image-small-feature-size, 100px);
    }
    .a2ui-image.a2ui-image-largeFeature {
      max-height: var(--a2ui-image-large-feature-size, 400px);
    }
    .a2ui-image.a2ui-image-header {
      height: var(--a2ui-image-header-size, 200px);
    }
  `;

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/basic_catalog/components/List.js
var ALIGN_MAP2 = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  stretch: "stretch",
  baseline: "baseline"
};
function getChildKey2(child) {
  return typeof child === "object" && child !== null ? `${child.basePath ?? ""}/${child.id}` : String(child);
}
var A2uiListElement = class extends BasicCatalogA2uiLitElement {
  render() {
    const props = this.controller.props;
    if (!props)
      return nothing;
    const children = (Array.isArray(props.children) ? props.children : []).filter((child) => this.isChildResolved(child));
    const listStyle = props.listStyle;
    const direction = props.direction || "vertical";
    const alignItems = props.align ? ALIGN_MAP2[props.align] ?? "stretch" : void 0;
    const listInlineStyle = alignItems ? styleMap({ alignItems }) : nothing;
    const a11yLabel = getAccessibilityLabel(props.accessibility);
    const a11yDescription = getAccessibilityDescription(props.accessibility);
    if (listStyle === "ordered") {
      return html`
        <ol
          class="a2ui-list a2ui-list-${direction}"
          style=${listInlineStyle}
          aria-label=${a11yLabel}
          aria-description=${a11yDescription}
        >
          ${repeat(children, getChildKey2, (child) => html`<li>${this.renderNode(child)}</li>`)}
        </ol>
      `;
    }
    if (listStyle === "unordered") {
      return html`
        <ul
          class="a2ui-list a2ui-list-${direction}"
          style=${listInlineStyle}
          aria-label=${a11yLabel}
          aria-description=${a11yDescription}
        >
          ${repeat(children, getChildKey2, (child) => html`<li>${this.renderNode(child)}</li>`)}
        </ul>
      `;
    }
    return html`
      <div
        class="a2ui-list a2ui-list-${direction}"
        style=${listInlineStyle}
        role="list"
        aria-label=${a11yLabel}
        aria-description=${a11yDescription}
      >
        ${repeat(children, getChildKey2, (child) => html`<div class="a2ui-list-item-none" role="listitem">${this.renderNode(child)}</div>`)}
      </div>
    `;
  }
};
A2uiListElement.tagName = "a2ui-list";
A2uiListElement.styles = css`
    .a2ui-list {
      display: flex;
      padding-inline-start: var(--a2ui-list-padding, var(--a2ui-spacing-l, 24px));
      margin: 0;
    }
    .a2ui-list.a2ui-list-vertical {
      flex-direction: column;
      gap: var(--a2ui-list-gap, var(--a2ui-spacing-s, 8px));
    }
    .a2ui-list.a2ui-list-horizontal {
      flex-direction: row;
      gap: var(--a2ui-list-gap, var(--a2ui-spacing-m, 16px));
      list-style-position: inside;
    }
    .a2ui-list-item-none {
      display: block;
    }
    .a2ui-list-horizontal .a2ui-list-item-none {
      display: inline-block;
    }
  `;

// ../node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/development/directives/ref.js
var createRef = () => new Ref();
var Ref = class {
};
var lastElementForContextAndCallback = /* @__PURE__ */ new WeakMap();
var RefDirective = class extends AsyncDirective {
  render(_ref) {
    return nothing;
  }
  update(part, [ref2]) {
    var _a4;
    const refChanged = ref2 !== this._ref;
    if (refChanged) {
      this._updateRefValue(void 0);
    }
    if (refChanged || this._lastElementForRef !== this._element) {
      this._ref = ref2;
      this._context = (_a4 = part.options) == null ? void 0 : _a4.host;
      this._updateRefValue(this._element = part.element);
    }
    return nothing;
  }
  _updateRefValue(element) {
    if (this._ref === void 0) {
      return;
    }
    if (!this.isConnected) {
      element = void 0;
    }
    if (typeof this._ref === "function") {
      const context = this._context ?? globalThis;
      let lastElementForCallback = lastElementForContextAndCallback.get(context);
      if (lastElementForCallback === void 0) {
        lastElementForCallback = /* @__PURE__ */ new WeakMap();
        lastElementForContextAndCallback.set(context, lastElementForCallback);
      }
      if (lastElementForCallback.get(this._ref) !== void 0) {
        this._ref.call(this._context, void 0);
      }
      lastElementForCallback.set(this._ref, element);
      if (element !== void 0) {
        this._ref.call(this._context, element);
      }
    } else {
      this._ref.value = element;
    }
  }
  get _lastElementForRef() {
    var _a4, _b3;
    return typeof this._ref === "function" ? (_a4 = lastElementForContextAndCallback.get(this._context ?? globalThis)) == null ? void 0 : _a4.get(this._ref) : (_b3 = this._ref) == null ? void 0 : _b3.value;
  }
  disconnected() {
    if (this._lastElementForRef === this._element) {
      this._updateRefValue(void 0);
    }
  }
  reconnected() {
    this._updateRefValue(this._element);
  }
};
var ref = directive(RefDirective);

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/basic_catalog/components/Modal.js
var __decorate3 = function(decorators, target, key, desc2) {
  var c = arguments.length, r = c < 3 ? target : desc2 === null ? desc2 = Object.getOwnPropertyDescriptor(target, key) : desc2, d2;
  if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc2);
  else for (var i = decorators.length - 1; i >= 0; i--) if (d2 = decorators[i]) r = (c < 3 ? d2(r) : c > 3 ? d2(target, key, r) : d2(target, key)) || r;
  return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var A2uiLitModal = class extends BasicCatalogA2uiLitElement {
  constructor() {
    super(...arguments);
    this.isOpen = false;
    this.dialogRef = createRef();
  }
  openModal() {
    this.isOpen = true;
  }
  closeModal() {
    this.isOpen = false;
  }
  updated(changed) {
    super.updated(changed);
    const dialog = this.dialogRef.value;
    if (!this.isOpen || !dialog || dialog.open)
      return;
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }
  render() {
    const props = this.controller.props;
    if (!props)
      return nothing;
    return html`
      <div class="a2ui-modal-wrapper">
        <div @click=${() => this.openModal()} class="a2ui-modal-trigger">
          ${props.trigger ? html`${this.renderNode(props.trigger)}` : nothing}
        </div>
        ${this.isOpen ? html`
              <dialog
                ${ref(this.dialogRef)}
                class="a2ui-modal-dialog"
                aria-label=${getAccessibilityLabel(props.accessibility)}
                aria-description=${getAccessibilityDescription(props.accessibility)}
                @close=${() => this.closeModal()}
              >
                <div class="a2ui-modal-overlay" @click=${() => this.closeModal()}>
                  <div class="a2ui-modal-content" @click=${(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      class="a2ui-modal-close"
                      aria-label="Close"
                      @click=${() => this.closeModal()}
                    >
                      &times;
                    </button>
                    ${props.content ? html`${this.renderNode(props.content)}` : nothing}
                  </div>
                </div>
              </dialog>
            ` : nothing}
      </div>
    `;
  }
};
A2uiLitModal.tagName = "a2ui-modal";
A2uiLitModal.styles = css`
    :host,
    a2ui-modal {
      display: inline-block;
    }
    .a2ui-modal-wrapper {
      display: inline-block;
    }
    .a2ui-modal-trigger {
      cursor: pointer;
    }
    .a2ui-modal-dialog {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      max-width: none;
      max-height: none;
      margin: 0;
      padding: 0;
      border: none;
      background: transparent;
      overflow: visible;
    }
    .a2ui-modal-dialog::backdrop {
      background: transparent;
    }
    .a2ui-modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: var(--a2ui-modal-backdrop-bg, rgba(0, 0, 0, 0.5));
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
    }
    .a2ui-modal-content {
      background: var(--a2ui-modal-background, var(--a2ui-color-surface, #fff));
      padding: var(--a2ui-modal-padding, var(--a2ui-spacing-xl, 32px));
      border-radius: var(--a2ui-modal-border-radius, var(--a2ui-border-radius, 8px));
      position: relative;
      min-width: 300px;
      max-width: 80%;
      max-height: 80%;
      overflow-y: auto;
      box-shadow: var(--a2ui-modal-box-shadow, 0 10px 25px rgba(0, 0, 0, 0.2));
    }
    .a2ui-modal-close {
      position: absolute;
      top: 10px;
      right: 15px;
      border: none;
      background: none;
      font-size: 24px;
      cursor: pointer;
      color: var(--a2ui-text-caption-color, #999);
    }
    .a2ui-modal-close:hover {
      color: var(--a2ui-text-color, #333);
    }
  `;
__decorate3([
  state()
], A2uiLitModal.prototype, "isOpen", void 0);

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/basic_catalog/components/Row.js
var JUSTIFY_MAP2 = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  spaceBetween: "space-between",
  spaceAround: "space-around",
  spaceEvenly: "space-evenly",
  stretch: "stretch"
};
var ALIGN_MAP3 = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  stretch: "stretch",
  baseline: "baseline"
};
function getChildKey3(child) {
  return typeof child === "object" && child !== null ? `${child.basePath ?? ""}/${child.id}` : String(child);
}
var A2uiBasicRowElement = class extends BasicCatalogA2uiLitElement {
  updated(changedProperties) {
    super.updated(changedProperties);
    const props = this.controller.props;
    if (props) {
      if (props.justify) {
        this.style.justifyContent = JUSTIFY_MAP2[props.justify] ?? "flex-start";
      } else {
        this.style.removeProperty("justify-content");
      }
      if (props.align) {
        this.style.alignItems = ALIGN_MAP3[props.align] ?? "stretch";
      } else {
        this.style.removeProperty("align-items");
      }
    }
    setContainerAccessibilityAttributes(this, props == null ? void 0 : props.accessibility);
  }
  render() {
    const props = this.controller.props;
    if (!props)
      return nothing;
    const children = Array.isArray(props.children) ? props.children : [];
    return html` ${repeat(children, getChildKey3, (child) => html`${this.renderNode(child)}`)} `;
  }
};
A2uiBasicRowElement.tagName = "a2ui-basic-row";
A2uiBasicRowElement.styles = css`
    :host,
    a2ui-basic-row {
      display: flex;
      flex-direction: row;
      gap: var(--a2ui-row-gap, var(--a2ui-spacing-m));
    }
  `;

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/basic_catalog/components/Slider.js
var A2uiSliderElement = class extends BasicCatalogA2uiLitElement {
  render() {
    var _a4;
    const props = this.controller.props;
    if (!props)
      return nothing;
    const min = props.min ?? 0;
    const max = props.max ?? 100;
    const steps = "steps" in props ? props.steps : void 0;
    const stepVal = typeof steps === "number" && steps > 0 && max > min ? (max - min) / steps : nothing;
    const inputId = `${this.domId}-input`;
    const isInvalid = props.isValid === false;
    return html`
      <div class="a2ui-slider-container">
        <div class="a2ui-slider-header">
          ${hasAttributeValue(props.label) ? html`<label class="a2ui-slider-label" for=${inputId}>${props.label}</label>` : html`<span class="a2ui-slider-label"></span>`}
          <span class="a2ui-slider-value">${props.value}</span>
        </div>
        <input
          id=${inputId}
          type="range"
          min=${min}
          max=${max}
          step=${stepVal}
          aria-label=${getAccessibilityLabel(props.accessibility)}
          aria-description=${getAccessibilityDescription(props.accessibility)}
          aria-invalid=${isInvalid ? "true" : nothing}
          aria-describedby=${getValidationErrorId(this.domId, props)}
          .value=${((_a4 = props.value) == null ? void 0 : _a4.toString()) || "0"}
          @input=${(e) => {
      var _a5;
      return (_a5 = props.setValue) == null ? void 0 : _a5.call(props, Number(e.target.value));
    }}
          class="a2ui-slider"
        />
        ${renderValidationErrors(this.domId, props)}
      </div>
    `;
  }
};
A2uiSliderElement.tagName = "a2ui-slider";
A2uiSliderElement.styles = css`
    .a2ui-slider-container {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: var(--a2ui-spacing-xs, 4px);
      margin: var(--a2ui-slider-margin, var(--a2ui-spacing-m, 16px));
    }
    .a2ui-slider-header {
      display: flex;
      justify-content: space-between;
      font-size: var(
        --a2ui-slider-label-font-size,
        var(--a2ui-label-font-size, var(--a2ui-font-size-s, 14px))
      );
      font-weight: var(--a2ui-slider-label-font-weight, bold);
      color: var(--a2ui-text-color-text, var(--a2ui-color-on-background, #333));
    }
    .a2ui-slider {
      width: 100%;
      cursor: pointer;
      accent-color: var(--a2ui-slider-thumb-color, var(--a2ui-color-primary, #007bff));
      background: var(--a2ui-slider-track-color, var(--a2ui-color-secondary, #e9ecef));
    }
    .a2ui-error-message {
      color: var(--a2ui-slider-color-error, red);
      font-size: var(--a2ui-font-size-xs, 0.75rem);
    }
  `;

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/basic_catalog/components/Tabs.js
var __decorate4 = function(decorators, target, key, desc2) {
  var c = arguments.length, r = c < 3 ? target : desc2 === null ? desc2 = Object.getOwnPropertyDescriptor(target, key) : desc2, d2;
  if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc2);
  else for (var i = decorators.length - 1; i >= 0; i--) if (d2 = decorators[i]) r = (c < 3 ? d2(r) : c > 3 ? d2(target, key, r) : d2(target, key)) || r;
  return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var A2uiLitTabs = class extends BasicCatalogA2uiLitElement {
  constructor() {
    super(...arguments);
    this.activeIndex = 0;
  }
  willUpdate(changedProperties) {
    var _a4;
    super.willUpdate(changedProperties);
    const props = (_a4 = this.controller) == null ? void 0 : _a4.props;
    if ((props == null ? void 0 : props.tabs) && this.activeIndex >= props.tabs.length) {
      this.activeIndex = 0;
    }
  }
  render() {
    var _a4, _b3;
    const props = (_a4 = this.controller) == null ? void 0 : _a4.props;
    if (!props || !props.tabs)
      return nothing;
    const tabPanelId = `${this.domId}-tabpanel`;
    const activeTab = props.tabs[this.activeIndex];
    return html`
      <div class="a2ui-tabs">
        <div
          class="a2ui-tab-bar"
          role="tablist"
          aria-label=${getAccessibilityLabel(props.accessibility)}
          aria-description=${getAccessibilityDescription(props.accessibility)}
        >
          ${(_b3 = props.tabs) == null ? void 0 : _b3.map((tab, i) => html`
              <button
                type="button"
                role="tab"
                id="${this.domId}-tab-${i}"
                aria-selected=${i === this.activeIndex ? "true" : "false"}
                aria-controls=${tabPanelId}
                class=${classMap({
      "a2ui-tab-button": true,
      "a2ui-tab-button-active": i === this.activeIndex
    })}
                @click=${() => this.activeIndex = i}
              >
                ${tab.title}
              </button>
            `)}
        </div>
        <div
          class="a2ui-tab-content"
          role="tabpanel"
          id=${tabPanelId}
          aria-labelledby=${activeTab ? `${this.domId}-tab-${this.activeIndex}` : nothing}
        >
          ${activeTab ? html`${this.renderNode(activeTab.child)}` : nothing}
        </div>
      </div>
    `;
  }
};
A2uiLitTabs.tagName = "a2ui-tabs";
A2uiLitTabs.styles = css`
    .a2ui-tabs {
      display: flex;
      flex-direction: column;
      width: 100%;
    }
    .a2ui-tab-bar {
      display: flex;
      border-bottom: var(--a2ui-tabs-border, 2px solid var(--a2ui-color-border, #eee));
      gap: var(--a2ui-spacing-m, 16px);
    }
    .a2ui-tab-button {
      padding: var(--a2ui-spacing-s, 8px) var(--a2ui-spacing-m, 16px);
      border: none;
      background: var(--a2ui-tabs-header-background, transparent);
      cursor: pointer;
      font-weight: 500;
      color: var(--a2ui-tabs-header-color, var(--a2ui-text-caption-color, #666));
      border-bottom: 2px solid transparent;
      margin-bottom: -2px;
    }
    .a2ui-tab-button.a2ui-tab-button-active {
      background: var(--a2ui-tabs-header-background-active, transparent);
      color: var(--a2ui-tabs-header-color-active, var(--a2ui-color-primary, #007bff));
      border-bottom: 2px solid var(--a2ui-color-primary, #007bff);
    }
    .a2ui-tab-content {
      padding: var(--a2ui-tabs-content-padding, var(--a2ui-spacing-m, 16px) 0);
    }
  `;
__decorate4([
  state()
], A2uiLitTabs.prototype, "activeIndex", void 0);

// ../node_modules/.pnpm/@lit+context@1.1.6/node_modules/@lit/context/development/lib/context-request-event.js
var ContextRequestEvent = class extends Event {
  /**
   *
   * @param context the context key to request
   * @param contextTarget the original context target of the requester
   * @param callback the callback that should be invoked when the context with the specified key is available
   * @param subscribe when, true indicates we want to subscribe to future updates
   */
  constructor(context, contextTarget, callback, subscribe) {
    super("context-request", { bubbles: true, composed: true });
    this.context = context;
    this.contextTarget = contextTarget;
    this.callback = callback;
    this.subscribe = subscribe ?? false;
  }
};

// ../node_modules/.pnpm/@lit+context@1.1.6/node_modules/@lit/context/development/lib/create-context.js
function createContext(key) {
  return key;
}

// ../node_modules/.pnpm/@lit+context@1.1.6/node_modules/@lit/context/development/lib/controllers/context-consumer.js
var ContextConsumer = class {
  constructor(host, contextOrOptions, callback, subscribe) {
    this.subscribe = false;
    this.provided = false;
    this.value = void 0;
    this._callback = (value, unsubscribe) => {
      if (this.unsubscribe) {
        if (this.unsubscribe !== unsubscribe) {
          this.provided = false;
          this.unsubscribe();
        }
        if (!this.subscribe) {
          this.unsubscribe();
        }
      }
      this.value = value;
      this.host.requestUpdate();
      if (!this.provided || this.subscribe) {
        this.provided = true;
        if (this.callback) {
          this.callback(value, unsubscribe);
        }
      }
      this.unsubscribe = unsubscribe;
    };
    this.host = host;
    if (contextOrOptions.context !== void 0) {
      const options = contextOrOptions;
      this.context = options.context;
      this.callback = options.callback;
      this.subscribe = options.subscribe ?? false;
    } else {
      this.context = contextOrOptions;
      this.callback = callback;
      this.subscribe = subscribe ?? false;
    }
    this.host.addController(this);
  }
  hostConnected() {
    this.dispatchRequest();
  }
  hostDisconnected() {
    if (this.unsubscribe) {
      this.unsubscribe();
      this.unsubscribe = void 0;
    }
  }
  dispatchRequest() {
    this.host.dispatchEvent(new ContextRequestEvent(this.context, this.host, this._callback, this.subscribe));
  }
};

// ../node_modules/.pnpm/@lit+context@1.1.6/node_modules/@lit/context/development/lib/decorators/consume.js
function consume({ context, subscribe }) {
  return (protoOrTarget, nameOrContext) => {
    if (typeof nameOrContext === "object") {
      nameOrContext.addInitializer(function() {
        new ContextConsumer(this, {
          context,
          callback: (value) => {
            protoOrTarget.set.call(this, value);
          },
          subscribe
        });
      });
    } else {
      protoOrTarget.constructor.addInitializer((element) => {
        new ContextConsumer(element, {
          context,
          callback: (value) => {
            element[nameOrContext] = value;
          },
          subscribe
        });
      });
    }
  };
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/basic_catalog/context/markdown.js
var markdown2 = createContext(Symbol.for("A2UIMarkdown"));

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/basic_catalog/context/context.js
var Context = {
  markdown: markdown2
};

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/basic_catalog/components/Text.js
var __decorate5 = function(decorators, target, key, desc2) {
  var c = arguments.length, r = c < 3 ? target : desc2 === null ? desc2 = Object.getOwnPropertyDescriptor(target, key) : desc2, d2;
  if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc2);
  else for (var i = decorators.length - 1; i >= 0; i--) if (d2 = decorators[i]) r = (c < 3 ? d2(r) : c > 3 ? d2(target, key, r) : d2(target, key)) || r;
  return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var NON_MARKDOWN_VARIANTS = /* @__PURE__ */ new Set(["h1", "h2", "h3", "h4", "h5", "caption"]);
var A2uiBasicTextElement = class extends BasicCatalogA2uiLitElement {
  render() {
    const props = this.controller.props;
    if (!props)
      return nothing;
    const variant = props.variant || "body";
    const text = typeof props.text === "string" ? props.text : String(props.text ?? "");
    const flexStyle = typeof props.weight === "number" ? `flex: ${props.weight};` : nothing;
    const a11yLabel = getAccessibilityLabel(props.accessibility);
    const a11yDescription = getAccessibilityDescription(props.accessibility);
    if (NON_MARKDOWN_VARIANTS.has(variant)) {
      let content = html`${text}`;
      switch (variant) {
        case "h1":
          content = html`<h1 aria-label=${a11yLabel} aria-description=${a11yDescription}>
            ${text}
          </h1>`;
          break;
        case "h2":
          content = html`<h2 aria-label=${a11yLabel} aria-description=${a11yDescription}>
            ${text}
          </h2>`;
          break;
        case "h3":
          content = html`<h3 aria-label=${a11yLabel} aria-description=${a11yDescription}>
            ${text}
          </h3>`;
          break;
        case "h4":
          content = html`<h4 aria-label=${a11yLabel} aria-description=${a11yDescription}>
            ${text}
          </h4>`;
          break;
        case "h5":
          content = html`<h5 aria-label=${a11yLabel} aria-description=${a11yDescription}>
            ${text}
          </h5>`;
          break;
        case "caption":
          return html`<span
            class="a2ui-text a2ui-text-caption"
            style=${flexStyle}
            role=${a11yLabel !== nothing ? "note" : nothing}
            aria-label=${a11yLabel}
            aria-description=${a11yDescription}
            ><em>${text}</em></span
          >`;
      }
      return html`<span class="a2ui-text a2ui-text-${variant}" style=${flexStyle}
        >${content}</span
      >`;
    }
    const renderedMarkdown = markdown(text, this.markdownRenderer);
    return html`<span
      class="a2ui-text a2ui-text-${variant}"
      style=${flexStyle}
      role=${a11yLabel !== nothing ? "note" : nothing}
      aria-label=${a11yLabel}
      aria-description=${a11yDescription}
      >${renderedMarkdown}</span
    >`;
  }
};
A2uiBasicTextElement.tagName = "a2ui-basic-text";
A2uiBasicTextElement.styles = css`
    :host {
      display: contents;
    }
    .a2ui-text p,
    .a2ui-text h1,
    .a2ui-text h2,
    .a2ui-text h3,
    .a2ui-text h4,
    .a2ui-text h5,
    .a2ui-text h6,
    .a2ui-text ol,
    .a2ui-text ul,
    .a2ui-text li,
    .a2ui-text blockquote,
    .a2ui-text pre {
      margin: var(--_a2ui-text-margin, 0);
    }
    .a2ui-text {
      color: var(--_a2ui-text-color, var(--a2ui-text-color-text, var(--a2ui-color-on-background)));
    }
    .a2ui-text h1,
    .a2ui-text h2,
    .a2ui-text h3,
    .a2ui-text h4,
    .a2ui-text h5,
    .a2ui-text h6 {
      font-family: var(--a2ui-font-family-title, inherit);
      line-height: var(--a2ui-line-height-headings, 1.2);
    }
    .a2ui-text h1 {
      font-size: var(--a2ui-font-size-2xl);
    }
    .a2ui-text h2 {
      font-size: var(--a2ui-font-size-xl);
    }
    .a2ui-text h3 {
      font-size: var(--a2ui-font-size-l);
    }
    .a2ui-text p,
    .a2ui-text h4 {
      font-size: var(--a2ui-font-size-m);
    }
    .a2ui-text h5 {
      font-size: var(--a2ui-font-size-s);
    }
    .a2ui-text p {
      line-height: var(--a2ui-line-height-body, 1.5);
    }
    .a2ui-text.a2ui-text-caption {
      font-size: var(--a2ui-font-size-xs);
      color: var(--a2ui-text-caption-color, light-dark(#666, #aaa));
    }
    .a2ui-text a {
      color: var(--a2ui-text-a-color, inherit);
      font-weight: var(--a2ui-text-a-font-weight, inherit);
    }
  `;
__decorate5([
  consume({ context: Context.markdown, subscribe: true })
], A2uiBasicTextElement.prototype, "markdownRenderer", void 0);

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/basic_catalog/components/TextField.js
var A2uiBasicTextFieldElement = class extends BasicCatalogA2uiLitElement {
  render() {
    const props = this.controller.props;
    if (!props)
      return nothing;
    const isInvalid = props.isValid === false;
    const onInput = (e) => {
      var _a4;
      return (_a4 = props.setValue) == null ? void 0 : _a4.call(props, e.target.value);
    };
    let type = "text";
    if (props.variant === "number")
      type = "number";
    if (props.variant === "obscured")
      type = "password";
    const classes = { "a2ui-textfield": true, "a2ui-invalid": isInvalid };
    const placeholder = "placeholder" in props && props.placeholder || nothing;
    const inputId = `${this.domId}-input`;
    const a11yLabel = getAccessibilityLabel(props.accessibility);
    const a11yDescription = getAccessibilityDescription(props.accessibility);
    const errorId = getValidationErrorId(this.domId, props);
    return html`
      ${props.label ? html`<label for=${inputId}>${props.label}</label>` : nothing}
      ${props.variant === "longText" ? html`<textarea
            id=${inputId}
            class=${classMap(classes)}
            placeholder=${placeholder}
            aria-label=${a11yLabel}
            aria-description=${a11yDescription}
            aria-invalid=${isInvalid ? "true" : nothing}
            aria-describedby=${errorId}
            .value=${props.value || ""}
            @input=${onInput}
          ></textarea>` : html`<input
            id=${inputId}
            type=${type}
            class=${classMap(classes)}
            placeholder=${placeholder}
            aria-label=${a11yLabel}
            aria-description=${a11yDescription}
            aria-invalid=${isInvalid ? "true" : nothing}
            aria-describedby=${errorId}
            .value=${props.value || ""}
            @input=${onInput}
          />`}
      ${renderValidationErrors(this.domId, props)}
    `;
  }
};
A2uiBasicTextFieldElement.tagName = "a2ui-basic-textfield";
A2uiBasicTextFieldElement.styles = css`
    :host,
    a2ui-basic-textfield {
      display: flex;
      flex-direction: column;
      width: var(--a2ui-textfield-width, 100%);
      gap: var(--a2ui-spacing-xs, 0.25rem);
    }
    .a2ui-textfield {
      box-sizing: border-box;
      width: 100%;
      background-color: var(--a2ui-color-input, #fff);
      color: var(--a2ui-color-on-input, #333);
      border: var(--a2ui-textfield-border, var(--a2ui-border));
      border-radius: var(--a2ui-textfield-border-radius, var(--a2ui-spacing-m));
      padding: var(--a2ui-textfield-padding, var(--a2ui-spacing-m));
      font-family: inherit;
    }
    .a2ui-textfield:focus {
      outline: none;
      border-color: var(--a2ui-textfield-color-border-focus, var(--a2ui-color-primary, #17e));
    }
    .a2ui-textfield.a2ui-invalid {
      border-color: var(--a2ui-textfield-color-error, red);
    }
    label {
      font-size: var(
        --a2ui-textfield-label-font-size,
        var(--a2ui-label-font-size, var(--a2ui-font-size-s))
      );
      font-weight: var(--a2ui-textfield-label-font-weight, var(--a2ui-label-font-weight, bold));
    }
    .a2ui-error-message {
      color: var(--a2ui-textfield-color-error, red);
      font-size: var(--a2ui-font-size-xs, 0.75rem);
    }
  `;

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/basic_catalog/components/Video.js
var A2uiVideoElement = class extends BasicCatalogA2uiLitElement {
  render() {
    const props = this.controller.props;
    if (!props)
      return nothing;
    const safeUrl = sanitizeMediaUrl(props.url);
    const safePosterUrl = "posterUrl" in props ? sanitizeMediaUrl(props.posterUrl) : void 0;
    return html`
      <div class="a2ui-video-container">
        <video
          src=${safeUrl ?? nothing}
          poster=${safePosterUrl ?? nothing}
          controls
          class="a2ui-video"
          aria-label=${getAccessibilityLabel(props.accessibility)}
          aria-description=${getAccessibilityDescription(props.accessibility)}
        >
          Your browser does not support the video tag.
        </video>
      </div>
    `;
  }
};
A2uiVideoElement.tagName = "a2ui-video";
A2uiVideoElement.styles = css`
    .a2ui-video-container {
      width: 100%;
      max-width: 100%;
    }
    .a2ui-video {
      width: 100%;
      height: auto;
      display: block;
      border-radius: var(--a2ui-video-border-radius, 0);
    }
  `;

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/catalogs/basic/v1/components/basic_components.js
var WeightSchema = specDef("Weight", external_exports.number().describe("The relative weight of this component within a Row or Column. This is similar to the CSS 'flex-grow' property. Note: this may ONLY be set when the component is a direct descendant of a Row or Column."));
var TextApi = {
  name: "Text",
  schema: spec(external_exports.object({
    "text": DynamicStringSchema.describe("REF:#/$defs/DynamicString|The text content to display. While simple Markdown formatting is supported (i.e. without HTML, images, or links), utilizing dedicated UI components is generally preferred for a richer and more structured presentation."),
    "variant": external_exports.enum(["caption", "body"]).default("body").describe("A hint for the base text style.").optional(),
    "weight": WeightSchema.optional()
  }).strict(), { mixins: [] })
};
var ImageApi = {
  name: "Image",
  schema: spec(external_exports.object({
    "url": DynamicStringSchema.describe("REF:#/$defs/DynamicString|The URL of the image to display."),
    "description": DynamicStringSchema.describe("REF:#/$defs/DynamicString|Accessibility text for the image.").optional(),
    "fit": external_exports.enum(["contain", "cover", "fill", "none", "scaleDown"]).default("fill").describe("Specifies how the image should be resized to fit its container. This corresponds to the CSS 'object-fit' property.").optional(),
    "variant": external_exports.enum(["icon", "avatar", "smallFeature", "mediumFeature", "largeFeature", "header"]).default("mediumFeature").describe("A hint for the image size and style.").optional(),
    "weight": WeightSchema.optional()
  }).strict(), { mixins: [] })
};
var IconApi = {
  name: "Icon",
  schema: spec(external_exports.object({
    "name": external_exports.union([
      external_exports.enum([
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
        "fastForward",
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
        "pause",
        "payment",
        "person",
        "phone",
        "photo",
        "play",
        "print",
        "refresh",
        "rewind",
        "search",
        "send",
        "settings",
        "share",
        "shoppingCart",
        "skipNext",
        "skipPrevious",
        "star",
        "starHalf",
        "starOff",
        "stop",
        "upload",
        "visibility",
        "visibilityOff",
        "volumeDown",
        "volumeMute",
        "volumeOff",
        "volumeUp",
        "warning"
      ]),
      spec(external_exports.object({
        "svgPath": DynamicStringSchema.describe("REF:#/$defs/DynamicString")
      }), { closure: "additionalProperties" }),
      DataBindingSchema.describe("REF:#/$defs/DataBinding")
    ]).describe("The name of the icon to display."),
    "weight": WeightSchema.optional()
  }).strict(), { mixins: [] })
};
var VideoApi = {
  name: "Video",
  schema: spec(external_exports.object({
    "url": DynamicStringSchema.describe("REF:#/$defs/DynamicString|The URL of the video to display."),
    "posterUrl": DynamicStringSchema.describe("REF:#/$defs/DynamicString|The URL of the poster image to display before the video plays.").optional(),
    "weight": WeightSchema.optional()
  }).strict(), { mixins: [] })
};
var AudioPlayerApi = {
  name: "AudioPlayer",
  schema: spec(external_exports.object({
    "url": DynamicStringSchema.describe("REF:#/$defs/DynamicString|The URL of the audio to be played."),
    "description": DynamicStringSchema.describe("REF:#/$defs/DynamicString|A description of the audio, such as a title or summary.").optional(),
    "weight": WeightSchema.optional()
  }).strict(), { mixins: [] })
};
var RowApi = {
  name: "Row",
  schema: spec(external_exports.object({
    "children": ChildListSchema.describe("REF:#/$defs/ChildList|Defines the children. Use an array of strings for a fixed set of children, or a template object to generate children from a data list. Children cannot be defined inline, they must be referred to by ID."),
    "justify": external_exports.enum(["center", "end", "spaceAround", "spaceBetween", "spaceEvenly", "start", "stretch"]).default("start").describe("Defines the arrangement of children along the main axis (horizontally). Use 'spaceBetween' to push items to the edges, or 'start'/'end'/'center' to pack them together.").optional(),
    "align": external_exports.enum(["start", "center", "end", "stretch"]).default("stretch").describe("Defines the alignment of children along the cross axis (vertically). This is similar to the CSS 'align-items' property, but uses camelCase values (e.g., 'start').").optional(),
    "weight": WeightSchema.optional()
  }).describe("A layout component that arranges its children horizontally. To create a grid layout, nest Columns within this Row.").strict(), { mixins: [] })
};
var ColumnApi = {
  name: "Column",
  schema: spec(external_exports.object({
    "children": ChildListSchema.describe("REF:#/$defs/ChildList|Defines the children. Use an array of strings for a fixed set of children, or a template object to generate children from a data list. Children cannot be defined inline, they must be referred to by ID."),
    "justify": external_exports.enum(["start", "center", "end", "spaceBetween", "spaceAround", "spaceEvenly", "stretch"]).default("start").describe("Defines the arrangement of children along the main axis (vertically). Use 'spaceBetween' to push items to the edges (e.g. header at top, footer at bottom), or 'start'/'end'/'center' to pack them together.").optional(),
    "align": external_exports.enum(["center", "end", "start", "stretch"]).default("stretch").describe("Defines the alignment of children along the cross axis (horizontally). This is similar to the CSS 'align-items' property.").optional(),
    "weight": WeightSchema.optional()
  }).describe("A layout component that arranges its children vertically. To create a grid layout, nest Rows within this Column.").strict(), { mixins: [] })
};
var ListApi = {
  name: "List",
  schema: spec(external_exports.object({
    "children": ChildListSchema.describe("REF:#/$defs/ChildList|Defines the children. Use an array of strings for a fixed set of children, or a template object to generate children from a data list."),
    "direction": external_exports.enum(["vertical", "horizontal"]).default("vertical").describe("The direction in which the list items are laid out.").optional(),
    "align": external_exports.enum(["start", "center", "end", "stretch"]).default("stretch").describe("Defines the alignment of children along the cross axis.").optional(),
    "weight": WeightSchema.optional()
  }).strict(), { mixins: [] })
};
var CardApi = {
  name: "Card",
  schema: spec(external_exports.object({
    "child": ChildSchema.describe("REF:#/$defs/Child|The ID of the single child component to be rendered inside the card. To display multiple elements, you MUST wrap them in a layout component (like Column or Row) and pass that container's ID here. Do NOT pass multiple IDs or a non-existent ID."),
    "weight": WeightSchema.optional()
  }).strict(), { mixins: [] })
};
var TabsApi = {
  name: "Tabs",
  schema: spec(external_exports.object({
    "tabs": external_exports.array(spec(external_exports.object({
      "title": DynamicStringSchema.describe("REF:#/$defs/DynamicString|The tab title."),
      "child": ChildSchema.describe("REF:#/$defs/Child|The ID of the child component.")
    }), { closure: "additionalProperties" })).min(1).describe("An array of objects, where each object defines a tab with a title and a child component."),
    "weight": WeightSchema.optional()
  }).strict(), { mixins: [] })
};
var ModalApi = {
  name: "Modal",
  schema: spec(external_exports.object({
    "trigger": ChildSchema.describe("REF:#/$defs/Child|The ID of the component that opens the modal when interacted with (e.g., a button)."),
    "content": ChildSchema.describe("REF:#/$defs/Child|The ID of the component to be displayed inside the modal."),
    "weight": WeightSchema.optional()
  }).strict(), { mixins: [] })
};
var DividerApi = {
  name: "Divider",
  schema: spec(external_exports.object({
    "axis": external_exports.enum(["horizontal", "vertical"]).default("horizontal").describe("The orientation of the divider.").optional(),
    "weight": WeightSchema.optional()
  }).strict(), { mixins: [] })
};
var ButtonApi = {
  name: "Button",
  schema: spec(external_exports.object({
    "@checks": external_exports.array(CheckRuleSchema.describe("REF:#/$defs/CheckRule")).describe("A list of validation check rules to perform on the component.").optional(),
    "child": ChildSchema.describe("REF:#/$defs/Child|The ID of the child component. Use a 'Text' component for a labeled button. Only use an 'Icon' if the requirements explicitly ask for an icon-only button."),
    "variant": external_exports.enum(["default", "primary", "borderless"]).default("default").describe("A hint for the button style. If omitted, a default button style is used. 'primary' indicates this is the main call-to-action button. 'borderless' means the button has no visual border or background, making its child content appear like a clickable link.").optional(),
    "action": ActionSchema.describe("REF:#/$defs/Action"),
    "weight": WeightSchema.optional()
  }).strict(), { mixins: ["Checkable"] })
};
var TextFieldApi = {
  name: "TextField",
  schema: spec(external_exports.object({
    "@checks": external_exports.array(CheckRuleSchema.describe("REF:#/$defs/CheckRule")).describe("A list of validation check rules to perform on the component.").optional(),
    "label": DynamicStringSchema.describe("REF:#/$defs/DynamicString|The text label for the input field."),
    "value": DynamicStringSchema.describe("REF:#/$defs/DynamicString|The value of the text field."),
    "placeholder": DynamicStringSchema.describe("REF:#/$defs/DynamicString|The placeholder text for the input field.").optional(),
    "variant": external_exports.enum(["longText", "number", "shortText", "obscured"]).default("shortText").describe("The type of input field to display.").optional(),
    "weight": WeightSchema.optional()
  }).strict(), { mixins: ["Checkable"] })
};
var CheckBoxApi = {
  name: "CheckBox",
  schema: spec(external_exports.object({
    "@checks": external_exports.array(CheckRuleSchema.describe("REF:#/$defs/CheckRule")).describe("A list of validation check rules to perform on the component.").optional(),
    "label": DynamicStringSchema.describe("REF:#/$defs/DynamicString|The text to display next to the checkbox."),
    "value": DynamicBooleanSchema.describe("REF:#/$defs/DynamicBoolean|The current state of the checkbox (true for checked, false for unchecked)."),
    "weight": WeightSchema.optional()
  }).strict(), { mixins: ["Checkable"] })
};
var ChoicePickerApi = {
  name: "ChoicePicker",
  schema: spec(external_exports.object({
    "@checks": external_exports.array(CheckRuleSchema.describe("REF:#/$defs/CheckRule")).describe("A list of validation check rules to perform on the component.").optional(),
    "label": DynamicStringSchema.describe("REF:#/$defs/DynamicString|The label for the group of options.").optional(),
    "variant": external_exports.enum(["multipleSelection", "mutuallyExclusive"]).default("mutuallyExclusive").describe("A hint for how the choice picker should be displayed and behave.").optional(),
    "options": external_exports.array(spec(external_exports.object({
      "label": DynamicStringSchema.describe("REF:#/$defs/DynamicString|The text to display for this option."),
      "value": external_exports.string().describe("The stable value associated with this option.")
    }), { closure: "additionalProperties" })).describe("The list of available options to choose from."),
    "value": DynamicStringListSchema.describe("REF:#/$defs/DynamicStringList|The list of currently selected values. This should be bound to a string array in the data model."),
    "displayStyle": external_exports.enum(["checkbox", "chips"]).default("checkbox").describe("The display style of the component.").optional(),
    "filterable": external_exports.boolean().default(false).describe("If true, displays a search input to filter the options.").optional(),
    "weight": WeightSchema.optional()
  }).describe("A component that allows selecting one or more options from a list.").strict(), { mixins: ["Checkable"] })
};
var SliderApi = {
  name: "Slider",
  schema: spec(external_exports.object({
    "@checks": external_exports.array(CheckRuleSchema.describe("REF:#/$defs/CheckRule")).describe("A list of validation check rules to perform on the component.").optional(),
    "label": DynamicStringSchema.describe("REF:#/$defs/DynamicString|The label for the slider.").optional(),
    "min": external_exports.number().default(0).describe("The minimum value of the slider.").optional(),
    "max": external_exports.number().describe("The maximum value of the slider."),
    "value": DynamicNumberSchema.describe("REF:#/$defs/DynamicNumber|The current value of the slider."),
    "steps": external_exports.number().int().min(1).describe("The number of discrete divisions in the slider range. If specified, the slider will snap to discrete values.").optional(),
    "weight": WeightSchema.optional()
  }).strict(), { mixins: ["Checkable"], required: ["value", "max"] })
};
var DateTimeInputApi = {
  name: "DateTimeInput",
  schema: spec(external_exports.object({
    "@checks": external_exports.array(CheckRuleSchema.describe("REF:#/$defs/CheckRule")).describe("A list of validation check rules to perform on the component.").optional(),
    "value": DynamicStringSchema.describe("REF:#/$defs/DynamicString|The selected date and/or time value in ISO 8601 format. If not yet set, initialize with an empty string."),
    "enableDate": external_exports.boolean().default(false).describe("If true, allows the user to select a date.").optional(),
    "enableTime": external_exports.boolean().default(false).describe("If true, allows the user to select a time.").optional(),
    "min": spec(DynamicStringSchema.describe("REF:#/$defs/DynamicString|The minimum allowed date/time in ISO 8601 format."), {
      allOf: [
        {
          if: { type: "string" },
          then: { oneOf: [{ format: "date" }, { format: "time" }, { format: "date-time" }] }
        }
      ]
    }).optional(),
    "max": spec(DynamicStringSchema.describe("REF:#/$defs/DynamicString|The maximum allowed date/time in ISO 8601 format."), {
      allOf: [
        {
          if: { type: "string" },
          then: { oneOf: [{ format: "date" }, { format: "time" }, { format: "date-time" }] }
        }
      ]
    }).optional(),
    "label": DynamicStringSchema.describe("REF:#/$defs/DynamicString|The text label for the input field.").optional(),
    "weight": WeightSchema.optional()
  }).strict(), { mixins: ["Checkable"] })
};
var BASIC_COMPONENTS = [
  TextApi,
  ImageApi,
  IconApi,
  VideoApi,
  AudioPlayerApi,
  RowApi,
  ColumnApi,
  ListApi,
  CardApi,
  TabsApi,
  ModalApi,
  DividerApi,
  ButtonApi,
  TextFieldApi,
  CheckBoxApi,
  ChoicePickerApi,
  SliderApi,
  DateTimeInputApi
];
var BASIC_CATALOG_DOCUMENT_OPTIONS = {
  schemaUri: "https://json-schema.org/draft/2020-12/schema",
  schemaId: "https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json",
  title: "A2UI Basic Catalog",
  description: "Unified catalog of basic A2UI components and functions.",
  instructions: 'For layout, use the Row and Column components to organize other components.\n\n## Catalog Guidelines\n\n1. String Concatenation & Formatting: A2UI does not support binary operators like \'+\' or formatting symbols. To concatenate strings or dynamically inject data bindings into text, you must use the catalog function `formatString(value)` where the value string contains placeholders formatted as `${expression}`:\n   formatString("Hello ${/user/name}")\n\n2. Strict Hierarchy: You must strictly adhere to the requested component nesting and hierarchy. If the prompt specifies that a component is \'inside\' or \'contained in\' another component, you MUST place it as a child of that specific component, not as a sibling or in a different container.\n\n3. Validation Checks: When components support validation checks, specify any custom error messages directly as the \'message\' inside the check. Do NOT create separate text-display components to display validation errors.\n\n## Examples\n\nExample 1: Dynamic text form\n```json\n[\n  {\n    "version": "1.0",\n    "createSurface": {\n      "surfaceId": "main",\n      "catalogId": "https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json",\n      "components": [\n        {\n          "id": "root",\n          "component": "Column",\n          "children": ["repField", "valueField"]\n        },\n        {\n          "id": "repField",\n          "component": "TextField",\n          "label": "Representative",\n          "value": {"@path": "/form/rep"},\n          "placeholder": "Enter name"\n        },\n        {\n          "id": "valueField",\n          "component": "TextField",\n          "label": "Deal Value",\n          "value": {"@path": "/form/value"},\n          "placeholder": "0.00",\n          "variant": "number",\n          "@checks": [\n            {\n              "condition": {\n                "@call": "required",\n                "args": {"value": {"@path": "/form/value"}}\n              },\n              "message": "Deal value is required."\n            }\n          ]\n        }\n      ],\n      "dataModel": {\n        "form": {\n          "rep": "John Doe",\n          "value": 1500.00\n        }\n      }\n    }\n  }\n]\n```\n\nExample 2: Dynamic list with templates\n```json\n[\n  {\n    "version": "1.0",\n    "createSurface": {\n      "surfaceId": "main",\n      "catalogId": "https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json",\n      "components": [\n        {\n          "id": "root",\n          "component": "Card",\n          "child": "breedList"\n        },\n        {\n          "id": "breedList",\n          "component": "List",\n          "children": {\n            "path": "/breeds",\n            "componentId": "breedTemplate"\n          },\n          "direction": "horizontal"\n        },\n        {\n          "id": "breedTemplate",\n          "component": "Image",\n          "url": {"@path": "url"}\n        }\n      ],\n      "dataModel": {\n        "breeds": [\n          {\n            "url": "https://example.com/poodle.jpg"\n          },\n          {\n            "url": "https://example.com/lab.jpg"\n          }\n        ]\n      }\n    }\n  }\n]\n```',
  declaredProtocolVersion: "1.0",
  commonTypesUri: "common_types.json"
};

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/catalogs/basic/v1/components/index.js
var A2uiAudioPlayer = toWebComponentImplementation(A2uiAudioPlayerElement, AudioPlayerApi);
var A2uiButton = toWebComponentImplementation(A2uiBasicButtonElement, ButtonApi);
var A2uiCard = toWebComponentImplementation(A2uiCardElement, CardApi);
var A2uiCheckBox = toWebComponentImplementation(A2uiCheckBoxElement, CheckBoxApi);
var A2uiChoicePicker = toWebComponentImplementation(A2uiChoicePickerElement, ChoicePickerApi);
var A2uiColumn = toWebComponentImplementation(A2uiBasicColumnElement, ColumnApi);
var A2uiDateTimeInput = toWebComponentImplementation(A2uiDateTimeInputElement, DateTimeInputApi);
var A2uiDivider = toWebComponentImplementation(A2uiDividerElement, DividerApi);
var A2uiIcon = toWebComponentImplementation(A2uiIconElement, IconApi);
var A2uiImage = toWebComponentImplementation(A2uiImageElement, ImageApi);
var A2uiList = toWebComponentImplementation(A2uiListElement, ListApi);
var A2uiModal = toWebComponentImplementation(A2uiLitModal, ModalApi);
var A2uiRow = toWebComponentImplementation(A2uiBasicRowElement, RowApi);
var A2uiSlider = toWebComponentImplementation(A2uiSliderElement, SliderApi);
var A2uiTabs = toWebComponentImplementation(A2uiLitTabs, TabsApi);
var A2uiText = toWebComponentImplementation(A2uiBasicTextElement, TextApi);
var A2uiTextField = toWebComponentImplementation(A2uiBasicTextFieldElement, TextFieldApi);
var A2uiVideo = toWebComponentImplementation(A2uiVideoElement, VideoApi);

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/catalogs/basic/v1/functions/basic_functions.js
var AndImplementation = createAndImplementation(AndApi, { truthy: isTruthyOrValid });
var OrImplementation = createOrImplementation(OrApi, { truthy: isTruthyOrValid });
var NotImplementation = createNotImplementation(NotApi, { truthy: isTruthyOrValid });
var FormatStringImplementation = createFormatStringImplementation(FormatStringApi);
function createFormatNumberImplementation2(locale) {
  return createFormatNumberImplementation(FormatNumberApi, locale);
}
var FormatNumberImplementation = createFormatNumberImplementation2();
function createFormatCurrencyImplementation2(locale) {
  return createFormatCurrencyImplementation(FormatCurrencyApi, locale);
}
var FormatCurrencyImplementation = createFormatCurrencyImplementation2();
function createFormatDateImplementation2(locale) {
  return createFormatDateImplementation(FormatDateApi, locale);
}
var FormatDateImplementation = createFormatDateImplementation2();
function createPluralizeImplementation2(locale) {
  return createPluralizeImplementation(PluralizeApi, locale);
}
var PluralizeImplementation = createPluralizeImplementation2();
var OpenUrlImplementation = createOpenUrlImplementation(OpenUrlApi);
function createBasicCatalogFunctions(options) {
  const locale = options == null ? void 0 : options.locale;
  return [
    ...V10_VALIDATION_FUNCTION_IMPLEMENTATIONS,
    FormatStringImplementation,
    createFormatNumberImplementation2(locale),
    createFormatCurrencyImplementation2(locale),
    createFormatDateImplementation2(locale),
    createPluralizeImplementation2(locale),
    OpenUrlImplementation,
    AndImplementation,
    OrImplementation,
    NotImplementation,
    IndexImplementation
  ];
}
var BASIC_FUNCTIONS = createBasicCatalogFunctions();

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/catalogs/basic/v1/catalog.js
var basicCatalog = new Catalog("https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json", "1.0", [
  A2uiText,
  A2uiImage,
  A2uiIcon,
  A2uiVideo,
  A2uiAudioPlayer,
  A2uiRow,
  A2uiColumn,
  A2uiList,
  A2uiCard,
  A2uiTabs,
  A2uiModal,
  A2uiDivider,
  A2uiButton,
  A2uiTextField,
  A2uiCheckBox,
  A2uiChoicePicker,
  A2uiSlider,
  A2uiDateTimeInput
], BASIC_FUNCTIONS, {
  themeSchema: BasicCatalogThemeSchema,
  ...BASIC_CATALOG_DOCUMENT_OPTIONS
});

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/v1_0/schemas/agent_to_renderer.json
var agent_to_renderer_default = {
  $schema: "https://json-schema.org/draft/2020-12/schema",
  $id: "https://a2ui.org/specification/v1_0/agent_to_renderer.json",
  title: "A2UI Message Schema",
  description: "Describes a JSON payload for an A2UI message, which is used to dynamically construct and update user interfaces.",
  type: "object",
  oneOf: [
    { $ref: "#/$defs/CreateSurfaceMessage" },
    { $ref: "#/$defs/UpdateComponentsMessage" },
    { $ref: "#/$defs/UpdateDataModelMessage" },
    { $ref: "#/$defs/DeleteSurfaceMessage" },
    { $ref: "#/$defs/CallRendererFunctionMessage" },
    { $ref: "#/$defs/AgentFunctionResponseMessage" }
  ],
  $defs: {
    CreateSurfaceMessage: {
      type: "object",
      properties: {
        version: {
          const: "1.0"
        },
        createSurface: {
          type: "object",
          description: "Signals the renderer to create a new surface and begin rendering it. Creating a surface implicitly instantiates the canonical 'Surface' container component ('common_types.json#/$defs/Surface') with 'child': 'root'. It is an error to try to create a surface with an existing ID without first deleting it; surfaceId MUST be globally unique for the renderer's lifetime. The component tree and initial data model may be provided inline via 'components' and 'dataModel', or sent later in 'updateComponents' and/or 'updateDataModel' messages for the same surfaceId.",
          properties: {
            surfaceId: {
              type: "string",
              description: "The unique identifier for the UI surface to be rendered. It must be globally unique for the renderer's lifetime."
            },
            catalogId: {
              type: "string",
              description: "A string that uniquely identifies the default catalog for this surface. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. 'mycompany.com:somecatalog'. Components that do not explicitly specify @catalogId and function calls that do not explicitly specify catalogId will use this surface-level default catalogId."
            },
            sendDataModel: {
              type: "boolean",
              description: "If true, the renderer will send the full data model of this surface in the metadata of every A2A message sent to the agent that created the surface. Defaults to false."
            },
            components: {
              $ref: "#/$defs/ComponentsList"
            },
            dataModel: {
              type: "object",
              description: "The initial root data model object for the surface.",
              additionalProperties: true
            },
            metadata: {
              type: "object",
              description: "Optional surface-level metadata.",
              properties: {
                extensions: {
                  $ref: "common_types.json#/$defs/Extensions"
                }
              },
              additionalProperties: false
            }
          },
          required: ["surfaceId"],
          additionalProperties: false
        }
      },
      required: ["createSurface", "version"],
      additionalProperties: false
    },
    Component: {
      description: "A UI component for the surface, combining baseline envelope properties with the catalog component definition.",
      allOf: [
        {
          $ref: "common_types.json#/$defs/ComponentCommon"
        },
        {
          $ref: "catalog.json#/$defs/anyComponent"
        },
        {
          type: "object",
          properties: {
            component: {
              not: {
                const: "Surface"
              }
            }
          }
        }
      ],
      unevaluatedProperties: false
    },
    ComponentsList: {
      type: "array",
      description: "A list containing UI components for the surface.",
      minItems: 1,
      items: {
        $ref: "#/$defs/Component"
      }
    },
    UpdateComponentsMessage: {
      type: "object",
      properties: {
        version: {
          const: "1.0"
        },
        updateComponents: {
          type: "object",
          description: "Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an 'id' of 'root' to serve as the root of the component tree. The createSurface message MUST have been previously sent for this surfaceId.",
          properties: {
            surfaceId: {
              type: "string",
              description: "The unique identifier for the UI surface to be updated. It must be globally unique for the renderer's lifetime."
            },
            components: {
              $ref: "#/$defs/ComponentsList"
            }
          },
          required: ["surfaceId", "components"],
          additionalProperties: false
        }
      },
      required: ["updateComponents", "version"],
      additionalProperties: false
    },
    UpdateDataModelMessage: {
      type: "object",
      properties: {
        version: {
          const: "1.0"
        },
        updateDataModel: {
          type: "object",
          description: "Updates the data model for an existing surface. This message can be sent multiple times to update the data model. The createSurface message MUST have been previously sent for this surfaceId.",
          properties: {
            surfaceId: {
              type: "string",
              description: "The unique identifier for the UI surface this data model update applies to. It must be globally unique for the renderer's lifetime."
            },
            path: {
              type: "string",
              description: "An optional path to a location within the data model (e.g., '/user/name'). If omitted, or set to '/', refers to the entire data model."
            },
            value: {
              description: "The data to be updated in the data model. To delete the key/value at 'path', set 'value' explicitly to null."
            }
          },
          required: ["surfaceId", "value"],
          additionalProperties: false
        }
      },
      required: ["updateDataModel", "version"],
      additionalProperties: false
    },
    DeleteSurfaceMessage: {
      type: "object",
      properties: {
        version: {
          const: "1.0"
        },
        deleteSurface: {
          type: "object",
          description: "Signals the renderer to delete the surface identified by 'surfaceId'. The createSurface message MUST have been previously sent for this surfaceId.",
          properties: {
            surfaceId: {
              type: "string",
              description: "The unique identifier for the UI surface to be deleted. It must be globally unique for the renderer's lifetime."
            }
          },
          required: ["surfaceId"],
          additionalProperties: false
        }
      },
      required: ["deleteSurface", "version"],
      additionalProperties: false
    },
    CallRendererFunctionMessage: {
      type: "object",
      properties: {
        version: {
          const: "1.0"
        },
        callRendererFunction: {
          type: "object",
          description: "Signals the renderer to execute a function locally on behalf of the agent.",
          properties: {
            surfaceId: {
              type: "string",
              description: "Optional ID of the surface whose data model provides the evaluation context for this call. If omitted, the function executes in a surface-independent root context with an empty data model."
            },
            functionCallId: {
              $ref: "common_types.json#/$defs/CallId",
              description: "Unique ID for this instance of the function call. The renderer MUST copy this ID into the return response."
            },
            callFunction: {
              allOf: [
                {
                  $ref: "common_types.json#/$defs/FunctionCall"
                },
                {
                  required: ["catalogId"]
                }
              ]
            }
          },
          required: ["functionCallId", "callFunction"],
          additionalProperties: false
        }
      },
      required: ["callRendererFunction", "version"],
      additionalProperties: false
    },
    AgentFunctionResponseMessage: {
      type: "object",
      properties: {
        version: {
          const: "1.0"
        },
        agentFunctionResponse: {
          $ref: "common_types.json#/$defs/FunctionResponse"
        }
      },
      required: ["agentFunctionResponse", "version"],
      additionalProperties: false
    }
  }
};

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/v1_0/index.js
var Schemas = {
  A2uiMessageSchemaRaw: agent_to_renderer_default
};
export {
  A2uiAudioPlayer,
  A2uiButton,
  A2uiCard,
  A2uiCatalogError,
  A2uiCheckBox,
  A2uiChoicePicker,
  A2uiColumn,
  A2uiController,
  A2uiDataError,
  A2uiDateTimeInput,
  A2uiDivider,
  A2uiError,
  A2uiExpressionError,
  A2uiIcon,
  A2uiImage,
  A2uiIntegrityError,
  A2uiList,
  A2uiLitElement,
  A2uiModal,
  A2uiRecursionError,
  A2uiRow,
  A2uiRpcError,
  A2uiSlider,
  A2uiStateError,
  A2uiTabs,
  A2uiText,
  A2uiTextField,
  A2uiValidationError,
  A2uiVideo,
  AccessibilityAttributesSchema,
  ActionMessageSchema,
  ActionSchema,
  AgentFunction,
  AgentFunctionResponseMessageSchema,
  AgentToRendererMessageSchema,
  AndApi,
  AndImplementation,
  AnyComponentSchema,
  AudioPlayerApi,
  BASIC_COMPONENTS,
  BASIC_FUNCTIONS,
  BASIC_FUNCTION_APIS,
  BaseVersionAdapter,
  BasicCatalogThemeSchema,
  ButtonApi,
  CallAgentFunctionMessageSchema,
  CallIdSchema,
  CallRendererFunctionMessageSchema,
  CardApi,
  Catalog,
  CheckBoxApi,
  CheckRuleSchema,
  CheckableSchema,
  ChildListSchema,
  ChildSchema,
  ChoicePickerApi,
  ColumnApi,
  CommonSchemas,
  ComponentCommonSchema,
  ComponentContext,
  ComponentDefinitionSchema,
  ComponentIdSchema,
  ComponentModel,
  ComponentsListSchema,
  Context,
  CreateSurfaceMessageSchema,
  DEFAULT_CATALOG_COMPATIBILITY,
  DataBindingSchema,
  DataContext,
  DataModel,
  DateTimeInputApi,
  DeleteSurfaceMessageSchema,
  DividerApi,
  DynamicBooleanSchema,
  DynamicNumberSchema,
  DynamicStringListSchema,
  DynamicStringSchema,
  DynamicValueSchema,
  EmailApi,
  EmailV1Point0Api,
  EmailV1Point0Implementation,
  ErrorMessageSchema,
  EventEmitter,
  ExpressionParser,
  ExtensionsSchema,
  FormatCurrencyApi,
  FormatCurrencyImplementation,
  FormatDateApi,
  FormatDateImplementation,
  FormatNumberApi,
  FormatNumberImplementation,
  FormatStringApi,
  FormatStringImplementation,
  FunctionCallSchema,
  FunctionCallValidationSchemaSchema,
  FunctionCommonSchema,
  FunctionDefinitionSchema,
  FunctionResponseSchema,
  GenericBinder,
  IconApi,
  ImageApi,
  IndexApi,
  IndexImplementation,
  IndexSystemFunctionSchema,
  JsonComponentApi,
  JsonFunctionApi,
  LeafDefinitionSchema,
  LengthApi,
  LengthV1Point0Api,
  LengthV1Point0Implementation,
  ListApi,
  MAX_ARRAY_INDEX,
  MAX_DYNAMIC_CHILD_LIST_SIZE,
  MAX_DYNAMIC_VALUE_DEPTH,
  MAX_EXPRESSION_PARTS,
  MAX_EXPRESSION_TEMPLATE_LENGTH,
  MAX_GLOBAL_DEPTH,
  MAX_REGEX_PATTERN_CODE_POINTS,
  MAX_REGEX_VALUE_CODE_POINTS,
  MessageProcessor,
  ModalApi,
  NodeResolver,
  NotApi,
  NotImplementation,
  NumericApi,
  NumericV1Point0Api,
  NumericV1Point0Implementation,
  OpenUrlApi,
  OpenUrlImplementation,
  OrApi,
  OrImplementation,
  PLACEHOLDER_TYPE,
  PayloadValidator,
  PluralizeApi,
  PluralizeImplementation,
  RELAXED_PATH_PATTERN,
  RELAXED_VALIDATION,
  RegexApi,
  RegexSyntaxError,
  RegexV1Point0Api,
  RegexV1Point0Implementation,
  RendererCapabilitiesSchema,
  RendererFunctionResponseMessageSchema,
  RendererToAgentMessageSchema,
  RequiredApi,
  RequiredV1Point0Api,
  RequiredV1Point0Implementation,
  ResolvedBinding,
  RowApi,
  RpcErrorCode,
  RpcHandler,
  STRICT_VALIDATION,
  SUPPORTED_PROTOCOL_VERSIONS,
  SYSTEM_FUNCTIONS,
  Schemas,
  SliderApi,
  SpecVersion,
  SurfaceComponentsModel,
  SurfaceGroupModel,
  SurfaceModel,
  SurfaceSchema,
  TabsApi,
  TemplateChildListSchema,
  TextApi,
  TextFieldApi,
  BasicCatalogThemeSchema as ThemeSchema,
  UpdateComponentsMessageSchema,
  UpdateDataModelMessageSchema,
  V08_CHILD_REF_OPTIONS,
  V09_CHILD_REF_OPTIONS,
  V10RendererCapabilitiesSchema,
  V10_CHILD_REF_OPTIONS,
  V10_SPEC_FUNCTION_APIS,
  V10_STANDARD_DEFS,
  V10_VALIDATION_FUNCTION_APIS,
  V10_VALIDATION_FUNCTION_IMPLEMENTATIONS,
  ValidationResultSchema,
  VersionAdapterFactory,
  VideoApi,
  WeightSchema,
  WritableBinding,
  _PRIVATE_DEFAULT_SIGNAL_IMPLEMENTATION,
  analyzeChildRefSchema,
  analyzeRegex,
  assertUax31Identifier,
  basicCatalog,
  batchWrite,
  bindHostAccessibility,
  buildComponentRefMap,
  checkRegexSafety,
  childList,
  childRefKindOf,
  cloneMetadata,
  componentId,
  computeColorVariant,
  computed,
  createAccessibilityTargets,
  createBasicCatalogFunctions,
  createFormatCurrencyImplementation2 as createFormatCurrencyImplementation,
  createFormatDateImplementation2 as createFormatDateImplementation,
  createFormatNumberImplementation2 as createFormatNumberImplementation,
  createFunctionImplementation,
  createPluralizeImplementation2 as createPluralizeImplementation,
  defaultVersionAdapterFactory,
  dynamicBoolean,
  dynamicNumber,
  dynamicString,
  dynamicStringList,
  dynamicValue,
  effect,
  extractEnvelopeErrorContext,
  extractRefFields,
  formatZodIssue,
  getComponentReferences,
  getKnownSchemaKeys,
  getMarkdownRenderer,
  getSafeChildList,
  getValue,
  injectBasicCatalogStyles,
  isAgentFunction,
  isCatalogVersionCompatible,
  isChildListSchema,
  isChildOrChildListSchema,
  isChildSchema,
  isComponentNode,
  isSignal,
  isSingleAtKey,
  isValidCssColor,
  isValidUax31Identifier,
  isWebComponentImplementation,
  isWritable,
  mapErrorToRendererMessage,
  markChildRef,
  markdown,
  metadataEquals,
  normalizeJsonPointer,
  parseRegexSubset,
  peekValue,
  registerKnownActionsProvider,
  registerUniversalElement,
  renderA2uiNode,
  resolveContextIndex,
  sameBinding,
  sanitizeMediaUrl,
  scrapeComponentBehavior,
  scrapeSchemaBehavior,
  setMarkdownRenderer,
  setSignalImplementation,
  setValue,
  signal,
  spec,
  specDef,
  unescapeObjectKey,
  validateFunctionArgs,
  validateMetadata,
  validateRecursionAndPaths,
  validateReservedDirectives
};
/*! Bundled license information:

@lit/reactive-element/development/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/development/reactive-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/development/lit-html.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-element/development/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/development/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/development/decorators/custom-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/development/decorators/property.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/development/decorators/state.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/development/decorators/event-options.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/development/decorators/base.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/development/decorators/query.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/development/decorators/query-all.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/development/decorators/query-async.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/development/decorators/query-assigned-elements.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/development/decorators/query-assigned-nodes.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/development/directive.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/development/directive-helpers.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/development/async-directive.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/development/directives/unsafe-html.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/development/directives/class-map.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/development/directives/repeat.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/development/directives/style-map.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/development/directives/ref.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/context/development/lib/context-request-event.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/context/development/lib/create-context.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/context/development/lib/controllers/context-consumer.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/context/development/lib/value-notifier.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/context/development/lib/controllers/context-provider.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/context/development/lib/context-root.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/context/development/lib/decorators/provide.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/context/development/lib/decorators/consume.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/context/development/index.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
//# sourceMappingURL=@a2ui_web_core_v1_0.js.map
