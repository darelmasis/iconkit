import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SigmaIconLight as SigmaIconLightClassic, SigmaIconRegular as SigmaIconRegularClassic, SigmaIconSolid as SigmaIconSolidClassic, SigmaIconThin as SigmaIconThinClassic } from "../static/classic/s.js";
import { SigmaIconLight as SigmaIconLightDuotone, SigmaIconRegular as SigmaIconRegularDuotone, SigmaIconThin as SigmaIconThinDuotone } from "../static/duotone/s.js";
import { SigmaIconLight as SigmaIconLightSharp, SigmaIconRegular as SigmaIconRegularSharp, SigmaIconSolid as SigmaIconSolidSharp, SigmaIconThin as SigmaIconThinSharp } from "../static/sharp/s.js";
import { SigmaIconLight as SigmaIconLightSharpDuotone, SigmaIconRegular as SigmaIconRegularSharpDuotone, SigmaIconThin as SigmaIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SigmaIconLightClassic,
    "regular": SigmaIconRegularClassic,
    "solid": SigmaIconSolidClassic,
    "thin": SigmaIconThinClassic,
  },
  "duotone": {
    "light": SigmaIconLightDuotone,
    "regular": SigmaIconRegularDuotone,
    "thin": SigmaIconThinDuotone,
  },
  "sharp": {
    "light": SigmaIconLightSharp,
    "regular": SigmaIconRegularSharp,
    "solid": SigmaIconSolidSharp,
    "thin": SigmaIconThinSharp,
  },
  "sharp-duotone": {
    "light": SigmaIconLightSharpDuotone,
    "regular": SigmaIconRegularSharpDuotone,
    "thin": SigmaIconThinSharpDuotone,
  },
};

export const SigmaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
