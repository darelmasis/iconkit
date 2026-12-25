import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FishCookedIconLight as FishCookedIconLightClassic, FishCookedIconRegular as FishCookedIconRegularClassic, FishCookedIconSolid as FishCookedIconSolidClassic, FishCookedIconThin as FishCookedIconThinClassic } from "../static/classic/f.js";
import { FishCookedIconDefault as FishCookedIconDefaultDuotone, FishCookedIconLight as FishCookedIconLightDuotone, FishCookedIconRegular as FishCookedIconRegularDuotone, FishCookedIconThin as FishCookedIconThinDuotone } from "../static/duotone/f.js";
import { FishCookedIconLight as FishCookedIconLightSharp, FishCookedIconRegular as FishCookedIconRegularSharp, FishCookedIconSolid as FishCookedIconSolidSharp, FishCookedIconThin as FishCookedIconThinSharp } from "../static/sharp/f.js";
import { FishCookedIconLight as FishCookedIconLightSharpDuotone, FishCookedIconRegular as FishCookedIconRegularSharpDuotone, FishCookedIconSolid as FishCookedIconSolidSharpDuotone, FishCookedIconThin as FishCookedIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FishCookedIconLightClassic,
    "regular": FishCookedIconRegularClassic,
    "solid": FishCookedIconSolidClassic,
    "thin": FishCookedIconThinClassic,
  },
  "duotone": {
    "default": FishCookedIconDefaultDuotone,
    "light": FishCookedIconLightDuotone,
    "regular": FishCookedIconRegularDuotone,
    "thin": FishCookedIconThinDuotone,
  },
  "sharp": {
    "light": FishCookedIconLightSharp,
    "regular": FishCookedIconRegularSharp,
    "solid": FishCookedIconSolidSharp,
    "thin": FishCookedIconThinSharp,
  },
  "sharp-duotone": {
    "light": FishCookedIconLightSharpDuotone,
    "regular": FishCookedIconRegularSharpDuotone,
    "solid": FishCookedIconSolidSharpDuotone,
    "thin": FishCookedIconThinSharpDuotone,
  },
};

export const FishCookedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
