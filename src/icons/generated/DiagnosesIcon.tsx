import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiagnosesIconLight as DiagnosesIconLightClassic, DiagnosesIconRegular as DiagnosesIconRegularClassic, DiagnosesIconSolid as DiagnosesIconSolidClassic, DiagnosesIconThin as DiagnosesIconThinClassic } from "../static/classic/d.js";
import { DiagnosesIconDefault as DiagnosesIconDefaultDuotone, DiagnosesIconLight as DiagnosesIconLightDuotone, DiagnosesIconRegular as DiagnosesIconRegularDuotone, DiagnosesIconThin as DiagnosesIconThinDuotone } from "../static/duotone/d.js";
import { DiagnosesIconLight as DiagnosesIconLightSharp, DiagnosesIconRegular as DiagnosesIconRegularSharp, DiagnosesIconSolid as DiagnosesIconSolidSharp, DiagnosesIconThin as DiagnosesIconThinSharp } from "../static/sharp/d.js";
import { DiagnosesIconLight as DiagnosesIconLightSharpDuotone, DiagnosesIconRegular as DiagnosesIconRegularSharpDuotone, DiagnosesIconSolid as DiagnosesIconSolidSharpDuotone, DiagnosesIconThin as DiagnosesIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiagnosesIconLightClassic,
    "regular": DiagnosesIconRegularClassic,
    "solid": DiagnosesIconSolidClassic,
    "thin": DiagnosesIconThinClassic,
  },
  "duotone": {
    "default": DiagnosesIconDefaultDuotone,
    "light": DiagnosesIconLightDuotone,
    "regular": DiagnosesIconRegularDuotone,
    "thin": DiagnosesIconThinDuotone,
  },
  "sharp": {
    "light": DiagnosesIconLightSharp,
    "regular": DiagnosesIconRegularSharp,
    "solid": DiagnosesIconSolidSharp,
    "thin": DiagnosesIconThinSharp,
  },
  "sharp-duotone": {
    "light": DiagnosesIconLightSharpDuotone,
    "regular": DiagnosesIconRegularSharpDuotone,
    "solid": DiagnosesIconSolidSharpDuotone,
    "thin": DiagnosesIconThinSharpDuotone,
  },
};

export const DiagnosesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
