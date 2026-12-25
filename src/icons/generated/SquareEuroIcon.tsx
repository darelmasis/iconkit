import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareEuroIconLight as SquareEuroIconLightClassic, SquareEuroIconRegular as SquareEuroIconRegularClassic, SquareEuroIconSolid as SquareEuroIconSolidClassic, SquareEuroIconThin as SquareEuroIconThinClassic } from "../static/classic/s.js";
import { SquareEuroIconDefault as SquareEuroIconDefaultDuotone, SquareEuroIconLight as SquareEuroIconLightDuotone, SquareEuroIconRegular as SquareEuroIconRegularDuotone, SquareEuroIconThin as SquareEuroIconThinDuotone } from "../static/duotone/s.js";
import { SquareEuroIconLight as SquareEuroIconLightSharp, SquareEuroIconRegular as SquareEuroIconRegularSharp, SquareEuroIconSolid as SquareEuroIconSolidSharp, SquareEuroIconThin as SquareEuroIconThinSharp } from "../static/sharp/s.js";
import { SquareEuroIconLight as SquareEuroIconLightSharpDuotone, SquareEuroIconRegular as SquareEuroIconRegularSharpDuotone, SquareEuroIconSolid as SquareEuroIconSolidSharpDuotone, SquareEuroIconThin as SquareEuroIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareEuroIconLightClassic,
    "regular": SquareEuroIconRegularClassic,
    "solid": SquareEuroIconSolidClassic,
    "thin": SquareEuroIconThinClassic,
  },
  "duotone": {
    "default": SquareEuroIconDefaultDuotone,
    "light": SquareEuroIconLightDuotone,
    "regular": SquareEuroIconRegularDuotone,
    "thin": SquareEuroIconThinDuotone,
  },
  "sharp": {
    "light": SquareEuroIconLightSharp,
    "regular": SquareEuroIconRegularSharp,
    "solid": SquareEuroIconSolidSharp,
    "thin": SquareEuroIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareEuroIconLightSharpDuotone,
    "regular": SquareEuroIconRegularSharpDuotone,
    "solid": SquareEuroIconSolidSharpDuotone,
    "thin": SquareEuroIconThinSharpDuotone,
  },
};

export const SquareEuroIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
