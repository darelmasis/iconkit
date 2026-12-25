import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareYenIconLight as SquareYenIconLightClassic, SquareYenIconRegular as SquareYenIconRegularClassic, SquareYenIconSolid as SquareYenIconSolidClassic, SquareYenIconThin as SquareYenIconThinClassic } from "../static/classic/s.js";
import { SquareYenIconDefault as SquareYenIconDefaultDuotone, SquareYenIconLight as SquareYenIconLightDuotone, SquareYenIconRegular as SquareYenIconRegularDuotone, SquareYenIconThin as SquareYenIconThinDuotone } from "../static/duotone/s.js";
import { SquareYenIconLight as SquareYenIconLightSharp, SquareYenIconRegular as SquareYenIconRegularSharp, SquareYenIconSolid as SquareYenIconSolidSharp, SquareYenIconThin as SquareYenIconThinSharp } from "../static/sharp/s.js";
import { SquareYenIconLight as SquareYenIconLightSharpDuotone, SquareYenIconRegular as SquareYenIconRegularSharpDuotone, SquareYenIconSolid as SquareYenIconSolidSharpDuotone, SquareYenIconThin as SquareYenIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareYenIconLightClassic,
    "regular": SquareYenIconRegularClassic,
    "solid": SquareYenIconSolidClassic,
    "thin": SquareYenIconThinClassic,
  },
  "duotone": {
    "default": SquareYenIconDefaultDuotone,
    "light": SquareYenIconLightDuotone,
    "regular": SquareYenIconRegularDuotone,
    "thin": SquareYenIconThinDuotone,
  },
  "sharp": {
    "light": SquareYenIconLightSharp,
    "regular": SquareYenIconRegularSharp,
    "solid": SquareYenIconSolidSharp,
    "thin": SquareYenIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareYenIconLightSharpDuotone,
    "regular": SquareYenIconRegularSharpDuotone,
    "solid": SquareYenIconSolidSharpDuotone,
    "thin": SquareYenIconThinSharpDuotone,
  },
};

export const SquareYenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
