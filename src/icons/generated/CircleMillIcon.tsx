import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleMillIconLight as CircleMillIconLightClassic, CircleMillIconRegular as CircleMillIconRegularClassic, CircleMillIconSolid as CircleMillIconSolidClassic, CircleMillIconThin as CircleMillIconThinClassic } from "../static/classic/c.js";
import { CircleMillIconDefault as CircleMillIconDefaultDuotone, CircleMillIconLight as CircleMillIconLightDuotone, CircleMillIconRegular as CircleMillIconRegularDuotone, CircleMillIconThin as CircleMillIconThinDuotone } from "../static/duotone/c.js";
import { CircleMillIconLight as CircleMillIconLightSharp, CircleMillIconRegular as CircleMillIconRegularSharp, CircleMillIconSolid as CircleMillIconSolidSharp, CircleMillIconThin as CircleMillIconThinSharp } from "../static/sharp/c.js";
import { CircleMillIconLight as CircleMillIconLightSharpDuotone, CircleMillIconRegular as CircleMillIconRegularSharpDuotone, CircleMillIconSolid as CircleMillIconSolidSharpDuotone, CircleMillIconThin as CircleMillIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleMillIconLightClassic,
    "regular": CircleMillIconRegularClassic,
    "solid": CircleMillIconSolidClassic,
    "thin": CircleMillIconThinClassic,
  },
  "duotone": {
    "default": CircleMillIconDefaultDuotone,
    "light": CircleMillIconLightDuotone,
    "regular": CircleMillIconRegularDuotone,
    "thin": CircleMillIconThinDuotone,
  },
  "sharp": {
    "light": CircleMillIconLightSharp,
    "regular": CircleMillIconRegularSharp,
    "solid": CircleMillIconSolidSharp,
    "thin": CircleMillIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleMillIconLightSharpDuotone,
    "regular": CircleMillIconRegularSharpDuotone,
    "solid": CircleMillIconSolidSharpDuotone,
    "thin": CircleMillIconThinSharpDuotone,
  },
};

export const CircleMillIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
