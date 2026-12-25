import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleUserCircleUserIconLight as CircleUserCircleUserIconLightClassic, CircleUserCircleUserIconRegular as CircleUserCircleUserIconRegularClassic, CircleUserCircleUserIconSolid as CircleUserCircleUserIconSolidClassic, CircleUserCircleUserIconThin as CircleUserCircleUserIconThinClassic } from "../static/classic/c.js";
import { CircleUserCircleUserIconDefault as CircleUserCircleUserIconDefaultDuotone, CircleUserCircleUserIconLight as CircleUserCircleUserIconLightDuotone, CircleUserCircleUserIconRegular as CircleUserCircleUserIconRegularDuotone, CircleUserCircleUserIconThin as CircleUserCircleUserIconThinDuotone } from "../static/duotone/c.js";
import { CircleUserCircleUserIconLight as CircleUserCircleUserIconLightSharp, CircleUserCircleUserIconRegular as CircleUserCircleUserIconRegularSharp, CircleUserCircleUserIconSolid as CircleUserCircleUserIconSolidSharp, CircleUserCircleUserIconThin as CircleUserCircleUserIconThinSharp } from "../static/sharp/c.js";
import { CircleUserCircleUserIconLight as CircleUserCircleUserIconLightSharpDuotone, CircleUserCircleUserIconRegular as CircleUserCircleUserIconRegularSharpDuotone, CircleUserCircleUserIconSolid as CircleUserCircleUserIconSolidSharpDuotone, CircleUserCircleUserIconThin as CircleUserCircleUserIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleUserCircleUserIconLightClassic,
    "regular": CircleUserCircleUserIconRegularClassic,
    "solid": CircleUserCircleUserIconSolidClassic,
    "thin": CircleUserCircleUserIconThinClassic,
  },
  "duotone": {
    "default": CircleUserCircleUserIconDefaultDuotone,
    "light": CircleUserCircleUserIconLightDuotone,
    "regular": CircleUserCircleUserIconRegularDuotone,
    "thin": CircleUserCircleUserIconThinDuotone,
  },
  "sharp": {
    "light": CircleUserCircleUserIconLightSharp,
    "regular": CircleUserCircleUserIconRegularSharp,
    "solid": CircleUserCircleUserIconSolidSharp,
    "thin": CircleUserCircleUserIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleUserCircleUserIconLightSharpDuotone,
    "regular": CircleUserCircleUserIconRegularSharpDuotone,
    "solid": CircleUserCircleUserIconSolidSharpDuotone,
    "thin": CircleUserCircleUserIconThinSharpDuotone,
  },
};

export const CircleUserCircleUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
