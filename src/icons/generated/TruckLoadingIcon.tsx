import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TruckLoadingIconLight as TruckLoadingIconLightClassic, TruckLoadingIconRegular as TruckLoadingIconRegularClassic, TruckLoadingIconSolid as TruckLoadingIconSolidClassic, TruckLoadingIconThin as TruckLoadingIconThinClassic } from "../static/classic/t.js";
import { TruckLoadingIconDefault as TruckLoadingIconDefaultDuotone, TruckLoadingIconLight as TruckLoadingIconLightDuotone, TruckLoadingIconRegular as TruckLoadingIconRegularDuotone, TruckLoadingIconThin as TruckLoadingIconThinDuotone } from "../static/duotone/t.js";
import { TruckLoadingIconLight as TruckLoadingIconLightSharp, TruckLoadingIconRegular as TruckLoadingIconRegularSharp, TruckLoadingIconSolid as TruckLoadingIconSolidSharp, TruckLoadingIconThin as TruckLoadingIconThinSharp } from "../static/sharp/t.js";
import { TruckLoadingIconLight as TruckLoadingIconLightSharpDuotone, TruckLoadingIconRegular as TruckLoadingIconRegularSharpDuotone, TruckLoadingIconSolid as TruckLoadingIconSolidSharpDuotone, TruckLoadingIconThin as TruckLoadingIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TruckLoadingIconLightClassic,
    "regular": TruckLoadingIconRegularClassic,
    "solid": TruckLoadingIconSolidClassic,
    "thin": TruckLoadingIconThinClassic,
  },
  "duotone": {
    "default": TruckLoadingIconDefaultDuotone,
    "light": TruckLoadingIconLightDuotone,
    "regular": TruckLoadingIconRegularDuotone,
    "thin": TruckLoadingIconThinDuotone,
  },
  "sharp": {
    "light": TruckLoadingIconLightSharp,
    "regular": TruckLoadingIconRegularSharp,
    "solid": TruckLoadingIconSolidSharp,
    "thin": TruckLoadingIconThinSharp,
  },
  "sharp-duotone": {
    "light": TruckLoadingIconLightSharpDuotone,
    "regular": TruckLoadingIconRegularSharpDuotone,
    "solid": TruckLoadingIconSolidSharpDuotone,
    "thin": TruckLoadingIconThinSharpDuotone,
  },
};

export const TruckLoadingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
