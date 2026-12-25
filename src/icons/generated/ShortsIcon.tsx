import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShortsIconLight as ShortsIconLightClassic, ShortsIconRegular as ShortsIconRegularClassic, ShortsIconSolid as ShortsIconSolidClassic, ShortsIconThin as ShortsIconThinClassic } from "../static/classic/s.js";
import { ShortsIconDefault as ShortsIconDefaultDuotone, ShortsIconLight as ShortsIconLightDuotone, ShortsIconRegular as ShortsIconRegularDuotone, ShortsIconThin as ShortsIconThinDuotone } from "../static/duotone/s.js";
import { ShortsIconLight as ShortsIconLightSharp, ShortsIconRegular as ShortsIconRegularSharp, ShortsIconSolid as ShortsIconSolidSharp, ShortsIconThin as ShortsIconThinSharp } from "../static/sharp/s.js";
import { ShortsIconLight as ShortsIconLightSharpDuotone, ShortsIconRegular as ShortsIconRegularSharpDuotone, ShortsIconSolid as ShortsIconSolidSharpDuotone, ShortsIconThin as ShortsIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShortsIconLightClassic,
    "regular": ShortsIconRegularClassic,
    "solid": ShortsIconSolidClassic,
    "thin": ShortsIconThinClassic,
  },
  "duotone": {
    "default": ShortsIconDefaultDuotone,
    "light": ShortsIconLightDuotone,
    "regular": ShortsIconRegularDuotone,
    "thin": ShortsIconThinDuotone,
  },
  "sharp": {
    "light": ShortsIconLightSharp,
    "regular": ShortsIconRegularSharp,
    "solid": ShortsIconSolidSharp,
    "thin": ShortsIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShortsIconLightSharpDuotone,
    "regular": ShortsIconRegularSharpDuotone,
    "solid": ShortsIconSolidSharpDuotone,
    "thin": ShortsIconThinSharpDuotone,
  },
};

export const ShortsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
