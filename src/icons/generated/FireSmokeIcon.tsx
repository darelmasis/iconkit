import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FireSmokeIconLight as FireSmokeIconLightClassic, FireSmokeIconRegular as FireSmokeIconRegularClassic, FireSmokeIconSolid as FireSmokeIconSolidClassic, FireSmokeIconThin as FireSmokeIconThinClassic } from "../static/classic/f.js";
import { FireSmokeIconDefault as FireSmokeIconDefaultDuotone, FireSmokeIconLight as FireSmokeIconLightDuotone, FireSmokeIconRegular as FireSmokeIconRegularDuotone, FireSmokeIconThin as FireSmokeIconThinDuotone } from "../static/duotone/f.js";
import { FireSmokeIconLight as FireSmokeIconLightSharp, FireSmokeIconRegular as FireSmokeIconRegularSharp, FireSmokeIconSolid as FireSmokeIconSolidSharp, FireSmokeIconThin as FireSmokeIconThinSharp } from "../static/sharp/f.js";
import { FireSmokeIconLight as FireSmokeIconLightSharpDuotone, FireSmokeIconRegular as FireSmokeIconRegularSharpDuotone, FireSmokeIconSolid as FireSmokeIconSolidSharpDuotone, FireSmokeIconThin as FireSmokeIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FireSmokeIconLightClassic,
    "regular": FireSmokeIconRegularClassic,
    "solid": FireSmokeIconSolidClassic,
    "thin": FireSmokeIconThinClassic,
  },
  "duotone": {
    "default": FireSmokeIconDefaultDuotone,
    "light": FireSmokeIconLightDuotone,
    "regular": FireSmokeIconRegularDuotone,
    "thin": FireSmokeIconThinDuotone,
  },
  "sharp": {
    "light": FireSmokeIconLightSharp,
    "regular": FireSmokeIconRegularSharp,
    "solid": FireSmokeIconSolidSharp,
    "thin": FireSmokeIconThinSharp,
  },
  "sharp-duotone": {
    "light": FireSmokeIconLightSharpDuotone,
    "regular": FireSmokeIconRegularSharpDuotone,
    "solid": FireSmokeIconSolidSharpDuotone,
    "thin": FireSmokeIconThinSharpDuotone,
  },
};

export const FireSmokeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
