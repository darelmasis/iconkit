import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DialMedLowIconLight as DialMedLowIconLightClassic, DialMedLowIconRegular as DialMedLowIconRegularClassic, DialMedLowIconSolid as DialMedLowIconSolidClassic, DialMedLowIconThin as DialMedLowIconThinClassic } from "../static/classic/d.js";
import { DialMedLowIconDefault as DialMedLowIconDefaultDuotone, DialMedLowIconLight as DialMedLowIconLightDuotone, DialMedLowIconRegular as DialMedLowIconRegularDuotone, DialMedLowIconThin as DialMedLowIconThinDuotone } from "../static/duotone/d.js";
import { DialMedLowIconLight as DialMedLowIconLightSharp, DialMedLowIconRegular as DialMedLowIconRegularSharp, DialMedLowIconSolid as DialMedLowIconSolidSharp, DialMedLowIconThin as DialMedLowIconThinSharp } from "../static/sharp/d.js";
import { DialMedLowIconLight as DialMedLowIconLightSharpDuotone, DialMedLowIconRegular as DialMedLowIconRegularSharpDuotone, DialMedLowIconSolid as DialMedLowIconSolidSharpDuotone, DialMedLowIconThin as DialMedLowIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DialMedLowIconLightClassic,
    "regular": DialMedLowIconRegularClassic,
    "solid": DialMedLowIconSolidClassic,
    "thin": DialMedLowIconThinClassic,
  },
  "duotone": {
    "default": DialMedLowIconDefaultDuotone,
    "light": DialMedLowIconLightDuotone,
    "regular": DialMedLowIconRegularDuotone,
    "thin": DialMedLowIconThinDuotone,
  },
  "sharp": {
    "light": DialMedLowIconLightSharp,
    "regular": DialMedLowIconRegularSharp,
    "solid": DialMedLowIconSolidSharp,
    "thin": DialMedLowIconThinSharp,
  },
  "sharp-duotone": {
    "light": DialMedLowIconLightSharpDuotone,
    "regular": DialMedLowIconRegularSharpDuotone,
    "solid": DialMedLowIconSolidSharpDuotone,
    "thin": DialMedLowIconThinSharpDuotone,
  },
};

export const DialMedLowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
