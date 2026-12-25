import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloverIconLight as CloverIconLightClassic, CloverIconRegular as CloverIconRegularClassic, CloverIconSolid as CloverIconSolidClassic, CloverIconThin as CloverIconThinClassic } from "../static/classic/c.js";
import { CloverIconLight as CloverIconLightDuotone, CloverIconRegular as CloverIconRegularDuotone, CloverIconThin as CloverIconThinDuotone } from "../static/duotone/c.js";
import { CloverIconLight as CloverIconLightSharp, CloverIconRegular as CloverIconRegularSharp, CloverIconSolid as CloverIconSolidSharp, CloverIconThin as CloverIconThinSharp } from "../static/sharp/c.js";
import { CloverIconLight as CloverIconLightSharpDuotone, CloverIconRegular as CloverIconRegularSharpDuotone, CloverIconThin as CloverIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloverIconLightClassic,
    "regular": CloverIconRegularClassic,
    "solid": CloverIconSolidClassic,
    "thin": CloverIconThinClassic,
  },
  "duotone": {
    "light": CloverIconLightDuotone,
    "regular": CloverIconRegularDuotone,
    "thin": CloverIconThinDuotone,
  },
  "sharp": {
    "light": CloverIconLightSharp,
    "regular": CloverIconRegularSharp,
    "solid": CloverIconSolidSharp,
    "thin": CloverIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloverIconLightSharpDuotone,
    "regular": CloverIconRegularSharpDuotone,
    "thin": CloverIconThinSharpDuotone,
  },
};

export const CloverIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
