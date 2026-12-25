import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TruckMovingIconLight as TruckMovingIconLightClassic, TruckMovingIconRegular as TruckMovingIconRegularClassic, TruckMovingIconSolid as TruckMovingIconSolidClassic, TruckMovingIconThin as TruckMovingIconThinClassic } from "../static/classic/t.js";
import { TruckMovingIconDefault as TruckMovingIconDefaultDuotone, TruckMovingIconLight as TruckMovingIconLightDuotone, TruckMovingIconRegular as TruckMovingIconRegularDuotone, TruckMovingIconThin as TruckMovingIconThinDuotone } from "../static/duotone/t.js";
import { TruckMovingIconLight as TruckMovingIconLightSharp, TruckMovingIconRegular as TruckMovingIconRegularSharp, TruckMovingIconSolid as TruckMovingIconSolidSharp, TruckMovingIconThin as TruckMovingIconThinSharp } from "../static/sharp/t.js";
import { TruckMovingIconLight as TruckMovingIconLightSharpDuotone, TruckMovingIconRegular as TruckMovingIconRegularSharpDuotone, TruckMovingIconSolid as TruckMovingIconSolidSharpDuotone, TruckMovingIconThin as TruckMovingIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TruckMovingIconLightClassic,
    "regular": TruckMovingIconRegularClassic,
    "solid": TruckMovingIconSolidClassic,
    "thin": TruckMovingIconThinClassic,
  },
  "duotone": {
    "default": TruckMovingIconDefaultDuotone,
    "light": TruckMovingIconLightDuotone,
    "regular": TruckMovingIconRegularDuotone,
    "thin": TruckMovingIconThinDuotone,
  },
  "sharp": {
    "light": TruckMovingIconLightSharp,
    "regular": TruckMovingIconRegularSharp,
    "solid": TruckMovingIconSolidSharp,
    "thin": TruckMovingIconThinSharp,
  },
  "sharp-duotone": {
    "light": TruckMovingIconLightSharpDuotone,
    "regular": TruckMovingIconRegularSharpDuotone,
    "solid": TruckMovingIconSolidSharpDuotone,
    "thin": TruckMovingIconThinSharpDuotone,
  },
};

export const TruckMovingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
