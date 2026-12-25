import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EyeDropperHalfIconLight as EyeDropperHalfIconLightClassic, EyeDropperHalfIconRegular as EyeDropperHalfIconRegularClassic, EyeDropperHalfIconSolid as EyeDropperHalfIconSolidClassic, EyeDropperHalfIconThin as EyeDropperHalfIconThinClassic } from "../static/classic/e.js";
import { EyeDropperHalfIconDefault as EyeDropperHalfIconDefaultDuotone, EyeDropperHalfIconLight as EyeDropperHalfIconLightDuotone, EyeDropperHalfIconRegular as EyeDropperHalfIconRegularDuotone, EyeDropperHalfIconThin as EyeDropperHalfIconThinDuotone } from "../static/duotone/e.js";
import { EyeDropperHalfIconLight as EyeDropperHalfIconLightSharp, EyeDropperHalfIconRegular as EyeDropperHalfIconRegularSharp, EyeDropperHalfIconSolid as EyeDropperHalfIconSolidSharp, EyeDropperHalfIconThin as EyeDropperHalfIconThinSharp } from "../static/sharp/e.js";
import { EyeDropperHalfIconLight as EyeDropperHalfIconLightSharpDuotone, EyeDropperHalfIconRegular as EyeDropperHalfIconRegularSharpDuotone, EyeDropperHalfIconSolid as EyeDropperHalfIconSolidSharpDuotone, EyeDropperHalfIconThin as EyeDropperHalfIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EyeDropperHalfIconLightClassic,
    "regular": EyeDropperHalfIconRegularClassic,
    "solid": EyeDropperHalfIconSolidClassic,
    "thin": EyeDropperHalfIconThinClassic,
  },
  "duotone": {
    "default": EyeDropperHalfIconDefaultDuotone,
    "light": EyeDropperHalfIconLightDuotone,
    "regular": EyeDropperHalfIconRegularDuotone,
    "thin": EyeDropperHalfIconThinDuotone,
  },
  "sharp": {
    "light": EyeDropperHalfIconLightSharp,
    "regular": EyeDropperHalfIconRegularSharp,
    "solid": EyeDropperHalfIconSolidSharp,
    "thin": EyeDropperHalfIconThinSharp,
  },
  "sharp-duotone": {
    "light": EyeDropperHalfIconLightSharpDuotone,
    "regular": EyeDropperHalfIconRegularSharpDuotone,
    "solid": EyeDropperHalfIconSolidSharpDuotone,
    "thin": EyeDropperHalfIconThinSharpDuotone,
  },
};

export const EyeDropperHalfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
