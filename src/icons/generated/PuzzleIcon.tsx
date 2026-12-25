import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PuzzleIconLight as PuzzleIconLightClassic, PuzzleIconRegular as PuzzleIconRegularClassic, PuzzleIconSolid as PuzzleIconSolidClassic, PuzzleIconThin as PuzzleIconThinClassic } from "../static/classic/p.js";
import { PuzzleIconDefault as PuzzleIconDefaultDuotone, PuzzleIconLight as PuzzleIconLightDuotone, PuzzleIconRegular as PuzzleIconRegularDuotone, PuzzleIconThin as PuzzleIconThinDuotone } from "../static/duotone/p.js";
import { PuzzleIconLight as PuzzleIconLightSharp, PuzzleIconRegular as PuzzleIconRegularSharp, PuzzleIconSolid as PuzzleIconSolidSharp, PuzzleIconThin as PuzzleIconThinSharp } from "../static/sharp/p.js";
import { PuzzleIconLight as PuzzleIconLightSharpDuotone, PuzzleIconRegular as PuzzleIconRegularSharpDuotone, PuzzleIconSolid as PuzzleIconSolidSharpDuotone, PuzzleIconThin as PuzzleIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PuzzleIconLightClassic,
    "regular": PuzzleIconRegularClassic,
    "solid": PuzzleIconSolidClassic,
    "thin": PuzzleIconThinClassic,
  },
  "duotone": {
    "default": PuzzleIconDefaultDuotone,
    "light": PuzzleIconLightDuotone,
    "regular": PuzzleIconRegularDuotone,
    "thin": PuzzleIconThinDuotone,
  },
  "sharp": {
    "light": PuzzleIconLightSharp,
    "regular": PuzzleIconRegularSharp,
    "solid": PuzzleIconSolidSharp,
    "thin": PuzzleIconThinSharp,
  },
  "sharp-duotone": {
    "light": PuzzleIconLightSharpDuotone,
    "regular": PuzzleIconRegularSharpDuotone,
    "solid": PuzzleIconSolidSharpDuotone,
    "thin": PuzzleIconThinSharpDuotone,
  },
};

export const PuzzleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
