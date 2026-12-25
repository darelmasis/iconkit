import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PuzzlePieceAltIconLight as PuzzlePieceAltIconLightClassic, PuzzlePieceAltIconRegular as PuzzlePieceAltIconRegularClassic, PuzzlePieceAltIconSolid as PuzzlePieceAltIconSolidClassic, PuzzlePieceAltIconThin as PuzzlePieceAltIconThinClassic } from "../static/classic/p.js";
import { PuzzlePieceAltIconLight as PuzzlePieceAltIconLightDuotone, PuzzlePieceAltIconRegular as PuzzlePieceAltIconRegularDuotone, PuzzlePieceAltIconThin as PuzzlePieceAltIconThinDuotone } from "../static/duotone/p.js";
import { PuzzlePieceAltIconLight as PuzzlePieceAltIconLightSharp, PuzzlePieceAltIconRegular as PuzzlePieceAltIconRegularSharp, PuzzlePieceAltIconSolid as PuzzlePieceAltIconSolidSharp, PuzzlePieceAltIconThin as PuzzlePieceAltIconThinSharp } from "../static/sharp/p.js";
import { PuzzlePieceAltIconLight as PuzzlePieceAltIconLightSharpDuotone, PuzzlePieceAltIconRegular as PuzzlePieceAltIconRegularSharpDuotone, PuzzlePieceAltIconThin as PuzzlePieceAltIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PuzzlePieceAltIconLightClassic,
    "regular": PuzzlePieceAltIconRegularClassic,
    "solid": PuzzlePieceAltIconSolidClassic,
    "thin": PuzzlePieceAltIconThinClassic,
  },
  "duotone": {
    "light": PuzzlePieceAltIconLightDuotone,
    "regular": PuzzlePieceAltIconRegularDuotone,
    "thin": PuzzlePieceAltIconThinDuotone,
  },
  "sharp": {
    "light": PuzzlePieceAltIconLightSharp,
    "regular": PuzzlePieceAltIconRegularSharp,
    "solid": PuzzlePieceAltIconSolidSharp,
    "thin": PuzzlePieceAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": PuzzlePieceAltIconLightSharpDuotone,
    "regular": PuzzlePieceAltIconRegularSharpDuotone,
    "thin": PuzzlePieceAltIconThinSharpDuotone,
  },
};

export const PuzzlePieceAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
