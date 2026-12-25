import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TruckFlatbedIconLight as TruckFlatbedIconLightClassic, TruckFlatbedIconRegular as TruckFlatbedIconRegularClassic, TruckFlatbedIconSolid as TruckFlatbedIconSolidClassic, TruckFlatbedIconThin as TruckFlatbedIconThinClassic } from "../static/classic/t.js";
import { TruckFlatbedIconDefault as TruckFlatbedIconDefaultDuotone, TruckFlatbedIconLight as TruckFlatbedIconLightDuotone, TruckFlatbedIconRegular as TruckFlatbedIconRegularDuotone, TruckFlatbedIconThin as TruckFlatbedIconThinDuotone } from "../static/duotone/t.js";
import { TruckFlatbedIconLight as TruckFlatbedIconLightSharp, TruckFlatbedIconRegular as TruckFlatbedIconRegularSharp, TruckFlatbedIconSolid as TruckFlatbedIconSolidSharp, TruckFlatbedIconThin as TruckFlatbedIconThinSharp } from "../static/sharp/t.js";
import { TruckFlatbedIconLight as TruckFlatbedIconLightSharpDuotone, TruckFlatbedIconRegular as TruckFlatbedIconRegularSharpDuotone, TruckFlatbedIconSolid as TruckFlatbedIconSolidSharpDuotone, TruckFlatbedIconThin as TruckFlatbedIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TruckFlatbedIconLightClassic,
    "regular": TruckFlatbedIconRegularClassic,
    "solid": TruckFlatbedIconSolidClassic,
    "thin": TruckFlatbedIconThinClassic,
  },
  "duotone": {
    "default": TruckFlatbedIconDefaultDuotone,
    "light": TruckFlatbedIconLightDuotone,
    "regular": TruckFlatbedIconRegularDuotone,
    "thin": TruckFlatbedIconThinDuotone,
  },
  "sharp": {
    "light": TruckFlatbedIconLightSharp,
    "regular": TruckFlatbedIconRegularSharp,
    "solid": TruckFlatbedIconSolidSharp,
    "thin": TruckFlatbedIconThinSharp,
  },
  "sharp-duotone": {
    "light": TruckFlatbedIconLightSharpDuotone,
    "regular": TruckFlatbedIconRegularSharpDuotone,
    "solid": TruckFlatbedIconSolidSharpDuotone,
    "thin": TruckFlatbedIconThinSharpDuotone,
  },
};

export const TruckFlatbedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
