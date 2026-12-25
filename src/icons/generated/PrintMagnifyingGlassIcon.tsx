import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PrintMagnifyingGlassIconLight as PrintMagnifyingGlassIconLightClassic, PrintMagnifyingGlassIconRegular as PrintMagnifyingGlassIconRegularClassic, PrintMagnifyingGlassIconSolid as PrintMagnifyingGlassIconSolidClassic, PrintMagnifyingGlassIconThin as PrintMagnifyingGlassIconThinClassic } from "../static/classic/p.js";
import { PrintMagnifyingGlassIconDefault as PrintMagnifyingGlassIconDefaultDuotone, PrintMagnifyingGlassIconLight as PrintMagnifyingGlassIconLightDuotone, PrintMagnifyingGlassIconRegular as PrintMagnifyingGlassIconRegularDuotone, PrintMagnifyingGlassIconThin as PrintMagnifyingGlassIconThinDuotone } from "../static/duotone/p.js";
import { PrintMagnifyingGlassIconLight as PrintMagnifyingGlassIconLightSharp, PrintMagnifyingGlassIconRegular as PrintMagnifyingGlassIconRegularSharp, PrintMagnifyingGlassIconSolid as PrintMagnifyingGlassIconSolidSharp, PrintMagnifyingGlassIconThin as PrintMagnifyingGlassIconThinSharp } from "../static/sharp/p.js";
import { PrintMagnifyingGlassIconLight as PrintMagnifyingGlassIconLightSharpDuotone, PrintMagnifyingGlassIconRegular as PrintMagnifyingGlassIconRegularSharpDuotone, PrintMagnifyingGlassIconSolid as PrintMagnifyingGlassIconSolidSharpDuotone, PrintMagnifyingGlassIconThin as PrintMagnifyingGlassIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PrintMagnifyingGlassIconLightClassic,
    "regular": PrintMagnifyingGlassIconRegularClassic,
    "solid": PrintMagnifyingGlassIconSolidClassic,
    "thin": PrintMagnifyingGlassIconThinClassic,
  },
  "duotone": {
    "default": PrintMagnifyingGlassIconDefaultDuotone,
    "light": PrintMagnifyingGlassIconLightDuotone,
    "regular": PrintMagnifyingGlassIconRegularDuotone,
    "thin": PrintMagnifyingGlassIconThinDuotone,
  },
  "sharp": {
    "light": PrintMagnifyingGlassIconLightSharp,
    "regular": PrintMagnifyingGlassIconRegularSharp,
    "solid": PrintMagnifyingGlassIconSolidSharp,
    "thin": PrintMagnifyingGlassIconThinSharp,
  },
  "sharp-duotone": {
    "light": PrintMagnifyingGlassIconLightSharpDuotone,
    "regular": PrintMagnifyingGlassIconRegularSharpDuotone,
    "solid": PrintMagnifyingGlassIconSolidSharpDuotone,
    "thin": PrintMagnifyingGlassIconThinSharpDuotone,
  },
};

export const PrintMagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
