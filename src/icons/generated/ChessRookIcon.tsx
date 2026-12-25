import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChessRookIconLight as ChessRookIconLightClassic, ChessRookIconRegular as ChessRookIconRegularClassic, ChessRookIconSolid as ChessRookIconSolidClassic, ChessRookIconThin as ChessRookIconThinClassic } from "../static/classic/c.js";
import { ChessRookIconDefault as ChessRookIconDefaultDuotone, ChessRookIconLight as ChessRookIconLightDuotone, ChessRookIconRegular as ChessRookIconRegularDuotone, ChessRookIconThin as ChessRookIconThinDuotone } from "../static/duotone/c.js";
import { ChessRookIconLight as ChessRookIconLightSharp, ChessRookIconRegular as ChessRookIconRegularSharp, ChessRookIconSolid as ChessRookIconSolidSharp, ChessRookIconThin as ChessRookIconThinSharp } from "../static/sharp/c.js";
import { ChessRookIconLight as ChessRookIconLightSharpDuotone, ChessRookIconRegular as ChessRookIconRegularSharpDuotone, ChessRookIconSolid as ChessRookIconSolidSharpDuotone, ChessRookIconThin as ChessRookIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChessRookIconLightClassic,
    "regular": ChessRookIconRegularClassic,
    "solid": ChessRookIconSolidClassic,
    "thin": ChessRookIconThinClassic,
  },
  "duotone": {
    "default": ChessRookIconDefaultDuotone,
    "light": ChessRookIconLightDuotone,
    "regular": ChessRookIconRegularDuotone,
    "thin": ChessRookIconThinDuotone,
  },
  "sharp": {
    "light": ChessRookIconLightSharp,
    "regular": ChessRookIconRegularSharp,
    "solid": ChessRookIconSolidSharp,
    "thin": ChessRookIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChessRookIconLightSharpDuotone,
    "regular": ChessRookIconRegularSharpDuotone,
    "solid": ChessRookIconSolidSharpDuotone,
    "thin": ChessRookIconThinSharpDuotone,
  },
};

export const ChessRookIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
