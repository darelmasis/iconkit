import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChevronSquareDownIconLight as ChevronSquareDownIconLightClassic, ChevronSquareDownIconRegular as ChevronSquareDownIconRegularClassic, ChevronSquareDownIconSolid as ChevronSquareDownIconSolidClassic, ChevronSquareDownIconThin as ChevronSquareDownIconThinClassic } from "../static/classic/c.js";
import { ChevronSquareDownIconDefault as ChevronSquareDownIconDefaultDuotone, ChevronSquareDownIconLight as ChevronSquareDownIconLightDuotone, ChevronSquareDownIconRegular as ChevronSquareDownIconRegularDuotone, ChevronSquareDownIconThin as ChevronSquareDownIconThinDuotone } from "../static/duotone/c.js";
import { ChevronSquareDownIconLight as ChevronSquareDownIconLightSharp, ChevronSquareDownIconRegular as ChevronSquareDownIconRegularSharp, ChevronSquareDownIconSolid as ChevronSquareDownIconSolidSharp, ChevronSquareDownIconThin as ChevronSquareDownIconThinSharp } from "../static/sharp/c.js";
import { ChevronSquareDownIconLight as ChevronSquareDownIconLightSharpDuotone, ChevronSquareDownIconRegular as ChevronSquareDownIconRegularSharpDuotone, ChevronSquareDownIconSolid as ChevronSquareDownIconSolidSharpDuotone, ChevronSquareDownIconThin as ChevronSquareDownIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChevronSquareDownIconLightClassic,
    "regular": ChevronSquareDownIconRegularClassic,
    "solid": ChevronSquareDownIconSolidClassic,
    "thin": ChevronSquareDownIconThinClassic,
  },
  "duotone": {
    "default": ChevronSquareDownIconDefaultDuotone,
    "light": ChevronSquareDownIconLightDuotone,
    "regular": ChevronSquareDownIconRegularDuotone,
    "thin": ChevronSquareDownIconThinDuotone,
  },
  "sharp": {
    "light": ChevronSquareDownIconLightSharp,
    "regular": ChevronSquareDownIconRegularSharp,
    "solid": ChevronSquareDownIconSolidSharp,
    "thin": ChevronSquareDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChevronSquareDownIconLightSharpDuotone,
    "regular": ChevronSquareDownIconRegularSharpDuotone,
    "solid": ChevronSquareDownIconSolidSharpDuotone,
    "thin": ChevronSquareDownIconThinSharpDuotone,
  },
};

export const ChevronSquareDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
