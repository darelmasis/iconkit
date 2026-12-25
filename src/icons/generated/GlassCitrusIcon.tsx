import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GlassCitrusIconLight as GlassCitrusIconLightClassic, GlassCitrusIconRegular as GlassCitrusIconRegularClassic, GlassCitrusIconSolid as GlassCitrusIconSolidClassic, GlassCitrusIconThin as GlassCitrusIconThinClassic } from "../static/classic/g.js";
import { GlassCitrusIconDefault as GlassCitrusIconDefaultDuotone, GlassCitrusIconLight as GlassCitrusIconLightDuotone, GlassCitrusIconRegular as GlassCitrusIconRegularDuotone, GlassCitrusIconThin as GlassCitrusIconThinDuotone } from "../static/duotone/g.js";
import { GlassCitrusIconSolid as GlassCitrusIconSolidMosaic } from "../static/mosaic/g.js";
import { GlassCitrusIconLight as GlassCitrusIconLightSharp, GlassCitrusIconRegular as GlassCitrusIconRegularSharp, GlassCitrusIconSolid as GlassCitrusIconSolidSharp, GlassCitrusIconThin as GlassCitrusIconThinSharp } from "../static/sharp/g.js";
import { GlassCitrusIconLight as GlassCitrusIconLightSharpDuotone, GlassCitrusIconRegular as GlassCitrusIconRegularSharpDuotone, GlassCitrusIconSolid as GlassCitrusIconSolidSharpDuotone, GlassCitrusIconThin as GlassCitrusIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GlassCitrusIconLightClassic,
    "regular": GlassCitrusIconRegularClassic,
    "solid": GlassCitrusIconSolidClassic,
    "thin": GlassCitrusIconThinClassic,
  },
  "duotone": {
    "default": GlassCitrusIconDefaultDuotone,
    "light": GlassCitrusIconLightDuotone,
    "regular": GlassCitrusIconRegularDuotone,
    "thin": GlassCitrusIconThinDuotone,
  },
  "mosaic": {
    "solid": GlassCitrusIconSolidMosaic,
  },
  "sharp": {
    "light": GlassCitrusIconLightSharp,
    "regular": GlassCitrusIconRegularSharp,
    "solid": GlassCitrusIconSolidSharp,
    "thin": GlassCitrusIconThinSharp,
  },
  "sharp-duotone": {
    "light": GlassCitrusIconLightSharpDuotone,
    "regular": GlassCitrusIconRegularSharpDuotone,
    "solid": GlassCitrusIconSolidSharpDuotone,
    "thin": GlassCitrusIconThinSharpDuotone,
  },
};

export const GlassCitrusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
