import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiagramSankeyIconLight as DiagramSankeyIconLightClassic, DiagramSankeyIconRegular as DiagramSankeyIconRegularClassic, DiagramSankeyIconSolid as DiagramSankeyIconSolidClassic, DiagramSankeyIconThin as DiagramSankeyIconThinClassic } from "../static/classic/d.js";
import { DiagramSankeyIconDefault as DiagramSankeyIconDefaultDuotone, DiagramSankeyIconLight as DiagramSankeyIconLightDuotone, DiagramSankeyIconRegular as DiagramSankeyIconRegularDuotone, DiagramSankeyIconThin as DiagramSankeyIconThinDuotone } from "../static/duotone/d.js";
import { DiagramSankeyIconLight as DiagramSankeyIconLightSharp, DiagramSankeyIconRegular as DiagramSankeyIconRegularSharp, DiagramSankeyIconSolid as DiagramSankeyIconSolidSharp, DiagramSankeyIconThin as DiagramSankeyIconThinSharp } from "../static/sharp/d.js";
import { DiagramSankeyIconLight as DiagramSankeyIconLightSharpDuotone, DiagramSankeyIconRegular as DiagramSankeyIconRegularSharpDuotone, DiagramSankeyIconSolid as DiagramSankeyIconSolidSharpDuotone, DiagramSankeyIconThin as DiagramSankeyIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiagramSankeyIconLightClassic,
    "regular": DiagramSankeyIconRegularClassic,
    "solid": DiagramSankeyIconSolidClassic,
    "thin": DiagramSankeyIconThinClassic,
  },
  "duotone": {
    "default": DiagramSankeyIconDefaultDuotone,
    "light": DiagramSankeyIconLightDuotone,
    "regular": DiagramSankeyIconRegularDuotone,
    "thin": DiagramSankeyIconThinDuotone,
  },
  "sharp": {
    "light": DiagramSankeyIconLightSharp,
    "regular": DiagramSankeyIconRegularSharp,
    "solid": DiagramSankeyIconSolidSharp,
    "thin": DiagramSankeyIconThinSharp,
  },
  "sharp-duotone": {
    "light": DiagramSankeyIconLightSharpDuotone,
    "regular": DiagramSankeyIconRegularSharpDuotone,
    "solid": DiagramSankeyIconSolidSharpDuotone,
    "thin": DiagramSankeyIconThinSharpDuotone,
  },
};

export const DiagramSankeyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
