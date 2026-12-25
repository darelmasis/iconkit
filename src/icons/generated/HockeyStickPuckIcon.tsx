import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HockeyStickPuckIconLight as HockeyStickPuckIconLightClassic, HockeyStickPuckIconRegular as HockeyStickPuckIconRegularClassic, HockeyStickPuckIconSolid as HockeyStickPuckIconSolidClassic, HockeyStickPuckIconThin as HockeyStickPuckIconThinClassic } from "../static/classic/h.js";
import { HockeyStickPuckIconDefault as HockeyStickPuckIconDefaultDuotone, HockeyStickPuckIconLight as HockeyStickPuckIconLightDuotone, HockeyStickPuckIconRegular as HockeyStickPuckIconRegularDuotone, HockeyStickPuckIconThin as HockeyStickPuckIconThinDuotone } from "../static/duotone/h.js";
import { HockeyStickPuckIconLight as HockeyStickPuckIconLightSharp, HockeyStickPuckIconRegular as HockeyStickPuckIconRegularSharp, HockeyStickPuckIconSolid as HockeyStickPuckIconSolidSharp, HockeyStickPuckIconThin as HockeyStickPuckIconThinSharp } from "../static/sharp/h.js";
import { HockeyStickPuckIconLight as HockeyStickPuckIconLightSharpDuotone, HockeyStickPuckIconRegular as HockeyStickPuckIconRegularSharpDuotone, HockeyStickPuckIconSolid as HockeyStickPuckIconSolidSharpDuotone, HockeyStickPuckIconThin as HockeyStickPuckIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HockeyStickPuckIconLightClassic,
    "regular": HockeyStickPuckIconRegularClassic,
    "solid": HockeyStickPuckIconSolidClassic,
    "thin": HockeyStickPuckIconThinClassic,
  },
  "duotone": {
    "default": HockeyStickPuckIconDefaultDuotone,
    "light": HockeyStickPuckIconLightDuotone,
    "regular": HockeyStickPuckIconRegularDuotone,
    "thin": HockeyStickPuckIconThinDuotone,
  },
  "sharp": {
    "light": HockeyStickPuckIconLightSharp,
    "regular": HockeyStickPuckIconRegularSharp,
    "solid": HockeyStickPuckIconSolidSharp,
    "thin": HockeyStickPuckIconThinSharp,
  },
  "sharp-duotone": {
    "light": HockeyStickPuckIconLightSharpDuotone,
    "regular": HockeyStickPuckIconRegularSharpDuotone,
    "solid": HockeyStickPuckIconSolidSharpDuotone,
    "thin": HockeyStickPuckIconThinSharpDuotone,
  },
};

export const HockeyStickPuckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
