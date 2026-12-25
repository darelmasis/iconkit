import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiagramProjectIconLight as DiagramProjectIconLightClassic, DiagramProjectIconRegular as DiagramProjectIconRegularClassic, DiagramProjectIconSolid as DiagramProjectIconSolidClassic, DiagramProjectIconThin as DiagramProjectIconThinClassic } from "../static/classic/d.js";
import { DiagramProjectIconDefault as DiagramProjectIconDefaultDuotone, DiagramProjectIconLight as DiagramProjectIconLightDuotone, DiagramProjectIconRegular as DiagramProjectIconRegularDuotone, DiagramProjectIconThin as DiagramProjectIconThinDuotone } from "../static/duotone/d.js";
import { DiagramProjectIconLight as DiagramProjectIconLightSharp, DiagramProjectIconRegular as DiagramProjectIconRegularSharp, DiagramProjectIconSolid as DiagramProjectIconSolidSharp, DiagramProjectIconThin as DiagramProjectIconThinSharp } from "../static/sharp/d.js";
import { DiagramProjectIconLight as DiagramProjectIconLightSharpDuotone, DiagramProjectIconRegular as DiagramProjectIconRegularSharpDuotone, DiagramProjectIconSolid as DiagramProjectIconSolidSharpDuotone, DiagramProjectIconThin as DiagramProjectIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiagramProjectIconLightClassic,
    "regular": DiagramProjectIconRegularClassic,
    "solid": DiagramProjectIconSolidClassic,
    "thin": DiagramProjectIconThinClassic,
  },
  "duotone": {
    "default": DiagramProjectIconDefaultDuotone,
    "light": DiagramProjectIconLightDuotone,
    "regular": DiagramProjectIconRegularDuotone,
    "thin": DiagramProjectIconThinDuotone,
  },
  "sharp": {
    "light": DiagramProjectIconLightSharp,
    "regular": DiagramProjectIconRegularSharp,
    "solid": DiagramProjectIconSolidSharp,
    "thin": DiagramProjectIconThinSharp,
  },
  "sharp-duotone": {
    "light": DiagramProjectIconLightSharpDuotone,
    "regular": DiagramProjectIconRegularSharpDuotone,
    "solid": DiagramProjectIconSolidSharpDuotone,
    "thin": DiagramProjectIconThinSharpDuotone,
  },
};

export const DiagramProjectIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
