import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleBIconLight as CircleBIconLightClassic, CircleBIconRegular as CircleBIconRegularClassic, CircleBIconSolid as CircleBIconSolidClassic, CircleBIconThin as CircleBIconThinClassic } from "../static/classic/c.js";
import { CircleBIconDefault as CircleBIconDefaultDuotone, CircleBIconLight as CircleBIconLightDuotone, CircleBIconRegular as CircleBIconRegularDuotone, CircleBIconThin as CircleBIconThinDuotone } from "../static/duotone/c.js";
import { CircleBIconLight as CircleBIconLightSharp, CircleBIconRegular as CircleBIconRegularSharp, CircleBIconSolid as CircleBIconSolidSharp, CircleBIconThin as CircleBIconThinSharp } from "../static/sharp/c.js";
import { CircleBIconLight as CircleBIconLightSharpDuotone, CircleBIconRegular as CircleBIconRegularSharpDuotone, CircleBIconSolid as CircleBIconSolidSharpDuotone, CircleBIconThin as CircleBIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleBIconLightClassic,
    "regular": CircleBIconRegularClassic,
    "solid": CircleBIconSolidClassic,
    "thin": CircleBIconThinClassic,
  },
  "duotone": {
    "default": CircleBIconDefaultDuotone,
    "light": CircleBIconLightDuotone,
    "regular": CircleBIconRegularDuotone,
    "thin": CircleBIconThinDuotone,
  },
  "sharp": {
    "light": CircleBIconLightSharp,
    "regular": CircleBIconRegularSharp,
    "solid": CircleBIconSolidSharp,
    "thin": CircleBIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleBIconLightSharpDuotone,
    "regular": CircleBIconRegularSharpDuotone,
    "solid": CircleBIconSolidSharpDuotone,
    "thin": CircleBIconThinSharpDuotone,
  },
};

export const CircleBIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
