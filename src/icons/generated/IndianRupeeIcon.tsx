import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { IndianRupeeIconLight as IndianRupeeIconLightClassic, IndianRupeeIconRegular as IndianRupeeIconRegularClassic, IndianRupeeIconSolid as IndianRupeeIconSolidClassic, IndianRupeeIconThin as IndianRupeeIconThinClassic } from "../static/classic/i.js";
import { IndianRupeeIconDefault as IndianRupeeIconDefaultDuotone, IndianRupeeIconLight as IndianRupeeIconLightDuotone, IndianRupeeIconRegular as IndianRupeeIconRegularDuotone, IndianRupeeIconThin as IndianRupeeIconThinDuotone } from "../static/duotone/i.js";
import { IndianRupeeIconLight as IndianRupeeIconLightSharp, IndianRupeeIconRegular as IndianRupeeIconRegularSharp, IndianRupeeIconSolid as IndianRupeeIconSolidSharp, IndianRupeeIconThin as IndianRupeeIconThinSharp } from "../static/sharp/i.js";
import { IndianRupeeIconLight as IndianRupeeIconLightSharpDuotone, IndianRupeeIconRegular as IndianRupeeIconRegularSharpDuotone, IndianRupeeIconSolid as IndianRupeeIconSolidSharpDuotone, IndianRupeeIconThin as IndianRupeeIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": IndianRupeeIconLightClassic,
    "regular": IndianRupeeIconRegularClassic,
    "solid": IndianRupeeIconSolidClassic,
    "thin": IndianRupeeIconThinClassic,
  },
  "duotone": {
    "default": IndianRupeeIconDefaultDuotone,
    "light": IndianRupeeIconLightDuotone,
    "regular": IndianRupeeIconRegularDuotone,
    "thin": IndianRupeeIconThinDuotone,
  },
  "sharp": {
    "light": IndianRupeeIconLightSharp,
    "regular": IndianRupeeIconRegularSharp,
    "solid": IndianRupeeIconSolidSharp,
    "thin": IndianRupeeIconThinSharp,
  },
  "sharp-duotone": {
    "light": IndianRupeeIconLightSharpDuotone,
    "regular": IndianRupeeIconRegularSharpDuotone,
    "solid": IndianRupeeIconSolidSharpDuotone,
    "thin": IndianRupeeIconThinSharpDuotone,
  },
};

export const IndianRupeeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
