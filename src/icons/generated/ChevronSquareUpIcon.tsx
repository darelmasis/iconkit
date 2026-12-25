import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChevronSquareUpIconLight as ChevronSquareUpIconLightClassic, ChevronSquareUpIconRegular as ChevronSquareUpIconRegularClassic, ChevronSquareUpIconSolid as ChevronSquareUpIconSolidClassic, ChevronSquareUpIconThin as ChevronSquareUpIconThinClassic } from "../static/classic/c.js";
import { ChevronSquareUpIconDefault as ChevronSquareUpIconDefaultDuotone, ChevronSquareUpIconLight as ChevronSquareUpIconLightDuotone, ChevronSquareUpIconRegular as ChevronSquareUpIconRegularDuotone, ChevronSquareUpIconThin as ChevronSquareUpIconThinDuotone } from "../static/duotone/c.js";
import { ChevronSquareUpIconLight as ChevronSquareUpIconLightSharp, ChevronSquareUpIconRegular as ChevronSquareUpIconRegularSharp, ChevronSquareUpIconSolid as ChevronSquareUpIconSolidSharp, ChevronSquareUpIconThin as ChevronSquareUpIconThinSharp } from "../static/sharp/c.js";
import { ChevronSquareUpIconLight as ChevronSquareUpIconLightSharpDuotone, ChevronSquareUpIconRegular as ChevronSquareUpIconRegularSharpDuotone, ChevronSquareUpIconSolid as ChevronSquareUpIconSolidSharpDuotone, ChevronSquareUpIconThin as ChevronSquareUpIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChevronSquareUpIconLightClassic,
    "regular": ChevronSquareUpIconRegularClassic,
    "solid": ChevronSquareUpIconSolidClassic,
    "thin": ChevronSquareUpIconThinClassic,
  },
  "duotone": {
    "default": ChevronSquareUpIconDefaultDuotone,
    "light": ChevronSquareUpIconLightDuotone,
    "regular": ChevronSquareUpIconRegularDuotone,
    "thin": ChevronSquareUpIconThinDuotone,
  },
  "sharp": {
    "light": ChevronSquareUpIconLightSharp,
    "regular": ChevronSquareUpIconRegularSharp,
    "solid": ChevronSquareUpIconSolidSharp,
    "thin": ChevronSquareUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChevronSquareUpIconLightSharpDuotone,
    "regular": ChevronSquareUpIconRegularSharpDuotone,
    "solid": ChevronSquareUpIconSolidSharpDuotone,
    "thin": ChevronSquareUpIconThinSharpDuotone,
  },
};

export const ChevronSquareUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
