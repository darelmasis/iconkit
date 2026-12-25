import { forwardRef } from "react";
import { IconBase } from "../../../core/IconBase.js";
import type { StaticIconProps } from "../../../core/icon.types.js";

export const QuestionIconSolid = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox="0 0 504 560"
      html={"<path d=\"M168 210H259C271 210 280 219 280 231C280 243 271 252 259 252H0C0 391 113 504 252 504C391 504 504 391 504 252C504 164 459 86 390 41C389 42 387 42 385 42H301C289 42 280 33 280 21C280 9 289 0 301 0H336V-112H168V210Z\" fill=\"currentColor\" transform=\"translate(0 490) scale(1 -1)\" />"}
    />
  ),
);

export const QuoteLeftIconSolid = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox="0 0 504 560"
      html={"<path d=\"M280 357C280 407 321 448 371 448H504V266H385C373 266 364 257 364 245C364 233 373 224 385 224H504V-56H280V245C280 257 271 266 259 266H119C107 266 98 257 98 245C98 233 107 224 119 224H238V-56H0V336C0 398 50 448 112 448H274C252 424 238 392 238 357C238 345 247 336 259 336C271 336 280 345 280 357Z\" fill=\"currentColor\" transform=\"translate(0 490) scale(1 -1)\" />"}
    />
  ),
);
