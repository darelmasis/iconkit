import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LevelDownAltIconLight as LevelDownAltIconLightClassic, LevelDownAltIconRegular as LevelDownAltIconRegularClassic, LevelDownAltIconSolid as LevelDownAltIconSolidClassic, LevelDownAltIconThin as LevelDownAltIconThinClassic } from "../static/classic/l.js";
import { LevelDownAltIconDefault as LevelDownAltIconDefaultDuotone, LevelDownAltIconLight as LevelDownAltIconLightDuotone, LevelDownAltIconRegular as LevelDownAltIconRegularDuotone, LevelDownAltIconThin as LevelDownAltIconThinDuotone } from "../static/duotone/l.js";
import { LevelDownAltIconLight as LevelDownAltIconLightSharp, LevelDownAltIconRegular as LevelDownAltIconRegularSharp, LevelDownAltIconSolid as LevelDownAltIconSolidSharp, LevelDownAltIconThin as LevelDownAltIconThinSharp } from "../static/sharp/l.js";
import { LevelDownAltIconLight as LevelDownAltIconLightSharpDuotone, LevelDownAltIconRegular as LevelDownAltIconRegularSharpDuotone, LevelDownAltIconSolid as LevelDownAltIconSolidSharpDuotone, LevelDownAltIconThin as LevelDownAltIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LevelDownAltIconLightClassic,
    "regular": LevelDownAltIconRegularClassic,
    "solid": LevelDownAltIconSolidClassic,
    "thin": LevelDownAltIconThinClassic,
  },
  "duotone": {
    "default": LevelDownAltIconDefaultDuotone,
    "light": LevelDownAltIconLightDuotone,
    "regular": LevelDownAltIconRegularDuotone,
    "thin": LevelDownAltIconThinDuotone,
  },
  "sharp": {
    "light": LevelDownAltIconLightSharp,
    "regular": LevelDownAltIconRegularSharp,
    "solid": LevelDownAltIconSolidSharp,
    "thin": LevelDownAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": LevelDownAltIconLightSharpDuotone,
    "regular": LevelDownAltIconRegularSharpDuotone,
    "solid": LevelDownAltIconSolidSharpDuotone,
    "thin": LevelDownAltIconThinSharpDuotone,
  },
};

export const LevelDownAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
