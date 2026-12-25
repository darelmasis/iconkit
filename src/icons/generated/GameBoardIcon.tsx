import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GameBoardIconLight as GameBoardIconLightClassic, GameBoardIconRegular as GameBoardIconRegularClassic, GameBoardIconSolid as GameBoardIconSolidClassic, GameBoardIconThin as GameBoardIconThinClassic } from "../static/classic/g.js";
import { GameBoardIconDefault as GameBoardIconDefaultDuotone, GameBoardIconLight as GameBoardIconLightDuotone, GameBoardIconRegular as GameBoardIconRegularDuotone, GameBoardIconThin as GameBoardIconThinDuotone } from "../static/duotone/g.js";
import { GameBoardIconLight as GameBoardIconLightSharp, GameBoardIconRegular as GameBoardIconRegularSharp, GameBoardIconSolid as GameBoardIconSolidSharp, GameBoardIconThin as GameBoardIconThinSharp } from "../static/sharp/g.js";
import { GameBoardIconLight as GameBoardIconLightSharpDuotone, GameBoardIconRegular as GameBoardIconRegularSharpDuotone, GameBoardIconSolid as GameBoardIconSolidSharpDuotone, GameBoardIconThin as GameBoardIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GameBoardIconLightClassic,
    "regular": GameBoardIconRegularClassic,
    "solid": GameBoardIconSolidClassic,
    "thin": GameBoardIconThinClassic,
  },
  "duotone": {
    "default": GameBoardIconDefaultDuotone,
    "light": GameBoardIconLightDuotone,
    "regular": GameBoardIconRegularDuotone,
    "thin": GameBoardIconThinDuotone,
  },
  "sharp": {
    "light": GameBoardIconLightSharp,
    "regular": GameBoardIconRegularSharp,
    "solid": GameBoardIconSolidSharp,
    "thin": GameBoardIconThinSharp,
  },
  "sharp-duotone": {
    "light": GameBoardIconLightSharpDuotone,
    "regular": GameBoardIconRegularSharpDuotone,
    "solid": GameBoardIconSolidSharpDuotone,
    "thin": GameBoardIconThinSharpDuotone,
  },
};

export const GameBoardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
