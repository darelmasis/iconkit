import { forwardRef } from "react";
import { IconBase } from "../../../core/IconBase.js";
import type { StaticIconProps } from "../../../core/icon.types.js";

export const KeyIconSolid = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox="0 0 616 560"
      html={"<path d=\"M406 84C522 84 616 178 616 294C616 410 522 504 406 504C290 504 196 410 196 294C196 273 199 252 205 233L0 28V-112H140L181 -71L146 -36C138 -28 138 -14 146 -6C154 2 168 2 176 -6L211 -41L265 13L230 48C222 56 222 70 230 78C238 86 252 86 260 78L295 43L345 93C364 87 385 84 406 84ZM406 350C375 350 350 325 350 294C350 282 341 273 329 273C317 273 308 282 308 294C308 348 352 392 406 392C460 392 504 348 504 294C504 240 460 196 406 196C394 196 385 205 385 217C385 229 394 238 406 238C437 238 462 263 462 294C462 325 437 350 406 350Z\" fill=\"currentColor\" transform=\"translate(0 490) scale(1 -1)\" />"}
    />
  ),
);
