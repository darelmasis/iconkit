import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShowerAltIconLight as ShowerAltIconLightClassic, ShowerAltIconRegular as ShowerAltIconRegularClassic, ShowerAltIconSolid as ShowerAltIconSolidClassic, ShowerAltIconThin as ShowerAltIconThinClassic } from "../static/classic/s.js";
import { ShowerAltIconDefault as ShowerAltIconDefaultDuotone, ShowerAltIconLight as ShowerAltIconLightDuotone, ShowerAltIconRegular as ShowerAltIconRegularDuotone, ShowerAltIconThin as ShowerAltIconThinDuotone } from "../static/duotone/s.js";
import { ShowerAltIconLight as ShowerAltIconLightSharp, ShowerAltIconRegular as ShowerAltIconRegularSharp, ShowerAltIconSolid as ShowerAltIconSolidSharp, ShowerAltIconThin as ShowerAltIconThinSharp } from "../static/sharp/s.js";
import { ShowerAltIconLight as ShowerAltIconLightSharpDuotone, ShowerAltIconRegular as ShowerAltIconRegularSharpDuotone, ShowerAltIconSolid as ShowerAltIconSolidSharpDuotone, ShowerAltIconThin as ShowerAltIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShowerAltIconLightClassic,
    "regular": ShowerAltIconRegularClassic,
    "solid": ShowerAltIconSolidClassic,
    "thin": ShowerAltIconThinClassic,
  },
  "duotone": {
    "default": ShowerAltIconDefaultDuotone,
    "light": ShowerAltIconLightDuotone,
    "regular": ShowerAltIconRegularDuotone,
    "thin": ShowerAltIconThinDuotone,
  },
  "sharp": {
    "light": ShowerAltIconLightSharp,
    "regular": ShowerAltIconRegularSharp,
    "solid": ShowerAltIconSolidSharp,
    "thin": ShowerAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShowerAltIconLightSharpDuotone,
    "regular": ShowerAltIconRegularSharpDuotone,
    "solid": ShowerAltIconSolidSharpDuotone,
    "thin": ShowerAltIconThinSharpDuotone,
  },
};

export const ShowerAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
