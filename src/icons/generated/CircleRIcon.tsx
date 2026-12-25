import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleRIconLight as CircleRIconLightClassic, CircleRIconRegular as CircleRIconRegularClassic, CircleRIconSolid as CircleRIconSolidClassic, CircleRIconThin as CircleRIconThinClassic } from "../static/classic/c.js";
import { CircleRIconDefault as CircleRIconDefaultDuotone, CircleRIconLight as CircleRIconLightDuotone, CircleRIconRegular as CircleRIconRegularDuotone, CircleRIconThin as CircleRIconThinDuotone } from "../static/duotone/c.js";
import { CircleRIconLight as CircleRIconLightSharp, CircleRIconRegular as CircleRIconRegularSharp, CircleRIconSolid as CircleRIconSolidSharp, CircleRIconThin as CircleRIconThinSharp } from "../static/sharp/c.js";
import { CircleRIconLight as CircleRIconLightSharpDuotone, CircleRIconRegular as CircleRIconRegularSharpDuotone, CircleRIconSolid as CircleRIconSolidSharpDuotone, CircleRIconThin as CircleRIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleRIconLightClassic,
    "regular": CircleRIconRegularClassic,
    "solid": CircleRIconSolidClassic,
    "thin": CircleRIconThinClassic,
  },
  "duotone": {
    "default": CircleRIconDefaultDuotone,
    "light": CircleRIconLightDuotone,
    "regular": CircleRIconRegularDuotone,
    "thin": CircleRIconThinDuotone,
  },
  "sharp": {
    "light": CircleRIconLightSharp,
    "regular": CircleRIconRegularSharp,
    "solid": CircleRIconSolidSharp,
    "thin": CircleRIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleRIconLightSharpDuotone,
    "regular": CircleRIconRegularSharpDuotone,
    "solid": CircleRIconSolidSharpDuotone,
    "thin": CircleRIconThinSharpDuotone,
  },
};

export const CircleRIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
