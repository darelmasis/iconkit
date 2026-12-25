import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { OilWellIconLight as OilWellIconLightClassic, OilWellIconRegular as OilWellIconRegularClassic, OilWellIconSolid as OilWellIconSolidClassic, OilWellIconThin as OilWellIconThinClassic } from "../static/classic/o.js";
import { OilWellIconDefault as OilWellIconDefaultDuotone, OilWellIconLight as OilWellIconLightDuotone, OilWellIconRegular as OilWellIconRegularDuotone, OilWellIconThin as OilWellIconThinDuotone } from "../static/duotone/o.js";
import { OilWellIconLight as OilWellIconLightSharp, OilWellIconRegular as OilWellIconRegularSharp, OilWellIconSolid as OilWellIconSolidSharp, OilWellIconThin as OilWellIconThinSharp } from "../static/sharp/o.js";
import { OilWellIconLight as OilWellIconLightSharpDuotone, OilWellIconRegular as OilWellIconRegularSharpDuotone, OilWellIconSolid as OilWellIconSolidSharpDuotone, OilWellIconThin as OilWellIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": OilWellIconLightClassic,
    "regular": OilWellIconRegularClassic,
    "solid": OilWellIconSolidClassic,
    "thin": OilWellIconThinClassic,
  },
  "duotone": {
    "default": OilWellIconDefaultDuotone,
    "light": OilWellIconLightDuotone,
    "regular": OilWellIconRegularDuotone,
    "thin": OilWellIconThinDuotone,
  },
  "sharp": {
    "light": OilWellIconLightSharp,
    "regular": OilWellIconRegularSharp,
    "solid": OilWellIconSolidSharp,
    "thin": OilWellIconThinSharp,
  },
  "sharp-duotone": {
    "light": OilWellIconLightSharpDuotone,
    "regular": OilWellIconRegularSharpDuotone,
    "solid": OilWellIconSolidSharpDuotone,
    "thin": OilWellIconThinSharpDuotone,
  },
};

export const OilWellIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
