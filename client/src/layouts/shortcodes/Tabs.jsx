import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
function _optionalChain(ops) {
  let lastAccessLHS = undefined;
  let value = ops[0];
  let i = 1;
  while (i < ops.length) {
    const op = ops[i];
    const fn = ops[i + 1];
    i += 2;
    if ((op === "optionalAccess" || op === "optionalCall") && value == null) {
      return undefined;
    }
    if (op === "access" || op === "optionalAccess") {
      lastAccessLHS = value;
      value = fn(value);
    } else if (op === "call" || op === "optionalCall") {
      value = fn((...args) => value.call(lastAccessLHS, ...args));
      lastAccessLHS = undefined;
    }
  }
  return value;
}
import { marked } from "marked";
import React, { useEffect, useRef, useState } from "react";

const Tabs = ({ children }) => {
  const [active, setActive] = useState(0);
  const [defaultFocus, setDefaultFocus] = useState(false);

  const tabRefs = useRef([]);
  useEffect(() => {
    if (defaultFocus) {
      //@ts-ignore
      _optionalChain([
        tabRefs,
        "access",
        (_) => _.current,
        "access",
        (_2) => _2[active],
        "optionalAccess",
        (_3) => _3.focus,
        "call",
        (_4) => _4(),
      ]);
    } else {
      setDefaultFocus(true);
    }
  }, [active]);

  const tabLinks = Array.from(
    children.props.value.matchAll(
      /<div\s+data-name="([^"]+)"[^>]*>((?:.|\n)*?)<\/div>/g,
    ),
    (match) => ({ name: match[1], children: match[0] }),
  );

  const handleKeyDown = (event, index) => {
    if (event.key === "Enter" || event.key === " ") {
      setActive(index);
    } else if (event.key === "ArrowRight") {
      setActive((active + 1) % tabLinks.length);
    } else if (event.key === "ArrowLeft") {
      setActive((active - 1 + tabLinks.length) % tabLinks.length);
    }
  };

  return _jsxs("div", {
    className: "tab",
    children: [
      _jsx("ul", {
        className: "tab-nav",
        children: tabLinks.map((item, index) =>
          _jsx(
            "li",
            {
              className: `tab-nav-item ${index === active && "active"}`,
              role: "tab",
              tabIndex: index === active ? 0 : -1,
              onKeyDown: (event) => handleKeyDown(event, index),
              onClick: () => setActive(index),
              //@ts-ignore
              ref: (ref) => (tabRefs.current[index] = ref),
              children: item.name,
            },
            index,
          ),
        ),
      }),
      tabLinks.map((item, i) =>
        _jsx(
          "div",
          {
            className: active === i ? "tab-content block px-5" : "hidden",

            dangerouslySetInnerHTML: {
              __html: marked.parse(item.children),
            },
          },
          i,
        ),
      ),
    ],
  });
};

export default Tabs;
