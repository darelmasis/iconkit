import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleCruzeiroIconLight as CircleCruzeiroIconLightClassic, CircleCruzeiroIconRegular as CircleCruzeiroIconRegularClassic, CircleCruzeiroIconSolid as CircleCruzeiroIconSolidClassic, CircleCruzeiroIconThin as CircleCruzeiroIconThinClassic } from "../static/classic/c.js";
import { CircleCruzeiroIconDefault as CircleCruzeiroIconDefaultDuotone, CircleCruzeiroIconLight as CircleCruzeiroIconLightDuotone, CircleCruzeiroIconRegular as CircleCruzeiroIconRegularDuotone, CircleCruzeiroIconThin as CircleCruzeiroIconThinDuotone } from "../static/duotone/c.js";
import { CircleCruzeiroIconLight as CircleCruzeiroIconLightSharp, CircleCruzeiroIconRegular as CircleCruzeiroIconRegularSharp, CircleCruzeiroIconSolid as CircleCruzeiroIconSolidSharp, CircleCruzeiroIconThin as CircleCruzeiroIconThinSharp } from "../static/sharp/c.js";
import { CircleCruzeiroIconLight as CircleCruzeiroIconLightSharpDuotone, CircleCruzeiroIconRegular as CircleCruzeiroIconRegularSharpDuotone, CircleCruzeiroIconSolid as CircleCruzeiroIconSolidSharpDuotone, CircleCruzeiroIconThin as CircleCruzeiroIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleCruzeiroIconLightClassic,
    "regular": CircleCruzeiroIconRegularClassic,
    "solid": CircleCruzeiroIconSolidClassic,
    "thin": CircleCruzeiroIconThinClassic,
  },
  "duotone": {
    "default": CircleCruzeiroIconDefaultDuotone,
    "light": CircleCruzeiroIconLightDuotone,
    "regular": CircleCruzeiroIconRegularDuotone,
    "thin": CircleCruzeiroIconThinDuotone,
  },
  "sharp": {
    "light": CircleCruzeiroIconLightSharp,
    "regular": CircleCruzeiroIconRegularSharp,
    "solid": CircleCruzeiroIconSolidSharp,
    "thin": CircleCruzeiroIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleCruzeiroIconLightSharpDuotone,
    "regular": CircleCruzeiroIconRegularSharpDuotone,
    "solid": CircleCruzeiroIconSolidSharpDuotone,
    "thin": CircleCruzeiroIconThinSharpDuotone,
  },
};

export const CircleCruzeiroIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
