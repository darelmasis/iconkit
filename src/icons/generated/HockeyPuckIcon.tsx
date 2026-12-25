import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HockeyPuckIconLight as HockeyPuckIconLightClassic, HockeyPuckIconRegular as HockeyPuckIconRegularClassic, HockeyPuckIconSolid as HockeyPuckIconSolidClassic, HockeyPuckIconThin as HockeyPuckIconThinClassic } from "../static/classic/h.js";
import { HockeyPuckIconDefault as HockeyPuckIconDefaultDuotone, HockeyPuckIconLight as HockeyPuckIconLightDuotone, HockeyPuckIconRegular as HockeyPuckIconRegularDuotone, HockeyPuckIconThin as HockeyPuckIconThinDuotone } from "../static/duotone/h.js";
import { HockeyPuckIconLight as HockeyPuckIconLightSharp, HockeyPuckIconRegular as HockeyPuckIconRegularSharp, HockeyPuckIconSolid as HockeyPuckIconSolidSharp, HockeyPuckIconThin as HockeyPuckIconThinSharp } from "../static/sharp/h.js";
import { HockeyPuckIconLight as HockeyPuckIconLightSharpDuotone, HockeyPuckIconRegular as HockeyPuckIconRegularSharpDuotone, HockeyPuckIconSolid as HockeyPuckIconSolidSharpDuotone, HockeyPuckIconThin as HockeyPuckIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HockeyPuckIconLightClassic,
    "regular": HockeyPuckIconRegularClassic,
    "solid": HockeyPuckIconSolidClassic,
    "thin": HockeyPuckIconThinClassic,
  },
  "duotone": {
    "default": HockeyPuckIconDefaultDuotone,
    "light": HockeyPuckIconLightDuotone,
    "regular": HockeyPuckIconRegularDuotone,
    "thin": HockeyPuckIconThinDuotone,
  },
  "sharp": {
    "light": HockeyPuckIconLightSharp,
    "regular": HockeyPuckIconRegularSharp,
    "solid": HockeyPuckIconSolidSharp,
    "thin": HockeyPuckIconThinSharp,
  },
  "sharp-duotone": {
    "light": HockeyPuckIconLightSharpDuotone,
    "regular": HockeyPuckIconRegularSharpDuotone,
    "solid": HockeyPuckIconSolidSharpDuotone,
    "thin": HockeyPuckIconThinSharpDuotone,
  },
};

export const HockeyPuckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
