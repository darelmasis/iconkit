import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleIIconLight as CircleIIconLightClassic, CircleIIconRegular as CircleIIconRegularClassic, CircleIIconSolid as CircleIIconSolidClassic, CircleIIconThin as CircleIIconThinClassic } from "../static/classic/c.js";
import { CircleIIconDefault as CircleIIconDefaultDuotone, CircleIIconLight as CircleIIconLightDuotone, CircleIIconRegular as CircleIIconRegularDuotone, CircleIIconThin as CircleIIconThinDuotone } from "../static/duotone/c.js";
import { CircleIIconLight as CircleIIconLightSharp, CircleIIconRegular as CircleIIconRegularSharp, CircleIIconSolid as CircleIIconSolidSharp, CircleIIconThin as CircleIIconThinSharp } from "../static/sharp/c.js";
import { CircleIIconLight as CircleIIconLightSharpDuotone, CircleIIconRegular as CircleIIconRegularSharpDuotone, CircleIIconSolid as CircleIIconSolidSharpDuotone, CircleIIconThin as CircleIIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleIIconLightClassic,
    "regular": CircleIIconRegularClassic,
    "solid": CircleIIconSolidClassic,
    "thin": CircleIIconThinClassic,
  },
  "duotone": {
    "default": CircleIIconDefaultDuotone,
    "light": CircleIIconLightDuotone,
    "regular": CircleIIconRegularDuotone,
    "thin": CircleIIconThinDuotone,
  },
  "sharp": {
    "light": CircleIIconLightSharp,
    "regular": CircleIIconRegularSharp,
    "solid": CircleIIconSolidSharp,
    "thin": CircleIIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleIIconLightSharpDuotone,
    "regular": CircleIIconRegularSharpDuotone,
    "solid": CircleIIconSolidSharpDuotone,
    "thin": CircleIIconThinSharpDuotone,
  },
};

export const CircleIIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
