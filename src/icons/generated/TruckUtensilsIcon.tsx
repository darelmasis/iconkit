import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TruckUtensilsIconLight as TruckUtensilsIconLightClassic, TruckUtensilsIconRegular as TruckUtensilsIconRegularClassic, TruckUtensilsIconSolid as TruckUtensilsIconSolidClassic, TruckUtensilsIconThin as TruckUtensilsIconThinClassic } from "../static/classic/t.js";
import { TruckUtensilsIconDefault as TruckUtensilsIconDefaultDuotone, TruckUtensilsIconLight as TruckUtensilsIconLightDuotone, TruckUtensilsIconRegular as TruckUtensilsIconRegularDuotone, TruckUtensilsIconThin as TruckUtensilsIconThinDuotone } from "../static/duotone/t.js";
import { TruckUtensilsIconLight as TruckUtensilsIconLightSharp, TruckUtensilsIconRegular as TruckUtensilsIconRegularSharp, TruckUtensilsIconSolid as TruckUtensilsIconSolidSharp, TruckUtensilsIconThin as TruckUtensilsIconThinSharp } from "../static/sharp/t.js";
import { TruckUtensilsIconLight as TruckUtensilsIconLightSharpDuotone, TruckUtensilsIconRegular as TruckUtensilsIconRegularSharpDuotone, TruckUtensilsIconSolid as TruckUtensilsIconSolidSharpDuotone, TruckUtensilsIconThin as TruckUtensilsIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TruckUtensilsIconLightClassic,
    "regular": TruckUtensilsIconRegularClassic,
    "solid": TruckUtensilsIconSolidClassic,
    "thin": TruckUtensilsIconThinClassic,
  },
  "duotone": {
    "default": TruckUtensilsIconDefaultDuotone,
    "light": TruckUtensilsIconLightDuotone,
    "regular": TruckUtensilsIconRegularDuotone,
    "thin": TruckUtensilsIconThinDuotone,
  },
  "sharp": {
    "light": TruckUtensilsIconLightSharp,
    "regular": TruckUtensilsIconRegularSharp,
    "solid": TruckUtensilsIconSolidSharp,
    "thin": TruckUtensilsIconThinSharp,
  },
  "sharp-duotone": {
    "light": TruckUtensilsIconLightSharpDuotone,
    "regular": TruckUtensilsIconRegularSharpDuotone,
    "solid": TruckUtensilsIconSolidSharpDuotone,
    "thin": TruckUtensilsIconThinSharpDuotone,
  },
};

export const TruckUtensilsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
