import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChessPawnAltIconLight as ChessPawnAltIconLightClassic, ChessPawnAltIconRegular as ChessPawnAltIconRegularClassic, ChessPawnAltIconSolid as ChessPawnAltIconSolidClassic, ChessPawnAltIconThin as ChessPawnAltIconThinClassic } from "../static/classic/c.js";
import { ChessPawnAltIconDefault as ChessPawnAltIconDefaultDuotone, ChessPawnAltIconLight as ChessPawnAltIconLightDuotone, ChessPawnAltIconRegular as ChessPawnAltIconRegularDuotone, ChessPawnAltIconThin as ChessPawnAltIconThinDuotone } from "../static/duotone/c.js";
import { ChessPawnAltIconLight as ChessPawnAltIconLightSharp, ChessPawnAltIconRegular as ChessPawnAltIconRegularSharp, ChessPawnAltIconSolid as ChessPawnAltIconSolidSharp, ChessPawnAltIconThin as ChessPawnAltIconThinSharp } from "../static/sharp/c.js";
import { ChessPawnAltIconLight as ChessPawnAltIconLightSharpDuotone, ChessPawnAltIconRegular as ChessPawnAltIconRegularSharpDuotone, ChessPawnAltIconSolid as ChessPawnAltIconSolidSharpDuotone, ChessPawnAltIconThin as ChessPawnAltIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChessPawnAltIconLightClassic,
    "regular": ChessPawnAltIconRegularClassic,
    "solid": ChessPawnAltIconSolidClassic,
    "thin": ChessPawnAltIconThinClassic,
  },
  "duotone": {
    "default": ChessPawnAltIconDefaultDuotone,
    "light": ChessPawnAltIconLightDuotone,
    "regular": ChessPawnAltIconRegularDuotone,
    "thin": ChessPawnAltIconThinDuotone,
  },
  "sharp": {
    "light": ChessPawnAltIconLightSharp,
    "regular": ChessPawnAltIconRegularSharp,
    "solid": ChessPawnAltIconSolidSharp,
    "thin": ChessPawnAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChessPawnAltIconLightSharpDuotone,
    "regular": ChessPawnAltIconRegularSharpDuotone,
    "solid": ChessPawnAltIconSolidSharpDuotone,
    "thin": ChessPawnAltIconThinSharpDuotone,
  },
};

export const ChessPawnAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
