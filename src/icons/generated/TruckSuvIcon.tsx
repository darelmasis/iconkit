import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TruckSuvIconLight as TruckSuvIconLightClassic, TruckSuvIconRegular as TruckSuvIconRegularClassic, TruckSuvIconSolid as TruckSuvIconSolidClassic, TruckSuvIconThin as TruckSuvIconThinClassic } from "../static/classic/t.js";
import { TruckSuvIconDefault as TruckSuvIconDefaultDuotone, TruckSuvIconLight as TruckSuvIconLightDuotone, TruckSuvIconRegular as TruckSuvIconRegularDuotone, TruckSuvIconThin as TruckSuvIconThinDuotone } from "../static/duotone/t.js";
import { TruckSuvIconLight as TruckSuvIconLightSharp, TruckSuvIconRegular as TruckSuvIconRegularSharp, TruckSuvIconSolid as TruckSuvIconSolidSharp, TruckSuvIconThin as TruckSuvIconThinSharp } from "../static/sharp/t.js";
import { TruckSuvIconLight as TruckSuvIconLightSharpDuotone, TruckSuvIconRegular as TruckSuvIconRegularSharpDuotone, TruckSuvIconSolid as TruckSuvIconSolidSharpDuotone, TruckSuvIconThin as TruckSuvIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TruckSuvIconLightClassic,
    "regular": TruckSuvIconRegularClassic,
    "solid": TruckSuvIconSolidClassic,
    "thin": TruckSuvIconThinClassic,
  },
  "duotone": {
    "default": TruckSuvIconDefaultDuotone,
    "light": TruckSuvIconLightDuotone,
    "regular": TruckSuvIconRegularDuotone,
    "thin": TruckSuvIconThinDuotone,
  },
  "sharp": {
    "light": TruckSuvIconLightSharp,
    "regular": TruckSuvIconRegularSharp,
    "solid": TruckSuvIconSolidSharp,
    "thin": TruckSuvIconThinSharp,
  },
  "sharp-duotone": {
    "light": TruckSuvIconLightSharpDuotone,
    "regular": TruckSuvIconRegularSharpDuotone,
    "solid": TruckSuvIconSolidSharpDuotone,
    "thin": TruckSuvIconThinSharpDuotone,
  },
};

export const TruckSuvIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
