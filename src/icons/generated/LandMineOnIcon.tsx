import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LandMineOnIconLight as LandMineOnIconLightClassic, LandMineOnIconRegular as LandMineOnIconRegularClassic, LandMineOnIconSolid as LandMineOnIconSolidClassic, LandMineOnIconThin as LandMineOnIconThinClassic } from "../static/classic/l.js";
import { LandMineOnIconDefault as LandMineOnIconDefaultDuotone, LandMineOnIconLight as LandMineOnIconLightDuotone, LandMineOnIconRegular as LandMineOnIconRegularDuotone, LandMineOnIconThin as LandMineOnIconThinDuotone } from "../static/duotone/l.js";
import { LandMineOnIconLight as LandMineOnIconLightSharp, LandMineOnIconRegular as LandMineOnIconRegularSharp, LandMineOnIconSolid as LandMineOnIconSolidSharp, LandMineOnIconThin as LandMineOnIconThinSharp } from "../static/sharp/l.js";
import { LandMineOnIconLight as LandMineOnIconLightSharpDuotone, LandMineOnIconRegular as LandMineOnIconRegularSharpDuotone, LandMineOnIconSolid as LandMineOnIconSolidSharpDuotone, LandMineOnIconThin as LandMineOnIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LandMineOnIconLightClassic,
    "regular": LandMineOnIconRegularClassic,
    "solid": LandMineOnIconSolidClassic,
    "thin": LandMineOnIconThinClassic,
  },
  "duotone": {
    "default": LandMineOnIconDefaultDuotone,
    "light": LandMineOnIconLightDuotone,
    "regular": LandMineOnIconRegularDuotone,
    "thin": LandMineOnIconThinDuotone,
  },
  "sharp": {
    "light": LandMineOnIconLightSharp,
    "regular": LandMineOnIconRegularSharp,
    "solid": LandMineOnIconSolidSharp,
    "thin": LandMineOnIconThinSharp,
  },
  "sharp-duotone": {
    "light": LandMineOnIconLightSharpDuotone,
    "regular": LandMineOnIconRegularSharpDuotone,
    "solid": LandMineOnIconSolidSharpDuotone,
    "thin": LandMineOnIconThinSharpDuotone,
  },
};

export const LandMineOnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
