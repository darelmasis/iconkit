import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HollyBerryIconLight as HollyBerryIconLightClassic, HollyBerryIconRegular as HollyBerryIconRegularClassic, HollyBerryIconSolid as HollyBerryIconSolidClassic, HollyBerryIconThin as HollyBerryIconThinClassic } from "../static/classic/h.js";
import { HollyBerryIconDefault as HollyBerryIconDefaultDuotone, HollyBerryIconLight as HollyBerryIconLightDuotone, HollyBerryIconRegular as HollyBerryIconRegularDuotone, HollyBerryIconThin as HollyBerryIconThinDuotone } from "../static/duotone/h.js";
import { HollyBerryIconLight as HollyBerryIconLightSharp, HollyBerryIconRegular as HollyBerryIconRegularSharp, HollyBerryIconSolid as HollyBerryIconSolidSharp, HollyBerryIconThin as HollyBerryIconThinSharp } from "../static/sharp/h.js";
import { HollyBerryIconLight as HollyBerryIconLightSharpDuotone, HollyBerryIconRegular as HollyBerryIconRegularSharpDuotone, HollyBerryIconSolid as HollyBerryIconSolidSharpDuotone, HollyBerryIconThin as HollyBerryIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HollyBerryIconLightClassic,
    "regular": HollyBerryIconRegularClassic,
    "solid": HollyBerryIconSolidClassic,
    "thin": HollyBerryIconThinClassic,
  },
  "duotone": {
    "default": HollyBerryIconDefaultDuotone,
    "light": HollyBerryIconLightDuotone,
    "regular": HollyBerryIconRegularDuotone,
    "thin": HollyBerryIconThinDuotone,
  },
  "sharp": {
    "light": HollyBerryIconLightSharp,
    "regular": HollyBerryIconRegularSharp,
    "solid": HollyBerryIconSolidSharp,
    "thin": HollyBerryIconThinSharp,
  },
  "sharp-duotone": {
    "light": HollyBerryIconLightSharpDuotone,
    "regular": HollyBerryIconRegularSharpDuotone,
    "solid": HollyBerryIconSolidSharpDuotone,
    "thin": HollyBerryIconThinSharpDuotone,
  },
};

export const HollyBerryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
