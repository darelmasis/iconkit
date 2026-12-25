import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TruckCouchIconLight as TruckCouchIconLightClassic, TruckCouchIconRegular as TruckCouchIconRegularClassic, TruckCouchIconSolid as TruckCouchIconSolidClassic, TruckCouchIconThin as TruckCouchIconThinClassic } from "../static/classic/t.js";
import { TruckCouchIconDefault as TruckCouchIconDefaultDuotone, TruckCouchIconLight as TruckCouchIconLightDuotone, TruckCouchIconRegular as TruckCouchIconRegularDuotone, TruckCouchIconThin as TruckCouchIconThinDuotone } from "../static/duotone/t.js";
import { TruckCouchIconLight as TruckCouchIconLightSharp, TruckCouchIconRegular as TruckCouchIconRegularSharp, TruckCouchIconSolid as TruckCouchIconSolidSharp, TruckCouchIconThin as TruckCouchIconThinSharp } from "../static/sharp/t.js";
import { TruckCouchIconLight as TruckCouchIconLightSharpDuotone, TruckCouchIconRegular as TruckCouchIconRegularSharpDuotone, TruckCouchIconSolid as TruckCouchIconSolidSharpDuotone, TruckCouchIconThin as TruckCouchIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TruckCouchIconLightClassic,
    "regular": TruckCouchIconRegularClassic,
    "solid": TruckCouchIconSolidClassic,
    "thin": TruckCouchIconThinClassic,
  },
  "duotone": {
    "default": TruckCouchIconDefaultDuotone,
    "light": TruckCouchIconLightDuotone,
    "regular": TruckCouchIconRegularDuotone,
    "thin": TruckCouchIconThinDuotone,
  },
  "sharp": {
    "light": TruckCouchIconLightSharp,
    "regular": TruckCouchIconRegularSharp,
    "solid": TruckCouchIconSolidSharp,
    "thin": TruckCouchIconThinSharp,
  },
  "sharp-duotone": {
    "light": TruckCouchIconLightSharpDuotone,
    "regular": TruckCouchIconRegularSharpDuotone,
    "solid": TruckCouchIconSolidSharpDuotone,
    "thin": TruckCouchIconThinSharpDuotone,
  },
};

export const TruckCouchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
