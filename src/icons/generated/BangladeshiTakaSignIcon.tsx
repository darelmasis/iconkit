import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BangladeshiTakaSignIconLight as BangladeshiTakaSignIconLightClassic, BangladeshiTakaSignIconRegular as BangladeshiTakaSignIconRegularClassic, BangladeshiTakaSignIconSolid as BangladeshiTakaSignIconSolidClassic, BangladeshiTakaSignIconThin as BangladeshiTakaSignIconThinClassic } from "../static/classic/b.js";
import { BangladeshiTakaSignIconDefault as BangladeshiTakaSignIconDefaultDuotone, BangladeshiTakaSignIconLight as BangladeshiTakaSignIconLightDuotone, BangladeshiTakaSignIconRegular as BangladeshiTakaSignIconRegularDuotone, BangladeshiTakaSignIconThin as BangladeshiTakaSignIconThinDuotone } from "../static/duotone/b.js";
import { BangladeshiTakaSignIconLight as BangladeshiTakaSignIconLightSharp, BangladeshiTakaSignIconRegular as BangladeshiTakaSignIconRegularSharp, BangladeshiTakaSignIconSolid as BangladeshiTakaSignIconSolidSharp, BangladeshiTakaSignIconThin as BangladeshiTakaSignIconThinSharp } from "../static/sharp/b.js";
import { BangladeshiTakaSignIconLight as BangladeshiTakaSignIconLightSharpDuotone, BangladeshiTakaSignIconRegular as BangladeshiTakaSignIconRegularSharpDuotone, BangladeshiTakaSignIconSolid as BangladeshiTakaSignIconSolidSharpDuotone, BangladeshiTakaSignIconThin as BangladeshiTakaSignIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BangladeshiTakaSignIconLightClassic,
    "regular": BangladeshiTakaSignIconRegularClassic,
    "solid": BangladeshiTakaSignIconSolidClassic,
    "thin": BangladeshiTakaSignIconThinClassic,
  },
  "duotone": {
    "default": BangladeshiTakaSignIconDefaultDuotone,
    "light": BangladeshiTakaSignIconLightDuotone,
    "regular": BangladeshiTakaSignIconRegularDuotone,
    "thin": BangladeshiTakaSignIconThinDuotone,
  },
  "sharp": {
    "light": BangladeshiTakaSignIconLightSharp,
    "regular": BangladeshiTakaSignIconRegularSharp,
    "solid": BangladeshiTakaSignIconSolidSharp,
    "thin": BangladeshiTakaSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": BangladeshiTakaSignIconLightSharpDuotone,
    "regular": BangladeshiTakaSignIconRegularSharpDuotone,
    "solid": BangladeshiTakaSignIconSolidSharpDuotone,
    "thin": BangladeshiTakaSignIconThinSharpDuotone,
  },
};

export const BangladeshiTakaSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
