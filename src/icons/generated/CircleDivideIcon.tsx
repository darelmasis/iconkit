import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleDivideIconLight as CircleDivideIconLightClassic, CircleDivideIconRegular as CircleDivideIconRegularClassic, CircleDivideIconSolid as CircleDivideIconSolidClassic, CircleDivideIconThin as CircleDivideIconThinClassic } from "../static/classic/c.js";
import { CircleDivideIconDefault as CircleDivideIconDefaultDuotone, CircleDivideIconLight as CircleDivideIconLightDuotone, CircleDivideIconRegular as CircleDivideIconRegularDuotone, CircleDivideIconThin as CircleDivideIconThinDuotone } from "../static/duotone/c.js";
import { CircleDivideIconLight as CircleDivideIconLightSharp, CircleDivideIconRegular as CircleDivideIconRegularSharp, CircleDivideIconSolid as CircleDivideIconSolidSharp, CircleDivideIconThin as CircleDivideIconThinSharp } from "../static/sharp/c.js";
import { CircleDivideIconLight as CircleDivideIconLightSharpDuotone, CircleDivideIconRegular as CircleDivideIconRegularSharpDuotone, CircleDivideIconSolid as CircleDivideIconSolidSharpDuotone, CircleDivideIconThin as CircleDivideIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleDivideIconLightClassic,
    "regular": CircleDivideIconRegularClassic,
    "solid": CircleDivideIconSolidClassic,
    "thin": CircleDivideIconThinClassic,
  },
  "duotone": {
    "default": CircleDivideIconDefaultDuotone,
    "light": CircleDivideIconLightDuotone,
    "regular": CircleDivideIconRegularDuotone,
    "thin": CircleDivideIconThinDuotone,
  },
  "sharp": {
    "light": CircleDivideIconLightSharp,
    "regular": CircleDivideIconRegularSharp,
    "solid": CircleDivideIconSolidSharp,
    "thin": CircleDivideIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleDivideIconLightSharpDuotone,
    "regular": CircleDivideIconRegularSharpDuotone,
    "solid": CircleDivideIconSolidSharpDuotone,
    "thin": CircleDivideIconThinSharpDuotone,
  },
};

export const CircleDivideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
