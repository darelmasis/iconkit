import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChevronSquareLeftIconLight as ChevronSquareLeftIconLightClassic, ChevronSquareLeftIconRegular as ChevronSquareLeftIconRegularClassic, ChevronSquareLeftIconSolid as ChevronSquareLeftIconSolidClassic, ChevronSquareLeftIconThin as ChevronSquareLeftIconThinClassic } from "../static/classic/c.js";
import { ChevronSquareLeftIconDefault as ChevronSquareLeftIconDefaultDuotone, ChevronSquareLeftIconLight as ChevronSquareLeftIconLightDuotone, ChevronSquareLeftIconRegular as ChevronSquareLeftIconRegularDuotone, ChevronSquareLeftIconThin as ChevronSquareLeftIconThinDuotone } from "../static/duotone/c.js";
import { ChevronSquareLeftIconLight as ChevronSquareLeftIconLightSharp, ChevronSquareLeftIconRegular as ChevronSquareLeftIconRegularSharp, ChevronSquareLeftIconSolid as ChevronSquareLeftIconSolidSharp, ChevronSquareLeftIconThin as ChevronSquareLeftIconThinSharp } from "../static/sharp/c.js";
import { ChevronSquareLeftIconLight as ChevronSquareLeftIconLightSharpDuotone, ChevronSquareLeftIconRegular as ChevronSquareLeftIconRegularSharpDuotone, ChevronSquareLeftIconSolid as ChevronSquareLeftIconSolidSharpDuotone, ChevronSquareLeftIconThin as ChevronSquareLeftIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChevronSquareLeftIconLightClassic,
    "regular": ChevronSquareLeftIconRegularClassic,
    "solid": ChevronSquareLeftIconSolidClassic,
    "thin": ChevronSquareLeftIconThinClassic,
  },
  "duotone": {
    "default": ChevronSquareLeftIconDefaultDuotone,
    "light": ChevronSquareLeftIconLightDuotone,
    "regular": ChevronSquareLeftIconRegularDuotone,
    "thin": ChevronSquareLeftIconThinDuotone,
  },
  "sharp": {
    "light": ChevronSquareLeftIconLightSharp,
    "regular": ChevronSquareLeftIconRegularSharp,
    "solid": ChevronSquareLeftIconSolidSharp,
    "thin": ChevronSquareLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChevronSquareLeftIconLightSharpDuotone,
    "regular": ChevronSquareLeftIconRegularSharpDuotone,
    "solid": ChevronSquareLeftIconSolidSharpDuotone,
    "thin": ChevronSquareLeftIconThinSharpDuotone,
  },
};

export const ChevronSquareLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
