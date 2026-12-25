import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseNightIconLight as HouseNightIconLightClassic, HouseNightIconRegular as HouseNightIconRegularClassic, HouseNightIconSolid as HouseNightIconSolidClassic, HouseNightIconThin as HouseNightIconThinClassic } from "../static/classic/h.js";
import { HouseNightIconDefault as HouseNightIconDefaultDuotone, HouseNightIconLight as HouseNightIconLightDuotone, HouseNightIconRegular as HouseNightIconRegularDuotone, HouseNightIconThin as HouseNightIconThinDuotone } from "../static/duotone/h.js";
import { HouseNightIconLight as HouseNightIconLightSharp, HouseNightIconRegular as HouseNightIconRegularSharp, HouseNightIconSolid as HouseNightIconSolidSharp, HouseNightIconThin as HouseNightIconThinSharp } from "../static/sharp/h.js";
import { HouseNightIconLight as HouseNightIconLightSharpDuotone, HouseNightIconRegular as HouseNightIconRegularSharpDuotone, HouseNightIconSolid as HouseNightIconSolidSharpDuotone, HouseNightIconThin as HouseNightIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseNightIconLightClassic,
    "regular": HouseNightIconRegularClassic,
    "solid": HouseNightIconSolidClassic,
    "thin": HouseNightIconThinClassic,
  },
  "duotone": {
    "default": HouseNightIconDefaultDuotone,
    "light": HouseNightIconLightDuotone,
    "regular": HouseNightIconRegularDuotone,
    "thin": HouseNightIconThinDuotone,
  },
  "sharp": {
    "light": HouseNightIconLightSharp,
    "regular": HouseNightIconRegularSharp,
    "solid": HouseNightIconSolidSharp,
    "thin": HouseNightIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseNightIconLightSharpDuotone,
    "regular": HouseNightIconRegularSharpDuotone,
    "solid": HouseNightIconSolidSharpDuotone,
    "thin": HouseNightIconThinSharpDuotone,
  },
};

export const HouseNightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
