import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareManatIconLight as SquareManatIconLightClassic, SquareManatIconRegular as SquareManatIconRegularClassic, SquareManatIconSolid as SquareManatIconSolidClassic, SquareManatIconThin as SquareManatIconThinClassic } from "../static/classic/s.js";
import { SquareManatIconDefault as SquareManatIconDefaultDuotone, SquareManatIconLight as SquareManatIconLightDuotone, SquareManatIconRegular as SquareManatIconRegularDuotone, SquareManatIconThin as SquareManatIconThinDuotone } from "../static/duotone/s.js";
import { SquareManatIconLight as SquareManatIconLightSharp, SquareManatIconRegular as SquareManatIconRegularSharp, SquareManatIconSolid as SquareManatIconSolidSharp, SquareManatIconThin as SquareManatIconThinSharp } from "../static/sharp/s.js";
import { SquareManatIconLight as SquareManatIconLightSharpDuotone, SquareManatIconRegular as SquareManatIconRegularSharpDuotone, SquareManatIconSolid as SquareManatIconSolidSharpDuotone, SquareManatIconThin as SquareManatIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareManatIconLightClassic,
    "regular": SquareManatIconRegularClassic,
    "solid": SquareManatIconSolidClassic,
    "thin": SquareManatIconThinClassic,
  },
  "duotone": {
    "default": SquareManatIconDefaultDuotone,
    "light": SquareManatIconLightDuotone,
    "regular": SquareManatIconRegularDuotone,
    "thin": SquareManatIconThinDuotone,
  },
  "sharp": {
    "light": SquareManatIconLightSharp,
    "regular": SquareManatIconRegularSharp,
    "solid": SquareManatIconSolidSharp,
    "thin": SquareManatIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareManatIconLightSharpDuotone,
    "regular": SquareManatIconRegularSharpDuotone,
    "solid": SquareManatIconSolidSharpDuotone,
    "thin": SquareManatIconThinSharpDuotone,
  },
};

export const SquareManatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
