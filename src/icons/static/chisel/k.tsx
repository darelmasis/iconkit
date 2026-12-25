import { forwardRef } from "react";
import { IconBase } from "../../../core/IconBase.js";
import type { StaticIconProps } from "../../../core/icon.types.js";

export const KeyIconRegular = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox="0 0 336 576"
      html={"<path d=\"M288 360C288 349 285 342 282 337C278 332 271 327 261 323C240 315 208 312 168 312C128 312 96 315 75 323C65 327 58 332 55 337C51 342 48 349 48 360C48 371 51 378 55 383C58 388 65 393 75 397C96 405 128 408 168 408C208 408 240 405 261 397C271 393 278 388 282 383C285 378 288 371 288 360ZM336 360C336 409 317 446 284 471C253 494 211 504 168 504C125 504 83 494 52 471C19 446 0 409 0 360C0 311 19 274 52 249C78 230 110 220 144 217V24C144 -29 187 -72 240 -72H336V24H240C214 24 192 45 192 72H336V168H192V217C226 220 259 230 284 249C317 274 336 311 336 360Z\" fill=\"currentColor\" transform=\"translate(0 504) scale(1 -1)\" />"}
    />
  ),
);
