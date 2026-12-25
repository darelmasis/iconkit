import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChessClockAltIconLight as ChessClockAltIconLightClassic, ChessClockAltIconRegular as ChessClockAltIconRegularClassic, ChessClockAltIconSolid as ChessClockAltIconSolidClassic, ChessClockAltIconThin as ChessClockAltIconThinClassic } from "../static/classic/c.js";
import { ChessClockAltIconDefault as ChessClockAltIconDefaultDuotone, ChessClockAltIconLight as ChessClockAltIconLightDuotone, ChessClockAltIconRegular as ChessClockAltIconRegularDuotone, ChessClockAltIconThin as ChessClockAltIconThinDuotone } from "../static/duotone/c.js";
import { ChessClockAltIconLight as ChessClockAltIconLightSharp, ChessClockAltIconRegular as ChessClockAltIconRegularSharp, ChessClockAltIconSolid as ChessClockAltIconSolidSharp, ChessClockAltIconThin as ChessClockAltIconThinSharp } from "../static/sharp/c.js";
import { ChessClockAltIconLight as ChessClockAltIconLightSharpDuotone, ChessClockAltIconRegular as ChessClockAltIconRegularSharpDuotone, ChessClockAltIconSolid as ChessClockAltIconSolidSharpDuotone, ChessClockAltIconThin as ChessClockAltIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChessClockAltIconLightClassic,
    "regular": ChessClockAltIconRegularClassic,
    "solid": ChessClockAltIconSolidClassic,
    "thin": ChessClockAltIconThinClassic,
  },
  "duotone": {
    "default": ChessClockAltIconDefaultDuotone,
    "light": ChessClockAltIconLightDuotone,
    "regular": ChessClockAltIconRegularDuotone,
    "thin": ChessClockAltIconThinDuotone,
  },
  "sharp": {
    "light": ChessClockAltIconLightSharp,
    "regular": ChessClockAltIconRegularSharp,
    "solid": ChessClockAltIconSolidSharp,
    "thin": ChessClockAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChessClockAltIconLightSharpDuotone,
    "regular": ChessClockAltIconRegularSharpDuotone,
    "solid": ChessClockAltIconSolidSharpDuotone,
    "thin": ChessClockAltIconThinSharpDuotone,
  },
};

export const ChessClockAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
