import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseTsunamiIconLight as HouseTsunamiIconLightClassic, HouseTsunamiIconRegular as HouseTsunamiIconRegularClassic, HouseTsunamiIconSolid as HouseTsunamiIconSolidClassic, HouseTsunamiIconThin as HouseTsunamiIconThinClassic } from "../static/classic/h.js";
import { HouseTsunamiIconDefault as HouseTsunamiIconDefaultDuotone, HouseTsunamiIconLight as HouseTsunamiIconLightDuotone, HouseTsunamiIconRegular as HouseTsunamiIconRegularDuotone, HouseTsunamiIconThin as HouseTsunamiIconThinDuotone } from "../static/duotone/h.js";
import { HouseTsunamiIconLight as HouseTsunamiIconLightSharp, HouseTsunamiIconRegular as HouseTsunamiIconRegularSharp, HouseTsunamiIconSolid as HouseTsunamiIconSolidSharp, HouseTsunamiIconThin as HouseTsunamiIconThinSharp } from "../static/sharp/h.js";
import { HouseTsunamiIconLight as HouseTsunamiIconLightSharpDuotone, HouseTsunamiIconRegular as HouseTsunamiIconRegularSharpDuotone, HouseTsunamiIconSolid as HouseTsunamiIconSolidSharpDuotone, HouseTsunamiIconThin as HouseTsunamiIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseTsunamiIconLightClassic,
    "regular": HouseTsunamiIconRegularClassic,
    "solid": HouseTsunamiIconSolidClassic,
    "thin": HouseTsunamiIconThinClassic,
  },
  "duotone": {
    "default": HouseTsunamiIconDefaultDuotone,
    "light": HouseTsunamiIconLightDuotone,
    "regular": HouseTsunamiIconRegularDuotone,
    "thin": HouseTsunamiIconThinDuotone,
  },
  "sharp": {
    "light": HouseTsunamiIconLightSharp,
    "regular": HouseTsunamiIconRegularSharp,
    "solid": HouseTsunamiIconSolidSharp,
    "thin": HouseTsunamiIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseTsunamiIconLightSharpDuotone,
    "regular": HouseTsunamiIconRegularSharpDuotone,
    "solid": HouseTsunamiIconSolidSharpDuotone,
    "thin": HouseTsunamiIconThinSharpDuotone,
  },
};

export const HouseTsunamiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
