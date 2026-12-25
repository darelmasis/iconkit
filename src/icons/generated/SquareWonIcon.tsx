import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareWonIconLight as SquareWonIconLightClassic, SquareWonIconRegular as SquareWonIconRegularClassic, SquareWonIconSolid as SquareWonIconSolidClassic, SquareWonIconThin as SquareWonIconThinClassic } from "../static/classic/s.js";
import { SquareWonIconDefault as SquareWonIconDefaultDuotone, SquareWonIconLight as SquareWonIconLightDuotone, SquareWonIconRegular as SquareWonIconRegularDuotone, SquareWonIconThin as SquareWonIconThinDuotone } from "../static/duotone/s.js";
import { SquareWonIconLight as SquareWonIconLightSharp, SquareWonIconRegular as SquareWonIconRegularSharp, SquareWonIconSolid as SquareWonIconSolidSharp, SquareWonIconThin as SquareWonIconThinSharp } from "../static/sharp/s.js";
import { SquareWonIconLight as SquareWonIconLightSharpDuotone, SquareWonIconRegular as SquareWonIconRegularSharpDuotone, SquareWonIconSolid as SquareWonIconSolidSharpDuotone, SquareWonIconThin as SquareWonIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareWonIconLightClassic,
    "regular": SquareWonIconRegularClassic,
    "solid": SquareWonIconSolidClassic,
    "thin": SquareWonIconThinClassic,
  },
  "duotone": {
    "default": SquareWonIconDefaultDuotone,
    "light": SquareWonIconLightDuotone,
    "regular": SquareWonIconRegularDuotone,
    "thin": SquareWonIconThinDuotone,
  },
  "sharp": {
    "light": SquareWonIconLightSharp,
    "regular": SquareWonIconRegularSharp,
    "solid": SquareWonIconSolidSharp,
    "thin": SquareWonIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareWonIconLightSharpDuotone,
    "regular": SquareWonIconRegularSharpDuotone,
    "solid": SquareWonIconSolidSharpDuotone,
    "thin": SquareWonIconThinSharpDuotone,
  },
};

export const SquareWonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
