import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CirclePlayIconLight as CirclePlayIconLightClassic, CirclePlayIconRegular as CirclePlayIconRegularClassic, CirclePlayIconSolid as CirclePlayIconSolidClassic, CirclePlayIconThin as CirclePlayIconThinClassic } from "../static/classic/c.js";
import { CirclePlayIconDefault as CirclePlayIconDefaultDuotone, CirclePlayIconLight as CirclePlayIconLightDuotone, CirclePlayIconRegular as CirclePlayIconRegularDuotone, CirclePlayIconThin as CirclePlayIconThinDuotone } from "../static/duotone/c.js";
import { CirclePlayIconLight as CirclePlayIconLightSharp, CirclePlayIconRegular as CirclePlayIconRegularSharp, CirclePlayIconSolid as CirclePlayIconSolidSharp, CirclePlayIconThin as CirclePlayIconThinSharp } from "../static/sharp/c.js";
import { CirclePlayIconLight as CirclePlayIconLightSharpDuotone, CirclePlayIconRegular as CirclePlayIconRegularSharpDuotone, CirclePlayIconSolid as CirclePlayIconSolidSharpDuotone, CirclePlayIconThin as CirclePlayIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CirclePlayIconLightClassic,
    "regular": CirclePlayIconRegularClassic,
    "solid": CirclePlayIconSolidClassic,
    "thin": CirclePlayIconThinClassic,
  },
  "duotone": {
    "default": CirclePlayIconDefaultDuotone,
    "light": CirclePlayIconLightDuotone,
    "regular": CirclePlayIconRegularDuotone,
    "thin": CirclePlayIconThinDuotone,
  },
  "sharp": {
    "light": CirclePlayIconLightSharp,
    "regular": CirclePlayIconRegularSharp,
    "solid": CirclePlayIconSolidSharp,
    "thin": CirclePlayIconThinSharp,
  },
  "sharp-duotone": {
    "light": CirclePlayIconLightSharpDuotone,
    "regular": CirclePlayIconRegularSharpDuotone,
    "solid": CirclePlayIconSolidSharpDuotone,
    "thin": CirclePlayIconThinSharpDuotone,
  },
};

export const CirclePlayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
