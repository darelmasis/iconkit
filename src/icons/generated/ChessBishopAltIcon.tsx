import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChessBishopAltIconLight as ChessBishopAltIconLightClassic, ChessBishopAltIconRegular as ChessBishopAltIconRegularClassic, ChessBishopAltIconSolid as ChessBishopAltIconSolidClassic, ChessBishopAltIconThin as ChessBishopAltIconThinClassic } from "../static/classic/c.js";
import { ChessBishopAltIconDefault as ChessBishopAltIconDefaultDuotone, ChessBishopAltIconLight as ChessBishopAltIconLightDuotone, ChessBishopAltIconRegular as ChessBishopAltIconRegularDuotone, ChessBishopAltIconThin as ChessBishopAltIconThinDuotone } from "../static/duotone/c.js";
import { ChessBishopAltIconLight as ChessBishopAltIconLightSharp, ChessBishopAltIconRegular as ChessBishopAltIconRegularSharp, ChessBishopAltIconSolid as ChessBishopAltIconSolidSharp, ChessBishopAltIconThin as ChessBishopAltIconThinSharp } from "../static/sharp/c.js";
import { ChessBishopAltIconLight as ChessBishopAltIconLightSharpDuotone, ChessBishopAltIconRegular as ChessBishopAltIconRegularSharpDuotone, ChessBishopAltIconSolid as ChessBishopAltIconSolidSharpDuotone, ChessBishopAltIconThin as ChessBishopAltIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChessBishopAltIconLightClassic,
    "regular": ChessBishopAltIconRegularClassic,
    "solid": ChessBishopAltIconSolidClassic,
    "thin": ChessBishopAltIconThinClassic,
  },
  "duotone": {
    "default": ChessBishopAltIconDefaultDuotone,
    "light": ChessBishopAltIconLightDuotone,
    "regular": ChessBishopAltIconRegularDuotone,
    "thin": ChessBishopAltIconThinDuotone,
  },
  "sharp": {
    "light": ChessBishopAltIconLightSharp,
    "regular": ChessBishopAltIconRegularSharp,
    "solid": ChessBishopAltIconSolidSharp,
    "thin": ChessBishopAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChessBishopAltIconLightSharpDuotone,
    "regular": ChessBishopAltIconRegularSharpDuotone,
    "solid": ChessBishopAltIconSolidSharpDuotone,
    "thin": ChessBishopAltIconThinSharpDuotone,
  },
};

export const ChessBishopAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
