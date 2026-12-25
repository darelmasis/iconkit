import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SunDustIconLight as SunDustIconLightClassic, SunDustIconRegular as SunDustIconRegularClassic, SunDustIconSolid as SunDustIconSolidClassic, SunDustIconThin as SunDustIconThinClassic } from "../static/classic/s.js";
import { SunDustIconDefault as SunDustIconDefaultDuotone, SunDustIconLight as SunDustIconLightDuotone, SunDustIconRegular as SunDustIconRegularDuotone, SunDustIconThin as SunDustIconThinDuotone } from "../static/duotone/s.js";
import { SunDustIconLight as SunDustIconLightSharp, SunDustIconRegular as SunDustIconRegularSharp, SunDustIconSolid as SunDustIconSolidSharp, SunDustIconThin as SunDustIconThinSharp } from "../static/sharp/s.js";
import { SunDustIconLight as SunDustIconLightSharpDuotone, SunDustIconRegular as SunDustIconRegularSharpDuotone, SunDustIconSolid as SunDustIconSolidSharpDuotone, SunDustIconThin as SunDustIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SunDustIconLightClassic,
    "regular": SunDustIconRegularClassic,
    "solid": SunDustIconSolidClassic,
    "thin": SunDustIconThinClassic,
  },
  "duotone": {
    "default": SunDustIconDefaultDuotone,
    "light": SunDustIconLightDuotone,
    "regular": SunDustIconRegularDuotone,
    "thin": SunDustIconThinDuotone,
  },
  "sharp": {
    "light": SunDustIconLightSharp,
    "regular": SunDustIconRegularSharp,
    "solid": SunDustIconSolidSharp,
    "thin": SunDustIconThinSharp,
  },
  "sharp-duotone": {
    "light": SunDustIconLightSharpDuotone,
    "regular": SunDustIconRegularSharpDuotone,
    "solid": SunDustIconSolidSharpDuotone,
    "thin": SunDustIconThinSharpDuotone,
  },
};

export const SunDustIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
