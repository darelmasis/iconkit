import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseCircleCheckIconLight as HouseCircleCheckIconLightClassic, HouseCircleCheckIconRegular as HouseCircleCheckIconRegularClassic, HouseCircleCheckIconSolid as HouseCircleCheckIconSolidClassic, HouseCircleCheckIconThin as HouseCircleCheckIconThinClassic } from "../static/classic/h.js";
import { HouseCircleCheckIconDefault as HouseCircleCheckIconDefaultDuotone, HouseCircleCheckIconLight as HouseCircleCheckIconLightDuotone, HouseCircleCheckIconRegular as HouseCircleCheckIconRegularDuotone, HouseCircleCheckIconThin as HouseCircleCheckIconThinDuotone } from "../static/duotone/h.js";
import { HouseCircleCheckIconLight as HouseCircleCheckIconLightSharp, HouseCircleCheckIconRegular as HouseCircleCheckIconRegularSharp, HouseCircleCheckIconSolid as HouseCircleCheckIconSolidSharp, HouseCircleCheckIconThin as HouseCircleCheckIconThinSharp } from "../static/sharp/h.js";
import { HouseCircleCheckIconLight as HouseCircleCheckIconLightSharpDuotone, HouseCircleCheckIconRegular as HouseCircleCheckIconRegularSharpDuotone, HouseCircleCheckIconSolid as HouseCircleCheckIconSolidSharpDuotone, HouseCircleCheckIconThin as HouseCircleCheckIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseCircleCheckIconLightClassic,
    "regular": HouseCircleCheckIconRegularClassic,
    "solid": HouseCircleCheckIconSolidClassic,
    "thin": HouseCircleCheckIconThinClassic,
  },
  "duotone": {
    "default": HouseCircleCheckIconDefaultDuotone,
    "light": HouseCircleCheckIconLightDuotone,
    "regular": HouseCircleCheckIconRegularDuotone,
    "thin": HouseCircleCheckIconThinDuotone,
  },
  "sharp": {
    "light": HouseCircleCheckIconLightSharp,
    "regular": HouseCircleCheckIconRegularSharp,
    "solid": HouseCircleCheckIconSolidSharp,
    "thin": HouseCircleCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseCircleCheckIconLightSharpDuotone,
    "regular": HouseCircleCheckIconRegularSharpDuotone,
    "solid": HouseCircleCheckIconSolidSharpDuotone,
    "thin": HouseCircleCheckIconThinSharpDuotone,
  },
};

export const HouseCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
