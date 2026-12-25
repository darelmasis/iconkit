import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleWIconLight as CircleWIconLightClassic, CircleWIconRegular as CircleWIconRegularClassic, CircleWIconSolid as CircleWIconSolidClassic, CircleWIconThin as CircleWIconThinClassic } from "../static/classic/c.js";
import { CircleWIconDefault as CircleWIconDefaultDuotone, CircleWIconLight as CircleWIconLightDuotone, CircleWIconRegular as CircleWIconRegularDuotone, CircleWIconThin as CircleWIconThinDuotone } from "../static/duotone/c.js";
import { CircleWIconLight as CircleWIconLightSharp, CircleWIconRegular as CircleWIconRegularSharp, CircleWIconSolid as CircleWIconSolidSharp, CircleWIconThin as CircleWIconThinSharp } from "../static/sharp/c.js";
import { CircleWIconLight as CircleWIconLightSharpDuotone, CircleWIconRegular as CircleWIconRegularSharpDuotone, CircleWIconSolid as CircleWIconSolidSharpDuotone, CircleWIconThin as CircleWIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleWIconLightClassic,
    "regular": CircleWIconRegularClassic,
    "solid": CircleWIconSolidClassic,
    "thin": CircleWIconThinClassic,
  },
  "duotone": {
    "default": CircleWIconDefaultDuotone,
    "light": CircleWIconLightDuotone,
    "regular": CircleWIconRegularDuotone,
    "thin": CircleWIconThinDuotone,
  },
  "sharp": {
    "light": CircleWIconLightSharp,
    "regular": CircleWIconRegularSharp,
    "solid": CircleWIconSolidSharp,
    "thin": CircleWIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleWIconLightSharpDuotone,
    "regular": CircleWIconRegularSharpDuotone,
    "solid": CircleWIconSolidSharpDuotone,
    "thin": CircleWIconThinSharpDuotone,
  },
};

export const CircleWIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
