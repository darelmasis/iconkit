import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BurstNewIconLight as BurstNewIconLightClassic, BurstNewIconRegular as BurstNewIconRegularClassic, BurstNewIconSolid as BurstNewIconSolidClassic, BurstNewIconThin as BurstNewIconThinClassic } from "../static/classic/b.js";
import { BurstNewIconDefault as BurstNewIconDefaultDuotone, BurstNewIconLight as BurstNewIconLightDuotone, BurstNewIconRegular as BurstNewIconRegularDuotone, BurstNewIconThin as BurstNewIconThinDuotone } from "../static/duotone/b.js";
import { BurstNewIconLight as BurstNewIconLightSharp, BurstNewIconRegular as BurstNewIconRegularSharp, BurstNewIconSolid as BurstNewIconSolidSharp, BurstNewIconThin as BurstNewIconThinSharp } from "../static/sharp/b.js";
import { BurstNewIconLight as BurstNewIconLightSharpDuotone, BurstNewIconRegular as BurstNewIconRegularSharpDuotone, BurstNewIconSolid as BurstNewIconSolidSharpDuotone, BurstNewIconThin as BurstNewIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BurstNewIconLightClassic,
    "regular": BurstNewIconRegularClassic,
    "solid": BurstNewIconSolidClassic,
    "thin": BurstNewIconThinClassic,
  },
  "duotone": {
    "default": BurstNewIconDefaultDuotone,
    "light": BurstNewIconLightDuotone,
    "regular": BurstNewIconRegularDuotone,
    "thin": BurstNewIconThinDuotone,
  },
  "sharp": {
    "light": BurstNewIconLightSharp,
    "regular": BurstNewIconRegularSharp,
    "solid": BurstNewIconSolidSharp,
    "thin": BurstNewIconThinSharp,
  },
  "sharp-duotone": {
    "light": BurstNewIconLightSharpDuotone,
    "regular": BurstNewIconRegularSharpDuotone,
    "solid": BurstNewIconSolidSharpDuotone,
    "thin": BurstNewIconThinSharpDuotone,
  },
};

export const BurstNewIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
