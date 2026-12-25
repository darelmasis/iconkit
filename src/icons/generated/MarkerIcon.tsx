import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MarkerIconLight as MarkerIconLightClassic, MarkerIconRegular as MarkerIconRegularClassic, MarkerIconSolid as MarkerIconSolidClassic, MarkerIconThin as MarkerIconThinClassic } from "../static/classic/m.js";
import { MarkerIconDefault as MarkerIconDefaultDuotone, MarkerIconLight as MarkerIconLightDuotone, MarkerIconRegular as MarkerIconRegularDuotone, MarkerIconThin as MarkerIconThinDuotone } from "../static/duotone/m.js";
import { MarkerIconLight as MarkerIconLightSharp, MarkerIconRegular as MarkerIconRegularSharp, MarkerIconSolid as MarkerIconSolidSharp, MarkerIconThin as MarkerIconThinSharp } from "../static/sharp/m.js";
import { MarkerIconLight as MarkerIconLightSharpDuotone, MarkerIconRegular as MarkerIconRegularSharpDuotone, MarkerIconSolid as MarkerIconSolidSharpDuotone, MarkerIconThin as MarkerIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MarkerIconLightClassic,
    "regular": MarkerIconRegularClassic,
    "solid": MarkerIconSolidClassic,
    "thin": MarkerIconThinClassic,
  },
  "duotone": {
    "default": MarkerIconDefaultDuotone,
    "light": MarkerIconLightDuotone,
    "regular": MarkerIconRegularDuotone,
    "thin": MarkerIconThinDuotone,
  },
  "sharp": {
    "light": MarkerIconLightSharp,
    "regular": MarkerIconRegularSharp,
    "solid": MarkerIconSolidSharp,
    "thin": MarkerIconThinSharp,
  },
  "sharp-duotone": {
    "light": MarkerIconLightSharpDuotone,
    "regular": MarkerIconRegularSharpDuotone,
    "solid": MarkerIconSolidSharpDuotone,
    "thin": MarkerIconThinSharpDuotone,
  },
};

export const MarkerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
