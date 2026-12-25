import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleUserCircleXmarkIconLight as CircleUserCircleXmarkIconLightClassic, CircleUserCircleXmarkIconRegular as CircleUserCircleXmarkIconRegularClassic, CircleUserCircleXmarkIconSolid as CircleUserCircleXmarkIconSolidClassic, CircleUserCircleXmarkIconThin as CircleUserCircleXmarkIconThinClassic } from "../static/classic/c.js";
import { CircleUserCircleXmarkIconDefault as CircleUserCircleXmarkIconDefaultDuotone, CircleUserCircleXmarkIconLight as CircleUserCircleXmarkIconLightDuotone, CircleUserCircleXmarkIconRegular as CircleUserCircleXmarkIconRegularDuotone, CircleUserCircleXmarkIconThin as CircleUserCircleXmarkIconThinDuotone } from "../static/duotone/c.js";
import { CircleUserCircleXmarkIconLight as CircleUserCircleXmarkIconLightSharp, CircleUserCircleXmarkIconRegular as CircleUserCircleXmarkIconRegularSharp, CircleUserCircleXmarkIconSolid as CircleUserCircleXmarkIconSolidSharp, CircleUserCircleXmarkIconThin as CircleUserCircleXmarkIconThinSharp } from "../static/sharp/c.js";
import { CircleUserCircleXmarkIconLight as CircleUserCircleXmarkIconLightSharpDuotone, CircleUserCircleXmarkIconRegular as CircleUserCircleXmarkIconRegularSharpDuotone, CircleUserCircleXmarkIconSolid as CircleUserCircleXmarkIconSolidSharpDuotone, CircleUserCircleXmarkIconThin as CircleUserCircleXmarkIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleUserCircleXmarkIconLightClassic,
    "regular": CircleUserCircleXmarkIconRegularClassic,
    "solid": CircleUserCircleXmarkIconSolidClassic,
    "thin": CircleUserCircleXmarkIconThinClassic,
  },
  "duotone": {
    "default": CircleUserCircleXmarkIconDefaultDuotone,
    "light": CircleUserCircleXmarkIconLightDuotone,
    "regular": CircleUserCircleXmarkIconRegularDuotone,
    "thin": CircleUserCircleXmarkIconThinDuotone,
  },
  "sharp": {
    "light": CircleUserCircleXmarkIconLightSharp,
    "regular": CircleUserCircleXmarkIconRegularSharp,
    "solid": CircleUserCircleXmarkIconSolidSharp,
    "thin": CircleUserCircleXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleUserCircleXmarkIconLightSharpDuotone,
    "regular": CircleUserCircleXmarkIconRegularSharpDuotone,
    "solid": CircleUserCircleXmarkIconSolidSharpDuotone,
    "thin": CircleUserCircleXmarkIconThinSharpDuotone,
  },
};

export const CircleUserCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
