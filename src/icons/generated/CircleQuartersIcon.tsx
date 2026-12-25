import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleQuartersIconLight as CircleQuartersIconLightClassic, CircleQuartersIconRegular as CircleQuartersIconRegularClassic, CircleQuartersIconSolid as CircleQuartersIconSolidClassic, CircleQuartersIconThin as CircleQuartersIconThinClassic } from "../static/classic/c.js";
import { CircleQuartersIconDefault as CircleQuartersIconDefaultDuotone, CircleQuartersIconLight as CircleQuartersIconLightDuotone, CircleQuartersIconRegular as CircleQuartersIconRegularDuotone, CircleQuartersIconThin as CircleQuartersIconThinDuotone } from "../static/duotone/c.js";
import { CircleQuartersIconLight as CircleQuartersIconLightSharp, CircleQuartersIconRegular as CircleQuartersIconRegularSharp, CircleQuartersIconSolid as CircleQuartersIconSolidSharp, CircleQuartersIconThin as CircleQuartersIconThinSharp } from "../static/sharp/c.js";
import { CircleQuartersIconLight as CircleQuartersIconLightSharpDuotone, CircleQuartersIconRegular as CircleQuartersIconRegularSharpDuotone, CircleQuartersIconSolid as CircleQuartersIconSolidSharpDuotone, CircleQuartersIconThin as CircleQuartersIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleQuartersIconLightClassic,
    "regular": CircleQuartersIconRegularClassic,
    "solid": CircleQuartersIconSolidClassic,
    "thin": CircleQuartersIconThinClassic,
  },
  "duotone": {
    "default": CircleQuartersIconDefaultDuotone,
    "light": CircleQuartersIconLightDuotone,
    "regular": CircleQuartersIconRegularDuotone,
    "thin": CircleQuartersIconThinDuotone,
  },
  "sharp": {
    "light": CircleQuartersIconLightSharp,
    "regular": CircleQuartersIconRegularSharp,
    "solid": CircleQuartersIconSolidSharp,
    "thin": CircleQuartersIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleQuartersIconLightSharpDuotone,
    "regular": CircleQuartersIconRegularSharpDuotone,
    "solid": CircleQuartersIconSolidSharpDuotone,
    "thin": CircleQuartersIconThinSharpDuotone,
  },
};

export const CircleQuartersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
