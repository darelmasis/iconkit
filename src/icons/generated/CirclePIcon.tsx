import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CirclePIconLight as CirclePIconLightClassic, CirclePIconRegular as CirclePIconRegularClassic, CirclePIconSolid as CirclePIconSolidClassic, CirclePIconThin as CirclePIconThinClassic } from "../static/classic/c.js";
import { CirclePIconDefault as CirclePIconDefaultDuotone, CirclePIconLight as CirclePIconLightDuotone, CirclePIconRegular as CirclePIconRegularDuotone, CirclePIconThin as CirclePIconThinDuotone } from "../static/duotone/c.js";
import { CirclePIconLight as CirclePIconLightSharp, CirclePIconRegular as CirclePIconRegularSharp, CirclePIconSolid as CirclePIconSolidSharp, CirclePIconThin as CirclePIconThinSharp } from "../static/sharp/c.js";
import { CirclePIconLight as CirclePIconLightSharpDuotone, CirclePIconRegular as CirclePIconRegularSharpDuotone, CirclePIconSolid as CirclePIconSolidSharpDuotone, CirclePIconThin as CirclePIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CirclePIconLightClassic,
    "regular": CirclePIconRegularClassic,
    "solid": CirclePIconSolidClassic,
    "thin": CirclePIconThinClassic,
  },
  "duotone": {
    "default": CirclePIconDefaultDuotone,
    "light": CirclePIconLightDuotone,
    "regular": CirclePIconRegularDuotone,
    "thin": CirclePIconThinDuotone,
  },
  "sharp": {
    "light": CirclePIconLightSharp,
    "regular": CirclePIconRegularSharp,
    "solid": CirclePIconSolidSharp,
    "thin": CirclePIconThinSharp,
  },
  "sharp-duotone": {
    "light": CirclePIconLightSharpDuotone,
    "regular": CirclePIconRegularSharpDuotone,
    "solid": CirclePIconSolidSharpDuotone,
    "thin": CirclePIconThinSharpDuotone,
  },
};

export const CirclePIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
