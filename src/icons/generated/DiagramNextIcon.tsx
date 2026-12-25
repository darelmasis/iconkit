import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiagramNextIconLight as DiagramNextIconLightClassic, DiagramNextIconRegular as DiagramNextIconRegularClassic, DiagramNextIconSolid as DiagramNextIconSolidClassic, DiagramNextIconThin as DiagramNextIconThinClassic } from "../static/classic/d.js";
import { DiagramNextIconDefault as DiagramNextIconDefaultDuotone, DiagramNextIconLight as DiagramNextIconLightDuotone, DiagramNextIconRegular as DiagramNextIconRegularDuotone, DiagramNextIconThin as DiagramNextIconThinDuotone } from "../static/duotone/d.js";
import { DiagramNextIconLight as DiagramNextIconLightSharp, DiagramNextIconRegular as DiagramNextIconRegularSharp, DiagramNextIconSolid as DiagramNextIconSolidSharp, DiagramNextIconThin as DiagramNextIconThinSharp } from "../static/sharp/d.js";
import { DiagramNextIconLight as DiagramNextIconLightSharpDuotone, DiagramNextIconRegular as DiagramNextIconRegularSharpDuotone, DiagramNextIconSolid as DiagramNextIconSolidSharpDuotone, DiagramNextIconThin as DiagramNextIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiagramNextIconLightClassic,
    "regular": DiagramNextIconRegularClassic,
    "solid": DiagramNextIconSolidClassic,
    "thin": DiagramNextIconThinClassic,
  },
  "duotone": {
    "default": DiagramNextIconDefaultDuotone,
    "light": DiagramNextIconLightDuotone,
    "regular": DiagramNextIconRegularDuotone,
    "thin": DiagramNextIconThinDuotone,
  },
  "sharp": {
    "light": DiagramNextIconLightSharp,
    "regular": DiagramNextIconRegularSharp,
    "solid": DiagramNextIconSolidSharp,
    "thin": DiagramNextIconThinSharp,
  },
  "sharp-duotone": {
    "light": DiagramNextIconLightSharpDuotone,
    "regular": DiagramNextIconRegularSharpDuotone,
    "solid": DiagramNextIconSolidSharpDuotone,
    "thin": DiagramNextIconThinSharpDuotone,
  },
};

export const DiagramNextIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
