import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StreetViewIconLight as StreetViewIconLightClassic, StreetViewIconRegular as StreetViewIconRegularClassic, StreetViewIconSolid as StreetViewIconSolidClassic, StreetViewIconThin as StreetViewIconThinClassic } from "../static/classic/s.js";
import { StreetViewIconDefault as StreetViewIconDefaultDuotone, StreetViewIconLight as StreetViewIconLightDuotone, StreetViewIconRegular as StreetViewIconRegularDuotone, StreetViewIconThin as StreetViewIconThinDuotone } from "../static/duotone/s.js";
import { StreetViewIconLight as StreetViewIconLightSharp, StreetViewIconRegular as StreetViewIconRegularSharp, StreetViewIconSolid as StreetViewIconSolidSharp, StreetViewIconThin as StreetViewIconThinSharp } from "../static/sharp/s.js";
import { StreetViewIconLight as StreetViewIconLightSharpDuotone, StreetViewIconRegular as StreetViewIconRegularSharpDuotone, StreetViewIconSolid as StreetViewIconSolidSharpDuotone, StreetViewIconThin as StreetViewIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StreetViewIconLightClassic,
    "regular": StreetViewIconRegularClassic,
    "solid": StreetViewIconSolidClassic,
    "thin": StreetViewIconThinClassic,
  },
  "duotone": {
    "default": StreetViewIconDefaultDuotone,
    "light": StreetViewIconLightDuotone,
    "regular": StreetViewIconRegularDuotone,
    "thin": StreetViewIconThinDuotone,
  },
  "sharp": {
    "light": StreetViewIconLightSharp,
    "regular": StreetViewIconRegularSharp,
    "solid": StreetViewIconSolidSharp,
    "thin": StreetViewIconThinSharp,
  },
  "sharp-duotone": {
    "light": StreetViewIconLightSharpDuotone,
    "regular": StreetViewIconRegularSharpDuotone,
    "solid": StreetViewIconSolidSharpDuotone,
    "thin": StreetViewIconThinSharpDuotone,
  },
};

export const StreetViewIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
