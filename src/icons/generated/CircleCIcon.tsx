import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleCIconLight as CircleCIconLightClassic, CircleCIconRegular as CircleCIconRegularClassic, CircleCIconSolid as CircleCIconSolidClassic, CircleCIconThin as CircleCIconThinClassic } from "../static/classic/c.js";
import { CircleCIconDefault as CircleCIconDefaultDuotone, CircleCIconLight as CircleCIconLightDuotone, CircleCIconRegular as CircleCIconRegularDuotone, CircleCIconThin as CircleCIconThinDuotone } from "../static/duotone/c.js";
import { CircleCIconLight as CircleCIconLightSharp, CircleCIconRegular as CircleCIconRegularSharp, CircleCIconSolid as CircleCIconSolidSharp, CircleCIconThin as CircleCIconThinSharp } from "../static/sharp/c.js";
import { CircleCIconLight as CircleCIconLightSharpDuotone, CircleCIconRegular as CircleCIconRegularSharpDuotone, CircleCIconSolid as CircleCIconSolidSharpDuotone, CircleCIconThin as CircleCIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleCIconLightClassic,
    "regular": CircleCIconRegularClassic,
    "solid": CircleCIconSolidClassic,
    "thin": CircleCIconThinClassic,
  },
  "duotone": {
    "default": CircleCIconDefaultDuotone,
    "light": CircleCIconLightDuotone,
    "regular": CircleCIconRegularDuotone,
    "thin": CircleCIconThinDuotone,
  },
  "sharp": {
    "light": CircleCIconLightSharp,
    "regular": CircleCIconRegularSharp,
    "solid": CircleCIconSolidSharp,
    "thin": CircleCIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleCIconLightSharpDuotone,
    "regular": CircleCIconRegularSharpDuotone,
    "solid": CircleCIconSolidSharpDuotone,
    "thin": CircleCIconThinSharpDuotone,
  },
};

export const CircleCIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
