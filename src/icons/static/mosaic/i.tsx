import { forwardRef } from "react";
import { IconBase } from "../../../core/IconBase.js";
import type { StaticIconProps } from "../../../core/icon.types.js";

export const ImageIconSolid = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox="0 0 512 512"
      html={"<path d=\"M0 400V-16H512V400H0ZM48 32V352H464V32H48ZM80 320V64L160 144L208 96L304 192L432 64V320H80ZM232 240C232 218 214 200 192 200C170 200 152 218 152 240C152 262 170 280 192 280C214 280 232 262 232 240Z\" fill=\"currentColor\" transform=\"translate(0 448) scale(1 -1)\" />"}
    />
  ),
);

export const ImagesIconSolid = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox="0 0 512 512"
      html={"<path d=\"M80 400V64H512V400H80ZM128 112V352H464V112H128ZM0 336V-16H448V32H48V336H0ZM160 320V144L216 200L256 160L336 240L432 144V320H160ZM272 264C272 251 261 240 248 240C235 240 224 251 224 264C224 277 235 288 248 288C261 288 272 277 272 264Z\" fill=\"currentColor\" transform=\"translate(0 448) scale(1 -1)\" />"}
    />
  ),
);

export const InboxIconSolid = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox="0 0 448 512"
      html={"<path d=\"M0 416V80H160V144H64V352H384V144H288V80H448V416H0ZM0 48V32C0 -3 29 -32 64 -32H384C419 -32 448 -3 448 32V48H288C288 30 274 16 256 16H192C174 16 160 30 160 48H0Z\" fill=\"currentColor\" transform=\"translate(0 448) scale(1 -1)\" />"}
    />
  ),
);
