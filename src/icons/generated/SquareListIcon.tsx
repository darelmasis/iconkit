import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareListIconLight as SquareListIconLightClassic, SquareListIconRegular as SquareListIconRegularClassic, SquareListIconSolid as SquareListIconSolidClassic, SquareListIconThin as SquareListIconThinClassic } from "../static/classic/s.js";
import { SquareListIconDefault as SquareListIconDefaultDuotone, SquareListIconLight as SquareListIconLightDuotone, SquareListIconRegular as SquareListIconRegularDuotone, SquareListIconThin as SquareListIconThinDuotone } from "../static/duotone/s.js";
import { SquareListIconLight as SquareListIconLightSharp, SquareListIconRegular as SquareListIconRegularSharp, SquareListIconSolid as SquareListIconSolidSharp, SquareListIconThin as SquareListIconThinSharp } from "../static/sharp/s.js";
import { SquareListIconLight as SquareListIconLightSharpDuotone, SquareListIconRegular as SquareListIconRegularSharpDuotone, SquareListIconSolid as SquareListIconSolidSharpDuotone, SquareListIconThin as SquareListIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareListIconLightClassic,
    "regular": SquareListIconRegularClassic,
    "solid": SquareListIconSolidClassic,
    "thin": SquareListIconThinClassic,
  },
  "duotone": {
    "default": SquareListIconDefaultDuotone,
    "light": SquareListIconLightDuotone,
    "regular": SquareListIconRegularDuotone,
    "thin": SquareListIconThinDuotone,
  },
  "sharp": {
    "light": SquareListIconLightSharp,
    "regular": SquareListIconRegularSharp,
    "solid": SquareListIconSolidSharp,
    "thin": SquareListIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareListIconLightSharpDuotone,
    "regular": SquareListIconRegularSharpDuotone,
    "solid": SquareListIconSolidSharpDuotone,
    "thin": SquareListIconThinSharpDuotone,
  },
};

export const SquareListIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
