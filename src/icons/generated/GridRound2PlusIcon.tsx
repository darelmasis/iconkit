import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GridRound2PlusIconLight as GridRound2PlusIconLightClassic, GridRound2PlusIconRegular as GridRound2PlusIconRegularClassic, GridRound2PlusIconSolid as GridRound2PlusIconSolidClassic, GridRound2PlusIconThin as GridRound2PlusIconThinClassic } from "../static/classic/g.js";
import { GridRound2PlusIconDefault as GridRound2PlusIconDefaultDuotone, GridRound2PlusIconLight as GridRound2PlusIconLightDuotone, GridRound2PlusIconRegular as GridRound2PlusIconRegularDuotone, GridRound2PlusIconThin as GridRound2PlusIconThinDuotone } from "../static/duotone/g.js";
import { GridRound2PlusIconLight as GridRound2PlusIconLightSharp, GridRound2PlusIconRegular as GridRound2PlusIconRegularSharp, GridRound2PlusIconSolid as GridRound2PlusIconSolidSharp, GridRound2PlusIconThin as GridRound2PlusIconThinSharp } from "../static/sharp/g.js";
import { GridRound2PlusIconLight as GridRound2PlusIconLightSharpDuotone, GridRound2PlusIconRegular as GridRound2PlusIconRegularSharpDuotone, GridRound2PlusIconSolid as GridRound2PlusIconSolidSharpDuotone, GridRound2PlusIconThin as GridRound2PlusIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GridRound2PlusIconLightClassic,
    "regular": GridRound2PlusIconRegularClassic,
    "solid": GridRound2PlusIconSolidClassic,
    "thin": GridRound2PlusIconThinClassic,
  },
  "duotone": {
    "default": GridRound2PlusIconDefaultDuotone,
    "light": GridRound2PlusIconLightDuotone,
    "regular": GridRound2PlusIconRegularDuotone,
    "thin": GridRound2PlusIconThinDuotone,
  },
  "sharp": {
    "light": GridRound2PlusIconLightSharp,
    "regular": GridRound2PlusIconRegularSharp,
    "solid": GridRound2PlusIconSolidSharp,
    "thin": GridRound2PlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": GridRound2PlusIconLightSharpDuotone,
    "regular": GridRound2PlusIconRegularSharpDuotone,
    "solid": GridRound2PlusIconSolidSharpDuotone,
    "thin": GridRound2PlusIconThinSharpDuotone,
  },
};

export const GridRound2PlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
