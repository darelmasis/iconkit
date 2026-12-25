import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChessClockIconLight as ChessClockIconLightClassic, ChessClockIconRegular as ChessClockIconRegularClassic, ChessClockIconSolid as ChessClockIconSolidClassic, ChessClockIconThin as ChessClockIconThinClassic } from "../static/classic/c.js";
import { ChessClockIconDefault as ChessClockIconDefaultDuotone, ChessClockIconLight as ChessClockIconLightDuotone, ChessClockIconRegular as ChessClockIconRegularDuotone, ChessClockIconThin as ChessClockIconThinDuotone } from "../static/duotone/c.js";
import { ChessClockIconLight as ChessClockIconLightSharp, ChessClockIconRegular as ChessClockIconRegularSharp, ChessClockIconSolid as ChessClockIconSolidSharp, ChessClockIconThin as ChessClockIconThinSharp } from "../static/sharp/c.js";
import { ChessClockIconLight as ChessClockIconLightSharpDuotone, ChessClockIconRegular as ChessClockIconRegularSharpDuotone, ChessClockIconSolid as ChessClockIconSolidSharpDuotone, ChessClockIconThin as ChessClockIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChessClockIconLightClassic,
    "regular": ChessClockIconRegularClassic,
    "solid": ChessClockIconSolidClassic,
    "thin": ChessClockIconThinClassic,
  },
  "duotone": {
    "default": ChessClockIconDefaultDuotone,
    "light": ChessClockIconLightDuotone,
    "regular": ChessClockIconRegularDuotone,
    "thin": ChessClockIconThinDuotone,
  },
  "sharp": {
    "light": ChessClockIconLightSharp,
    "regular": ChessClockIconRegularSharp,
    "solid": ChessClockIconSolidSharp,
    "thin": ChessClockIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChessClockIconLightSharpDuotone,
    "regular": ChessClockIconRegularSharpDuotone,
    "solid": ChessClockIconSolidSharpDuotone,
    "thin": ChessClockIconThinSharpDuotone,
  },
};

export const ChessClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
