import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SlidersHSquareIconLight as SlidersHSquareIconLightClassic, SlidersHSquareIconRegular as SlidersHSquareIconRegularClassic, SlidersHSquareIconSolid as SlidersHSquareIconSolidClassic, SlidersHSquareIconThin as SlidersHSquareIconThinClassic } from "../static/classic/s.js";
import { SlidersHSquareIconDefault as SlidersHSquareIconDefaultDuotone, SlidersHSquareIconLight as SlidersHSquareIconLightDuotone, SlidersHSquareIconRegular as SlidersHSquareIconRegularDuotone, SlidersHSquareIconThin as SlidersHSquareIconThinDuotone } from "../static/duotone/s.js";
import { SlidersHSquareIconLight as SlidersHSquareIconLightSharp, SlidersHSquareIconRegular as SlidersHSquareIconRegularSharp, SlidersHSquareIconSolid as SlidersHSquareIconSolidSharp, SlidersHSquareIconThin as SlidersHSquareIconThinSharp } from "../static/sharp/s.js";
import { SlidersHSquareIconLight as SlidersHSquareIconLightSharpDuotone, SlidersHSquareIconRegular as SlidersHSquareIconRegularSharpDuotone, SlidersHSquareIconSolid as SlidersHSquareIconSolidSharpDuotone, SlidersHSquareIconThin as SlidersHSquareIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SlidersHSquareIconLightClassic,
    "regular": SlidersHSquareIconRegularClassic,
    "solid": SlidersHSquareIconSolidClassic,
    "thin": SlidersHSquareIconThinClassic,
  },
  "duotone": {
    "default": SlidersHSquareIconDefaultDuotone,
    "light": SlidersHSquareIconLightDuotone,
    "regular": SlidersHSquareIconRegularDuotone,
    "thin": SlidersHSquareIconThinDuotone,
  },
  "sharp": {
    "light": SlidersHSquareIconLightSharp,
    "regular": SlidersHSquareIconRegularSharp,
    "solid": SlidersHSquareIconSolidSharp,
    "thin": SlidersHSquareIconThinSharp,
  },
  "sharp-duotone": {
    "light": SlidersHSquareIconLightSharpDuotone,
    "regular": SlidersHSquareIconRegularSharpDuotone,
    "solid": SlidersHSquareIconSolidSharpDuotone,
    "thin": SlidersHSquareIconThinSharpDuotone,
  },
};

export const SlidersHSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
