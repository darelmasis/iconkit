import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DollarSquareIconLight as DollarSquareIconLightClassic, DollarSquareIconRegular as DollarSquareIconRegularClassic, DollarSquareIconSolid as DollarSquareIconSolidClassic, DollarSquareIconThin as DollarSquareIconThinClassic } from "../static/classic/d.js";
import { DollarSquareIconDefault as DollarSquareIconDefaultDuotone, DollarSquareIconLight as DollarSquareIconLightDuotone, DollarSquareIconRegular as DollarSquareIconRegularDuotone, DollarSquareIconThin as DollarSquareIconThinDuotone } from "../static/duotone/d.js";
import { DollarSquareIconLight as DollarSquareIconLightSharp, DollarSquareIconRegular as DollarSquareIconRegularSharp, DollarSquareIconSolid as DollarSquareIconSolidSharp, DollarSquareIconThin as DollarSquareIconThinSharp } from "../static/sharp/d.js";
import { DollarSquareIconLight as DollarSquareIconLightSharpDuotone, DollarSquareIconRegular as DollarSquareIconRegularSharpDuotone, DollarSquareIconSolid as DollarSquareIconSolidSharpDuotone, DollarSquareIconThin as DollarSquareIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DollarSquareIconLightClassic,
    "regular": DollarSquareIconRegularClassic,
    "solid": DollarSquareIconSolidClassic,
    "thin": DollarSquareIconThinClassic,
  },
  "duotone": {
    "default": DollarSquareIconDefaultDuotone,
    "light": DollarSquareIconLightDuotone,
    "regular": DollarSquareIconRegularDuotone,
    "thin": DollarSquareIconThinDuotone,
  },
  "sharp": {
    "light": DollarSquareIconLightSharp,
    "regular": DollarSquareIconRegularSharp,
    "solid": DollarSquareIconSolidSharp,
    "thin": DollarSquareIconThinSharp,
  },
  "sharp-duotone": {
    "light": DollarSquareIconLightSharpDuotone,
    "regular": DollarSquareIconRegularSharpDuotone,
    "solid": DollarSquareIconSolidSharpDuotone,
    "thin": DollarSquareIconThinSharpDuotone,
  },
};

export const DollarSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
