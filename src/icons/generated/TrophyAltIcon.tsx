import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrophyAltIconLight as TrophyAltIconLightClassic, TrophyAltIconRegular as TrophyAltIconRegularClassic, TrophyAltIconSolid as TrophyAltIconSolidClassic, TrophyAltIconThin as TrophyAltIconThinClassic } from "../static/classic/t.js";
import { TrophyAltIconDefault as TrophyAltIconDefaultDuotone, TrophyAltIconLight as TrophyAltIconLightDuotone, TrophyAltIconRegular as TrophyAltIconRegularDuotone, TrophyAltIconThin as TrophyAltIconThinDuotone } from "../static/duotone/t.js";
import { TrophyAltIconLight as TrophyAltIconLightSharp, TrophyAltIconRegular as TrophyAltIconRegularSharp, TrophyAltIconSolid as TrophyAltIconSolidSharp, TrophyAltIconThin as TrophyAltIconThinSharp } from "../static/sharp/t.js";
import { TrophyAltIconLight as TrophyAltIconLightSharpDuotone, TrophyAltIconRegular as TrophyAltIconRegularSharpDuotone, TrophyAltIconSolid as TrophyAltIconSolidSharpDuotone, TrophyAltIconThin as TrophyAltIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrophyAltIconLightClassic,
    "regular": TrophyAltIconRegularClassic,
    "solid": TrophyAltIconSolidClassic,
    "thin": TrophyAltIconThinClassic,
  },
  "duotone": {
    "default": TrophyAltIconDefaultDuotone,
    "light": TrophyAltIconLightDuotone,
    "regular": TrophyAltIconRegularDuotone,
    "thin": TrophyAltIconThinDuotone,
  },
  "sharp": {
    "light": TrophyAltIconLightSharp,
    "regular": TrophyAltIconRegularSharp,
    "solid": TrophyAltIconSolidSharp,
    "thin": TrophyAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrophyAltIconLightSharpDuotone,
    "regular": TrophyAltIconRegularSharpDuotone,
    "solid": TrophyAltIconSolidSharpDuotone,
    "thin": TrophyAltIconThinSharpDuotone,
  },
};

export const TrophyAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
