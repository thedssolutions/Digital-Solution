import {jsx as _jsx} from "react/jsx-runtime";import React from "react";

const Button = ({
  label,
  link,
  style,
  rel,
}




) => {
  return (
    _jsx('a', {
      href: link,
      target: link.startsWith("http") ? "_blank" : "_self",
      rel: `noopener noreferrer ${
        rel ? (rel === "follow" ? "" : rel) : "nofollow"
      }`,
      className: `btn mb-4 me-4 hover:text-white  hover:no-underline ${
        style === "outline" ? "btn-outline-primary" : "btn-primary"
      }`,
 children: 
      label
    })
  );
};

export default Button;
