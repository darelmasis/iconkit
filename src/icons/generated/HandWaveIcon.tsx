import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandWaveIconLight as HandWaveIconLightClassic, HandWaveIconRegular as HandWaveIconRegularClassic, HandWaveIconSolid as HandWaveIconSolidClassic, HandWaveIconThin as HandWaveIconThinClassic } from "../static/classic/h.js";
import { HandWaveIconDefault as HandWaveIconDefaultDuotone, HandWaveIconLight as HandWaveIconLightDuotone, HandWaveIconRegular as HandWaveIconRegularDuotone, HandWaveIconThin as HandWaveIconThinDuotone } from "../static/duotone/h.js";
import { HandWaveIconLight as HandWaveIconLightSharp, HandWaveIconRegular as HandWaveIconRegularSharp, HandWaveIconSolid as HandWaveIconSolidSharp, HandWaveIconThin as HandWaveIconThinSharp } from "../static/sharp/h.js";
import { HandWaveIconLight as HandWaveIconLightSharpDuotone, HandWaveIconRegular as HandWaveIconRegularSharpDuotone, HandWaveIconSolid as HandWaveIconSolidSharpDuotone, HandWaveIconThin as HandWaveIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandWaveIconLightClassic,
    "regular": HandWaveIconRegularClassic,
    "solid": HandWaveIconSolidClassic,
    "thin": HandWaveIconThinClassic,
  },
  "duotone": {
    "default": HandWaveIconDefaultDuotone,
    "light": HandWaveIconLightDuotone,
    "regular": HandWaveIconRegularDuotone,
    "thin": HandWaveIconThinDuotone,
  },
  "sharp": {
    "light": HandWaveIconLightSharp,
    "regular": HandWaveIconRegularSharp,
    "solid": HandWaveIconSolidSharp,
    "thin": HandWaveIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandWaveIconLightSharpDuotone,
    "regular": HandWaveIconRegularSharpDuotone,
    "solid": HandWaveIconSolidSharpDuotone,
    "thin": HandWaveIconThinSharpDuotone,
  },
};

export const HandWaveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
