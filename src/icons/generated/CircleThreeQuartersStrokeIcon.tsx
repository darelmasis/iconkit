import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleThreeQuartersStrokeIconLight as CircleThreeQuartersStrokeIconLightClassic, CircleThreeQuartersStrokeIconRegular as CircleThreeQuartersStrokeIconRegularClassic, CircleThreeQuartersStrokeIconSolid as CircleThreeQuartersStrokeIconSolidClassic, CircleThreeQuartersStrokeIconThin as CircleThreeQuartersStrokeIconThinClassic } from "../static/classic/c.js";
import { CircleThreeQuartersStrokeIconDefault as CircleThreeQuartersStrokeIconDefaultDuotone, CircleThreeQuartersStrokeIconLight as CircleThreeQuartersStrokeIconLightDuotone, CircleThreeQuartersStrokeIconRegular as CircleThreeQuartersStrokeIconRegularDuotone, CircleThreeQuartersStrokeIconThin as CircleThreeQuartersStrokeIconThinDuotone } from "../static/duotone/c.js";
import { CircleThreeQuartersStrokeIconLight as CircleThreeQuartersStrokeIconLightSharp, CircleThreeQuartersStrokeIconRegular as CircleThreeQuartersStrokeIconRegularSharp, CircleThreeQuartersStrokeIconSolid as CircleThreeQuartersStrokeIconSolidSharp, CircleThreeQuartersStrokeIconThin as CircleThreeQuartersStrokeIconThinSharp } from "../static/sharp/c.js";
import { CircleThreeQuartersStrokeIconLight as CircleThreeQuartersStrokeIconLightSharpDuotone, CircleThreeQuartersStrokeIconRegular as CircleThreeQuartersStrokeIconRegularSharpDuotone, CircleThreeQuartersStrokeIconSolid as CircleThreeQuartersStrokeIconSolidSharpDuotone, CircleThreeQuartersStrokeIconThin as CircleThreeQuartersStrokeIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleThreeQuartersStrokeIconLightClassic,
    "regular": CircleThreeQuartersStrokeIconRegularClassic,
    "solid": CircleThreeQuartersStrokeIconSolidClassic,
    "thin": CircleThreeQuartersStrokeIconThinClassic,
  },
  "duotone": {
    "default": CircleThreeQuartersStrokeIconDefaultDuotone,
    "light": CircleThreeQuartersStrokeIconLightDuotone,
    "regular": CircleThreeQuartersStrokeIconRegularDuotone,
    "thin": CircleThreeQuartersStrokeIconThinDuotone,
  },
  "sharp": {
    "light": CircleThreeQuartersStrokeIconLightSharp,
    "regular": CircleThreeQuartersStrokeIconRegularSharp,
    "solid": CircleThreeQuartersStrokeIconSolidSharp,
    "thin": CircleThreeQuartersStrokeIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleThreeQuartersStrokeIconLightSharpDuotone,
    "regular": CircleThreeQuartersStrokeIconRegularSharpDuotone,
    "solid": CircleThreeQuartersStrokeIconSolidSharpDuotone,
    "thin": CircleThreeQuartersStrokeIconThinSharpDuotone,
  },
};

export const CircleThreeQuartersStrokeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
