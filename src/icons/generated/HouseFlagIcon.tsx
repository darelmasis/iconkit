import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseFlagIconLight as HouseFlagIconLightClassic, HouseFlagIconRegular as HouseFlagIconRegularClassic, HouseFlagIconSolid as HouseFlagIconSolidClassic, HouseFlagIconThin as HouseFlagIconThinClassic } from "../static/classic/h.js";
import { HouseFlagIconDefault as HouseFlagIconDefaultDuotone, HouseFlagIconLight as HouseFlagIconLightDuotone, HouseFlagIconRegular as HouseFlagIconRegularDuotone, HouseFlagIconThin as HouseFlagIconThinDuotone } from "../static/duotone/h.js";
import { HouseFlagIconLight as HouseFlagIconLightSharp, HouseFlagIconRegular as HouseFlagIconRegularSharp, HouseFlagIconSolid as HouseFlagIconSolidSharp, HouseFlagIconThin as HouseFlagIconThinSharp } from "../static/sharp/h.js";
import { HouseFlagIconLight as HouseFlagIconLightSharpDuotone, HouseFlagIconRegular as HouseFlagIconRegularSharpDuotone, HouseFlagIconSolid as HouseFlagIconSolidSharpDuotone, HouseFlagIconThin as HouseFlagIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseFlagIconLightClassic,
    "regular": HouseFlagIconRegularClassic,
    "solid": HouseFlagIconSolidClassic,
    "thin": HouseFlagIconThinClassic,
  },
  "duotone": {
    "default": HouseFlagIconDefaultDuotone,
    "light": HouseFlagIconLightDuotone,
    "regular": HouseFlagIconRegularDuotone,
    "thin": HouseFlagIconThinDuotone,
  },
  "sharp": {
    "light": HouseFlagIconLightSharp,
    "regular": HouseFlagIconRegularSharp,
    "solid": HouseFlagIconSolidSharp,
    "thin": HouseFlagIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseFlagIconLightSharpDuotone,
    "regular": HouseFlagIconRegularSharpDuotone,
    "solid": HouseFlagIconSolidSharpDuotone,
    "thin": HouseFlagIconThinSharpDuotone,
  },
};

export const HouseFlagIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
