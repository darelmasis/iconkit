import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChessKnightIconLight as ChessKnightIconLightClassic, ChessKnightIconRegular as ChessKnightIconRegularClassic, ChessKnightIconSolid as ChessKnightIconSolidClassic, ChessKnightIconThin as ChessKnightIconThinClassic } from "../static/classic/c.js";
import { ChessKnightIconDefault as ChessKnightIconDefaultDuotone, ChessKnightIconLight as ChessKnightIconLightDuotone, ChessKnightIconRegular as ChessKnightIconRegularDuotone, ChessKnightIconThin as ChessKnightIconThinDuotone } from "../static/duotone/c.js";
import { ChessKnightIconLight as ChessKnightIconLightSharp, ChessKnightIconRegular as ChessKnightIconRegularSharp, ChessKnightIconSolid as ChessKnightIconSolidSharp, ChessKnightIconThin as ChessKnightIconThinSharp } from "../static/sharp/c.js";
import { ChessKnightIconLight as ChessKnightIconLightSharpDuotone, ChessKnightIconRegular as ChessKnightIconRegularSharpDuotone, ChessKnightIconSolid as ChessKnightIconSolidSharpDuotone, ChessKnightIconThin as ChessKnightIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChessKnightIconLightClassic,
    "regular": ChessKnightIconRegularClassic,
    "solid": ChessKnightIconSolidClassic,
    "thin": ChessKnightIconThinClassic,
  },
  "duotone": {
    "default": ChessKnightIconDefaultDuotone,
    "light": ChessKnightIconLightDuotone,
    "regular": ChessKnightIconRegularDuotone,
    "thin": ChessKnightIconThinDuotone,
  },
  "sharp": {
    "light": ChessKnightIconLightSharp,
    "regular": ChessKnightIconRegularSharp,
    "solid": ChessKnightIconSolidSharp,
    "thin": ChessKnightIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChessKnightIconLightSharpDuotone,
    "regular": ChessKnightIconRegularSharpDuotone,
    "solid": ChessKnightIconSolidSharpDuotone,
    "thin": ChessKnightIconThinSharpDuotone,
  },
};

export const ChessKnightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
