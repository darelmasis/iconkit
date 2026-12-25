import { forwardRef } from "react";
import { IconBase } from "../../../core/IconBase.js";
import type { StaticIconProps } from "../../../core/icon.types.js";

export const JoystickIconSemibold = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox="0 0 512 512"
      html={"<path d=\"M210 446C116 460 37 324 112 253C124 239 142 224 166 224C165 193 165 185 164 158C111 153 9 186 2 106C1 79 0 70 1 48C1 28 1 19 2 -7C3 -37 28 -60 58 -60C153 -60 225 -62 320 -64C350 -65 405 -64 435 -64C473 -67 513 -49 512 -6C512 16 511 51 511 72C510 97 520 139 485 145C461 162 427 150 399 154L400 169C402 211 338 214 336 173L335 155C299 155 264 155 228 156C229 166 229 184 229 193C229 202 229 218 230 227C276 234 316 274 310 324C317 387 276 441 210 446ZM174 375C189 393 235 376 238 368C250 359 251 319 245 305C235 289 205 288 187 288C179 288 173 287 167 288C132 313 146 349 174 375ZM228 158ZM349 0C249 2 166 4 66 4C64 35 64 65 66 96C110 95 152 94 195 93C279 91 363 91 447 90C447 62 448 31 448 1C425 -1 372 0 349 0Z\" fill=\"currentColor\" transform=\"translate(0 448) scale(1 -1)\" />"}
    />
  ),
);
