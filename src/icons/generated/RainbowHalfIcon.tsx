import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RainbowHalfIconLight as RainbowHalfIconLightClassic, RainbowHalfIconRegular as RainbowHalfIconRegularClassic, RainbowHalfIconSolid as RainbowHalfIconSolidClassic, RainbowHalfIconThin as RainbowHalfIconThinClassic } from "../static/classic/r.js";
import { RainbowHalfIconDefault as RainbowHalfIconDefaultDuotone, RainbowHalfIconLight as RainbowHalfIconLightDuotone, RainbowHalfIconRegular as RainbowHalfIconRegularDuotone, RainbowHalfIconThin as RainbowHalfIconThinDuotone } from "../static/duotone/r.js";
import { RainbowHalfIconLight as RainbowHalfIconLightSharp, RainbowHalfIconRegular as RainbowHalfIconRegularSharp, RainbowHalfIconSolid as RainbowHalfIconSolidSharp, RainbowHalfIconThin as RainbowHalfIconThinSharp } from "../static/sharp/r.js";
import { RainbowHalfIconLight as RainbowHalfIconLightSharpDuotone, RainbowHalfIconRegular as RainbowHalfIconRegularSharpDuotone, RainbowHalfIconSolid as RainbowHalfIconSolidSharpDuotone, RainbowHalfIconThin as RainbowHalfIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RainbowHalfIconLightClassic,
    "regular": RainbowHalfIconRegularClassic,
    "solid": RainbowHalfIconSolidClassic,
    "thin": RainbowHalfIconThinClassic,
  },
  "duotone": {
    "default": RainbowHalfIconDefaultDuotone,
    "light": RainbowHalfIconLightDuotone,
    "regular": RainbowHalfIconRegularDuotone,
    "thin": RainbowHalfIconThinDuotone,
  },
  "sharp": {
    "light": RainbowHalfIconLightSharp,
    "regular": RainbowHalfIconRegularSharp,
    "solid": RainbowHalfIconSolidSharp,
    "thin": RainbowHalfIconThinSharp,
  },
  "sharp-duotone": {
    "light": RainbowHalfIconLightSharpDuotone,
    "regular": RainbowHalfIconRegularSharpDuotone,
    "solid": RainbowHalfIconSolidSharpDuotone,
    "thin": RainbowHalfIconThinSharpDuotone,
  },
};

export const RainbowHalfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
