import { forwardRef } from "react";
import { IconBase } from "../../../core/IconBase.js";
import type { StaticIconProps } from "../../../core/icon.types.js";

export const KeyIconSolid = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox="0 0 512 512"
      html={"<path d=\"M336 448C239 448 160 369 160 272C160 255 162 238 167 223L0 56V-64H144V32H240V124C268 106 301 96 336 96C433 96 512 175 512 272C512 369 433 448 336 448ZM256 272 336 352 416 272 336 192 256 272Z\" fill=\"currentColor\" transform=\"translate(0 448) scale(1 -1)\" />"}
    />
  ),
);
