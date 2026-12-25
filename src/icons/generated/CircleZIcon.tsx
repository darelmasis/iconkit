import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleZIconLight as CircleZIconLightClassic, CircleZIconRegular as CircleZIconRegularClassic, CircleZIconSolid as CircleZIconSolidClassic, CircleZIconThin as CircleZIconThinClassic } from "../static/classic/c.js";
import { CircleZIconDefault as CircleZIconDefaultDuotone, CircleZIconLight as CircleZIconLightDuotone, CircleZIconRegular as CircleZIconRegularDuotone, CircleZIconThin as CircleZIconThinDuotone } from "../static/duotone/c.js";
import { CircleZIconLight as CircleZIconLightSharp, CircleZIconRegular as CircleZIconRegularSharp, CircleZIconSolid as CircleZIconSolidSharp, CircleZIconThin as CircleZIconThinSharp } from "../static/sharp/c.js";
import { CircleZIconLight as CircleZIconLightSharpDuotone, CircleZIconRegular as CircleZIconRegularSharpDuotone, CircleZIconSolid as CircleZIconSolidSharpDuotone, CircleZIconThin as CircleZIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleZIconLightClassic,
    "regular": CircleZIconRegularClassic,
    "solid": CircleZIconSolidClassic,
    "thin": CircleZIconThinClassic,
  },
  "duotone": {
    "default": CircleZIconDefaultDuotone,
    "light": CircleZIconLightDuotone,
    "regular": CircleZIconRegularDuotone,
    "thin": CircleZIconThinDuotone,
  },
  "sharp": {
    "light": CircleZIconLightSharp,
    "regular": CircleZIconRegularSharp,
    "solid": CircleZIconSolidSharp,
    "thin": CircleZIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleZIconLightSharpDuotone,
    "regular": CircleZIconRegularSharpDuotone,
    "solid": CircleZIconSolidSharpDuotone,
    "thin": CircleZIconThinSharpDuotone,
  },
};

export const CircleZIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
