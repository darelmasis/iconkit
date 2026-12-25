import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChevronCircleLeftIconLight as ChevronCircleLeftIconLightClassic, ChevronCircleLeftIconRegular as ChevronCircleLeftIconRegularClassic, ChevronCircleLeftIconSolid as ChevronCircleLeftIconSolidClassic, ChevronCircleLeftIconThin as ChevronCircleLeftIconThinClassic } from "../static/classic/c.js";
import { ChevronCircleLeftIconDefault as ChevronCircleLeftIconDefaultDuotone, ChevronCircleLeftIconLight as ChevronCircleLeftIconLightDuotone, ChevronCircleLeftIconRegular as ChevronCircleLeftIconRegularDuotone, ChevronCircleLeftIconThin as ChevronCircleLeftIconThinDuotone } from "../static/duotone/c.js";
import { ChevronCircleLeftIconLight as ChevronCircleLeftIconLightSharp, ChevronCircleLeftIconRegular as ChevronCircleLeftIconRegularSharp, ChevronCircleLeftIconSolid as ChevronCircleLeftIconSolidSharp, ChevronCircleLeftIconThin as ChevronCircleLeftIconThinSharp } from "../static/sharp/c.js";
import { ChevronCircleLeftIconLight as ChevronCircleLeftIconLightSharpDuotone, ChevronCircleLeftIconRegular as ChevronCircleLeftIconRegularSharpDuotone, ChevronCircleLeftIconSolid as ChevronCircleLeftIconSolidSharpDuotone, ChevronCircleLeftIconThin as ChevronCircleLeftIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChevronCircleLeftIconLightClassic,
    "regular": ChevronCircleLeftIconRegularClassic,
    "solid": ChevronCircleLeftIconSolidClassic,
    "thin": ChevronCircleLeftIconThinClassic,
  },
  "duotone": {
    "default": ChevronCircleLeftIconDefaultDuotone,
    "light": ChevronCircleLeftIconLightDuotone,
    "regular": ChevronCircleLeftIconRegularDuotone,
    "thin": ChevronCircleLeftIconThinDuotone,
  },
  "sharp": {
    "light": ChevronCircleLeftIconLightSharp,
    "regular": ChevronCircleLeftIconRegularSharp,
    "solid": ChevronCircleLeftIconSolidSharp,
    "thin": ChevronCircleLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChevronCircleLeftIconLightSharpDuotone,
    "regular": ChevronCircleLeftIconRegularSharpDuotone,
    "solid": ChevronCircleLeftIconSolidSharpDuotone,
    "thin": ChevronCircleLeftIconThinSharpDuotone,
  },
};

export const ChevronCircleLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
