import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleRadiationIconLight as CircleRadiationIconLightClassic, CircleRadiationIconRegular as CircleRadiationIconRegularClassic, CircleRadiationIconSolid as CircleRadiationIconSolidClassic, CircleRadiationIconThin as CircleRadiationIconThinClassic } from "../static/classic/c.js";
import { CircleRadiationIconDefault as CircleRadiationIconDefaultDuotone, CircleRadiationIconLight as CircleRadiationIconLightDuotone, CircleRadiationIconRegular as CircleRadiationIconRegularDuotone, CircleRadiationIconThin as CircleRadiationIconThinDuotone } from "../static/duotone/c.js";
import { CircleRadiationIconLight as CircleRadiationIconLightSharp, CircleRadiationIconRegular as CircleRadiationIconRegularSharp, CircleRadiationIconSolid as CircleRadiationIconSolidSharp, CircleRadiationIconThin as CircleRadiationIconThinSharp } from "../static/sharp/c.js";
import { CircleRadiationIconLight as CircleRadiationIconLightSharpDuotone, CircleRadiationIconRegular as CircleRadiationIconRegularSharpDuotone, CircleRadiationIconSolid as CircleRadiationIconSolidSharpDuotone, CircleRadiationIconThin as CircleRadiationIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleRadiationIconLightClassic,
    "regular": CircleRadiationIconRegularClassic,
    "solid": CircleRadiationIconSolidClassic,
    "thin": CircleRadiationIconThinClassic,
  },
  "duotone": {
    "default": CircleRadiationIconDefaultDuotone,
    "light": CircleRadiationIconLightDuotone,
    "regular": CircleRadiationIconRegularDuotone,
    "thin": CircleRadiationIconThinDuotone,
  },
  "sharp": {
    "light": CircleRadiationIconLightSharp,
    "regular": CircleRadiationIconRegularSharp,
    "solid": CircleRadiationIconSolidSharp,
    "thin": CircleRadiationIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleRadiationIconLightSharpDuotone,
    "regular": CircleRadiationIconRegularSharpDuotone,
    "solid": CircleRadiationIconSolidSharpDuotone,
    "thin": CircleRadiationIconThinSharpDuotone,
  },
};

export const CircleRadiationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
