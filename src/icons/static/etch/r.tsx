import { forwardRef } from "react";
import { IconBase } from "../../../core/IconBase.js";
import type { StaticIconProps } from "../../../core/icon.types.js";

export const RectangleIconSolid = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox="0 0 560 560"
      html={"<path d=\"M0 420H560V-28H0ZM0 420Z\" fill=\"currentColor\" transform=\"translate(0 490) scale(1 -1)\" />"}
    />
  ),
);

export const RectanglePortraitIconSolid = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox="0 0 448 560"
      html={"<path d=\"M448 476V-84H0V476H448Z\" fill=\"currentColor\" transform=\"translate(0 490) scale(1 -1)\" />"}
    />
  ),
);

export const RectangleTallIconSolid = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox="0 0 392 560"
      html={"<path d=\"M392 532V-140H0V532H392Z\" fill=\"currentColor\" transform=\"translate(0 490) scale(1 -1)\" />"}
    />
  ),
);

export const RectangleWideIconSolid = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox="0 0 672 560"
      html={"<path d=\"M0 392H672V0H0ZM0 392Z\" fill=\"currentColor\" transform=\"translate(0 490) scale(1 -1)\" />"}
    />
  ),
);
