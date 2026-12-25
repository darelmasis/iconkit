import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareCodeIconLight as SquareCodeIconLightClassic, SquareCodeIconRegular as SquareCodeIconRegularClassic, SquareCodeIconSolid as SquareCodeIconSolidClassic, SquareCodeIconThin as SquareCodeIconThinClassic } from "../static/classic/s.js";
import { SquareCodeIconDefault as SquareCodeIconDefaultDuotone, SquareCodeIconLight as SquareCodeIconLightDuotone, SquareCodeIconRegular as SquareCodeIconRegularDuotone, SquareCodeIconThin as SquareCodeIconThinDuotone } from "../static/duotone/s.js";
import { SquareCodeIconDuoRegular as SquareCodeIconDuoRegularJelly, SquareCodeIconFillRegular as SquareCodeIconFillRegularJelly, SquareCodeIconRegular as SquareCodeIconRegularJelly } from "../static/jelly/s.js";
import { SquareCodeIconLight as SquareCodeIconLightSharp, SquareCodeIconRegular as SquareCodeIconRegularSharp, SquareCodeIconSolid as SquareCodeIconSolidSharp, SquareCodeIconThin as SquareCodeIconThinSharp } from "../static/sharp/s.js";
import { SquareCodeIconLight as SquareCodeIconLightSharpDuotone, SquareCodeIconRegular as SquareCodeIconRegularSharpDuotone, SquareCodeIconSolid as SquareCodeIconSolidSharpDuotone, SquareCodeIconThin as SquareCodeIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareCodeIconLightClassic,
    "regular": SquareCodeIconRegularClassic,
    "solid": SquareCodeIconSolidClassic,
    "thin": SquareCodeIconThinClassic,
  },
  "duotone": {
    "default": SquareCodeIconDefaultDuotone,
    "light": SquareCodeIconLightDuotone,
    "regular": SquareCodeIconRegularDuotone,
    "thin": SquareCodeIconThinDuotone,
  },
  "jelly": {
    "duo-regular": SquareCodeIconDuoRegularJelly,
    "fill-regular": SquareCodeIconFillRegularJelly,
    "regular": SquareCodeIconRegularJelly,
  },
  "sharp": {
    "light": SquareCodeIconLightSharp,
    "regular": SquareCodeIconRegularSharp,
    "solid": SquareCodeIconSolidSharp,
    "thin": SquareCodeIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareCodeIconLightSharpDuotone,
    "regular": SquareCodeIconRegularSharpDuotone,
    "solid": SquareCodeIconSolidSharpDuotone,
    "thin": SquareCodeIconThinSharpDuotone,
  },
};

export const SquareCodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
