import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TruckFireIconLight as TruckFireIconLightClassic, TruckFireIconRegular as TruckFireIconRegularClassic, TruckFireIconSolid as TruckFireIconSolidClassic, TruckFireIconThin as TruckFireIconThinClassic } from "../static/classic/t.js";
import { TruckFireIconDefault as TruckFireIconDefaultDuotone, TruckFireIconLight as TruckFireIconLightDuotone, TruckFireIconRegular as TruckFireIconRegularDuotone, TruckFireIconThin as TruckFireIconThinDuotone } from "../static/duotone/t.js";
import { TruckFireIconLight as TruckFireIconLightSharp, TruckFireIconRegular as TruckFireIconRegularSharp, TruckFireIconSolid as TruckFireIconSolidSharp, TruckFireIconThin as TruckFireIconThinSharp } from "../static/sharp/t.js";
import { TruckFireIconLight as TruckFireIconLightSharpDuotone, TruckFireIconRegular as TruckFireIconRegularSharpDuotone, TruckFireIconSolid as TruckFireIconSolidSharpDuotone, TruckFireIconThin as TruckFireIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TruckFireIconLightClassic,
    "regular": TruckFireIconRegularClassic,
    "solid": TruckFireIconSolidClassic,
    "thin": TruckFireIconThinClassic,
  },
  "duotone": {
    "default": TruckFireIconDefaultDuotone,
    "light": TruckFireIconLightDuotone,
    "regular": TruckFireIconRegularDuotone,
    "thin": TruckFireIconThinDuotone,
  },
  "sharp": {
    "light": TruckFireIconLightSharp,
    "regular": TruckFireIconRegularSharp,
    "solid": TruckFireIconSolidSharp,
    "thin": TruckFireIconThinSharp,
  },
  "sharp-duotone": {
    "light": TruckFireIconLightSharpDuotone,
    "regular": TruckFireIconRegularSharpDuotone,
    "solid": TruckFireIconSolidSharpDuotone,
    "thin": TruckFireIconThinSharpDuotone,
  },
};

export const TruckFireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
