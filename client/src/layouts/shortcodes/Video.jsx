import {jsxs as _jsxs, jsx as _jsx} from "react/jsx-runtime";import React from "react";

function Video({
  title,
  width = 500,
  height = "auto",
  src,
  ...rest
}





) {
  return (
    _jsxs('video', {
      className: "overflow-hidden rounded-lg" ,
      width: width,
      height: height,
      controls: true,
      ...rest,
 children: [
      _jsx('source', {
        src: src.match(/^http/) ? src : `/videos/${src}`,
        type: "video/mp4",}
      )
      , title
    ]})
  );
}

export default Video;
