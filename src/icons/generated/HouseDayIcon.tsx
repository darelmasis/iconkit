import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseDayIconLight as HouseDayIconLightClassic, HouseDayIconRegular as HouseDayIconRegularClassic, HouseDayIconSolid as HouseDayIconSolidClassic, HouseDayIconThin as HouseDayIconThinClassic } from "../static/classic/h.js";
import { HouseDayIconDefault as HouseDayIconDefaultDuotone, HouseDayIconLight as HouseDayIconLightDuotone, HouseDayIconRegular as HouseDayIconRegularDuotone, HouseDayIconThin as HouseDayIconThinDuotone } from "../static/duotone/h.js";
import { HouseDayIconLight as HouseDayIconLightSharp, HouseDayIconRegular as HouseDayIconRegularSharp, HouseDayIconSolid as HouseDayIconSolidSharp, HouseDayIconThin as HouseDayIconThinSharp } from "../static/sharp/h.js";
import { HouseDayIconLight as HouseDayIconLightSharpDuotone, HouseDayIconRegular as HouseDayIconRegularSharpDuotone, HouseDayIconSolid as HouseDayIconSolidSharpDuotone, HouseDayIconThin as HouseDayIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseDayIconLightClassic,
    "regular": HouseDayIconRegularClassic,
    "solid": HouseDayIconSolidClassic,
    "thin": HouseDayIconThinClassic,
  },
  "duotone": {
    "default": HouseDayIconDefaultDuotone,
    "light": HouseDayIconLightDuotone,
    "regular": HouseDayIconRegularDuotone,
    "thin": HouseDayIconThinDuotone,
  },
  "sharp": {
    "light": HouseDayIconLightSharp,
    "regular": HouseDayIconRegularSharp,
    "solid": HouseDayIconSolidSharp,
    "thin": HouseDayIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseDayIconLightSharpDuotone,
    "regular": HouseDayIconRegularSharpDuotone,
    "solid": HouseDayIconSolidSharpDuotone,
    "thin": HouseDayIconThinSharpDuotone,
  },
};

export const HouseDayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
