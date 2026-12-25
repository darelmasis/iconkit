import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CirclePauseIconLight as CirclePauseIconLightClassic, CirclePauseIconRegular as CirclePauseIconRegularClassic, CirclePauseIconSolid as CirclePauseIconSolidClassic, CirclePauseIconThin as CirclePauseIconThinClassic } from "../static/classic/c.js";
import { CirclePauseIconDefault as CirclePauseIconDefaultDuotone, CirclePauseIconLight as CirclePauseIconLightDuotone, CirclePauseIconRegular as CirclePauseIconRegularDuotone, CirclePauseIconThin as CirclePauseIconThinDuotone } from "../static/duotone/c.js";
import { CirclePauseIconLight as CirclePauseIconLightSharp, CirclePauseIconRegular as CirclePauseIconRegularSharp, CirclePauseIconSolid as CirclePauseIconSolidSharp, CirclePauseIconThin as CirclePauseIconThinSharp } from "../static/sharp/c.js";
import { CirclePauseIconLight as CirclePauseIconLightSharpDuotone, CirclePauseIconRegular as CirclePauseIconRegularSharpDuotone, CirclePauseIconSolid as CirclePauseIconSolidSharpDuotone, CirclePauseIconThin as CirclePauseIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CirclePauseIconLightClassic,
    "regular": CirclePauseIconRegularClassic,
    "solid": CirclePauseIconSolidClassic,
    "thin": CirclePauseIconThinClassic,
  },
  "duotone": {
    "default": CirclePauseIconDefaultDuotone,
    "light": CirclePauseIconLightDuotone,
    "regular": CirclePauseIconRegularDuotone,
    "thin": CirclePauseIconThinDuotone,
  },
  "sharp": {
    "light": CirclePauseIconLightSharp,
    "regular": CirclePauseIconRegularSharp,
    "solid": CirclePauseIconSolidSharp,
    "thin": CirclePauseIconThinSharp,
  },
  "sharp-duotone": {
    "light": CirclePauseIconLightSharpDuotone,
    "regular": CirclePauseIconRegularSharpDuotone,
    "solid": CirclePauseIconSolidSharpDuotone,
    "thin": CirclePauseIconThinSharpDuotone,
  },
};

export const CirclePauseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
