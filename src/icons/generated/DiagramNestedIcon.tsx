import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiagramNestedIconLight as DiagramNestedIconLightClassic, DiagramNestedIconRegular as DiagramNestedIconRegularClassic, DiagramNestedIconSolid as DiagramNestedIconSolidClassic, DiagramNestedIconThin as DiagramNestedIconThinClassic } from "../static/classic/d.js";
import { DiagramNestedIconDefault as DiagramNestedIconDefaultDuotone, DiagramNestedIconLight as DiagramNestedIconLightDuotone, DiagramNestedIconRegular as DiagramNestedIconRegularDuotone, DiagramNestedIconThin as DiagramNestedIconThinDuotone } from "../static/duotone/d.js";
import { DiagramNestedIconLight as DiagramNestedIconLightSharp, DiagramNestedIconRegular as DiagramNestedIconRegularSharp, DiagramNestedIconSolid as DiagramNestedIconSolidSharp, DiagramNestedIconThin as DiagramNestedIconThinSharp } from "../static/sharp/d.js";
import { DiagramNestedIconLight as DiagramNestedIconLightSharpDuotone, DiagramNestedIconRegular as DiagramNestedIconRegularSharpDuotone, DiagramNestedIconSolid as DiagramNestedIconSolidSharpDuotone, DiagramNestedIconThin as DiagramNestedIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiagramNestedIconLightClassic,
    "regular": DiagramNestedIconRegularClassic,
    "solid": DiagramNestedIconSolidClassic,
    "thin": DiagramNestedIconThinClassic,
  },
  "duotone": {
    "default": DiagramNestedIconDefaultDuotone,
    "light": DiagramNestedIconLightDuotone,
    "regular": DiagramNestedIconRegularDuotone,
    "thin": DiagramNestedIconThinDuotone,
  },
  "sharp": {
    "light": DiagramNestedIconLightSharp,
    "regular": DiagramNestedIconRegularSharp,
    "solid": DiagramNestedIconSolidSharp,
    "thin": DiagramNestedIconThinSharp,
  },
  "sharp-duotone": {
    "light": DiagramNestedIconLightSharpDuotone,
    "regular": DiagramNestedIconRegularSharpDuotone,
    "solid": DiagramNestedIconSolidSharpDuotone,
    "thin": DiagramNestedIconThinSharpDuotone,
  },
};

export const DiagramNestedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
