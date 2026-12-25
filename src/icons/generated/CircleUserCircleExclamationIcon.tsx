import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleUserCircleExclamationIconLight as CircleUserCircleExclamationIconLightClassic, CircleUserCircleExclamationIconRegular as CircleUserCircleExclamationIconRegularClassic, CircleUserCircleExclamationIconSolid as CircleUserCircleExclamationIconSolidClassic, CircleUserCircleExclamationIconThin as CircleUserCircleExclamationIconThinClassic } from "../static/classic/c.js";
import { CircleUserCircleExclamationIconDefault as CircleUserCircleExclamationIconDefaultDuotone, CircleUserCircleExclamationIconLight as CircleUserCircleExclamationIconLightDuotone, CircleUserCircleExclamationIconRegular as CircleUserCircleExclamationIconRegularDuotone, CircleUserCircleExclamationIconThin as CircleUserCircleExclamationIconThinDuotone } from "../static/duotone/c.js";
import { CircleUserCircleExclamationIconLight as CircleUserCircleExclamationIconLightSharp, CircleUserCircleExclamationIconRegular as CircleUserCircleExclamationIconRegularSharp, CircleUserCircleExclamationIconSolid as CircleUserCircleExclamationIconSolidSharp, CircleUserCircleExclamationIconThin as CircleUserCircleExclamationIconThinSharp } from "../static/sharp/c.js";
import { CircleUserCircleExclamationIconLight as CircleUserCircleExclamationIconLightSharpDuotone, CircleUserCircleExclamationIconRegular as CircleUserCircleExclamationIconRegularSharpDuotone, CircleUserCircleExclamationIconSolid as CircleUserCircleExclamationIconSolidSharpDuotone, CircleUserCircleExclamationIconThin as CircleUserCircleExclamationIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleUserCircleExclamationIconLightClassic,
    "regular": CircleUserCircleExclamationIconRegularClassic,
    "solid": CircleUserCircleExclamationIconSolidClassic,
    "thin": CircleUserCircleExclamationIconThinClassic,
  },
  "duotone": {
    "default": CircleUserCircleExclamationIconDefaultDuotone,
    "light": CircleUserCircleExclamationIconLightDuotone,
    "regular": CircleUserCircleExclamationIconRegularDuotone,
    "thin": CircleUserCircleExclamationIconThinDuotone,
  },
  "sharp": {
    "light": CircleUserCircleExclamationIconLightSharp,
    "regular": CircleUserCircleExclamationIconRegularSharp,
    "solid": CircleUserCircleExclamationIconSolidSharp,
    "thin": CircleUserCircleExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleUserCircleExclamationIconLightSharpDuotone,
    "regular": CircleUserCircleExclamationIconRegularSharpDuotone,
    "solid": CircleUserCircleExclamationIconSolidSharpDuotone,
    "thin": CircleUserCircleExclamationIconThinSharpDuotone,
  },
};

export const CircleUserCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
