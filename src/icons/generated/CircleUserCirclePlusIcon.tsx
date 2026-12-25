import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleUserCirclePlusIconLight as CircleUserCirclePlusIconLightClassic, CircleUserCirclePlusIconRegular as CircleUserCirclePlusIconRegularClassic, CircleUserCirclePlusIconSolid as CircleUserCirclePlusIconSolidClassic, CircleUserCirclePlusIconThin as CircleUserCirclePlusIconThinClassic } from "../static/classic/c.js";
import { CircleUserCirclePlusIconDefault as CircleUserCirclePlusIconDefaultDuotone, CircleUserCirclePlusIconLight as CircleUserCirclePlusIconLightDuotone, CircleUserCirclePlusIconRegular as CircleUserCirclePlusIconRegularDuotone, CircleUserCirclePlusIconThin as CircleUserCirclePlusIconThinDuotone } from "../static/duotone/c.js";
import { CircleUserCirclePlusIconLight as CircleUserCirclePlusIconLightSharp, CircleUserCirclePlusIconRegular as CircleUserCirclePlusIconRegularSharp, CircleUserCirclePlusIconSolid as CircleUserCirclePlusIconSolidSharp, CircleUserCirclePlusIconThin as CircleUserCirclePlusIconThinSharp } from "../static/sharp/c.js";
import { CircleUserCirclePlusIconLight as CircleUserCirclePlusIconLightSharpDuotone, CircleUserCirclePlusIconRegular as CircleUserCirclePlusIconRegularSharpDuotone, CircleUserCirclePlusIconSolid as CircleUserCirclePlusIconSolidSharpDuotone, CircleUserCirclePlusIconThin as CircleUserCirclePlusIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleUserCirclePlusIconLightClassic,
    "regular": CircleUserCirclePlusIconRegularClassic,
    "solid": CircleUserCirclePlusIconSolidClassic,
    "thin": CircleUserCirclePlusIconThinClassic,
  },
  "duotone": {
    "default": CircleUserCirclePlusIconDefaultDuotone,
    "light": CircleUserCirclePlusIconLightDuotone,
    "regular": CircleUserCirclePlusIconRegularDuotone,
    "thin": CircleUserCirclePlusIconThinDuotone,
  },
  "sharp": {
    "light": CircleUserCirclePlusIconLightSharp,
    "regular": CircleUserCirclePlusIconRegularSharp,
    "solid": CircleUserCirclePlusIconSolidSharp,
    "thin": CircleUserCirclePlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleUserCirclePlusIconLightSharpDuotone,
    "regular": CircleUserCirclePlusIconRegularSharpDuotone,
    "solid": CircleUserCirclePlusIconSolidSharpDuotone,
    "thin": CircleUserCirclePlusIconThinSharpDuotone,
  },
};

export const CircleUserCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
