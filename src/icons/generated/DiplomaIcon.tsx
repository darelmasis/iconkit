import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiplomaIconLight as DiplomaIconLightClassic, DiplomaIconRegular as DiplomaIconRegularClassic, DiplomaIconSolid as DiplomaIconSolidClassic, DiplomaIconThin as DiplomaIconThinClassic } from "../static/classic/d.js";
import { DiplomaIconDefault as DiplomaIconDefaultDuotone, DiplomaIconLight as DiplomaIconLightDuotone, DiplomaIconRegular as DiplomaIconRegularDuotone, DiplomaIconThin as DiplomaIconThinDuotone } from "../static/duotone/d.js";
import { DiplomaIconLight as DiplomaIconLightSharp, DiplomaIconRegular as DiplomaIconRegularSharp, DiplomaIconSolid as DiplomaIconSolidSharp, DiplomaIconThin as DiplomaIconThinSharp } from "../static/sharp/d.js";
import { DiplomaIconLight as DiplomaIconLightSharpDuotone, DiplomaIconRegular as DiplomaIconRegularSharpDuotone, DiplomaIconSolid as DiplomaIconSolidSharpDuotone, DiplomaIconThin as DiplomaIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiplomaIconLightClassic,
    "regular": DiplomaIconRegularClassic,
    "solid": DiplomaIconSolidClassic,
    "thin": DiplomaIconThinClassic,
  },
  "duotone": {
    "default": DiplomaIconDefaultDuotone,
    "light": DiplomaIconLightDuotone,
    "regular": DiplomaIconRegularDuotone,
    "thin": DiplomaIconThinDuotone,
  },
  "sharp": {
    "light": DiplomaIconLightSharp,
    "regular": DiplomaIconRegularSharp,
    "solid": DiplomaIconSolidSharp,
    "thin": DiplomaIconThinSharp,
  },
  "sharp-duotone": {
    "light": DiplomaIconLightSharpDuotone,
    "regular": DiplomaIconRegularSharpDuotone,
    "solid": DiplomaIconSolidSharpDuotone,
    "thin": DiplomaIconThinSharpDuotone,
  },
};

export const DiplomaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
