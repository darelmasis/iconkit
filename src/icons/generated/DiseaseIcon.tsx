import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiseaseIconLight as DiseaseIconLightClassic, DiseaseIconRegular as DiseaseIconRegularClassic, DiseaseIconSolid as DiseaseIconSolidClassic, DiseaseIconThin as DiseaseIconThinClassic } from "../static/classic/d.js";
import { DiseaseIconDefault as DiseaseIconDefaultDuotone, DiseaseIconLight as DiseaseIconLightDuotone, DiseaseIconRegular as DiseaseIconRegularDuotone, DiseaseIconThin as DiseaseIconThinDuotone } from "../static/duotone/d.js";
import { DiseaseIconLight as DiseaseIconLightSharp, DiseaseIconRegular as DiseaseIconRegularSharp, DiseaseIconSolid as DiseaseIconSolidSharp, DiseaseIconThin as DiseaseIconThinSharp } from "../static/sharp/d.js";
import { DiseaseIconLight as DiseaseIconLightSharpDuotone, DiseaseIconRegular as DiseaseIconRegularSharpDuotone, DiseaseIconSolid as DiseaseIconSolidSharpDuotone, DiseaseIconThin as DiseaseIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiseaseIconLightClassic,
    "regular": DiseaseIconRegularClassic,
    "solid": DiseaseIconSolidClassic,
    "thin": DiseaseIconThinClassic,
  },
  "duotone": {
    "default": DiseaseIconDefaultDuotone,
    "light": DiseaseIconLightDuotone,
    "regular": DiseaseIconRegularDuotone,
    "thin": DiseaseIconThinDuotone,
  },
  "sharp": {
    "light": DiseaseIconLightSharp,
    "regular": DiseaseIconRegularSharp,
    "solid": DiseaseIconSolidSharp,
    "thin": DiseaseIconThinSharp,
  },
  "sharp-duotone": {
    "light": DiseaseIconLightSharpDuotone,
    "regular": DiseaseIconRegularSharpDuotone,
    "solid": DiseaseIconSolidSharpDuotone,
    "thin": DiseaseIconThinSharpDuotone,
  },
};

export const DiseaseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
