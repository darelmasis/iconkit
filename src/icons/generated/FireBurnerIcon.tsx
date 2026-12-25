import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FireBurnerIconLight as FireBurnerIconLightClassic, FireBurnerIconRegular as FireBurnerIconRegularClassic, FireBurnerIconSolid as FireBurnerIconSolidClassic, FireBurnerIconThin as FireBurnerIconThinClassic } from "../static/classic/f.js";
import { FireBurnerIconDefault as FireBurnerIconDefaultDuotone, FireBurnerIconLight as FireBurnerIconLightDuotone, FireBurnerIconRegular as FireBurnerIconRegularDuotone, FireBurnerIconThin as FireBurnerIconThinDuotone } from "../static/duotone/f.js";
import { FireBurnerIconLight as FireBurnerIconLightSharp, FireBurnerIconRegular as FireBurnerIconRegularSharp, FireBurnerIconSolid as FireBurnerIconSolidSharp, FireBurnerIconThin as FireBurnerIconThinSharp } from "../static/sharp/f.js";
import { FireBurnerIconLight as FireBurnerIconLightSharpDuotone, FireBurnerIconRegular as FireBurnerIconRegularSharpDuotone, FireBurnerIconSolid as FireBurnerIconSolidSharpDuotone, FireBurnerIconThin as FireBurnerIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FireBurnerIconLightClassic,
    "regular": FireBurnerIconRegularClassic,
    "solid": FireBurnerIconSolidClassic,
    "thin": FireBurnerIconThinClassic,
  },
  "duotone": {
    "default": FireBurnerIconDefaultDuotone,
    "light": FireBurnerIconLightDuotone,
    "regular": FireBurnerIconRegularDuotone,
    "thin": FireBurnerIconThinDuotone,
  },
  "sharp": {
    "light": FireBurnerIconLightSharp,
    "regular": FireBurnerIconRegularSharp,
    "solid": FireBurnerIconSolidSharp,
    "thin": FireBurnerIconThinSharp,
  },
  "sharp-duotone": {
    "light": FireBurnerIconLightSharpDuotone,
    "regular": FireBurnerIconRegularSharpDuotone,
    "solid": FireBurnerIconSolidSharpDuotone,
    "thin": FireBurnerIconThinSharpDuotone,
  },
};

export const FireBurnerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
