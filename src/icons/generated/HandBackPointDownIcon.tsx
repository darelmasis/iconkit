import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandBackPointDownIconLight as HandBackPointDownIconLightClassic, HandBackPointDownIconRegular as HandBackPointDownIconRegularClassic, HandBackPointDownIconSolid as HandBackPointDownIconSolidClassic, HandBackPointDownIconThin as HandBackPointDownIconThinClassic } from "../static/classic/h.js";
import { HandBackPointDownIconLight as HandBackPointDownIconLightDuotone, HandBackPointDownIconRegular as HandBackPointDownIconRegularDuotone, HandBackPointDownIconThin as HandBackPointDownIconThinDuotone } from "../static/duotone/h.js";
import { HandBackPointDownIconLight as HandBackPointDownIconLightSharp, HandBackPointDownIconRegular as HandBackPointDownIconRegularSharp, HandBackPointDownIconSolid as HandBackPointDownIconSolidSharp, HandBackPointDownIconThin as HandBackPointDownIconThinSharp } from "../static/sharp/h.js";
import { HandBackPointDownIconLight as HandBackPointDownIconLightSharpDuotone, HandBackPointDownIconRegular as HandBackPointDownIconRegularSharpDuotone, HandBackPointDownIconThin as HandBackPointDownIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandBackPointDownIconLightClassic,
    "regular": HandBackPointDownIconRegularClassic,
    "solid": HandBackPointDownIconSolidClassic,
    "thin": HandBackPointDownIconThinClassic,
  },
  "duotone": {
    "light": HandBackPointDownIconLightDuotone,
    "regular": HandBackPointDownIconRegularDuotone,
    "thin": HandBackPointDownIconThinDuotone,
  },
  "sharp": {
    "light": HandBackPointDownIconLightSharp,
    "regular": HandBackPointDownIconRegularSharp,
    "solid": HandBackPointDownIconSolidSharp,
    "thin": HandBackPointDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandBackPointDownIconLightSharpDuotone,
    "regular": HandBackPointDownIconRegularSharpDuotone,
    "thin": HandBackPointDownIconThinSharpDuotone,
  },
};

export const HandBackPointDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
