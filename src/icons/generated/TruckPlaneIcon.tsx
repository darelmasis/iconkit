import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TruckPlaneIconLight as TruckPlaneIconLightClassic, TruckPlaneIconRegular as TruckPlaneIconRegularClassic, TruckPlaneIconSolid as TruckPlaneIconSolidClassic, TruckPlaneIconThin as TruckPlaneIconThinClassic } from "../static/classic/t.js";
import { TruckPlaneIconDefault as TruckPlaneIconDefaultDuotone, TruckPlaneIconLight as TruckPlaneIconLightDuotone, TruckPlaneIconRegular as TruckPlaneIconRegularDuotone, TruckPlaneIconThin as TruckPlaneIconThinDuotone } from "../static/duotone/t.js";
import { TruckPlaneIconLight as TruckPlaneIconLightSharp, TruckPlaneIconRegular as TruckPlaneIconRegularSharp, TruckPlaneIconSolid as TruckPlaneIconSolidSharp, TruckPlaneIconThin as TruckPlaneIconThinSharp } from "../static/sharp/t.js";
import { TruckPlaneIconLight as TruckPlaneIconLightSharpDuotone, TruckPlaneIconRegular as TruckPlaneIconRegularSharpDuotone, TruckPlaneIconSolid as TruckPlaneIconSolidSharpDuotone, TruckPlaneIconThin as TruckPlaneIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TruckPlaneIconLightClassic,
    "regular": TruckPlaneIconRegularClassic,
    "solid": TruckPlaneIconSolidClassic,
    "thin": TruckPlaneIconThinClassic,
  },
  "duotone": {
    "default": TruckPlaneIconDefaultDuotone,
    "light": TruckPlaneIconLightDuotone,
    "regular": TruckPlaneIconRegularDuotone,
    "thin": TruckPlaneIconThinDuotone,
  },
  "sharp": {
    "light": TruckPlaneIconLightSharp,
    "regular": TruckPlaneIconRegularSharp,
    "solid": TruckPlaneIconSolidSharp,
    "thin": TruckPlaneIconThinSharp,
  },
  "sharp-duotone": {
    "light": TruckPlaneIconLightSharpDuotone,
    "regular": TruckPlaneIconRegularSharpDuotone,
    "solid": TruckPlaneIconSolidSharpDuotone,
    "thin": TruckPlaneIconThinSharpDuotone,
  },
};

export const TruckPlaneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
