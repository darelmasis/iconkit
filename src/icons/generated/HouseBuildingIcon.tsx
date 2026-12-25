import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseBuildingIconLight as HouseBuildingIconLightClassic, HouseBuildingIconRegular as HouseBuildingIconRegularClassic, HouseBuildingIconSolid as HouseBuildingIconSolidClassic, HouseBuildingIconThin as HouseBuildingIconThinClassic } from "../static/classic/h.js";
import { HouseBuildingIconDefault as HouseBuildingIconDefaultDuotone, HouseBuildingIconLight as HouseBuildingIconLightDuotone, HouseBuildingIconRegular as HouseBuildingIconRegularDuotone, HouseBuildingIconThin as HouseBuildingIconThinDuotone } from "../static/duotone/h.js";
import { HouseBuildingIconLight as HouseBuildingIconLightSharp, HouseBuildingIconRegular as HouseBuildingIconRegularSharp, HouseBuildingIconSolid as HouseBuildingIconSolidSharp, HouseBuildingIconThin as HouseBuildingIconThinSharp } from "../static/sharp/h.js";
import { HouseBuildingIconLight as HouseBuildingIconLightSharpDuotone, HouseBuildingIconRegular as HouseBuildingIconRegularSharpDuotone, HouseBuildingIconSolid as HouseBuildingIconSolidSharpDuotone, HouseBuildingIconThin as HouseBuildingIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseBuildingIconLightClassic,
    "regular": HouseBuildingIconRegularClassic,
    "solid": HouseBuildingIconSolidClassic,
    "thin": HouseBuildingIconThinClassic,
  },
  "duotone": {
    "default": HouseBuildingIconDefaultDuotone,
    "light": HouseBuildingIconLightDuotone,
    "regular": HouseBuildingIconRegularDuotone,
    "thin": HouseBuildingIconThinDuotone,
  },
  "sharp": {
    "light": HouseBuildingIconLightSharp,
    "regular": HouseBuildingIconRegularSharp,
    "solid": HouseBuildingIconSolidSharp,
    "thin": HouseBuildingIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseBuildingIconLightSharpDuotone,
    "regular": HouseBuildingIconRegularSharpDuotone,
    "solid": HouseBuildingIconSolidSharpDuotone,
    "thin": HouseBuildingIconThinSharpDuotone,
  },
};

export const HouseBuildingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
