import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SwordLaserIconLight as SwordLaserIconLightClassic, SwordLaserIconRegular as SwordLaserIconRegularClassic, SwordLaserIconSolid as SwordLaserIconSolidClassic, SwordLaserIconThin as SwordLaserIconThinClassic } from "../static/classic/s.js";
import { SwordLaserIconDefault as SwordLaserIconDefaultDuotone, SwordLaserIconLight as SwordLaserIconLightDuotone, SwordLaserIconRegular as SwordLaserIconRegularDuotone, SwordLaserIconThin as SwordLaserIconThinDuotone } from "../static/duotone/s.js";
import { SwordLaserIconLight as SwordLaserIconLightSharp, SwordLaserIconRegular as SwordLaserIconRegularSharp, SwordLaserIconSolid as SwordLaserIconSolidSharp, SwordLaserIconThin as SwordLaserIconThinSharp } from "../static/sharp/s.js";
import { SwordLaserIconLight as SwordLaserIconLightSharpDuotone, SwordLaserIconRegular as SwordLaserIconRegularSharpDuotone, SwordLaserIconSolid as SwordLaserIconSolidSharpDuotone, SwordLaserIconThin as SwordLaserIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SwordLaserIconLightClassic,
    "regular": SwordLaserIconRegularClassic,
    "solid": SwordLaserIconSolidClassic,
    "thin": SwordLaserIconThinClassic,
  },
  "duotone": {
    "default": SwordLaserIconDefaultDuotone,
    "light": SwordLaserIconLightDuotone,
    "regular": SwordLaserIconRegularDuotone,
    "thin": SwordLaserIconThinDuotone,
  },
  "sharp": {
    "light": SwordLaserIconLightSharp,
    "regular": SwordLaserIconRegularSharp,
    "solid": SwordLaserIconSolidSharp,
    "thin": SwordLaserIconThinSharp,
  },
  "sharp-duotone": {
    "light": SwordLaserIconLightSharpDuotone,
    "regular": SwordLaserIconRegularSharpDuotone,
    "solid": SwordLaserIconSolidSharpDuotone,
    "thin": SwordLaserIconThinSharpDuotone,
  },
};

export const SwordLaserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
