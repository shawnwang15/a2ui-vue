import {
  ResolvedBinding,
  effect,
  getValue,
  signal
} from "./chunk-2XD6DNLQ.js";

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/element_connected_event.js
var A2UI_ELEMENT_CONNECTED_EVENT = "a2ui-element-connected";
var connectedElements = /* @__PURE__ */ new WeakSet();
function dispatchA2uiElementConnected(element) {
  var _a;
  if (connectedElements.has(element) || !element.isConnected || !(element.context ?? ((_a = element.node) == null ? void 0 : _a.context))) {
    return;
  }
  connectedElements.add(element);
  element.dispatchEvent(new CustomEvent(A2UI_ELEMENT_CONNECTED_EVENT, { bubbles: true, composed: true }));
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/host_accessibility.js
var HOST_ACCESSIBILITY_SETTERS = {
  // Forwarded to inner semantic controls or container groups by components.
  "label": () => {
  },
  "description": () => {
  },
  "live": (host, a11y) => {
    const live = a11y && "live" in a11y ? a11y.live : void 0;
    setOrRemove(host, "aria-live", live != null ? String(live) : void 0);
  },
  "hidden": (host, a11y) => {
    const hidden = a11y && Object.hasOwn(a11y, "hidden") ? a11y.hidden : void 0;
    setOrRemove(host, "aria-hidden", typeof hidden === "boolean" ? String(hidden) : void 0);
    const isHidden = hidden === true;
    if (host.inert !== isHidden) {
      host.inert = isHidden;
    }
    host.toggleAttribute("inert", isHidden);
  }
};
var HOST_ACCESSIBILITY_SETTER_LIST = Object.values(HOST_ACCESSIBILITY_SETTERS);
function setHostAccessibilityAttributes(host, a11y) {
  for (const setAttribute of HOST_ACCESSIBILITY_SETTER_LIST) {
    setAttribute(host, a11y);
  }
}
function createAccessibilityTargets() {
  return { target: signal(null), errors: signal(null) };
}
function bindHostAccessibility(host, node, targets) {
  const accessibility = new HostAccessibility(host);
  const atLeastV10 = isNodeAtLeastV10(node);
  const stop = effect(() => {
    accessibility.apply(hostAccessibilityState(getValue(node.props), atLeastV10), getValue(targets.target), getValue(targets.errors), `${node.id}-error`);
  });
  return () => {
    stop();
    accessibility.apply({}, null, null, "");
  };
}
function hasValidationErrors(props) {
  var _a;
  return (props == null ? void 0 : props.isValid) === false && Boolean((_a = props.validationErrors) == null ? void 0 : _a.length);
}
function unwrap(value) {
  return value instanceof ResolvedBinding ? value.value : value;
}
function isNodeAtLeastV10(node, context) {
  var _a, _b;
  return ((_b = (_a = (node == null ? void 0 : node.context) ?? context) == null ? void 0 : _a.dataContext) == null ? void 0 : _b.atLeastV10) ?? false;
}
function resolveAccessibilityProps(props, isAtLeastV10) {
  if (!props || typeof props !== "object")
    return void 0;
  const record = props;
  const keys = isAtLeastV10 ? ["@accessibility"] : ["@accessibility", "accessibility"];
  for (const key of keys) {
    const value = unwrap(record[key]);
    if (value && typeof value === "object" && !Array.isArray(value)) {
      return value;
    }
  }
  return void 0;
}
function hostAccessibilityState(props, isAtLeastV10) {
  const accessibility = resolveAccessibilityProps(props, isAtLeastV10);
  const validationErrors = unwrap(props["validationErrors"]);
  return {
    accessibility: accessibility !== void 0 ? Object.fromEntries(Object.entries(accessibility).map(([key, value]) => [key, unwrap(value)])) : void 0,
    isValid: unwrap(props["isValid"]),
    validationErrors: Array.isArray(validationErrors) ? validationErrors : void 0
  };
}
function attributeText(value) {
  return value === void 0 || value === null || value === "" ? void 0 : String(value);
}
function setOrRemove(element, name, value) {
  if (value === void 0) {
    if (element.hasAttribute(name)) {
      element.removeAttribute(name);
    }
  } else if (element.getAttribute(name) !== value) {
    element.setAttribute(name, value);
  }
}
var HostAccessibility = class {
  constructor(host) {
    this.host = host;
    this.written = /* @__PURE__ */ new Map();
  }
  /**
   * Sets the attributes for `state` and removes the ones a previous call set
   * that no longer apply.
   *
   * @param state The host accessibility state.
   * @param target The element for the label, description and validation
   *     state, or `null` to label the host.
   * @param errors The element showing the validation errors, or `null`.
   * @param errorsId The `id` given to `errors` when it has none.
   */
  apply(state, target, errors, errorsId) {
    var _a;
    const { accessibility } = state;
    setHostAccessibilityAttributes(this.host, accessibility);
    const labelled = target ?? this.host;
    if (this.labelled && this.labelled !== labelled) {
      this.clear(this.labelled);
    }
    this.labelled = labelled;
    const label = attributeText(accessibility == null ? void 0 : accessibility.label);
    const description = attributeText(accessibility == null ? void 0 : accessibility.description);
    if (labelled === this.host) {
      const named = label !== void 0 || description !== void 0;
      const keepsRole = this.host.hasAttribute("role") && !this.owns(this.host, "role");
      this.write(this.host, "role", named && !keepsRole ? "group" : void 0);
    }
    this.write(labelled, "aria-label", label);
    this.write(labelled, "aria-description", description);
    const showsErrors = target !== null && errors !== null && state.isValid === false && Boolean((_a = state.validationErrors) == null ? void 0 : _a.length);
    if (this.namedErrors && (this.namedErrors !== errors || !showsErrors)) {
      this.releaseErrorsId();
    }
    if (!target) {
      return;
    }
    this.write(target, "aria-invalid", state.isValid === false ? "true" : void 0);
    this.describe(target, showsErrors ? this.idOf(errors, errorsId) : void 0);
  }
  /**
   * Sets an attribute, or with `undefined` gives it back the value it had
   * before this binding first set it. An attribute it never set is left alone,
   * and so is one that someone else changed since.
   */
  write(element, name, value) {
    let attributes = this.written.get(element);
    const previous = attributes == null ? void 0 : attributes.get(name);
    const current = element.getAttribute(name);
    if (value === void 0) {
      if (!previous)
        return;
      if (current === previous.value) {
        setOrRemove(element, name, previous.original ?? void 0);
      }
      attributes.delete(name);
      if (attributes.size === 0) {
        this.written.delete(element);
      }
      return;
    }
    if (!attributes) {
      attributes = /* @__PURE__ */ new Map();
      this.written.set(element, attributes);
    }
    const original = previous && current === previous.value ? previous.original : current;
    attributes.set(name, { original, value });
    setOrRemove(element, name, value);
  }
  /** Whether `name` on `element` still has the value this binding wrote. */
  owns(element, name) {
    var _a;
    const previous = (_a = this.written.get(element)) == null ? void 0 : _a.get(name);
    return previous !== void 0 && element.getAttribute(name) === previous.value;
  }
  /**
   * Adds `id` to the target's `aria-describedby`, or with `undefined` removes
   * the token added before, keeping the tokens the component set.
   */
  describe(target, id) {
    const tokens = (target.getAttribute("aria-describedby") ?? "").split(/\s+/).filter((token) => token !== "" && token !== this.describedBy);
    this.describedBy = id !== void 0 && !tokens.includes(id) ? id : void 0;
    if (this.describedBy !== void 0) {
      tokens.push(this.describedBy);
    }
    setOrRemove(target, "aria-describedby", tokens.length ? tokens.join(" ") : void 0);
  }
  idOf(errors, errorsId) {
    if (!errors.id) {
      errors.id = errorsId;
      this.namedErrors = errors;
    }
    return errors.id;
  }
  /** Takes back every attribute this binding set on `element`. */
  clear(element) {
    var _a;
    for (const name of [...((_a = this.written.get(element)) == null ? void 0 : _a.keys()) ?? []]) {
      this.write(element, name, void 0);
    }
    if (element !== this.host) {
      this.describe(element, void 0);
    }
  }
  releaseErrorsId() {
    var _a;
    (_a = this.namedErrors) == null ? void 0 : _a.removeAttribute("id");
    this.namedErrors = void 0;
  }
};

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/is_web_component_implementation.js
function isWebComponentImplementation(api) {
  return typeof api === "object" && api !== null && "tagName" in api && typeof api.tagName === "string" && "element" in api && typeof api.element === "function";
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/markdown_renderer.js
var globalMarkdownRenderer;
function setMarkdownRenderer(renderer) {
  globalMarkdownRenderer = renderer;
}
function getMarkdownRenderer() {
  return globalMarkdownRenderer;
}

// ../node_modules/.pnpm/@a2ui+web_core@0.18.0/node_modules/@a2ui/web_core/src/universal/register_universal_element.js
var missingCustomElementsReported = false;
function registerUniversalElement(component) {
  if (typeof customElements === "undefined") {
    if (!missingCustomElementsReported) {
      missingCustomElementsReported = true;
      console.error(`Cannot register "${component.tagName}": \`customElements\` is not available in this environment, so universal components will not render.`);
    }
    return;
  }
  const existing = customElements.get(component.tagName);
  if (!existing) {
    customElements.define(component.tagName, component.element);
    return;
  }
  if (existing !== component.element && !(existing.prototype instanceof component.element)) {
    throw new Error(`Custom element tag name collision for "${component.tagName}": attempted to register ${component.element.name || "anonymous constructor"}, but tag name is already registered with ${existing.name || "another constructor"}.`);
  }
}

export {
  A2UI_ELEMENT_CONNECTED_EVENT,
  dispatchA2uiElementConnected,
  setHostAccessibilityAttributes,
  createAccessibilityTargets,
  bindHostAccessibility,
  hasValidationErrors,
  isNodeAtLeastV10,
  resolveAccessibilityProps,
  HostAccessibility,
  isWebComponentImplementation,
  registerUniversalElement,
  setMarkdownRenderer,
  getMarkdownRenderer
};
//# sourceMappingURL=chunk-X4TWIV3E.js.map
