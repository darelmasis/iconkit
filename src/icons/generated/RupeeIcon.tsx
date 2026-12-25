import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RupeeIconLight as RupeeIconLightClassic, RupeeIconRegular as RupeeIconRegularClassic, RupeeIconSolid as RupeeIconSolidClassic, RupeeIconThin as RupeeIconThinClassic } from "../static/classic/r.js";
import { RupeeIconDefault as RupeeIconDefaultDuotone, RupeeIconLight as RupeeIconLightDuotone, RupeeIconRegular as RupeeIconRegularDuotone, RupeeIconThin as RupeeIconThinDuotone } from "../static/duotone/r.js";
import { RupeeIconLight as RupeeIconLightSharp, RupeeIconRegular as RupeeIconRegularSharp, RupeeIconSolid as RupeeIconSolidSharp, RupeeIconThin as RupeeIconThinSharp } from "../static/sharp/r.js";
import { RupeeIconLight as RupeeIconLightSharpDuotone, RupeeIconRegular as RupeeIconRegularSharpDuotone, RupeeIconSolid as RupeeIconSolidSharpDuotone, RupeeIconThin as RupeeIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RupeeIconLightClassic,
    "regular": RupeeIconRegularClassic,
    "solid": RupeeIconSolidClassic,
    "thin": RupeeIconThinClassic,
  },
  "duotone": {
    "default": RupeeIconDefaultDuotone,
    "light": RupeeIconLightDuotone,
    "regular": RupeeIconRegularDuotone,
    "thin": RupeeIconThinDuotone,
  },
  "sharp": {
    "light": RupeeIconLightSharp,
    "regular": RupeeIconRegularSharp,
    "solid": RupeeIconSolidSharp,
    "thin": RupeeIconThinSharp,
  },
  "sharp-duotone": {
    "light": RupeeIconLightSharpDuotone,
    "regular": RupeeIconRegularSharpDuotone,
    "solid": RupeeIconSolidSharpDuotone,
    "thin": RupeeIconThinSharpDuotone,
  },
};

export const RupeeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
