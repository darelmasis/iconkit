import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChessIconLight as ChessIconLightClassic, ChessIconRegular as ChessIconRegularClassic, ChessIconSolid as ChessIconSolidClassic, ChessIconThin as ChessIconThinClassic } from "../static/classic/c.js";
import { ChessIconDefault as ChessIconDefaultDuotone, ChessIconLight as ChessIconLightDuotone, ChessIconRegular as ChessIconRegularDuotone, ChessIconThin as ChessIconThinDuotone } from "../static/duotone/c.js";
import { ChessIconLight as ChessIconLightSharp, ChessIconRegular as ChessIconRegularSharp, ChessIconSolid as ChessIconSolidSharp, ChessIconThin as ChessIconThinSharp } from "../static/sharp/c.js";
import { ChessIconLight as ChessIconLightSharpDuotone, ChessIconRegular as ChessIconRegularSharpDuotone, ChessIconSolid as ChessIconSolidSharpDuotone, ChessIconThin as ChessIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChessIconLightClassic,
    "regular": ChessIconRegularClassic,
    "solid": ChessIconSolidClassic,
    "thin": ChessIconThinClassic,
  },
  "duotone": {
    "default": ChessIconDefaultDuotone,
    "light": ChessIconLightDuotone,
    "regular": ChessIconRegularDuotone,
    "thin": ChessIconThinDuotone,
  },
  "sharp": {
    "light": ChessIconLightSharp,
    "regular": ChessIconRegularSharp,
    "solid": ChessIconSolidSharp,
    "thin": ChessIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChessIconLightSharpDuotone,
    "regular": ChessIconRegularSharpDuotone,
    "solid": ChessIconSolidSharpDuotone,
    "thin": ChessIconThinSharpDuotone,
  },
};

export const ChessIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
