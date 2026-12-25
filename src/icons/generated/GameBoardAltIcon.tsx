import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GameBoardAltIconLight as GameBoardAltIconLightClassic, GameBoardAltIconRegular as GameBoardAltIconRegularClassic, GameBoardAltIconSolid as GameBoardAltIconSolidClassic, GameBoardAltIconThin as GameBoardAltIconThinClassic } from "../static/classic/g.js";
import { GameBoardAltIconDefault as GameBoardAltIconDefaultDuotone, GameBoardAltIconLight as GameBoardAltIconLightDuotone, GameBoardAltIconRegular as GameBoardAltIconRegularDuotone, GameBoardAltIconThin as GameBoardAltIconThinDuotone } from "../static/duotone/g.js";
import { GameBoardAltIconLight as GameBoardAltIconLightSharp, GameBoardAltIconRegular as GameBoardAltIconRegularSharp, GameBoardAltIconSolid as GameBoardAltIconSolidSharp, GameBoardAltIconThin as GameBoardAltIconThinSharp } from "../static/sharp/g.js";
import { GameBoardAltIconLight as GameBoardAltIconLightSharpDuotone, GameBoardAltIconRegular as GameBoardAltIconRegularSharpDuotone, GameBoardAltIconSolid as GameBoardAltIconSolidSharpDuotone, GameBoardAltIconThin as GameBoardAltIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GameBoardAltIconLightClassic,
    "regular": GameBoardAltIconRegularClassic,
    "solid": GameBoardAltIconSolidClassic,
    "thin": GameBoardAltIconThinClassic,
  },
  "duotone": {
    "default": GameBoardAltIconDefaultDuotone,
    "light": GameBoardAltIconLightDuotone,
    "regular": GameBoardAltIconRegularDuotone,
    "thin": GameBoardAltIconThinDuotone,
  },
  "sharp": {
    "light": GameBoardAltIconLightSharp,
    "regular": GameBoardAltIconRegularSharp,
    "solid": GameBoardAltIconSolidSharp,
    "thin": GameBoardAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": GameBoardAltIconLightSharpDuotone,
    "regular": GameBoardAltIconRegularSharpDuotone,
    "solid": GameBoardAltIconSolidSharpDuotone,
    "thin": GameBoardAltIconThinSharpDuotone,
  },
};

export const GameBoardAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
