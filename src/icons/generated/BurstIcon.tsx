import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BurstIconLight as BurstIconLightClassic, BurstIconRegular as BurstIconRegularClassic, BurstIconSolid as BurstIconSolidClassic, BurstIconThin as BurstIconThinClassic } from "../static/classic/b.js";
import { BurstIconDefault as BurstIconDefaultDuotone, BurstIconLight as BurstIconLightDuotone, BurstIconRegular as BurstIconRegularDuotone, BurstIconThin as BurstIconThinDuotone } from "../static/duotone/b.js";
import { BurstIconRegular as BurstIconRegularPixel } from "../static/pixel/b.js";
import { BurstIconLight as BurstIconLightSharp, BurstIconRegular as BurstIconRegularSharp, BurstIconSolid as BurstIconSolidSharp, BurstIconThin as BurstIconThinSharp } from "../static/sharp/b.js";
import { BurstIconLight as BurstIconLightSharpDuotone, BurstIconRegular as BurstIconRegularSharpDuotone, BurstIconSolid as BurstIconSolidSharpDuotone, BurstIconThin as BurstIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BurstIconLightClassic,
    "regular": BurstIconRegularClassic,
    "solid": BurstIconSolidClassic,
    "thin": BurstIconThinClassic,
  },
  "duotone": {
    "default": BurstIconDefaultDuotone,
    "light": BurstIconLightDuotone,
    "regular": BurstIconRegularDuotone,
    "thin": BurstIconThinDuotone,
  },
  "pixel": {
    "regular": BurstIconRegularPixel,
  },
  "sharp": {
    "light": BurstIconLightSharp,
    "regular": BurstIconRegularSharp,
    "solid": BurstIconSolidSharp,
    "thin": BurstIconThinSharp,
  },
  "sharp-duotone": {
    "light": BurstIconLightSharpDuotone,
    "regular": BurstIconRegularSharpDuotone,
    "solid": BurstIconSolidSharpDuotone,
    "thin": BurstIconThinSharpDuotone,
  },
};

export const BurstIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
