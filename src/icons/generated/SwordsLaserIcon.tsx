import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SwordsLaserIconLight as SwordsLaserIconLightClassic, SwordsLaserIconRegular as SwordsLaserIconRegularClassic, SwordsLaserIconSolid as SwordsLaserIconSolidClassic, SwordsLaserIconThin as SwordsLaserIconThinClassic } from "../static/classic/s.js";
import { SwordsLaserIconDefault as SwordsLaserIconDefaultDuotone, SwordsLaserIconLight as SwordsLaserIconLightDuotone, SwordsLaserIconRegular as SwordsLaserIconRegularDuotone, SwordsLaserIconThin as SwordsLaserIconThinDuotone } from "../static/duotone/s.js";
import { SwordsLaserIconLight as SwordsLaserIconLightSharp, SwordsLaserIconRegular as SwordsLaserIconRegularSharp, SwordsLaserIconSolid as SwordsLaserIconSolidSharp, SwordsLaserIconThin as SwordsLaserIconThinSharp } from "../static/sharp/s.js";
import { SwordsLaserIconLight as SwordsLaserIconLightSharpDuotone, SwordsLaserIconRegular as SwordsLaserIconRegularSharpDuotone, SwordsLaserIconSolid as SwordsLaserIconSolidSharpDuotone, SwordsLaserIconThin as SwordsLaserIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SwordsLaserIconLightClassic,
    "regular": SwordsLaserIconRegularClassic,
    "solid": SwordsLaserIconSolidClassic,
    "thin": SwordsLaserIconThinClassic,
  },
  "duotone": {
    "default": SwordsLaserIconDefaultDuotone,
    "light": SwordsLaserIconLightDuotone,
    "regular": SwordsLaserIconRegularDuotone,
    "thin": SwordsLaserIconThinDuotone,
  },
  "sharp": {
    "light": SwordsLaserIconLightSharp,
    "regular": SwordsLaserIconRegularSharp,
    "solid": SwordsLaserIconSolidSharp,
    "thin": SwordsLaserIconThinSharp,
  },
  "sharp-duotone": {
    "light": SwordsLaserIconLightSharpDuotone,
    "regular": SwordsLaserIconRegularSharpDuotone,
    "solid": SwordsLaserIconSolidSharpDuotone,
    "thin": SwordsLaserIconThinSharpDuotone,
  },
};

export const SwordsLaserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
