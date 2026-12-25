import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseTurretIconLight as HouseTurretIconLightClassic, HouseTurretIconRegular as HouseTurretIconRegularClassic, HouseTurretIconSolid as HouseTurretIconSolidClassic, HouseTurretIconThin as HouseTurretIconThinClassic } from "../static/classic/h.js";
import { HouseTurretIconDefault as HouseTurretIconDefaultDuotone, HouseTurretIconLight as HouseTurretIconLightDuotone, HouseTurretIconRegular as HouseTurretIconRegularDuotone, HouseTurretIconThin as HouseTurretIconThinDuotone } from "../static/duotone/h.js";
import { HouseTurretIconLight as HouseTurretIconLightSharp, HouseTurretIconRegular as HouseTurretIconRegularSharp, HouseTurretIconSolid as HouseTurretIconSolidSharp, HouseTurretIconThin as HouseTurretIconThinSharp } from "../static/sharp/h.js";
import { HouseTurretIconLight as HouseTurretIconLightSharpDuotone, HouseTurretIconRegular as HouseTurretIconRegularSharpDuotone, HouseTurretIconSolid as HouseTurretIconSolidSharpDuotone, HouseTurretIconThin as HouseTurretIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseTurretIconLightClassic,
    "regular": HouseTurretIconRegularClassic,
    "solid": HouseTurretIconSolidClassic,
    "thin": HouseTurretIconThinClassic,
  },
  "duotone": {
    "default": HouseTurretIconDefaultDuotone,
    "light": HouseTurretIconLightDuotone,
    "regular": HouseTurretIconRegularDuotone,
    "thin": HouseTurretIconThinDuotone,
  },
  "sharp": {
    "light": HouseTurretIconLightSharp,
    "regular": HouseTurretIconRegularSharp,
    "solid": HouseTurretIconSolidSharp,
    "thin": HouseTurretIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseTurretIconLightSharpDuotone,
    "regular": HouseTurretIconRegularSharpDuotone,
    "solid": HouseTurretIconSolidSharpDuotone,
    "thin": HouseTurretIconThinSharpDuotone,
  },
};

export const HouseTurretIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
