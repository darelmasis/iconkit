import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChessBishopIconLight as ChessBishopIconLightClassic, ChessBishopIconRegular as ChessBishopIconRegularClassic, ChessBishopIconSolid as ChessBishopIconSolidClassic, ChessBishopIconThin as ChessBishopIconThinClassic } from "../static/classic/c.js";
import { ChessBishopIconDefault as ChessBishopIconDefaultDuotone, ChessBishopIconLight as ChessBishopIconLightDuotone, ChessBishopIconRegular as ChessBishopIconRegularDuotone, ChessBishopIconThin as ChessBishopIconThinDuotone } from "../static/duotone/c.js";
import { ChessBishopIconLight as ChessBishopIconLightSharp, ChessBishopIconRegular as ChessBishopIconRegularSharp, ChessBishopIconSolid as ChessBishopIconSolidSharp, ChessBishopIconThin as ChessBishopIconThinSharp } from "../static/sharp/c.js";
import { ChessBishopIconLight as ChessBishopIconLightSharpDuotone, ChessBishopIconRegular as ChessBishopIconRegularSharpDuotone, ChessBishopIconSolid as ChessBishopIconSolidSharpDuotone, ChessBishopIconThin as ChessBishopIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChessBishopIconLightClassic,
    "regular": ChessBishopIconRegularClassic,
    "solid": ChessBishopIconSolidClassic,
    "thin": ChessBishopIconThinClassic,
  },
  "duotone": {
    "default": ChessBishopIconDefaultDuotone,
    "light": ChessBishopIconLightDuotone,
    "regular": ChessBishopIconRegularDuotone,
    "thin": ChessBishopIconThinDuotone,
  },
  "sharp": {
    "light": ChessBishopIconLightSharp,
    "regular": ChessBishopIconRegularSharp,
    "solid": ChessBishopIconSolidSharp,
    "thin": ChessBishopIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChessBishopIconLightSharpDuotone,
    "regular": ChessBishopIconRegularSharpDuotone,
    "solid": ChessBishopIconSolidSharpDuotone,
    "thin": ChessBishopIconThinSharpDuotone,
  },
};

export const ChessBishopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
