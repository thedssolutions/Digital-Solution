import { jsx as _jsx } from "react/jsx-runtime";
import React from "react";

function Tab({ name, children }) {
  return _jsx("div", { "data-name": name, children: children });
}

export default Tab;
