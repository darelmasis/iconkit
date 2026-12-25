import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareXmarkIconLight as SquareXmarkIconLightClassic, SquareXmarkIconRegular as SquareXmarkIconRegularClassic, SquareXmarkIconSolid as SquareXmarkIconSolidClassic, SquareXmarkIconThin as SquareXmarkIconThinClassic } from "../static/classic/s.js";
import { SquareXmarkIconDefault as SquareXmarkIconDefaultDuotone, SquareXmarkIconLight as SquareXmarkIconLightDuotone, SquareXmarkIconRegular as SquareXmarkIconRegularDuotone, SquareXmarkIconThin as SquareXmarkIconThinDuotone } from "../static/duotone/s.js";
import { SquareXmarkIconLight as SquareXmarkIconLightSharp, SquareXmarkIconRegular as SquareXmarkIconRegularSharp, SquareXmarkIconSolid as SquareXmarkIconSolidSharp, SquareXmarkIconThin as SquareXmarkIconThinSharp } from "../static/sharp/s.js";
import { SquareXmarkIconLight as SquareXmarkIconLightSharpDuotone, SquareXmarkIconRegular as SquareXmarkIconRegularSharpDuotone, SquareXmarkIconSolid as SquareXmarkIconSolidSharpDuotone, SquareXmarkIconThin as SquareXmarkIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareXmarkIconLightClassic,
    "regular": SquareXmarkIconRegularClassic,
    "solid": SquareXmarkIconSolidClassic,
    "thin": SquareXmarkIconThinClassic,
  },
  "duotone": {
    "default": SquareXmarkIconDefaultDuotone,
    "light": SquareXmarkIconLightDuotone,
    "regular": SquareXmarkIconRegularDuotone,
    "thin": SquareXmarkIconThinDuotone,
  },
  "sharp": {
    "light": SquareXmarkIconLightSharp,
    "regular": SquareXmarkIconRegularSharp,
    "solid": SquareXmarkIconSolidSharp,
    "thin": SquareXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareXmarkIconLightSharpDuotone,
    "regular": SquareXmarkIconRegularSharpDuotone,
    "solid": SquareXmarkIconSolidSharpDuotone,
    "thin": SquareXmarkIconThinSharpDuotone,
  },
};

export const SquareXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
