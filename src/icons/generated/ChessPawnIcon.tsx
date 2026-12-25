import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChessPawnIconLight as ChessPawnIconLightClassic, ChessPawnIconRegular as ChessPawnIconRegularClassic, ChessPawnIconSolid as ChessPawnIconSolidClassic, ChessPawnIconThin as ChessPawnIconThinClassic } from "../static/classic/c.js";
import { ChessPawnIconDefault as ChessPawnIconDefaultDuotone, ChessPawnIconLight as ChessPawnIconLightDuotone, ChessPawnIconRegular as ChessPawnIconRegularDuotone, ChessPawnIconThin as ChessPawnIconThinDuotone } from "../static/duotone/c.js";
import { ChessPawnIconLight as ChessPawnIconLightSharp, ChessPawnIconRegular as ChessPawnIconRegularSharp, ChessPawnIconSolid as ChessPawnIconSolidSharp, ChessPawnIconThin as ChessPawnIconThinSharp } from "../static/sharp/c.js";
import { ChessPawnIconLight as ChessPawnIconLightSharpDuotone, ChessPawnIconRegular as ChessPawnIconRegularSharpDuotone, ChessPawnIconSolid as ChessPawnIconSolidSharpDuotone, ChessPawnIconThin as ChessPawnIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChessPawnIconLightClassic,
    "regular": ChessPawnIconRegularClassic,
    "solid": ChessPawnIconSolidClassic,
    "thin": ChessPawnIconThinClassic,
  },
  "duotone": {
    "default": ChessPawnIconDefaultDuotone,
    "light": ChessPawnIconLightDuotone,
    "regular": ChessPawnIconRegularDuotone,
    "thin": ChessPawnIconThinDuotone,
  },
  "sharp": {
    "light": ChessPawnIconLightSharp,
    "regular": ChessPawnIconRegularSharp,
    "solid": ChessPawnIconSolidSharp,
    "thin": ChessPawnIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChessPawnIconLightSharpDuotone,
    "regular": ChessPawnIconRegularSharpDuotone,
    "solid": ChessPawnIconSolidSharpDuotone,
    "thin": ChessPawnIconThinSharpDuotone,
  },
};

export const ChessPawnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
