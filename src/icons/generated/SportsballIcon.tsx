import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SportsballIconLight as SportsballIconLightClassic, SportsballIconRegular as SportsballIconRegularClassic, SportsballIconSolid as SportsballIconSolidClassic, SportsballIconThin as SportsballIconThinClassic } from "../static/classic/s.js";
import { SportsballIconDefault as SportsballIconDefaultDuotone, SportsballIconLight as SportsballIconLightDuotone, SportsballIconRegular as SportsballIconRegularDuotone, SportsballIconThin as SportsballIconThinDuotone } from "../static/duotone/s.js";
import { SportsballIconLight as SportsballIconLightSharp, SportsballIconRegular as SportsballIconRegularSharp, SportsballIconSolid as SportsballIconSolidSharp, SportsballIconThin as SportsballIconThinSharp } from "../static/sharp/s.js";
import { SportsballIconLight as SportsballIconLightSharpDuotone, SportsballIconRegular as SportsballIconRegularSharpDuotone, SportsballIconSolid as SportsballIconSolidSharpDuotone, SportsballIconThin as SportsballIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SportsballIconLightClassic,
    "regular": SportsballIconRegularClassic,
    "solid": SportsballIconSolidClassic,
    "thin": SportsballIconThinClassic,
  },
  "duotone": {
    "default": SportsballIconDefaultDuotone,
    "light": SportsballIconLightDuotone,
    "regular": SportsballIconRegularDuotone,
    "thin": SportsballIconThinDuotone,
  },
  "sharp": {
    "light": SportsballIconLightSharp,
    "regular": SportsballIconRegularSharp,
    "solid": SportsballIconSolidSharp,
    "thin": SportsballIconThinSharp,
  },
  "sharp-duotone": {
    "light": SportsballIconLightSharpDuotone,
    "regular": SportsballIconRegularSharpDuotone,
    "solid": SportsballIconSolidSharpDuotone,
    "thin": SportsballIconThinSharpDuotone,
  },
};

export const SportsballIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
