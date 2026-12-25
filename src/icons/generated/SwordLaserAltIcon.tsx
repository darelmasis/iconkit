import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SwordLaserAltIconLight as SwordLaserAltIconLightClassic, SwordLaserAltIconRegular as SwordLaserAltIconRegularClassic, SwordLaserAltIconSolid as SwordLaserAltIconSolidClassic, SwordLaserAltIconThin as SwordLaserAltIconThinClassic } from "../static/classic/s.js";
import { SwordLaserAltIconDefault as SwordLaserAltIconDefaultDuotone, SwordLaserAltIconLight as SwordLaserAltIconLightDuotone, SwordLaserAltIconRegular as SwordLaserAltIconRegularDuotone, SwordLaserAltIconThin as SwordLaserAltIconThinDuotone } from "../static/duotone/s.js";
import { SwordLaserAltIconLight as SwordLaserAltIconLightSharp, SwordLaserAltIconRegular as SwordLaserAltIconRegularSharp, SwordLaserAltIconSolid as SwordLaserAltIconSolidSharp, SwordLaserAltIconThin as SwordLaserAltIconThinSharp } from "../static/sharp/s.js";
import { SwordLaserAltIconLight as SwordLaserAltIconLightSharpDuotone, SwordLaserAltIconRegular as SwordLaserAltIconRegularSharpDuotone, SwordLaserAltIconSolid as SwordLaserAltIconSolidSharpDuotone, SwordLaserAltIconThin as SwordLaserAltIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SwordLaserAltIconLightClassic,
    "regular": SwordLaserAltIconRegularClassic,
    "solid": SwordLaserAltIconSolidClassic,
    "thin": SwordLaserAltIconThinClassic,
  },
  "duotone": {
    "default": SwordLaserAltIconDefaultDuotone,
    "light": SwordLaserAltIconLightDuotone,
    "regular": SwordLaserAltIconRegularDuotone,
    "thin": SwordLaserAltIconThinDuotone,
  },
  "sharp": {
    "light": SwordLaserAltIconLightSharp,
    "regular": SwordLaserAltIconRegularSharp,
    "solid": SwordLaserAltIconSolidSharp,
    "thin": SwordLaserAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": SwordLaserAltIconLightSharpDuotone,
    "regular": SwordLaserAltIconRegularSharpDuotone,
    "solid": SwordLaserAltIconSolidSharpDuotone,
    "thin": SwordLaserAltIconThinSharpDuotone,
  },
};

export const SwordLaserAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
