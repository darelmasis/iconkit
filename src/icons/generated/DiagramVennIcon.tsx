import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiagramVennIconLight as DiagramVennIconLightClassic, DiagramVennIconRegular as DiagramVennIconRegularClassic, DiagramVennIconSolid as DiagramVennIconSolidClassic, DiagramVennIconThin as DiagramVennIconThinClassic } from "../static/classic/d.js";
import { DiagramVennIconDefault as DiagramVennIconDefaultDuotone, DiagramVennIconLight as DiagramVennIconLightDuotone, DiagramVennIconRegular as DiagramVennIconRegularDuotone, DiagramVennIconThin as DiagramVennIconThinDuotone } from "../static/duotone/d.js";
import { DiagramVennIconLight as DiagramVennIconLightSharp, DiagramVennIconRegular as DiagramVennIconRegularSharp, DiagramVennIconSolid as DiagramVennIconSolidSharp, DiagramVennIconThin as DiagramVennIconThinSharp } from "../static/sharp/d.js";
import { DiagramVennIconLight as DiagramVennIconLightSharpDuotone, DiagramVennIconRegular as DiagramVennIconRegularSharpDuotone, DiagramVennIconSolid as DiagramVennIconSolidSharpDuotone, DiagramVennIconThin as DiagramVennIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiagramVennIconLightClassic,
    "regular": DiagramVennIconRegularClassic,
    "solid": DiagramVennIconSolidClassic,
    "thin": DiagramVennIconThinClassic,
  },
  "duotone": {
    "default": DiagramVennIconDefaultDuotone,
    "light": DiagramVennIconLightDuotone,
    "regular": DiagramVennIconRegularDuotone,
    "thin": DiagramVennIconThinDuotone,
  },
  "sharp": {
    "light": DiagramVennIconLightSharp,
    "regular": DiagramVennIconRegularSharp,
    "solid": DiagramVennIconSolidSharp,
    "thin": DiagramVennIconThinSharp,
  },
  "sharp-duotone": {
    "light": DiagramVennIconLightSharpDuotone,
    "regular": DiagramVennIconRegularSharpDuotone,
    "solid": DiagramVennIconSolidSharpDuotone,
    "thin": DiagramVennIconThinSharpDuotone,
  },
};

export const DiagramVennIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
