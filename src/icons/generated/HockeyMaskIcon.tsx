import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HockeyMaskIconLight as HockeyMaskIconLightClassic, HockeyMaskIconRegular as HockeyMaskIconRegularClassic, HockeyMaskIconSolid as HockeyMaskIconSolidClassic, HockeyMaskIconThin as HockeyMaskIconThinClassic } from "../static/classic/h.js";
import { HockeyMaskIconDefault as HockeyMaskIconDefaultDuotone, HockeyMaskIconLight as HockeyMaskIconLightDuotone, HockeyMaskIconRegular as HockeyMaskIconRegularDuotone, HockeyMaskIconThin as HockeyMaskIconThinDuotone } from "../static/duotone/h.js";
import { HockeyMaskIconLight as HockeyMaskIconLightSharp, HockeyMaskIconRegular as HockeyMaskIconRegularSharp, HockeyMaskIconSolid as HockeyMaskIconSolidSharp, HockeyMaskIconThin as HockeyMaskIconThinSharp } from "../static/sharp/h.js";
import { HockeyMaskIconLight as HockeyMaskIconLightSharpDuotone, HockeyMaskIconRegular as HockeyMaskIconRegularSharpDuotone, HockeyMaskIconSolid as HockeyMaskIconSolidSharpDuotone, HockeyMaskIconThin as HockeyMaskIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HockeyMaskIconLightClassic,
    "regular": HockeyMaskIconRegularClassic,
    "solid": HockeyMaskIconSolidClassic,
    "thin": HockeyMaskIconThinClassic,
  },
  "duotone": {
    "default": HockeyMaskIconDefaultDuotone,
    "light": HockeyMaskIconLightDuotone,
    "regular": HockeyMaskIconRegularDuotone,
    "thin": HockeyMaskIconThinDuotone,
  },
  "sharp": {
    "light": HockeyMaskIconLightSharp,
    "regular": HockeyMaskIconRegularSharp,
    "solid": HockeyMaskIconSolidSharp,
    "thin": HockeyMaskIconThinSharp,
  },
  "sharp-duotone": {
    "light": HockeyMaskIconLightSharpDuotone,
    "regular": HockeyMaskIconRegularSharpDuotone,
    "solid": HockeyMaskIconSolidSharpDuotone,
    "thin": HockeyMaskIconThinSharpDuotone,
  },
};

export const HockeyMaskIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
