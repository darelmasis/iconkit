import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleVideoIconLight as CircleVideoIconLightClassic, CircleVideoIconRegular as CircleVideoIconRegularClassic, CircleVideoIconSolid as CircleVideoIconSolidClassic, CircleVideoIconThin as CircleVideoIconThinClassic } from "../static/classic/c.js";
import { CircleVideoIconDefault as CircleVideoIconDefaultDuotone, CircleVideoIconLight as CircleVideoIconLightDuotone, CircleVideoIconRegular as CircleVideoIconRegularDuotone, CircleVideoIconThin as CircleVideoIconThinDuotone } from "../static/duotone/c.js";
import { CircleVideoIconLight as CircleVideoIconLightSharp, CircleVideoIconRegular as CircleVideoIconRegularSharp, CircleVideoIconSolid as CircleVideoIconSolidSharp, CircleVideoIconThin as CircleVideoIconThinSharp } from "../static/sharp/c.js";
import { CircleVideoIconLight as CircleVideoIconLightSharpDuotone, CircleVideoIconRegular as CircleVideoIconRegularSharpDuotone, CircleVideoIconSolid as CircleVideoIconSolidSharpDuotone, CircleVideoIconThin as CircleVideoIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleVideoIconLightClassic,
    "regular": CircleVideoIconRegularClassic,
    "solid": CircleVideoIconSolidClassic,
    "thin": CircleVideoIconThinClassic,
  },
  "duotone": {
    "default": CircleVideoIconDefaultDuotone,
    "light": CircleVideoIconLightDuotone,
    "regular": CircleVideoIconRegularDuotone,
    "thin": CircleVideoIconThinDuotone,
  },
  "sharp": {
    "light": CircleVideoIconLightSharp,
    "regular": CircleVideoIconRegularSharp,
    "solid": CircleVideoIconSolidSharp,
    "thin": CircleVideoIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleVideoIconLightSharpDuotone,
    "regular": CircleVideoIconRegularSharpDuotone,
    "solid": CircleVideoIconSolidSharpDuotone,
    "thin": CircleVideoIconThinSharpDuotone,
  },
};

export const CircleVideoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
