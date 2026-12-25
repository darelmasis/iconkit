import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HillRockslideIconLight as HillRockslideIconLightClassic, HillRockslideIconRegular as HillRockslideIconRegularClassic, HillRockslideIconSolid as HillRockslideIconSolidClassic, HillRockslideIconThin as HillRockslideIconThinClassic } from "../static/classic/h.js";
import { HillRockslideIconDefault as HillRockslideIconDefaultDuotone, HillRockslideIconLight as HillRockslideIconLightDuotone, HillRockslideIconRegular as HillRockslideIconRegularDuotone, HillRockslideIconThin as HillRockslideIconThinDuotone } from "../static/duotone/h.js";
import { HillRockslideIconLight as HillRockslideIconLightSharp, HillRockslideIconRegular as HillRockslideIconRegularSharp, HillRockslideIconSolid as HillRockslideIconSolidSharp, HillRockslideIconThin as HillRockslideIconThinSharp } from "../static/sharp/h.js";
import { HillRockslideIconLight as HillRockslideIconLightSharpDuotone, HillRockslideIconRegular as HillRockslideIconRegularSharpDuotone, HillRockslideIconSolid as HillRockslideIconSolidSharpDuotone, HillRockslideIconThin as HillRockslideIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HillRockslideIconLightClassic,
    "regular": HillRockslideIconRegularClassic,
    "solid": HillRockslideIconSolidClassic,
    "thin": HillRockslideIconThinClassic,
  },
  "duotone": {
    "default": HillRockslideIconDefaultDuotone,
    "light": HillRockslideIconLightDuotone,
    "regular": HillRockslideIconRegularDuotone,
    "thin": HillRockslideIconThinDuotone,
  },
  "sharp": {
    "light": HillRockslideIconLightSharp,
    "regular": HillRockslideIconRegularSharp,
    "solid": HillRockslideIconSolidSharp,
    "thin": HillRockslideIconThinSharp,
  },
  "sharp-duotone": {
    "light": HillRockslideIconLightSharpDuotone,
    "regular": HillRockslideIconRegularSharpDuotone,
    "solid": HillRockslideIconSolidSharpDuotone,
    "thin": HillRockslideIconThinSharpDuotone,
  },
};

export const HillRockslideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
