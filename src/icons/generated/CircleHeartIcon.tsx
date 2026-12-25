import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleHeartIconLight as CircleHeartIconLightClassic, CircleHeartIconRegular as CircleHeartIconRegularClassic, CircleHeartIconSolid as CircleHeartIconSolidClassic, CircleHeartIconThin as CircleHeartIconThinClassic } from "../static/classic/c.js";
import { CircleHeartIconDefault as CircleHeartIconDefaultDuotone, CircleHeartIconLight as CircleHeartIconLightDuotone, CircleHeartIconRegular as CircleHeartIconRegularDuotone, CircleHeartIconThin as CircleHeartIconThinDuotone } from "../static/duotone/c.js";
import { CircleHeartIconLight as CircleHeartIconLightSharp, CircleHeartIconRegular as CircleHeartIconRegularSharp, CircleHeartIconSolid as CircleHeartIconSolidSharp, CircleHeartIconThin as CircleHeartIconThinSharp } from "../static/sharp/c.js";
import { CircleHeartIconLight as CircleHeartIconLightSharpDuotone, CircleHeartIconRegular as CircleHeartIconRegularSharpDuotone, CircleHeartIconSolid as CircleHeartIconSolidSharpDuotone, CircleHeartIconThin as CircleHeartIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleHeartIconLightClassic,
    "regular": CircleHeartIconRegularClassic,
    "solid": CircleHeartIconSolidClassic,
    "thin": CircleHeartIconThinClassic,
  },
  "duotone": {
    "default": CircleHeartIconDefaultDuotone,
    "light": CircleHeartIconLightDuotone,
    "regular": CircleHeartIconRegularDuotone,
    "thin": CircleHeartIconThinDuotone,
  },
  "sharp": {
    "light": CircleHeartIconLightSharp,
    "regular": CircleHeartIconRegularSharp,
    "solid": CircleHeartIconSolidSharp,
    "thin": CircleHeartIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleHeartIconLightSharpDuotone,
    "regular": CircleHeartIconRegularSharpDuotone,
    "solid": CircleHeartIconSolidSharpDuotone,
    "thin": CircleHeartIconThinSharpDuotone,
  },
};

export const CircleHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
