import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChessKingIconLight as ChessKingIconLightClassic, ChessKingIconRegular as ChessKingIconRegularClassic, ChessKingIconSolid as ChessKingIconSolidClassic, ChessKingIconThin as ChessKingIconThinClassic } from "../static/classic/c.js";
import { ChessKingIconDefault as ChessKingIconDefaultDuotone, ChessKingIconLight as ChessKingIconLightDuotone, ChessKingIconRegular as ChessKingIconRegularDuotone, ChessKingIconThin as ChessKingIconThinDuotone } from "../static/duotone/c.js";
import { ChessKingIconLight as ChessKingIconLightSharp, ChessKingIconRegular as ChessKingIconRegularSharp, ChessKingIconSolid as ChessKingIconSolidSharp, ChessKingIconThin as ChessKingIconThinSharp } from "../static/sharp/c.js";
import { ChessKingIconLight as ChessKingIconLightSharpDuotone, ChessKingIconRegular as ChessKingIconRegularSharpDuotone, ChessKingIconSolid as ChessKingIconSolidSharpDuotone, ChessKingIconThin as ChessKingIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChessKingIconLightClassic,
    "regular": ChessKingIconRegularClassic,
    "solid": ChessKingIconSolidClassic,
    "thin": ChessKingIconThinClassic,
  },
  "duotone": {
    "default": ChessKingIconDefaultDuotone,
    "light": ChessKingIconLightDuotone,
    "regular": ChessKingIconRegularDuotone,
    "thin": ChessKingIconThinDuotone,
  },
  "sharp": {
    "light": ChessKingIconLightSharp,
    "regular": ChessKingIconRegularSharp,
    "solid": ChessKingIconSolidSharp,
    "thin": ChessKingIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChessKingIconLightSharpDuotone,
    "regular": ChessKingIconRegularSharpDuotone,
    "solid": ChessKingIconSolidSharpDuotone,
    "thin": ChessKingIconThinSharpDuotone,
  },
};

export const ChessKingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
