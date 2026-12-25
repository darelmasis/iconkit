import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CupStrawSwooshIconLight as CupStrawSwooshIconLightClassic, CupStrawSwooshIconRegular as CupStrawSwooshIconRegularClassic, CupStrawSwooshIconSolid as CupStrawSwooshIconSolidClassic, CupStrawSwooshIconThin as CupStrawSwooshIconThinClassic } from "../static/classic/c.js";
import { CupStrawSwooshIconDefault as CupStrawSwooshIconDefaultDuotone, CupStrawSwooshIconLight as CupStrawSwooshIconLightDuotone, CupStrawSwooshIconRegular as CupStrawSwooshIconRegularDuotone, CupStrawSwooshIconThin as CupStrawSwooshIconThinDuotone } from "../static/duotone/c.js";
import { CupStrawSwooshIconLight as CupStrawSwooshIconLightSharp, CupStrawSwooshIconRegular as CupStrawSwooshIconRegularSharp, CupStrawSwooshIconSolid as CupStrawSwooshIconSolidSharp, CupStrawSwooshIconThin as CupStrawSwooshIconThinSharp } from "../static/sharp/c.js";
import { CupStrawSwooshIconLight as CupStrawSwooshIconLightSharpDuotone, CupStrawSwooshIconRegular as CupStrawSwooshIconRegularSharpDuotone, CupStrawSwooshIconSolid as CupStrawSwooshIconSolidSharpDuotone, CupStrawSwooshIconThin as CupStrawSwooshIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CupStrawSwooshIconLightClassic,
    "regular": CupStrawSwooshIconRegularClassic,
    "solid": CupStrawSwooshIconSolidClassic,
    "thin": CupStrawSwooshIconThinClassic,
  },
  "duotone": {
    "default": CupStrawSwooshIconDefaultDuotone,
    "light": CupStrawSwooshIconLightDuotone,
    "regular": CupStrawSwooshIconRegularDuotone,
    "thin": CupStrawSwooshIconThinDuotone,
  },
  "sharp": {
    "light": CupStrawSwooshIconLightSharp,
    "regular": CupStrawSwooshIconRegularSharp,
    "solid": CupStrawSwooshIconSolidSharp,
    "thin": CupStrawSwooshIconThinSharp,
  },
  "sharp-duotone": {
    "light": CupStrawSwooshIconLightSharpDuotone,
    "regular": CupStrawSwooshIconRegularSharpDuotone,
    "solid": CupStrawSwooshIconSolidSharpDuotone,
    "thin": CupStrawSwooshIconThinSharpDuotone,
  },
};

export const CupStrawSwooshIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
