import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleBoltIconLight as CircleBoltIconLightClassic, CircleBoltIconRegular as CircleBoltIconRegularClassic, CircleBoltIconSolid as CircleBoltIconSolidClassic, CircleBoltIconThin as CircleBoltIconThinClassic } from "../static/classic/c.js";
import { CircleBoltIconDefault as CircleBoltIconDefaultDuotone, CircleBoltIconLight as CircleBoltIconLightDuotone, CircleBoltIconRegular as CircleBoltIconRegularDuotone, CircleBoltIconThin as CircleBoltIconThinDuotone } from "../static/duotone/c.js";
import { CircleBoltIconLight as CircleBoltIconLightSharp, CircleBoltIconRegular as CircleBoltIconRegularSharp, CircleBoltIconSolid as CircleBoltIconSolidSharp, CircleBoltIconThin as CircleBoltIconThinSharp } from "../static/sharp/c.js";
import { CircleBoltIconLight as CircleBoltIconLightSharpDuotone, CircleBoltIconRegular as CircleBoltIconRegularSharpDuotone, CircleBoltIconSolid as CircleBoltIconSolidSharpDuotone, CircleBoltIconThin as CircleBoltIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleBoltIconLightClassic,
    "regular": CircleBoltIconRegularClassic,
    "solid": CircleBoltIconSolidClassic,
    "thin": CircleBoltIconThinClassic,
  },
  "duotone": {
    "default": CircleBoltIconDefaultDuotone,
    "light": CircleBoltIconLightDuotone,
    "regular": CircleBoltIconRegularDuotone,
    "thin": CircleBoltIconThinDuotone,
  },
  "sharp": {
    "light": CircleBoltIconLightSharp,
    "regular": CircleBoltIconRegularSharp,
    "solid": CircleBoltIconSolidSharp,
    "thin": CircleBoltIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleBoltIconLightSharpDuotone,
    "regular": CircleBoltIconRegularSharpDuotone,
    "solid": CircleBoltIconSolidSharpDuotone,
    "thin": CircleBoltIconThinSharpDuotone,
  },
};

export const CircleBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
