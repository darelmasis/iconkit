import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TruckFieldIconLight as TruckFieldIconLightClassic, TruckFieldIconRegular as TruckFieldIconRegularClassic, TruckFieldIconSolid as TruckFieldIconSolidClassic, TruckFieldIconThin as TruckFieldIconThinClassic } from "../static/classic/t.js";
import { TruckFieldIconDefault as TruckFieldIconDefaultDuotone, TruckFieldIconLight as TruckFieldIconLightDuotone, TruckFieldIconRegular as TruckFieldIconRegularDuotone, TruckFieldIconThin as TruckFieldIconThinDuotone } from "../static/duotone/t.js";
import { TruckFieldIconLight as TruckFieldIconLightSharp, TruckFieldIconRegular as TruckFieldIconRegularSharp, TruckFieldIconSolid as TruckFieldIconSolidSharp, TruckFieldIconThin as TruckFieldIconThinSharp } from "../static/sharp/t.js";
import { TruckFieldIconLight as TruckFieldIconLightSharpDuotone, TruckFieldIconRegular as TruckFieldIconRegularSharpDuotone, TruckFieldIconSolid as TruckFieldIconSolidSharpDuotone, TruckFieldIconThin as TruckFieldIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TruckFieldIconLightClassic,
    "regular": TruckFieldIconRegularClassic,
    "solid": TruckFieldIconSolidClassic,
    "thin": TruckFieldIconThinClassic,
  },
  "duotone": {
    "default": TruckFieldIconDefaultDuotone,
    "light": TruckFieldIconLightDuotone,
    "regular": TruckFieldIconRegularDuotone,
    "thin": TruckFieldIconThinDuotone,
  },
  "sharp": {
    "light": TruckFieldIconLightSharp,
    "regular": TruckFieldIconRegularSharp,
    "solid": TruckFieldIconSolidSharp,
    "thin": TruckFieldIconThinSharp,
  },
  "sharp-duotone": {
    "light": TruckFieldIconLightSharpDuotone,
    "regular": TruckFieldIconRegularSharpDuotone,
    "solid": TruckFieldIconSolidSharpDuotone,
    "thin": TruckFieldIconThinSharpDuotone,
  },
};

export const TruckFieldIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
