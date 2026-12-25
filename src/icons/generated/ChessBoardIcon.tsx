import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChessBoardIconLight as ChessBoardIconLightClassic, ChessBoardIconRegular as ChessBoardIconRegularClassic, ChessBoardIconSolid as ChessBoardIconSolidClassic, ChessBoardIconThin as ChessBoardIconThinClassic } from "../static/classic/c.js";
import { ChessBoardIconDefault as ChessBoardIconDefaultDuotone, ChessBoardIconLight as ChessBoardIconLightDuotone, ChessBoardIconRegular as ChessBoardIconRegularDuotone, ChessBoardIconThin as ChessBoardIconThinDuotone } from "../static/duotone/c.js";
import { ChessBoardIconLight as ChessBoardIconLightSharp, ChessBoardIconRegular as ChessBoardIconRegularSharp, ChessBoardIconSolid as ChessBoardIconSolidSharp, ChessBoardIconThin as ChessBoardIconThinSharp } from "../static/sharp/c.js";
import { ChessBoardIconLight as ChessBoardIconLightSharpDuotone, ChessBoardIconRegular as ChessBoardIconRegularSharpDuotone, ChessBoardIconSolid as ChessBoardIconSolidSharpDuotone, ChessBoardIconThin as ChessBoardIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChessBoardIconLightClassic,
    "regular": ChessBoardIconRegularClassic,
    "solid": ChessBoardIconSolidClassic,
    "thin": ChessBoardIconThinClassic,
  },
  "duotone": {
    "default": ChessBoardIconDefaultDuotone,
    "light": ChessBoardIconLightDuotone,
    "regular": ChessBoardIconRegularDuotone,
    "thin": ChessBoardIconThinDuotone,
  },
  "sharp": {
    "light": ChessBoardIconLightSharp,
    "regular": ChessBoardIconRegularSharp,
    "solid": ChessBoardIconSolidSharp,
    "thin": ChessBoardIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChessBoardIconLightSharpDuotone,
    "regular": ChessBoardIconRegularSharpDuotone,
    "solid": ChessBoardIconSolidSharpDuotone,
    "thin": ChessBoardIconThinSharpDuotone,
  },
};

export const ChessBoardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
