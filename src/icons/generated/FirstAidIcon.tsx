import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FirstAidIconLight as FirstAidIconLightClassic, FirstAidIconRegular as FirstAidIconRegularClassic, FirstAidIconSolid as FirstAidIconSolidClassic, FirstAidIconThin as FirstAidIconThinClassic } from "../static/classic/f.js";
import { FirstAidIconDefault as FirstAidIconDefaultDuotone, FirstAidIconLight as FirstAidIconLightDuotone, FirstAidIconRegular as FirstAidIconRegularDuotone, FirstAidIconThin as FirstAidIconThinDuotone } from "../static/duotone/f.js";
import { FirstAidIconLight as FirstAidIconLightSharp, FirstAidIconRegular as FirstAidIconRegularSharp, FirstAidIconSolid as FirstAidIconSolidSharp, FirstAidIconThin as FirstAidIconThinSharp } from "../static/sharp/f.js";
import { FirstAidIconLight as FirstAidIconLightSharpDuotone, FirstAidIconRegular as FirstAidIconRegularSharpDuotone, FirstAidIconSolid as FirstAidIconSolidSharpDuotone, FirstAidIconThin as FirstAidIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FirstAidIconLightClassic,
    "regular": FirstAidIconRegularClassic,
    "solid": FirstAidIconSolidClassic,
    "thin": FirstAidIconThinClassic,
  },
  "duotone": {
    "default": FirstAidIconDefaultDuotone,
    "light": FirstAidIconLightDuotone,
    "regular": FirstAidIconRegularDuotone,
    "thin": FirstAidIconThinDuotone,
  },
  "sharp": {
    "light": FirstAidIconLightSharp,
    "regular": FirstAidIconRegularSharp,
    "solid": FirstAidIconSolidSharp,
    "thin": FirstAidIconThinSharp,
  },
  "sharp-duotone": {
    "light": FirstAidIconLightSharpDuotone,
    "regular": FirstAidIconRegularSharpDuotone,
    "solid": FirstAidIconSolidSharpDuotone,
    "thin": FirstAidIconThinSharpDuotone,
  },
};

export const FirstAidIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
