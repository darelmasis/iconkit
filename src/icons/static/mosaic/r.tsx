import { forwardRef } from "react";
import { IconBase } from "../../../core/IconBase.js";
import type { StaticIconProps } from "../../../core/icon.types.js";

export const RectangleIconSolid = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox="0 0 512 512"
      html={"<path d=\"M512 0H0V384H512V0ZM48 336V48H80V304H464V336H48Z\" fill=\"currentColor\" transform=\"translate(0 448) scale(1 -1)\" />"}
    />
  ),
);

export const RectanglePortraitIconSolid = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox="0 0 384 512"
      html={"<path d=\"M384 -64H0V448H384V-64ZM48 400V-16H80V368H336V400H48Z\" fill=\"currentColor\" transform=\"translate(0 448) scale(1 -1)\" />"}
    />
  ),
);

export const RectangleTallIconSolid = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox="0 0 352 512"
      html={"<path d=\"M352 -128H0V512H352V-128ZM48 464V-80H80V432H304V464H48Z\" fill=\"currentColor\" transform=\"translate(0 448) scale(1 -1)\" />"}
    />
  ),
);

export const RectangleWideIconSolid = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox="0 0 640 512"
      html={"<path d=\"M640 16H0V368H640V16ZM48 320V64H80V288H592V320H48Z\" fill=\"currentColor\" transform=\"translate(0 448) scale(1 -1)\" />"}
    />
  ),
);
