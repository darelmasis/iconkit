import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HatBeachIconLight as HatBeachIconLightClassic, HatBeachIconRegular as HatBeachIconRegularClassic, HatBeachIconSolid as HatBeachIconSolidClassic, HatBeachIconThin as HatBeachIconThinClassic } from "../static/classic/h.js";
import { HatBeachIconDefault as HatBeachIconDefaultDuotone, HatBeachIconLight as HatBeachIconLightDuotone, HatBeachIconRegular as HatBeachIconRegularDuotone, HatBeachIconThin as HatBeachIconThinDuotone } from "../static/duotone/h.js";
import { HatBeachIconLight as HatBeachIconLightSharp, HatBeachIconRegular as HatBeachIconRegularSharp, HatBeachIconSolid as HatBeachIconSolidSharp, HatBeachIconThin as HatBeachIconThinSharp } from "../static/sharp/h.js";
import { HatBeachIconLight as HatBeachIconLightSharpDuotone, HatBeachIconRegular as HatBeachIconRegularSharpDuotone, HatBeachIconSolid as HatBeachIconSolidSharpDuotone, HatBeachIconThin as HatBeachIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HatBeachIconLightClassic,
    "regular": HatBeachIconRegularClassic,
    "solid": HatBeachIconSolidClassic,
    "thin": HatBeachIconThinClassic,
  },
  "duotone": {
    "default": HatBeachIconDefaultDuotone,
    "light": HatBeachIconLightDuotone,
    "regular": HatBeachIconRegularDuotone,
    "thin": HatBeachIconThinDuotone,
  },
  "sharp": {
    "light": HatBeachIconLightSharp,
    "regular": HatBeachIconRegularSharp,
    "solid": HatBeachIconSolidSharp,
    "thin": HatBeachIconThinSharp,
  },
  "sharp-duotone": {
    "light": HatBeachIconLightSharpDuotone,
    "regular": HatBeachIconRegularSharpDuotone,
    "solid": HatBeachIconSolidSharpDuotone,
    "thin": HatBeachIconThinSharpDuotone,
  },
};

export const HatBeachIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
