import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleNorwegianKroneIconLight as CircleNorwegianKroneIconLightClassic, CircleNorwegianKroneIconRegular as CircleNorwegianKroneIconRegularClassic, CircleNorwegianKroneIconSolid as CircleNorwegianKroneIconSolidClassic, CircleNorwegianKroneIconThin as CircleNorwegianKroneIconThinClassic } from "../static/classic/c.js";
import { CircleNorwegianKroneIconDefault as CircleNorwegianKroneIconDefaultDuotone, CircleNorwegianKroneIconLight as CircleNorwegianKroneIconLightDuotone, CircleNorwegianKroneIconRegular as CircleNorwegianKroneIconRegularDuotone, CircleNorwegianKroneIconThin as CircleNorwegianKroneIconThinDuotone } from "../static/duotone/c.js";
import { CircleNorwegianKroneIconLight as CircleNorwegianKroneIconLightSharp, CircleNorwegianKroneIconRegular as CircleNorwegianKroneIconRegularSharp, CircleNorwegianKroneIconSolid as CircleNorwegianKroneIconSolidSharp, CircleNorwegianKroneIconThin as CircleNorwegianKroneIconThinSharp } from "../static/sharp/c.js";
import { CircleNorwegianKroneIconLight as CircleNorwegianKroneIconLightSharpDuotone, CircleNorwegianKroneIconRegular as CircleNorwegianKroneIconRegularSharpDuotone, CircleNorwegianKroneIconSolid as CircleNorwegianKroneIconSolidSharpDuotone, CircleNorwegianKroneIconThin as CircleNorwegianKroneIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleNorwegianKroneIconLightClassic,
    "regular": CircleNorwegianKroneIconRegularClassic,
    "solid": CircleNorwegianKroneIconSolidClassic,
    "thin": CircleNorwegianKroneIconThinClassic,
  },
  "duotone": {
    "default": CircleNorwegianKroneIconDefaultDuotone,
    "light": CircleNorwegianKroneIconLightDuotone,
    "regular": CircleNorwegianKroneIconRegularDuotone,
    "thin": CircleNorwegianKroneIconThinDuotone,
  },
  "sharp": {
    "light": CircleNorwegianKroneIconLightSharp,
    "regular": CircleNorwegianKroneIconRegularSharp,
    "solid": CircleNorwegianKroneIconSolidSharp,
    "thin": CircleNorwegianKroneIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleNorwegianKroneIconLightSharpDuotone,
    "regular": CircleNorwegianKroneIconRegularSharpDuotone,
    "solid": CircleNorwegianKroneIconSolidSharpDuotone,
    "thin": CircleNorwegianKroneIconThinSharpDuotone,
  },
};

export const CircleNorwegianKroneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
