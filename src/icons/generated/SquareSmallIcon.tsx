import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareSmallIconLight as SquareSmallIconLightClassic, SquareSmallIconRegular as SquareSmallIconRegularClassic, SquareSmallIconSolid as SquareSmallIconSolidClassic, SquareSmallIconThin as SquareSmallIconThinClassic } from "../static/classic/s.js";
import { SquareSmallIconLight as SquareSmallIconLightDuotone, SquareSmallIconRegular as SquareSmallIconRegularDuotone, SquareSmallIconThin as SquareSmallIconThinDuotone } from "../static/duotone/s.js";
import { SquareSmallIconLight as SquareSmallIconLightSharp, SquareSmallIconRegular as SquareSmallIconRegularSharp, SquareSmallIconSolid as SquareSmallIconSolidSharp, SquareSmallIconThin as SquareSmallIconThinSharp } from "../static/sharp/s.js";
import { SquareSmallIconLight as SquareSmallIconLightSharpDuotone, SquareSmallIconRegular as SquareSmallIconRegularSharpDuotone, SquareSmallIconThin as SquareSmallIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareSmallIconLightClassic,
    "regular": SquareSmallIconRegularClassic,
    "solid": SquareSmallIconSolidClassic,
    "thin": SquareSmallIconThinClassic,
  },
  "duotone": {
    "light": SquareSmallIconLightDuotone,
    "regular": SquareSmallIconRegularDuotone,
    "thin": SquareSmallIconThinDuotone,
  },
  "sharp": {
    "light": SquareSmallIconLightSharp,
    "regular": SquareSmallIconRegularSharp,
    "solid": SquareSmallIconSolidSharp,
    "thin": SquareSmallIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareSmallIconLightSharpDuotone,
    "regular": SquareSmallIconRegularSharpDuotone,
    "thin": SquareSmallIconThinSharpDuotone,
  },
};

export const SquareSmallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
