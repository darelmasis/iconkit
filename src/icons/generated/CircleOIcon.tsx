import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleOIconLight as CircleOIconLightClassic, CircleOIconRegular as CircleOIconRegularClassic, CircleOIconSolid as CircleOIconSolidClassic, CircleOIconThin as CircleOIconThinClassic } from "../static/classic/c.js";
import { CircleOIconDefault as CircleOIconDefaultDuotone, CircleOIconLight as CircleOIconLightDuotone, CircleOIconRegular as CircleOIconRegularDuotone, CircleOIconThin as CircleOIconThinDuotone } from "../static/duotone/c.js";
import { CircleOIconLight as CircleOIconLightSharp, CircleOIconRegular as CircleOIconRegularSharp, CircleOIconSolid as CircleOIconSolidSharp, CircleOIconThin as CircleOIconThinSharp } from "../static/sharp/c.js";
import { CircleOIconLight as CircleOIconLightSharpDuotone, CircleOIconRegular as CircleOIconRegularSharpDuotone, CircleOIconSolid as CircleOIconSolidSharpDuotone, CircleOIconThin as CircleOIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleOIconLightClassic,
    "regular": CircleOIconRegularClassic,
    "solid": CircleOIconSolidClassic,
    "thin": CircleOIconThinClassic,
  },
  "duotone": {
    "default": CircleOIconDefaultDuotone,
    "light": CircleOIconLightDuotone,
    "regular": CircleOIconRegularDuotone,
    "thin": CircleOIconThinDuotone,
  },
  "sharp": {
    "light": CircleOIconLightSharp,
    "regular": CircleOIconRegularSharp,
    "solid": CircleOIconSolidSharp,
    "thin": CircleOIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleOIconLightSharpDuotone,
    "regular": CircleOIconRegularSharpDuotone,
    "solid": CircleOIconSolidSharpDuotone,
    "thin": CircleOIconThinSharpDuotone,
  },
};

export const CircleOIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
