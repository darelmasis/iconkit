import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleUserCircleCheckIconLight as CircleUserCircleCheckIconLightClassic, CircleUserCircleCheckIconRegular as CircleUserCircleCheckIconRegularClassic, CircleUserCircleCheckIconSolid as CircleUserCircleCheckIconSolidClassic, CircleUserCircleCheckIconThin as CircleUserCircleCheckIconThinClassic } from "../static/classic/c.js";
import { CircleUserCircleCheckIconDefault as CircleUserCircleCheckIconDefaultDuotone, CircleUserCircleCheckIconLight as CircleUserCircleCheckIconLightDuotone, CircleUserCircleCheckIconRegular as CircleUserCircleCheckIconRegularDuotone, CircleUserCircleCheckIconThin as CircleUserCircleCheckIconThinDuotone } from "../static/duotone/c.js";
import { CircleUserCircleCheckIconLight as CircleUserCircleCheckIconLightSharp, CircleUserCircleCheckIconRegular as CircleUserCircleCheckIconRegularSharp, CircleUserCircleCheckIconSolid as CircleUserCircleCheckIconSolidSharp, CircleUserCircleCheckIconThin as CircleUserCircleCheckIconThinSharp } from "../static/sharp/c.js";
import { CircleUserCircleCheckIconLight as CircleUserCircleCheckIconLightSharpDuotone, CircleUserCircleCheckIconRegular as CircleUserCircleCheckIconRegularSharpDuotone, CircleUserCircleCheckIconSolid as CircleUserCircleCheckIconSolidSharpDuotone, CircleUserCircleCheckIconThin as CircleUserCircleCheckIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleUserCircleCheckIconLightClassic,
    "regular": CircleUserCircleCheckIconRegularClassic,
    "solid": CircleUserCircleCheckIconSolidClassic,
    "thin": CircleUserCircleCheckIconThinClassic,
  },
  "duotone": {
    "default": CircleUserCircleCheckIconDefaultDuotone,
    "light": CircleUserCircleCheckIconLightDuotone,
    "regular": CircleUserCircleCheckIconRegularDuotone,
    "thin": CircleUserCircleCheckIconThinDuotone,
  },
  "sharp": {
    "light": CircleUserCircleCheckIconLightSharp,
    "regular": CircleUserCircleCheckIconRegularSharp,
    "solid": CircleUserCircleCheckIconSolidSharp,
    "thin": CircleUserCircleCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleUserCircleCheckIconLightSharpDuotone,
    "regular": CircleUserCircleCheckIconRegularSharpDuotone,
    "solid": CircleUserCircleCheckIconSolidSharpDuotone,
    "thin": CircleUserCircleCheckIconThinSharpDuotone,
  },
};

export const CircleUserCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
