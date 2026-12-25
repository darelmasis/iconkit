import { forwardRef } from "react";
import { IconBase } from "../../../core/IconBase.js";
import type { StaticIconProps } from "../../../core/icon.types.js";

export const RectangleIconRegular = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox="0 0 528 576"
      html={"<path d=\"M24 456H0V-24H528V456H24ZM96 408H480V72H96V408Z\" fill=\"currentColor\" transform=\"translate(0 504) scale(1 -1)\" />"}
    />
  ),
);

export const RectanglePortraitIconRegular = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox="0 0 480 576"
      html={"<path d=\"M24 480H0V-48H480V480H24ZM96 432H432V48H96V432Z\" fill=\"currentColor\" transform=\"translate(0 504) scale(1 -1)\" />"}
    />
  ),
);

export const RectangleTallIconRegular = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox="0 0 432 576"
      html={"<path d=\"M24 504H0V-72H432V504H24ZM96 456H384V24H96V456Z\" fill=\"currentColor\" transform=\"translate(0 504) scale(1 -1)\" />"}
    />
  ),
);

export const RectangleWideIconRegular = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox="0 0 576 576"
      html={"<path d=\"M24 432H0V0H576V432H24ZM96 384H528V96H96V384Z\" fill=\"currentColor\" transform=\"translate(0 504) scale(1 -1)\" />"}
    />
  ),
);
