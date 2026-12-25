import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleCentIconLight as CircleCentIconLightClassic, CircleCentIconRegular as CircleCentIconRegularClassic, CircleCentIconSolid as CircleCentIconSolidClassic, CircleCentIconThin as CircleCentIconThinClassic } from "../static/classic/c.js";
import { CircleCentIconDefault as CircleCentIconDefaultDuotone, CircleCentIconLight as CircleCentIconLightDuotone, CircleCentIconRegular as CircleCentIconRegularDuotone, CircleCentIconThin as CircleCentIconThinDuotone } from "../static/duotone/c.js";
import { CircleCentIconLight as CircleCentIconLightSharp, CircleCentIconRegular as CircleCentIconRegularSharp, CircleCentIconSolid as CircleCentIconSolidSharp, CircleCentIconThin as CircleCentIconThinSharp } from "../static/sharp/c.js";
import { CircleCentIconLight as CircleCentIconLightSharpDuotone, CircleCentIconRegular as CircleCentIconRegularSharpDuotone, CircleCentIconSolid as CircleCentIconSolidSharpDuotone, CircleCentIconThin as CircleCentIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleCentIconLightClassic,
    "regular": CircleCentIconRegularClassic,
    "solid": CircleCentIconSolidClassic,
    "thin": CircleCentIconThinClassic,
  },
  "duotone": {
    "default": CircleCentIconDefaultDuotone,
    "light": CircleCentIconLightDuotone,
    "regular": CircleCentIconRegularDuotone,
    "thin": CircleCentIconThinDuotone,
  },
  "sharp": {
    "light": CircleCentIconLightSharp,
    "regular": CircleCentIconRegularSharp,
    "solid": CircleCentIconSolidSharp,
    "thin": CircleCentIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleCentIconLightSharpDuotone,
    "regular": CircleCentIconRegularSharpDuotone,
    "solid": CircleCentIconSolidSharpDuotone,
    "thin": CircleCentIconThinSharpDuotone,
  },
};

export const CircleCentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
