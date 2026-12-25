import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChessKnightAltIconLight as ChessKnightAltIconLightClassic, ChessKnightAltIconRegular as ChessKnightAltIconRegularClassic, ChessKnightAltIconSolid as ChessKnightAltIconSolidClassic, ChessKnightAltIconThin as ChessKnightAltIconThinClassic } from "../static/classic/c.js";
import { ChessKnightAltIconDefault as ChessKnightAltIconDefaultDuotone, ChessKnightAltIconLight as ChessKnightAltIconLightDuotone, ChessKnightAltIconRegular as ChessKnightAltIconRegularDuotone, ChessKnightAltIconThin as ChessKnightAltIconThinDuotone } from "../static/duotone/c.js";
import { ChessKnightAltIconLight as ChessKnightAltIconLightSharp, ChessKnightAltIconRegular as ChessKnightAltIconRegularSharp, ChessKnightAltIconSolid as ChessKnightAltIconSolidSharp, ChessKnightAltIconThin as ChessKnightAltIconThinSharp } from "../static/sharp/c.js";
import { ChessKnightAltIconLight as ChessKnightAltIconLightSharpDuotone, ChessKnightAltIconRegular as ChessKnightAltIconRegularSharpDuotone, ChessKnightAltIconSolid as ChessKnightAltIconSolidSharpDuotone, ChessKnightAltIconThin as ChessKnightAltIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChessKnightAltIconLightClassic,
    "regular": ChessKnightAltIconRegularClassic,
    "solid": ChessKnightAltIconSolidClassic,
    "thin": ChessKnightAltIconThinClassic,
  },
  "duotone": {
    "default": ChessKnightAltIconDefaultDuotone,
    "light": ChessKnightAltIconLightDuotone,
    "regular": ChessKnightAltIconRegularDuotone,
    "thin": ChessKnightAltIconThinDuotone,
  },
  "sharp": {
    "light": ChessKnightAltIconLightSharp,
    "regular": ChessKnightAltIconRegularSharp,
    "solid": ChessKnightAltIconSolidSharp,
    "thin": ChessKnightAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChessKnightAltIconLightSharpDuotone,
    "regular": ChessKnightAltIconRegularSharpDuotone,
    "solid": ChessKnightAltIconSolidSharpDuotone,
    "thin": ChessKnightAltIconThinSharpDuotone,
  },
};

export const ChessKnightAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
