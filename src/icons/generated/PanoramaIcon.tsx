import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PanoramaIconLight as PanoramaIconLightClassic, PanoramaIconRegular as PanoramaIconRegularClassic, PanoramaIconSolid as PanoramaIconSolidClassic, PanoramaIconThin as PanoramaIconThinClassic } from "../static/classic/p.js";
import { PanoramaIconDefault as PanoramaIconDefaultDuotone, PanoramaIconLight as PanoramaIconLightDuotone, PanoramaIconRegular as PanoramaIconRegularDuotone, PanoramaIconThin as PanoramaIconThinDuotone } from "../static/duotone/p.js";
import { PanoramaIconLight as PanoramaIconLightSharp, PanoramaIconRegular as PanoramaIconRegularSharp, PanoramaIconSolid as PanoramaIconSolidSharp, PanoramaIconThin as PanoramaIconThinSharp } from "../static/sharp/p.js";
import { PanoramaIconLight as PanoramaIconLightSharpDuotone, PanoramaIconRegular as PanoramaIconRegularSharpDuotone, PanoramaIconSolid as PanoramaIconSolidSharpDuotone, PanoramaIconThin as PanoramaIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PanoramaIconLightClassic,
    "regular": PanoramaIconRegularClassic,
    "solid": PanoramaIconSolidClassic,
    "thin": PanoramaIconThinClassic,
  },
  "duotone": {
    "default": PanoramaIconDefaultDuotone,
    "light": PanoramaIconLightDuotone,
    "regular": PanoramaIconRegularDuotone,
    "thin": PanoramaIconThinDuotone,
  },
  "sharp": {
    "light": PanoramaIconLightSharp,
    "regular": PanoramaIconRegularSharp,
    "solid": PanoramaIconSolidSharp,
    "thin": PanoramaIconThinSharp,
  },
  "sharp-duotone": {
    "light": PanoramaIconLightSharpDuotone,
    "regular": PanoramaIconRegularSharpDuotone,
    "solid": PanoramaIconSolidSharpDuotone,
    "thin": PanoramaIconThinSharpDuotone,
  },
};

export const PanoramaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
