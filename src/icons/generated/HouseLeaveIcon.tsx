import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseLeaveIconLight as HouseLeaveIconLightClassic, HouseLeaveIconRegular as HouseLeaveIconRegularClassic, HouseLeaveIconSolid as HouseLeaveIconSolidClassic, HouseLeaveIconThin as HouseLeaveIconThinClassic } from "../static/classic/h.js";
import { HouseLeaveIconDefault as HouseLeaveIconDefaultDuotone, HouseLeaveIconLight as HouseLeaveIconLightDuotone, HouseLeaveIconRegular as HouseLeaveIconRegularDuotone, HouseLeaveIconThin as HouseLeaveIconThinDuotone } from "../static/duotone/h.js";
import { HouseLeaveIconLight as HouseLeaveIconLightSharp, HouseLeaveIconRegular as HouseLeaveIconRegularSharp, HouseLeaveIconSolid as HouseLeaveIconSolidSharp, HouseLeaveIconThin as HouseLeaveIconThinSharp } from "../static/sharp/h.js";
import { HouseLeaveIconLight as HouseLeaveIconLightSharpDuotone, HouseLeaveIconRegular as HouseLeaveIconRegularSharpDuotone, HouseLeaveIconSolid as HouseLeaveIconSolidSharpDuotone, HouseLeaveIconThin as HouseLeaveIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseLeaveIconLightClassic,
    "regular": HouseLeaveIconRegularClassic,
    "solid": HouseLeaveIconSolidClassic,
    "thin": HouseLeaveIconThinClassic,
  },
  "duotone": {
    "default": HouseLeaveIconDefaultDuotone,
    "light": HouseLeaveIconLightDuotone,
    "regular": HouseLeaveIconRegularDuotone,
    "thin": HouseLeaveIconThinDuotone,
  },
  "sharp": {
    "light": HouseLeaveIconLightSharp,
    "regular": HouseLeaveIconRegularSharp,
    "solid": HouseLeaveIconSolidSharp,
    "thin": HouseLeaveIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseLeaveIconLightSharpDuotone,
    "regular": HouseLeaveIconRegularSharpDuotone,
    "solid": HouseLeaveIconSolidSharpDuotone,
    "thin": HouseLeaveIconThinSharpDuotone,
  },
};

export const HouseLeaveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
