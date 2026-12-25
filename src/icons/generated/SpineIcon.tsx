import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SpineIconLight as SpineIconLightClassic, SpineIconRegular as SpineIconRegularClassic, SpineIconSolid as SpineIconSolidClassic, SpineIconThin as SpineIconThinClassic } from "../static/classic/s.js";
import { SpineIconDefault as SpineIconDefaultDuotone, SpineIconLight as SpineIconLightDuotone, SpineIconRegular as SpineIconRegularDuotone, SpineIconThin as SpineIconThinDuotone } from "../static/duotone/s.js";
import { SpineIconLight as SpineIconLightSharp, SpineIconRegular as SpineIconRegularSharp, SpineIconSolid as SpineIconSolidSharp, SpineIconThin as SpineIconThinSharp } from "../static/sharp/s.js";
import { SpineIconLight as SpineIconLightSharpDuotone, SpineIconRegular as SpineIconRegularSharpDuotone, SpineIconSolid as SpineIconSolidSharpDuotone, SpineIconThin as SpineIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SpineIconLightClassic,
    "regular": SpineIconRegularClassic,
    "solid": SpineIconSolidClassic,
    "thin": SpineIconThinClassic,
  },
  "duotone": {
    "default": SpineIconDefaultDuotone,
    "light": SpineIconLightDuotone,
    "regular": SpineIconRegularDuotone,
    "thin": SpineIconThinDuotone,
  },
  "sharp": {
    "light": SpineIconLightSharp,
    "regular": SpineIconRegularSharp,
    "solid": SpineIconSolidSharp,
    "thin": SpineIconThinSharp,
  },
  "sharp-duotone": {
    "light": SpineIconLightSharpDuotone,
    "regular": SpineIconRegularSharpDuotone,
    "solid": SpineIconSolidSharpDuotone,
    "thin": SpineIconThinSharpDuotone,
  },
};

export const SpineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
