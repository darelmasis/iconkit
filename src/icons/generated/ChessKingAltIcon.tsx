import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChessKingAltIconLight as ChessKingAltIconLightClassic, ChessKingAltIconRegular as ChessKingAltIconRegularClassic, ChessKingAltIconSolid as ChessKingAltIconSolidClassic, ChessKingAltIconThin as ChessKingAltIconThinClassic } from "../static/classic/c.js";
import { ChessKingAltIconDefault as ChessKingAltIconDefaultDuotone, ChessKingAltIconLight as ChessKingAltIconLightDuotone, ChessKingAltIconRegular as ChessKingAltIconRegularDuotone, ChessKingAltIconThin as ChessKingAltIconThinDuotone } from "../static/duotone/c.js";
import { ChessKingAltIconLight as ChessKingAltIconLightSharp, ChessKingAltIconRegular as ChessKingAltIconRegularSharp, ChessKingAltIconSolid as ChessKingAltIconSolidSharp, ChessKingAltIconThin as ChessKingAltIconThinSharp } from "../static/sharp/c.js";
import { ChessKingAltIconLight as ChessKingAltIconLightSharpDuotone, ChessKingAltIconRegular as ChessKingAltIconRegularSharpDuotone, ChessKingAltIconSolid as ChessKingAltIconSolidSharpDuotone, ChessKingAltIconThin as ChessKingAltIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChessKingAltIconLightClassic,
    "regular": ChessKingAltIconRegularClassic,
    "solid": ChessKingAltIconSolidClassic,
    "thin": ChessKingAltIconThinClassic,
  },
  "duotone": {
    "default": ChessKingAltIconDefaultDuotone,
    "light": ChessKingAltIconLightDuotone,
    "regular": ChessKingAltIconRegularDuotone,
    "thin": ChessKingAltIconThinDuotone,
  },
  "sharp": {
    "light": ChessKingAltIconLightSharp,
    "regular": ChessKingAltIconRegularSharp,
    "solid": ChessKingAltIconSolidSharp,
    "thin": ChessKingAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChessKingAltIconLightSharpDuotone,
    "regular": ChessKingAltIconRegularSharpDuotone,
    "solid": ChessKingAltIconSolidSharpDuotone,
    "thin": ChessKingAltIconThinSharpDuotone,
  },
};

export const ChessKingAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
