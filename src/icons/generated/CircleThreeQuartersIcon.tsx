import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleThreeQuartersIconLight as CircleThreeQuartersIconLightClassic, CircleThreeQuartersIconRegular as CircleThreeQuartersIconRegularClassic, CircleThreeQuartersIconSolid as CircleThreeQuartersIconSolidClassic, CircleThreeQuartersIconThin as CircleThreeQuartersIconThinClassic } from "../static/classic/c.js";
import { CircleThreeQuartersIconDefault as CircleThreeQuartersIconDefaultDuotone, CircleThreeQuartersIconLight as CircleThreeQuartersIconLightDuotone, CircleThreeQuartersIconRegular as CircleThreeQuartersIconRegularDuotone, CircleThreeQuartersIconThin as CircleThreeQuartersIconThinDuotone } from "../static/duotone/c.js";
import { CircleThreeQuartersIconLight as CircleThreeQuartersIconLightSharp, CircleThreeQuartersIconRegular as CircleThreeQuartersIconRegularSharp, CircleThreeQuartersIconSolid as CircleThreeQuartersIconSolidSharp, CircleThreeQuartersIconThin as CircleThreeQuartersIconThinSharp } from "../static/sharp/c.js";
import { CircleThreeQuartersIconLight as CircleThreeQuartersIconLightSharpDuotone, CircleThreeQuartersIconRegular as CircleThreeQuartersIconRegularSharpDuotone, CircleThreeQuartersIconSolid as CircleThreeQuartersIconSolidSharpDuotone, CircleThreeQuartersIconThin as CircleThreeQuartersIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleThreeQuartersIconLightClassic,
    "regular": CircleThreeQuartersIconRegularClassic,
    "solid": CircleThreeQuartersIconSolidClassic,
    "thin": CircleThreeQuartersIconThinClassic,
  },
  "duotone": {
    "default": CircleThreeQuartersIconDefaultDuotone,
    "light": CircleThreeQuartersIconLightDuotone,
    "regular": CircleThreeQuartersIconRegularDuotone,
    "thin": CircleThreeQuartersIconThinDuotone,
  },
  "sharp": {
    "light": CircleThreeQuartersIconLightSharp,
    "regular": CircleThreeQuartersIconRegularSharp,
    "solid": CircleThreeQuartersIconSolidSharp,
    "thin": CircleThreeQuartersIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleThreeQuartersIconLightSharpDuotone,
    "regular": CircleThreeQuartersIconRegularSharpDuotone,
    "solid": CircleThreeQuartersIconSolidSharpDuotone,
    "thin": CircleThreeQuartersIconThinSharpDuotone,
  },
};

export const CircleThreeQuartersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
