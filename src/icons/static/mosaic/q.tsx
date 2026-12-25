import { forwardRef } from "react";
import { IconBase } from "../../../core/IconBase.js";
import type { StaticIconProps } from "../../../core/icon.types.js";

export const QuestionIconSolid = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox="0 0 352 512"
      html={"<path d=\"M176 448C79 448 0 369 0 272H128C128 298 150 320 176 320C203 320 224 298 224 272C224 245 203 224 176 224H128V96H176C273 96 352 175 352 272C352 369 273 448 176 448ZM176 176C229 176 272 219 272 272H304C304 201 247 144 176 144V176ZM176 64C141 64 112 35 112 0C112 -35 141 -64 176 -64C211 -64 240 -35 240 0C240 35 211 64 176 64Z\" fill=\"currentColor\" transform=\"translate(0 448) scale(1 -1)\" />"}
    />
  ),
);

export const QuoteLeftIconSolid = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox="0 0 448 512"
      html={"<path d=\"M96 368C43 368 0 325 0 272V16H192V240H96C78 240 64 254 64 272C64 290 78 304 96 304H160V368H96ZM352 368C299 368 256 325 256 272V16H448V240H352C334 240 320 254 320 272C320 290 334 304 352 304H416V368H352Z\" fill=\"currentColor\" transform=\"translate(0 448) scale(1 -1)\" />"}
    />
  ),
);
