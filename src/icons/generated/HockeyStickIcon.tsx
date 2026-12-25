import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HockeyStickIconLight as HockeyStickIconLightClassic, HockeyStickIconRegular as HockeyStickIconRegularClassic, HockeyStickIconSolid as HockeyStickIconSolidClassic, HockeyStickIconThin as HockeyStickIconThinClassic } from "../static/classic/h.js";
import { HockeyStickIconDefault as HockeyStickIconDefaultDuotone, HockeyStickIconLight as HockeyStickIconLightDuotone, HockeyStickIconRegular as HockeyStickIconRegularDuotone, HockeyStickIconThin as HockeyStickIconThinDuotone } from "../static/duotone/h.js";
import { HockeyStickIconLight as HockeyStickIconLightSharp, HockeyStickIconRegular as HockeyStickIconRegularSharp, HockeyStickIconSolid as HockeyStickIconSolidSharp, HockeyStickIconThin as HockeyStickIconThinSharp } from "../static/sharp/h.js";
import { HockeyStickIconLight as HockeyStickIconLightSharpDuotone, HockeyStickIconRegular as HockeyStickIconRegularSharpDuotone, HockeyStickIconSolid as HockeyStickIconSolidSharpDuotone, HockeyStickIconThin as HockeyStickIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HockeyStickIconLightClassic,
    "regular": HockeyStickIconRegularClassic,
    "solid": HockeyStickIconSolidClassic,
    "thin": HockeyStickIconThinClassic,
  },
  "duotone": {
    "default": HockeyStickIconDefaultDuotone,
    "light": HockeyStickIconLightDuotone,
    "regular": HockeyStickIconRegularDuotone,
    "thin": HockeyStickIconThinDuotone,
  },
  "sharp": {
    "light": HockeyStickIconLightSharp,
    "regular": HockeyStickIconRegularSharp,
    "solid": HockeyStickIconSolidSharp,
    "thin": HockeyStickIconThinSharp,
  },
  "sharp-duotone": {
    "light": HockeyStickIconLightSharpDuotone,
    "regular": HockeyStickIconRegularSharpDuotone,
    "solid": HockeyStickIconSolidSharpDuotone,
    "thin": HockeyStickIconThinSharpDuotone,
  },
};

export const HockeyStickIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
