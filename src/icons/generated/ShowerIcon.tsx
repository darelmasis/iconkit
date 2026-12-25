import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShowerIconLight as ShowerIconLightClassic, ShowerIconRegular as ShowerIconRegularClassic, ShowerIconSolid as ShowerIconSolidClassic, ShowerIconThin as ShowerIconThinClassic } from "../static/classic/s.js";
import { ShowerIconDefault as ShowerIconDefaultDuotone, ShowerIconLight as ShowerIconLightDuotone, ShowerIconRegular as ShowerIconRegularDuotone, ShowerIconThin as ShowerIconThinDuotone } from "../static/duotone/s.js";
import { ShowerIconLight as ShowerIconLightSharp, ShowerIconRegular as ShowerIconRegularSharp, ShowerIconSolid as ShowerIconSolidSharp, ShowerIconThin as ShowerIconThinSharp } from "../static/sharp/s.js";
import { ShowerIconLight as ShowerIconLightSharpDuotone, ShowerIconRegular as ShowerIconRegularSharpDuotone, ShowerIconSolid as ShowerIconSolidSharpDuotone, ShowerIconThin as ShowerIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShowerIconLightClassic,
    "regular": ShowerIconRegularClassic,
    "solid": ShowerIconSolidClassic,
    "thin": ShowerIconThinClassic,
  },
  "duotone": {
    "default": ShowerIconDefaultDuotone,
    "light": ShowerIconLightDuotone,
    "regular": ShowerIconRegularDuotone,
    "thin": ShowerIconThinDuotone,
  },
  "sharp": {
    "light": ShowerIconLightSharp,
    "regular": ShowerIconRegularSharp,
    "solid": ShowerIconSolidSharp,
    "thin": ShowerIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShowerIconLightSharpDuotone,
    "regular": ShowerIconRegularSharpDuotone,
    "solid": ShowerIconSolidSharpDuotone,
    "thin": ShowerIconThinSharpDuotone,
  },
};

export const ShowerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
