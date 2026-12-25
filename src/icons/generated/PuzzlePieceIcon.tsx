import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PuzzlePieceIconLight as PuzzlePieceIconLightClassic, PuzzlePieceIconRegular as PuzzlePieceIconRegularClassic, PuzzlePieceIconSolid as PuzzlePieceIconSolidClassic, PuzzlePieceIconThin as PuzzlePieceIconThinClassic } from "../static/classic/p.js";
import { PuzzlePieceIconLight as PuzzlePieceIconLightDuotone, PuzzlePieceIconRegular as PuzzlePieceIconRegularDuotone, PuzzlePieceIconThin as PuzzlePieceIconThinDuotone } from "../static/duotone/p.js";
import { PuzzlePieceIconLight as PuzzlePieceIconLightSharp, PuzzlePieceIconRegular as PuzzlePieceIconRegularSharp, PuzzlePieceIconSolid as PuzzlePieceIconSolidSharp, PuzzlePieceIconThin as PuzzlePieceIconThinSharp } from "../static/sharp/p.js";
import { PuzzlePieceIconLight as PuzzlePieceIconLightSharpDuotone, PuzzlePieceIconRegular as PuzzlePieceIconRegularSharpDuotone, PuzzlePieceIconThin as PuzzlePieceIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PuzzlePieceIconLightClassic,
    "regular": PuzzlePieceIconRegularClassic,
    "solid": PuzzlePieceIconSolidClassic,
    "thin": PuzzlePieceIconThinClassic,
  },
  "duotone": {
    "light": PuzzlePieceIconLightDuotone,
    "regular": PuzzlePieceIconRegularDuotone,
    "thin": PuzzlePieceIconThinDuotone,
  },
  "sharp": {
    "light": PuzzlePieceIconLightSharp,
    "regular": PuzzlePieceIconRegularSharp,
    "solid": PuzzlePieceIconSolidSharp,
    "thin": PuzzlePieceIconThinSharp,
  },
  "sharp-duotone": {
    "light": PuzzlePieceIconLightSharpDuotone,
    "regular": PuzzlePieceIconRegularSharpDuotone,
    "thin": PuzzlePieceIconThinSharpDuotone,
  },
};

export const PuzzlePieceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
