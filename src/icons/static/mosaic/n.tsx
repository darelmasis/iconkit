import { forwardRef } from "react";
import { IconBase } from "../../../core/IconBase.js";
import type { StaticIconProps } from "../../../core/icon.types.js";

export const NewspaperIconSolid = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox="0 0 512 512"
      html={"<path d=\"M80 400V48C80 39 73 32 64 32C55 32 48 39 48 48V320H0V48C0 13 29 -16 64 -16H448C483 -16 512 13 512 48V400H80ZM144 224V336H288V224H144ZM336 304V336H448V304H336ZM336 224V256H448V224H336ZM144 144V176H448V144H144ZM144 64V96H448V64H144Z\" fill=\"currentColor\" transform=\"translate(0 448) scale(1 -1)\" />"}
    />
  ),
);

export const NotdefIconSolid = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox="0 0 384 512"
      html={"<path d=\"M384 -64H0V448H384V-64ZM48 400V373L173 192L48 11V-16H68L192 164L316 -16H336V11L211 192L336 373V400H316L192 220L68 400H48Z\" fill=\"currentColor\" transform=\"translate(0 448) scale(1 -1)\" />"}
    />
  ),
);
