import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TruckPlowIconLight as TruckPlowIconLightClassic, TruckPlowIconRegular as TruckPlowIconRegularClassic, TruckPlowIconSolid as TruckPlowIconSolidClassic, TruckPlowIconThin as TruckPlowIconThinClassic } from "../static/classic/t.js";
import { TruckPlowIconDefault as TruckPlowIconDefaultDuotone, TruckPlowIconLight as TruckPlowIconLightDuotone, TruckPlowIconRegular as TruckPlowIconRegularDuotone, TruckPlowIconThin as TruckPlowIconThinDuotone } from "../static/duotone/t.js";
import { TruckPlowIconLight as TruckPlowIconLightSharp, TruckPlowIconRegular as TruckPlowIconRegularSharp, TruckPlowIconSolid as TruckPlowIconSolidSharp, TruckPlowIconThin as TruckPlowIconThinSharp } from "../static/sharp/t.js";
import { TruckPlowIconLight as TruckPlowIconLightSharpDuotone, TruckPlowIconRegular as TruckPlowIconRegularSharpDuotone, TruckPlowIconSolid as TruckPlowIconSolidSharpDuotone, TruckPlowIconThin as TruckPlowIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TruckPlowIconLightClassic,
    "regular": TruckPlowIconRegularClassic,
    "solid": TruckPlowIconSolidClassic,
    "thin": TruckPlowIconThinClassic,
  },
  "duotone": {
    "default": TruckPlowIconDefaultDuotone,
    "light": TruckPlowIconLightDuotone,
    "regular": TruckPlowIconRegularDuotone,
    "thin": TruckPlowIconThinDuotone,
  },
  "sharp": {
    "light": TruckPlowIconLightSharp,
    "regular": TruckPlowIconRegularSharp,
    "solid": TruckPlowIconSolidSharp,
    "thin": TruckPlowIconThinSharp,
  },
  "sharp-duotone": {
    "light": TruckPlowIconLightSharpDuotone,
    "regular": TruckPlowIconRegularSharpDuotone,
    "solid": TruckPlowIconSolidSharpDuotone,
    "thin": TruckPlowIconThinSharpDuotone,
  },
};

export const TruckPlowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
