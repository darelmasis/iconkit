import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiagramPreviousIconLight as DiagramPreviousIconLightClassic, DiagramPreviousIconRegular as DiagramPreviousIconRegularClassic, DiagramPreviousIconSolid as DiagramPreviousIconSolidClassic, DiagramPreviousIconThin as DiagramPreviousIconThinClassic } from "../static/classic/d.js";
import { DiagramPreviousIconDefault as DiagramPreviousIconDefaultDuotone, DiagramPreviousIconLight as DiagramPreviousIconLightDuotone, DiagramPreviousIconRegular as DiagramPreviousIconRegularDuotone, DiagramPreviousIconThin as DiagramPreviousIconThinDuotone } from "../static/duotone/d.js";
import { DiagramPreviousIconLight as DiagramPreviousIconLightSharp, DiagramPreviousIconRegular as DiagramPreviousIconRegularSharp, DiagramPreviousIconSolid as DiagramPreviousIconSolidSharp, DiagramPreviousIconThin as DiagramPreviousIconThinSharp } from "../static/sharp/d.js";
import { DiagramPreviousIconLight as DiagramPreviousIconLightSharpDuotone, DiagramPreviousIconRegular as DiagramPreviousIconRegularSharpDuotone, DiagramPreviousIconSolid as DiagramPreviousIconSolidSharpDuotone, DiagramPreviousIconThin as DiagramPreviousIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiagramPreviousIconLightClassic,
    "regular": DiagramPreviousIconRegularClassic,
    "solid": DiagramPreviousIconSolidClassic,
    "thin": DiagramPreviousIconThinClassic,
  },
  "duotone": {
    "default": DiagramPreviousIconDefaultDuotone,
    "light": DiagramPreviousIconLightDuotone,
    "regular": DiagramPreviousIconRegularDuotone,
    "thin": DiagramPreviousIconThinDuotone,
  },
  "sharp": {
    "light": DiagramPreviousIconLightSharp,
    "regular": DiagramPreviousIconRegularSharp,
    "solid": DiagramPreviousIconSolidSharp,
    "thin": DiagramPreviousIconThinSharp,
  },
  "sharp-duotone": {
    "light": DiagramPreviousIconLightSharpDuotone,
    "regular": DiagramPreviousIconRegularSharpDuotone,
    "solid": DiagramPreviousIconSolidSharpDuotone,
    "thin": DiagramPreviousIconThinSharpDuotone,
  },
};

export const DiagramPreviousIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
