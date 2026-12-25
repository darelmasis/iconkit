import { forwardRef } from "react";
import { IconBase } from "../../../core/IconBase.js";
import type { StaticIconProps } from "../../../core/icon.types.js";

export const QuestionIconRegular = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox="0 0 448 560"
      html={"<path d=\"M112 504V448H336V504H112ZM56 448V392H112V448H56ZM336 448V392H392V448H336ZM0 392V280H56V392H0ZM392 392V168H448V392H392ZM336 168V112H392V168H336ZM196 112V56H336V112H196ZM196 0V-112H252V0H196Z\" fill=\"currentColor\" transform=\"translate(0 490) scale(1 -1)\" />"}
    />
  ),
);

export const QuoteLeftIconRegular = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox="0 0 560 560"
      html={"<path d=\"M112 420V364H224V420H112ZM448 420V364H560V420H448ZM56 364V308H112V364H56ZM392 364V308H448V364H392ZM0 308V28H56V196H168V28H224V252H56V308H0ZM336 308V28H392V196H504V28H560V252H392V308H336ZM56 28V-28H168V28H56ZM392 28V-28H504V28H392Z\" fill=\"currentColor\" transform=\"translate(0 490) scale(1 -1)\" />"}
    />
  ),
);
