import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EarCircleCheckmarkIconLight as EarCircleCheckmarkIconLightClassic, EarCircleCheckmarkIconRegular as EarCircleCheckmarkIconRegularClassic, EarCircleCheckmarkIconSolid as EarCircleCheckmarkIconSolidClassic, EarCircleCheckmarkIconThin as EarCircleCheckmarkIconThinClassic } from "../static/classic/e.js";
import { EarCircleCheckmarkIconDefault as EarCircleCheckmarkIconDefaultDuotone, EarCircleCheckmarkIconLight as EarCircleCheckmarkIconLightDuotone, EarCircleCheckmarkIconRegular as EarCircleCheckmarkIconRegularDuotone, EarCircleCheckmarkIconThin as EarCircleCheckmarkIconThinDuotone } from "../static/duotone/e.js";
import { EarCircleCheckmarkIconLight as EarCircleCheckmarkIconLightSharp, EarCircleCheckmarkIconRegular as EarCircleCheckmarkIconRegularSharp, EarCircleCheckmarkIconSolid as EarCircleCheckmarkIconSolidSharp, EarCircleCheckmarkIconThin as EarCircleCheckmarkIconThinSharp } from "../static/sharp/e.js";
import { EarCircleCheckmarkIconLight as EarCircleCheckmarkIconLightSharpDuotone, EarCircleCheckmarkIconRegular as EarCircleCheckmarkIconRegularSharpDuotone, EarCircleCheckmarkIconSolid as EarCircleCheckmarkIconSolidSharpDuotone, EarCircleCheckmarkIconThin as EarCircleCheckmarkIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EarCircleCheckmarkIconLightClassic,
    "regular": EarCircleCheckmarkIconRegularClassic,
    "solid": EarCircleCheckmarkIconSolidClassic,
    "thin": EarCircleCheckmarkIconThinClassic,
  },
  "duotone": {
    "default": EarCircleCheckmarkIconDefaultDuotone,
    "light": EarCircleCheckmarkIconLightDuotone,
    "regular": EarCircleCheckmarkIconRegularDuotone,
    "thin": EarCircleCheckmarkIconThinDuotone,
  },
  "sharp": {
    "light": EarCircleCheckmarkIconLightSharp,
    "regular": EarCircleCheckmarkIconRegularSharp,
    "solid": EarCircleCheckmarkIconSolidSharp,
    "thin": EarCircleCheckmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": EarCircleCheckmarkIconLightSharpDuotone,
    "regular": EarCircleCheckmarkIconRegularSharpDuotone,
    "solid": EarCircleCheckmarkIconSolidSharpDuotone,
    "thin": EarCircleCheckmarkIconThinSharpDuotone,
  },
};

export const EarCircleCheckmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
