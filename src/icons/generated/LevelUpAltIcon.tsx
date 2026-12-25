import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LevelUpAltIconLight as LevelUpAltIconLightClassic, LevelUpAltIconRegular as LevelUpAltIconRegularClassic, LevelUpAltIconSolid as LevelUpAltIconSolidClassic, LevelUpAltIconThin as LevelUpAltIconThinClassic } from "../static/classic/l.js";
import { LevelUpAltIconDefault as LevelUpAltIconDefaultDuotone, LevelUpAltIconLight as LevelUpAltIconLightDuotone, LevelUpAltIconRegular as LevelUpAltIconRegularDuotone, LevelUpAltIconThin as LevelUpAltIconThinDuotone } from "../static/duotone/l.js";
import { LevelUpAltIconLight as LevelUpAltIconLightSharp, LevelUpAltIconRegular as LevelUpAltIconRegularSharp, LevelUpAltIconSolid as LevelUpAltIconSolidSharp, LevelUpAltIconThin as LevelUpAltIconThinSharp } from "../static/sharp/l.js";
import { LevelUpAltIconLight as LevelUpAltIconLightSharpDuotone, LevelUpAltIconRegular as LevelUpAltIconRegularSharpDuotone, LevelUpAltIconSolid as LevelUpAltIconSolidSharpDuotone, LevelUpAltIconThin as LevelUpAltIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LevelUpAltIconLightClassic,
    "regular": LevelUpAltIconRegularClassic,
    "solid": LevelUpAltIconSolidClassic,
    "thin": LevelUpAltIconThinClassic,
  },
  "duotone": {
    "default": LevelUpAltIconDefaultDuotone,
    "light": LevelUpAltIconLightDuotone,
    "regular": LevelUpAltIconRegularDuotone,
    "thin": LevelUpAltIconThinDuotone,
  },
  "sharp": {
    "light": LevelUpAltIconLightSharp,
    "regular": LevelUpAltIconRegularSharp,
    "solid": LevelUpAltIconSolidSharp,
    "thin": LevelUpAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": LevelUpAltIconLightSharpDuotone,
    "regular": LevelUpAltIconRegularSharpDuotone,
    "solid": LevelUpAltIconSolidSharpDuotone,
    "thin": LevelUpAltIconThinSharpDuotone,
  },
};

export const LevelUpAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
