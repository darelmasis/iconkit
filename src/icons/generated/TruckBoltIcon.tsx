import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TruckBoltIconLight as TruckBoltIconLightClassic, TruckBoltIconRegular as TruckBoltIconRegularClassic, TruckBoltIconSolid as TruckBoltIconSolidClassic, TruckBoltIconThin as TruckBoltIconThinClassic } from "../static/classic/t.js";
import { TruckBoltIconDefault as TruckBoltIconDefaultDuotone, TruckBoltIconLight as TruckBoltIconLightDuotone, TruckBoltIconRegular as TruckBoltIconRegularDuotone, TruckBoltIconThin as TruckBoltIconThinDuotone } from "../static/duotone/t.js";
import { TruckBoltIconLight as TruckBoltIconLightSharp, TruckBoltIconRegular as TruckBoltIconRegularSharp, TruckBoltIconSolid as TruckBoltIconSolidSharp, TruckBoltIconThin as TruckBoltIconThinSharp } from "../static/sharp/t.js";
import { TruckBoltIconLight as TruckBoltIconLightSharpDuotone, TruckBoltIconRegular as TruckBoltIconRegularSharpDuotone, TruckBoltIconSolid as TruckBoltIconSolidSharpDuotone, TruckBoltIconThin as TruckBoltIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TruckBoltIconLightClassic,
    "regular": TruckBoltIconRegularClassic,
    "solid": TruckBoltIconSolidClassic,
    "thin": TruckBoltIconThinClassic,
  },
  "duotone": {
    "default": TruckBoltIconDefaultDuotone,
    "light": TruckBoltIconLightDuotone,
    "regular": TruckBoltIconRegularDuotone,
    "thin": TruckBoltIconThinDuotone,
  },
  "sharp": {
    "light": TruckBoltIconLightSharp,
    "regular": TruckBoltIconRegularSharp,
    "solid": TruckBoltIconSolidSharp,
    "thin": TruckBoltIconThinSharp,
  },
  "sharp-duotone": {
    "light": TruckBoltIconLightSharpDuotone,
    "regular": TruckBoltIconRegularSharpDuotone,
    "solid": TruckBoltIconSolidSharpDuotone,
    "thin": TruckBoltIconThinSharpDuotone,
  },
};

export const TruckBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
