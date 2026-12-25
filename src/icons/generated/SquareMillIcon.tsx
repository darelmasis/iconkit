import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareMillIconLight as SquareMillIconLightClassic, SquareMillIconRegular as SquareMillIconRegularClassic, SquareMillIconSolid as SquareMillIconSolidClassic, SquareMillIconThin as SquareMillIconThinClassic } from "../static/classic/s.js";
import { SquareMillIconDefault as SquareMillIconDefaultDuotone, SquareMillIconLight as SquareMillIconLightDuotone, SquareMillIconRegular as SquareMillIconRegularDuotone, SquareMillIconThin as SquareMillIconThinDuotone } from "../static/duotone/s.js";
import { SquareMillIconLight as SquareMillIconLightSharp, SquareMillIconRegular as SquareMillIconRegularSharp, SquareMillIconSolid as SquareMillIconSolidSharp, SquareMillIconThin as SquareMillIconThinSharp } from "../static/sharp/s.js";
import { SquareMillIconLight as SquareMillIconLightSharpDuotone, SquareMillIconRegular as SquareMillIconRegularSharpDuotone, SquareMillIconSolid as SquareMillIconSolidSharpDuotone, SquareMillIconThin as SquareMillIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareMillIconLightClassic,
    "regular": SquareMillIconRegularClassic,
    "solid": SquareMillIconSolidClassic,
    "thin": SquareMillIconThinClassic,
  },
  "duotone": {
    "default": SquareMillIconDefaultDuotone,
    "light": SquareMillIconLightDuotone,
    "regular": SquareMillIconRegularDuotone,
    "thin": SquareMillIconThinDuotone,
  },
  "sharp": {
    "light": SquareMillIconLightSharp,
    "regular": SquareMillIconRegularSharp,
    "solid": SquareMillIconSolidSharp,
    "thin": SquareMillIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareMillIconLightSharpDuotone,
    "regular": SquareMillIconRegularSharpDuotone,
    "solid": SquareMillIconSolidSharpDuotone,
    "thin": SquareMillIconThinSharpDuotone,
  },
};

export const SquareMillIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
