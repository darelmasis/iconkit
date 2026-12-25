import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShieldVirusIconLight as ShieldVirusIconLightClassic, ShieldVirusIconRegular as ShieldVirusIconRegularClassic, ShieldVirusIconSolid as ShieldVirusIconSolidClassic, ShieldVirusIconThin as ShieldVirusIconThinClassic } from "../static/classic/s.js";
import { ShieldVirusIconDefault as ShieldVirusIconDefaultDuotone, ShieldVirusIconLight as ShieldVirusIconLightDuotone, ShieldVirusIconRegular as ShieldVirusIconRegularDuotone, ShieldVirusIconThin as ShieldVirusIconThinDuotone } from "../static/duotone/s.js";
import { ShieldVirusIconLight as ShieldVirusIconLightSharp, ShieldVirusIconRegular as ShieldVirusIconRegularSharp, ShieldVirusIconSolid as ShieldVirusIconSolidSharp, ShieldVirusIconThin as ShieldVirusIconThinSharp } from "../static/sharp/s.js";
import { ShieldVirusIconLight as ShieldVirusIconLightSharpDuotone, ShieldVirusIconRegular as ShieldVirusIconRegularSharpDuotone, ShieldVirusIconSolid as ShieldVirusIconSolidSharpDuotone, ShieldVirusIconThin as ShieldVirusIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShieldVirusIconLightClassic,
    "regular": ShieldVirusIconRegularClassic,
    "solid": ShieldVirusIconSolidClassic,
    "thin": ShieldVirusIconThinClassic,
  },
  "duotone": {
    "default": ShieldVirusIconDefaultDuotone,
    "light": ShieldVirusIconLightDuotone,
    "regular": ShieldVirusIconRegularDuotone,
    "thin": ShieldVirusIconThinDuotone,
  },
  "sharp": {
    "light": ShieldVirusIconLightSharp,
    "regular": ShieldVirusIconRegularSharp,
    "solid": ShieldVirusIconSolidSharp,
    "thin": ShieldVirusIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShieldVirusIconLightSharpDuotone,
    "regular": ShieldVirusIconRegularSharpDuotone,
    "solid": ShieldVirusIconSolidSharpDuotone,
    "thin": ShieldVirusIconThinSharpDuotone,
  },
};

export const ShieldVirusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
