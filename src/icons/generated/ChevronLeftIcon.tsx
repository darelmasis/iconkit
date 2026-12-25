import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChevronLeftIconLight as ChevronLeftIconLightClassic, ChevronLeftIconRegular as ChevronLeftIconRegularClassic, ChevronLeftIconSolid as ChevronLeftIconSolidClassic, ChevronLeftIconThin as ChevronLeftIconThinClassic } from "../static/classic/c.js";
import { ChevronLeftIconLight as ChevronLeftIconLightDuotone, ChevronLeftIconRegular as ChevronLeftIconRegularDuotone, ChevronLeftIconThin as ChevronLeftIconThinDuotone } from "../static/duotone/c.js";
import { ChevronLeftIconLight as ChevronLeftIconLightSharp, ChevronLeftIconRegular as ChevronLeftIconRegularSharp, ChevronLeftIconSolid as ChevronLeftIconSolidSharp, ChevronLeftIconThin as ChevronLeftIconThinSharp } from "../static/sharp/c.js";
import { ChevronLeftIconLight as ChevronLeftIconLightSharpDuotone, ChevronLeftIconRegular as ChevronLeftIconRegularSharpDuotone, ChevronLeftIconThin as ChevronLeftIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChevronLeftIconLightClassic,
    "regular": ChevronLeftIconRegularClassic,
    "solid": ChevronLeftIconSolidClassic,
    "thin": ChevronLeftIconThinClassic,
  },
  "duotone": {
    "light": ChevronLeftIconLightDuotone,
    "regular": ChevronLeftIconRegularDuotone,
    "thin": ChevronLeftIconThinDuotone,
  },
  "sharp": {
    "light": ChevronLeftIconLightSharp,
    "regular": ChevronLeftIconRegularSharp,
    "solid": ChevronLeftIconSolidSharp,
    "thin": ChevronLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChevronLeftIconLightSharpDuotone,
    "regular": ChevronLeftIconRegularSharpDuotone,
    "thin": ChevronLeftIconThinSharpDuotone,
  },
};

export const ChevronLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
