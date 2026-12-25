import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareNorwegianKroneIconLight as SquareNorwegianKroneIconLightClassic, SquareNorwegianKroneIconRegular as SquareNorwegianKroneIconRegularClassic, SquareNorwegianKroneIconSolid as SquareNorwegianKroneIconSolidClassic, SquareNorwegianKroneIconThin as SquareNorwegianKroneIconThinClassic } from "../static/classic/s.js";
import { SquareNorwegianKroneIconDefault as SquareNorwegianKroneIconDefaultDuotone, SquareNorwegianKroneIconLight as SquareNorwegianKroneIconLightDuotone, SquareNorwegianKroneIconRegular as SquareNorwegianKroneIconRegularDuotone, SquareNorwegianKroneIconThin as SquareNorwegianKroneIconThinDuotone } from "../static/duotone/s.js";
import { SquareNorwegianKroneIconLight as SquareNorwegianKroneIconLightSharp, SquareNorwegianKroneIconRegular as SquareNorwegianKroneIconRegularSharp, SquareNorwegianKroneIconSolid as SquareNorwegianKroneIconSolidSharp, SquareNorwegianKroneIconThin as SquareNorwegianKroneIconThinSharp } from "../static/sharp/s.js";
import { SquareNorwegianKroneIconLight as SquareNorwegianKroneIconLightSharpDuotone, SquareNorwegianKroneIconRegular as SquareNorwegianKroneIconRegularSharpDuotone, SquareNorwegianKroneIconSolid as SquareNorwegianKroneIconSolidSharpDuotone, SquareNorwegianKroneIconThin as SquareNorwegianKroneIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareNorwegianKroneIconLightClassic,
    "regular": SquareNorwegianKroneIconRegularClassic,
    "solid": SquareNorwegianKroneIconSolidClassic,
    "thin": SquareNorwegianKroneIconThinClassic,
  },
  "duotone": {
    "default": SquareNorwegianKroneIconDefaultDuotone,
    "light": SquareNorwegianKroneIconLightDuotone,
    "regular": SquareNorwegianKroneIconRegularDuotone,
    "thin": SquareNorwegianKroneIconThinDuotone,
  },
  "sharp": {
    "light": SquareNorwegianKroneIconLightSharp,
    "regular": SquareNorwegianKroneIconRegularSharp,
    "solid": SquareNorwegianKroneIconSolidSharp,
    "thin": SquareNorwegianKroneIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareNorwegianKroneIconLightSharpDuotone,
    "regular": SquareNorwegianKroneIconRegularSharpDuotone,
    "solid": SquareNorwegianKroneIconSolidSharpDuotone,
    "thin": SquareNorwegianKroneIconThinSharpDuotone,
  },
};

export const SquareNorwegianKroneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
