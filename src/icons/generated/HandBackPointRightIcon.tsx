import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandBackPointRightIconLight as HandBackPointRightIconLightClassic, HandBackPointRightIconRegular as HandBackPointRightIconRegularClassic, HandBackPointRightIconSolid as HandBackPointRightIconSolidClassic, HandBackPointRightIconThin as HandBackPointRightIconThinClassic } from "../static/classic/h.js";
import { HandBackPointRightIconLight as HandBackPointRightIconLightDuotone, HandBackPointRightIconRegular as HandBackPointRightIconRegularDuotone, HandBackPointRightIconThin as HandBackPointRightIconThinDuotone } from "../static/duotone/h.js";
import { HandBackPointRightIconLight as HandBackPointRightIconLightSharp, HandBackPointRightIconRegular as HandBackPointRightIconRegularSharp, HandBackPointRightIconSolid as HandBackPointRightIconSolidSharp, HandBackPointRightIconThin as HandBackPointRightIconThinSharp } from "../static/sharp/h.js";
import { HandBackPointRightIconLight as HandBackPointRightIconLightSharpDuotone, HandBackPointRightIconRegular as HandBackPointRightIconRegularSharpDuotone, HandBackPointRightIconThin as HandBackPointRightIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandBackPointRightIconLightClassic,
    "regular": HandBackPointRightIconRegularClassic,
    "solid": HandBackPointRightIconSolidClassic,
    "thin": HandBackPointRightIconThinClassic,
  },
  "duotone": {
    "light": HandBackPointRightIconLightDuotone,
    "regular": HandBackPointRightIconRegularDuotone,
    "thin": HandBackPointRightIconThinDuotone,
  },
  "sharp": {
    "light": HandBackPointRightIconLightSharp,
    "regular": HandBackPointRightIconRegularSharp,
    "solid": HandBackPointRightIconSolidSharp,
    "thin": HandBackPointRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandBackPointRightIconLightSharpDuotone,
    "regular": HandBackPointRightIconRegularSharpDuotone,
    "thin": HandBackPointRightIconThinSharpDuotone,
  },
};

export const HandBackPointRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
