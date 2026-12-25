import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChevronSquareRightIconLight as ChevronSquareRightIconLightClassic, ChevronSquareRightIconRegular as ChevronSquareRightIconRegularClassic, ChevronSquareRightIconSolid as ChevronSquareRightIconSolidClassic, ChevronSquareRightIconThin as ChevronSquareRightIconThinClassic } from "../static/classic/c.js";
import { ChevronSquareRightIconDefault as ChevronSquareRightIconDefaultDuotone, ChevronSquareRightIconLight as ChevronSquareRightIconLightDuotone, ChevronSquareRightIconRegular as ChevronSquareRightIconRegularDuotone, ChevronSquareRightIconThin as ChevronSquareRightIconThinDuotone } from "../static/duotone/c.js";
import { ChevronSquareRightIconLight as ChevronSquareRightIconLightSharp, ChevronSquareRightIconRegular as ChevronSquareRightIconRegularSharp, ChevronSquareRightIconSolid as ChevronSquareRightIconSolidSharp, ChevronSquareRightIconThin as ChevronSquareRightIconThinSharp } from "../static/sharp/c.js";
import { ChevronSquareRightIconLight as ChevronSquareRightIconLightSharpDuotone, ChevronSquareRightIconRegular as ChevronSquareRightIconRegularSharpDuotone, ChevronSquareRightIconSolid as ChevronSquareRightIconSolidSharpDuotone, ChevronSquareRightIconThin as ChevronSquareRightIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChevronSquareRightIconLightClassic,
    "regular": ChevronSquareRightIconRegularClassic,
    "solid": ChevronSquareRightIconSolidClassic,
    "thin": ChevronSquareRightIconThinClassic,
  },
  "duotone": {
    "default": ChevronSquareRightIconDefaultDuotone,
    "light": ChevronSquareRightIconLightDuotone,
    "regular": ChevronSquareRightIconRegularDuotone,
    "thin": ChevronSquareRightIconThinDuotone,
  },
  "sharp": {
    "light": ChevronSquareRightIconLightSharp,
    "regular": ChevronSquareRightIconRegularSharp,
    "solid": ChevronSquareRightIconSolidSharp,
    "thin": ChevronSquareRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChevronSquareRightIconLightSharpDuotone,
    "regular": ChevronSquareRightIconRegularSharpDuotone,
    "solid": ChevronSquareRightIconSolidSharpDuotone,
    "thin": ChevronSquareRightIconThinSharpDuotone,
  },
};

export const ChevronSquareRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
