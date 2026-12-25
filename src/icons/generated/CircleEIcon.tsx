import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleEIconLight as CircleEIconLightClassic, CircleEIconRegular as CircleEIconRegularClassic, CircleEIconSolid as CircleEIconSolidClassic, CircleEIconThin as CircleEIconThinClassic } from "../static/classic/c.js";
import { CircleEIconDefault as CircleEIconDefaultDuotone, CircleEIconLight as CircleEIconLightDuotone, CircleEIconRegular as CircleEIconRegularDuotone, CircleEIconThin as CircleEIconThinDuotone } from "../static/duotone/c.js";
import { CircleEIconLight as CircleEIconLightSharp, CircleEIconRegular as CircleEIconRegularSharp, CircleEIconSolid as CircleEIconSolidSharp, CircleEIconThin as CircleEIconThinSharp } from "../static/sharp/c.js";
import { CircleEIconLight as CircleEIconLightSharpDuotone, CircleEIconRegular as CircleEIconRegularSharpDuotone, CircleEIconSolid as CircleEIconSolidSharpDuotone, CircleEIconThin as CircleEIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleEIconLightClassic,
    "regular": CircleEIconRegularClassic,
    "solid": CircleEIconSolidClassic,
    "thin": CircleEIconThinClassic,
  },
  "duotone": {
    "default": CircleEIconDefaultDuotone,
    "light": CircleEIconLightDuotone,
    "regular": CircleEIconRegularDuotone,
    "thin": CircleEIconThinDuotone,
  },
  "sharp": {
    "light": CircleEIconLightSharp,
    "regular": CircleEIconRegularSharp,
    "solid": CircleEIconSolidSharp,
    "thin": CircleEIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleEIconLightSharpDuotone,
    "regular": CircleEIconRegularSharpDuotone,
    "solid": CircleEIconSolidSharpDuotone,
    "thin": CircleEIconThinSharpDuotone,
  },
};

export const CircleEIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
