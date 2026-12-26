---
title: Data and actions
chapter: '02 / 04'
description: Trace a form value from an @path binding to an outbound action.
---

# Data and actions

A **surface** is a region of UI with a component tree and its own data model. The layout and values live together, so changing a value doesn't require sending the layout again.

## Keep two views in sync {#binding}

Edit the restaurant name. Both the text below the field and the `name` in **Data** change. Open **Messages** to see how the input's `value` and the label's `text` point to the same path.

<ClientOnly><ExampleViewer name="data-lab" /></ClientOnly>

`{ "@path": "/name" }` reads `name` from the root of this surface's data model. The field can also write to that path. An agent could change the same value by sending just this message:

```json
{
  "version": "1.0",
  "updateDataModel": {
    "surfaceId": "data-lab",
    "path": "/name",
    "value": "Ocean Café"
  }
}
```

## Require a valid input {#checks}

Type a name and then clear it. The field shows a validation error and the button becomes disabled. The field doesn't control the button directly: each declares the same `@checks` rule.

<ClientOnly><ExampleViewer name="form" /></ClientOnly>

Look for `required` in **Messages**. It checks the current value at `/name`. The `@call` expression invokes a function from the catalog.

## Read the latest values on click {#action}

Set the party size to 4 and select **Patio**. Both changes stay local. Click **Submit reservation**, then inspect `action.context` in **Events**.

<ClientOnly><ExampleViewer name="action-lab" /></ClientOnly>

This excerpt from the button's `action` uses paths. When you click, the event contains values instead, such as `seating: ["patio"]`.

```json
{
  "event": {
    "name": "submit_booking",
    "context": {
      "partySize": { "@path": "/partySize" },
      "seating": { "@path": "/seating" }
    }
  }
}
```

This demo only records actions. To display a confirmation, forward the action to an agent and process the messages it returns.
