import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareColonIconLight as SquareColonIconLightClassic, SquareColonIconRegular as SquareColonIconRegularClassic, SquareColonIconSolid as SquareColonIconSolidClassic, SquareColonIconThin as SquareColonIconThinClassic } from "../static/classic/s.js";
import { SquareColonIconDefault as SquareColonIconDefaultDuotone, SquareColonIconLight as SquareColonIconLightDuotone, SquareColonIconRegular as SquareColonIconRegularDuotone, SquareColonIconThin as SquareColonIconThinDuotone } from "../static/duotone/s.js";
import { SquareColonIconLight as SquareColonIconLightSharp, SquareColonIconRegular as SquareColonIconRegularSharp, SquareColonIconSolid as SquareColonIconSolidSharp, SquareColonIconThin as SquareColonIconThinSharp } from "../static/sharp/s.js";
import { SquareColonIconLight as SquareColonIconLightSharpDuotone, SquareColonIconRegular as SquareColonIconRegularSharpDuotone, SquareColonIconSolid as SquareColonIconSolidSharpDuotone, SquareColonIconThin as SquareColonIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareColonIconLightClassic,
    "regular": SquareColonIconRegularClassic,
    "solid": SquareColonIconSolidClassic,
    "thin": SquareColonIconThinClassic,
  },
  "duotone": {
    "default": SquareColonIconDefaultDuotone,
    "light": SquareColonIconLightDuotone,
    "regular": SquareColonIconRegularDuotone,
    "thin": SquareColonIconThinDuotone,
  },
  "sharp": {
    "light": SquareColonIconLightSharp,
    "regular": SquareColonIconRegularSharp,
    "solid": SquareColonIconSolidSharp,
    "thin": SquareColonIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareColonIconLightSharpDuotone,
    "regular": SquareColonIconRegularSharpDuotone,
    "solid": SquareColonIconSolidSharpDuotone,
    "thin": SquareColonIconThinSharpDuotone,
  },
};

export const SquareColonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
