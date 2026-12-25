import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareNIconLight as SquareNIconLightClassic, SquareNIconRegular as SquareNIconRegularClassic, SquareNIconSolid as SquareNIconSolidClassic, SquareNIconThin as SquareNIconThinClassic } from "../static/classic/s.js";
import { SquareNIconDefault as SquareNIconDefaultDuotone, SquareNIconLight as SquareNIconLightDuotone, SquareNIconRegular as SquareNIconRegularDuotone, SquareNIconThin as SquareNIconThinDuotone } from "../static/duotone/s.js";
import { SquareNIconLight as SquareNIconLightSharp, SquareNIconRegular as SquareNIconRegularSharp, SquareNIconSolid as SquareNIconSolidSharp, SquareNIconThin as SquareNIconThinSharp } from "../static/sharp/s.js";
import { SquareNIconLight as SquareNIconLightSharpDuotone, SquareNIconRegular as SquareNIconRegularSharpDuotone, SquareNIconSolid as SquareNIconSolidSharpDuotone, SquareNIconThin as SquareNIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareNIconLightClassic,
    "regular": SquareNIconRegularClassic,
    "solid": SquareNIconSolidClassic,
    "thin": SquareNIconThinClassic,
  },
  "duotone": {
    "default": SquareNIconDefaultDuotone,
    "light": SquareNIconLightDuotone,
    "regular": SquareNIconRegularDuotone,
    "thin": SquareNIconThinDuotone,
  },
  "sharp": {
    "light": SquareNIconLightSharp,
    "regular": SquareNIconRegularSharp,
    "solid": SquareNIconSolidSharp,
    "thin": SquareNIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareNIconLightSharpDuotone,
    "regular": SquareNIconRegularSharpDuotone,
    "solid": SquareNIconSolidSharpDuotone,
    "thin": SquareNIconThinSharpDuotone,
  },
};

export const SquareNIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
