import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleHouseIconLight as CircleHouseIconLightClassic, CircleHouseIconRegular as CircleHouseIconRegularClassic, CircleHouseIconSolid as CircleHouseIconSolidClassic, CircleHouseIconThin as CircleHouseIconThinClassic } from "../static/classic/c.js";
import { CircleHouseIconDefault as CircleHouseIconDefaultDuotone, CircleHouseIconLight as CircleHouseIconLightDuotone, CircleHouseIconRegular as CircleHouseIconRegularDuotone, CircleHouseIconThin as CircleHouseIconThinDuotone } from "../static/duotone/c.js";
import { CircleHouseIconLight as CircleHouseIconLightSharp, CircleHouseIconRegular as CircleHouseIconRegularSharp, CircleHouseIconSolid as CircleHouseIconSolidSharp, CircleHouseIconThin as CircleHouseIconThinSharp } from "../static/sharp/c.js";
import { CircleHouseIconLight as CircleHouseIconLightSharpDuotone, CircleHouseIconRegular as CircleHouseIconRegularSharpDuotone, CircleHouseIconSolid as CircleHouseIconSolidSharpDuotone, CircleHouseIconThin as CircleHouseIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleHouseIconLightClassic,
    "regular": CircleHouseIconRegularClassic,
    "solid": CircleHouseIconSolidClassic,
    "thin": CircleHouseIconThinClassic,
  },
  "duotone": {
    "default": CircleHouseIconDefaultDuotone,
    "light": CircleHouseIconLightDuotone,
    "regular": CircleHouseIconRegularDuotone,
    "thin": CircleHouseIconThinDuotone,
  },
  "sharp": {
    "light": CircleHouseIconLightSharp,
    "regular": CircleHouseIconRegularSharp,
    "solid": CircleHouseIconSolidSharp,
    "thin": CircleHouseIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleHouseIconLightSharpDuotone,
    "regular": CircleHouseIconRegularSharpDuotone,
    "solid": CircleHouseIconSolidSharpDuotone,
    "thin": CircleHouseIconThinSharpDuotone,
  },
};

export const CircleHouseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
