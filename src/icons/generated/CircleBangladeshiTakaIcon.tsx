import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleBangladeshiTakaIconLight as CircleBangladeshiTakaIconLightClassic, CircleBangladeshiTakaIconRegular as CircleBangladeshiTakaIconRegularClassic, CircleBangladeshiTakaIconSolid as CircleBangladeshiTakaIconSolidClassic, CircleBangladeshiTakaIconThin as CircleBangladeshiTakaIconThinClassic } from "../static/classic/c.js";
import { CircleBangladeshiTakaIconDefault as CircleBangladeshiTakaIconDefaultDuotone, CircleBangladeshiTakaIconLight as CircleBangladeshiTakaIconLightDuotone, CircleBangladeshiTakaIconRegular as CircleBangladeshiTakaIconRegularDuotone, CircleBangladeshiTakaIconThin as CircleBangladeshiTakaIconThinDuotone } from "../static/duotone/c.js";
import { CircleBangladeshiTakaIconLight as CircleBangladeshiTakaIconLightSharp, CircleBangladeshiTakaIconRegular as CircleBangladeshiTakaIconRegularSharp, CircleBangladeshiTakaIconSolid as CircleBangladeshiTakaIconSolidSharp, CircleBangladeshiTakaIconThin as CircleBangladeshiTakaIconThinSharp } from "../static/sharp/c.js";
import { CircleBangladeshiTakaIconLight as CircleBangladeshiTakaIconLightSharpDuotone, CircleBangladeshiTakaIconRegular as CircleBangladeshiTakaIconRegularSharpDuotone, CircleBangladeshiTakaIconSolid as CircleBangladeshiTakaIconSolidSharpDuotone, CircleBangladeshiTakaIconThin as CircleBangladeshiTakaIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleBangladeshiTakaIconLightClassic,
    "regular": CircleBangladeshiTakaIconRegularClassic,
    "solid": CircleBangladeshiTakaIconSolidClassic,
    "thin": CircleBangladeshiTakaIconThinClassic,
  },
  "duotone": {
    "default": CircleBangladeshiTakaIconDefaultDuotone,
    "light": CircleBangladeshiTakaIconLightDuotone,
    "regular": CircleBangladeshiTakaIconRegularDuotone,
    "thin": CircleBangladeshiTakaIconThinDuotone,
  },
  "sharp": {
    "light": CircleBangladeshiTakaIconLightSharp,
    "regular": CircleBangladeshiTakaIconRegularSharp,
    "solid": CircleBangladeshiTakaIconSolidSharp,
    "thin": CircleBangladeshiTakaIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleBangladeshiTakaIconLightSharpDuotone,
    "regular": CircleBangladeshiTakaIconRegularSharpDuotone,
    "solid": CircleBangladeshiTakaIconSolidSharpDuotone,
    "thin": CircleBangladeshiTakaIconThinSharpDuotone,
  },
};

export const CircleBangladeshiTakaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
