import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChessQueenAltIconLight as ChessQueenAltIconLightClassic, ChessQueenAltIconRegular as ChessQueenAltIconRegularClassic, ChessQueenAltIconSolid as ChessQueenAltIconSolidClassic, ChessQueenAltIconThin as ChessQueenAltIconThinClassic } from "../static/classic/c.js";
import { ChessQueenAltIconDefault as ChessQueenAltIconDefaultDuotone, ChessQueenAltIconLight as ChessQueenAltIconLightDuotone, ChessQueenAltIconRegular as ChessQueenAltIconRegularDuotone, ChessQueenAltIconThin as ChessQueenAltIconThinDuotone } from "../static/duotone/c.js";
import { ChessQueenAltIconLight as ChessQueenAltIconLightSharp, ChessQueenAltIconRegular as ChessQueenAltIconRegularSharp, ChessQueenAltIconSolid as ChessQueenAltIconSolidSharp, ChessQueenAltIconThin as ChessQueenAltIconThinSharp } from "../static/sharp/c.js";
import { ChessQueenAltIconLight as ChessQueenAltIconLightSharpDuotone, ChessQueenAltIconRegular as ChessQueenAltIconRegularSharpDuotone, ChessQueenAltIconSolid as ChessQueenAltIconSolidSharpDuotone, ChessQueenAltIconThin as ChessQueenAltIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChessQueenAltIconLightClassic,
    "regular": ChessQueenAltIconRegularClassic,
    "solid": ChessQueenAltIconSolidClassic,
    "thin": ChessQueenAltIconThinClassic,
  },
  "duotone": {
    "default": ChessQueenAltIconDefaultDuotone,
    "light": ChessQueenAltIconLightDuotone,
    "regular": ChessQueenAltIconRegularDuotone,
    "thin": ChessQueenAltIconThinDuotone,
  },
  "sharp": {
    "light": ChessQueenAltIconLightSharp,
    "regular": ChessQueenAltIconRegularSharp,
    "solid": ChessQueenAltIconSolidSharp,
    "thin": ChessQueenAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChessQueenAltIconLightSharpDuotone,
    "regular": ChessQueenAltIconRegularSharpDuotone,
    "solid": ChessQueenAltIconSolidSharpDuotone,
    "thin": ChessQueenAltIconThinSharpDuotone,
  },
};

export const ChessQueenAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
