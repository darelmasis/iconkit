import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandBackPointLeftIconLight as HandBackPointLeftIconLightClassic, HandBackPointLeftIconRegular as HandBackPointLeftIconRegularClassic, HandBackPointLeftIconSolid as HandBackPointLeftIconSolidClassic, HandBackPointLeftIconThin as HandBackPointLeftIconThinClassic } from "../static/classic/h.js";
import { HandBackPointLeftIconLight as HandBackPointLeftIconLightDuotone, HandBackPointLeftIconRegular as HandBackPointLeftIconRegularDuotone, HandBackPointLeftIconThin as HandBackPointLeftIconThinDuotone } from "../static/duotone/h.js";
import { HandBackPointLeftIconLight as HandBackPointLeftIconLightSharp, HandBackPointLeftIconRegular as HandBackPointLeftIconRegularSharp, HandBackPointLeftIconSolid as HandBackPointLeftIconSolidSharp, HandBackPointLeftIconThin as HandBackPointLeftIconThinSharp } from "../static/sharp/h.js";
import { HandBackPointLeftIconLight as HandBackPointLeftIconLightSharpDuotone, HandBackPointLeftIconRegular as HandBackPointLeftIconRegularSharpDuotone, HandBackPointLeftIconThin as HandBackPointLeftIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandBackPointLeftIconLightClassic,
    "regular": HandBackPointLeftIconRegularClassic,
    "solid": HandBackPointLeftIconSolidClassic,
    "thin": HandBackPointLeftIconThinClassic,
  },
  "duotone": {
    "light": HandBackPointLeftIconLightDuotone,
    "regular": HandBackPointLeftIconRegularDuotone,
    "thin": HandBackPointLeftIconThinDuotone,
  },
  "sharp": {
    "light": HandBackPointLeftIconLightSharp,
    "regular": HandBackPointLeftIconRegularSharp,
    "solid": HandBackPointLeftIconSolidSharp,
    "thin": HandBackPointLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandBackPointLeftIconLightSharpDuotone,
    "regular": HandBackPointLeftIconRegularSharpDuotone,
    "thin": HandBackPointLeftIconThinSharpDuotone,
  },
};

export const HandBackPointLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
