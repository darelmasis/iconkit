import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseCircleXmarkIconLight as HouseCircleXmarkIconLightClassic, HouseCircleXmarkIconRegular as HouseCircleXmarkIconRegularClassic, HouseCircleXmarkIconSolid as HouseCircleXmarkIconSolidClassic, HouseCircleXmarkIconThin as HouseCircleXmarkIconThinClassic } from "../static/classic/h.js";
import { HouseCircleXmarkIconDefault as HouseCircleXmarkIconDefaultDuotone, HouseCircleXmarkIconLight as HouseCircleXmarkIconLightDuotone, HouseCircleXmarkIconRegular as HouseCircleXmarkIconRegularDuotone, HouseCircleXmarkIconThin as HouseCircleXmarkIconThinDuotone } from "../static/duotone/h.js";
import { HouseCircleXmarkIconLight as HouseCircleXmarkIconLightSharp, HouseCircleXmarkIconRegular as HouseCircleXmarkIconRegularSharp, HouseCircleXmarkIconSolid as HouseCircleXmarkIconSolidSharp, HouseCircleXmarkIconThin as HouseCircleXmarkIconThinSharp } from "../static/sharp/h.js";
import { HouseCircleXmarkIconLight as HouseCircleXmarkIconLightSharpDuotone, HouseCircleXmarkIconRegular as HouseCircleXmarkIconRegularSharpDuotone, HouseCircleXmarkIconSolid as HouseCircleXmarkIconSolidSharpDuotone, HouseCircleXmarkIconThin as HouseCircleXmarkIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseCircleXmarkIconLightClassic,
    "regular": HouseCircleXmarkIconRegularClassic,
    "solid": HouseCircleXmarkIconSolidClassic,
    "thin": HouseCircleXmarkIconThinClassic,
  },
  "duotone": {
    "default": HouseCircleXmarkIconDefaultDuotone,
    "light": HouseCircleXmarkIconLightDuotone,
    "regular": HouseCircleXmarkIconRegularDuotone,
    "thin": HouseCircleXmarkIconThinDuotone,
  },
  "sharp": {
    "light": HouseCircleXmarkIconLightSharp,
    "regular": HouseCircleXmarkIconRegularSharp,
    "solid": HouseCircleXmarkIconSolidSharp,
    "thin": HouseCircleXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseCircleXmarkIconLightSharpDuotone,
    "regular": HouseCircleXmarkIconRegularSharpDuotone,
    "solid": HouseCircleXmarkIconSolidSharpDuotone,
    "thin": HouseCircleXmarkIconThinSharpDuotone,
  },
};

export const HouseCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
