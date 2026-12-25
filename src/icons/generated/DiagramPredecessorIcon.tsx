import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiagramPredecessorIconLight as DiagramPredecessorIconLightClassic, DiagramPredecessorIconRegular as DiagramPredecessorIconRegularClassic, DiagramPredecessorIconSolid as DiagramPredecessorIconSolidClassic, DiagramPredecessorIconThin as DiagramPredecessorIconThinClassic } from "../static/classic/d.js";
import { DiagramPredecessorIconDefault as DiagramPredecessorIconDefaultDuotone, DiagramPredecessorIconLight as DiagramPredecessorIconLightDuotone, DiagramPredecessorIconRegular as DiagramPredecessorIconRegularDuotone, DiagramPredecessorIconThin as DiagramPredecessorIconThinDuotone } from "../static/duotone/d.js";
import { DiagramPredecessorIconLight as DiagramPredecessorIconLightSharp, DiagramPredecessorIconRegular as DiagramPredecessorIconRegularSharp, DiagramPredecessorIconSolid as DiagramPredecessorIconSolidSharp, DiagramPredecessorIconThin as DiagramPredecessorIconThinSharp } from "../static/sharp/d.js";
import { DiagramPredecessorIconLight as DiagramPredecessorIconLightSharpDuotone, DiagramPredecessorIconRegular as DiagramPredecessorIconRegularSharpDuotone, DiagramPredecessorIconSolid as DiagramPredecessorIconSolidSharpDuotone, DiagramPredecessorIconThin as DiagramPredecessorIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiagramPredecessorIconLightClassic,
    "regular": DiagramPredecessorIconRegularClassic,
    "solid": DiagramPredecessorIconSolidClassic,
    "thin": DiagramPredecessorIconThinClassic,
  },
  "duotone": {
    "default": DiagramPredecessorIconDefaultDuotone,
    "light": DiagramPredecessorIconLightDuotone,
    "regular": DiagramPredecessorIconRegularDuotone,
    "thin": DiagramPredecessorIconThinDuotone,
  },
  "sharp": {
    "light": DiagramPredecessorIconLightSharp,
    "regular": DiagramPredecessorIconRegularSharp,
    "solid": DiagramPredecessorIconSolidSharp,
    "thin": DiagramPredecessorIconThinSharp,
  },
  "sharp-duotone": {
    "light": DiagramPredecessorIconLightSharpDuotone,
    "regular": DiagramPredecessorIconRegularSharpDuotone,
    "solid": DiagramPredecessorIconSolidSharpDuotone,
    "thin": DiagramPredecessorIconThinSharpDuotone,
  },
};

export const DiagramPredecessorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
