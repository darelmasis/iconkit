import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SlidersVSquareIconLight as SlidersVSquareIconLightClassic, SlidersVSquareIconRegular as SlidersVSquareIconRegularClassic, SlidersVSquareIconSolid as SlidersVSquareIconSolidClassic, SlidersVSquareIconThin as SlidersVSquareIconThinClassic } from "../static/classic/s.js";
import { SlidersVSquareIconDefault as SlidersVSquareIconDefaultDuotone, SlidersVSquareIconLight as SlidersVSquareIconLightDuotone, SlidersVSquareIconRegular as SlidersVSquareIconRegularDuotone, SlidersVSquareIconThin as SlidersVSquareIconThinDuotone } from "../static/duotone/s.js";
import { SlidersVSquareIconLight as SlidersVSquareIconLightSharp, SlidersVSquareIconRegular as SlidersVSquareIconRegularSharp, SlidersVSquareIconSolid as SlidersVSquareIconSolidSharp, SlidersVSquareIconThin as SlidersVSquareIconThinSharp } from "../static/sharp/s.js";
import { SlidersVSquareIconLight as SlidersVSquareIconLightSharpDuotone, SlidersVSquareIconRegular as SlidersVSquareIconRegularSharpDuotone, SlidersVSquareIconSolid as SlidersVSquareIconSolidSharpDuotone, SlidersVSquareIconThin as SlidersVSquareIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SlidersVSquareIconLightClassic,
    "regular": SlidersVSquareIconRegularClassic,
    "solid": SlidersVSquareIconSolidClassic,
    "thin": SlidersVSquareIconThinClassic,
  },
  "duotone": {
    "default": SlidersVSquareIconDefaultDuotone,
    "light": SlidersVSquareIconLightDuotone,
    "regular": SlidersVSquareIconRegularDuotone,
    "thin": SlidersVSquareIconThinDuotone,
  },
  "sharp": {
    "light": SlidersVSquareIconLightSharp,
    "regular": SlidersVSquareIconRegularSharp,
    "solid": SlidersVSquareIconSolidSharp,
    "thin": SlidersVSquareIconThinSharp,
  },
  "sharp-duotone": {
    "light": SlidersVSquareIconLightSharpDuotone,
    "regular": SlidersVSquareIconRegularSharpDuotone,
    "solid": SlidersVSquareIconSolidSharpDuotone,
    "thin": SlidersVSquareIconThinSharpDuotone,
  },
};

export const SlidersVSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
