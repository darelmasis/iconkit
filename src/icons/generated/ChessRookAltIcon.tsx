import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChessRookAltIconLight as ChessRookAltIconLightClassic, ChessRookAltIconRegular as ChessRookAltIconRegularClassic, ChessRookAltIconSolid as ChessRookAltIconSolidClassic, ChessRookAltIconThin as ChessRookAltIconThinClassic } from "../static/classic/c.js";
import { ChessRookAltIconDefault as ChessRookAltIconDefaultDuotone, ChessRookAltIconLight as ChessRookAltIconLightDuotone, ChessRookAltIconRegular as ChessRookAltIconRegularDuotone, ChessRookAltIconThin as ChessRookAltIconThinDuotone } from "../static/duotone/c.js";
import { ChessRookAltIconLight as ChessRookAltIconLightSharp, ChessRookAltIconRegular as ChessRookAltIconRegularSharp, ChessRookAltIconSolid as ChessRookAltIconSolidSharp, ChessRookAltIconThin as ChessRookAltIconThinSharp } from "../static/sharp/c.js";
import { ChessRookAltIconLight as ChessRookAltIconLightSharpDuotone, ChessRookAltIconRegular as ChessRookAltIconRegularSharpDuotone, ChessRookAltIconSolid as ChessRookAltIconSolidSharpDuotone, ChessRookAltIconThin as ChessRookAltIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChessRookAltIconLightClassic,
    "regular": ChessRookAltIconRegularClassic,
    "solid": ChessRookAltIconSolidClassic,
    "thin": ChessRookAltIconThinClassic,
  },
  "duotone": {
    "default": ChessRookAltIconDefaultDuotone,
    "light": ChessRookAltIconLightDuotone,
    "regular": ChessRookAltIconRegularDuotone,
    "thin": ChessRookAltIconThinDuotone,
  },
  "sharp": {
    "light": ChessRookAltIconLightSharp,
    "regular": ChessRookAltIconRegularSharp,
    "solid": ChessRookAltIconSolidSharp,
    "thin": ChessRookAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChessRookAltIconLightSharpDuotone,
    "regular": ChessRookAltIconRegularSharpDuotone,
    "solid": ChessRookAltIconSolidSharpDuotone,
    "thin": ChessRookAltIconThinSharpDuotone,
  },
};

export const ChessRookAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
