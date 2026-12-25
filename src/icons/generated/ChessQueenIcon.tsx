import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChessQueenIconLight as ChessQueenIconLightClassic, ChessQueenIconRegular as ChessQueenIconRegularClassic, ChessQueenIconSolid as ChessQueenIconSolidClassic, ChessQueenIconThin as ChessQueenIconThinClassic } from "../static/classic/c.js";
import { ChessQueenIconDefault as ChessQueenIconDefaultDuotone, ChessQueenIconLight as ChessQueenIconLightDuotone, ChessQueenIconRegular as ChessQueenIconRegularDuotone, ChessQueenIconThin as ChessQueenIconThinDuotone } from "../static/duotone/c.js";
import { ChessQueenIconLight as ChessQueenIconLightSharp, ChessQueenIconRegular as ChessQueenIconRegularSharp, ChessQueenIconSolid as ChessQueenIconSolidSharp, ChessQueenIconThin as ChessQueenIconThinSharp } from "../static/sharp/c.js";
import { ChessQueenIconLight as ChessQueenIconLightSharpDuotone, ChessQueenIconRegular as ChessQueenIconRegularSharpDuotone, ChessQueenIconSolid as ChessQueenIconSolidSharpDuotone, ChessQueenIconThin as ChessQueenIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChessQueenIconLightClassic,
    "regular": ChessQueenIconRegularClassic,
    "solid": ChessQueenIconSolidClassic,
    "thin": ChessQueenIconThinClassic,
  },
  "duotone": {
    "default": ChessQueenIconDefaultDuotone,
    "light": ChessQueenIconLightDuotone,
    "regular": ChessQueenIconRegularDuotone,
    "thin": ChessQueenIconThinDuotone,
  },
  "sharp": {
    "light": ChessQueenIconLightSharp,
    "regular": ChessQueenIconRegularSharp,
    "solid": ChessQueenIconSolidSharp,
    "thin": ChessQueenIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChessQueenIconLightSharpDuotone,
    "regular": ChessQueenIconRegularSharpDuotone,
    "solid": ChessQueenIconSolidSharpDuotone,
    "thin": ChessQueenIconThinSharpDuotone,
  },
};

export const ChessQueenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
