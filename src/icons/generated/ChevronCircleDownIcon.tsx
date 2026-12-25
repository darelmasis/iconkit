import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChevronCircleDownIconLight as ChevronCircleDownIconLightClassic, ChevronCircleDownIconRegular as ChevronCircleDownIconRegularClassic, ChevronCircleDownIconSolid as ChevronCircleDownIconSolidClassic, ChevronCircleDownIconThin as ChevronCircleDownIconThinClassic } from "../static/classic/c.js";
import { ChevronCircleDownIconDefault as ChevronCircleDownIconDefaultDuotone, ChevronCircleDownIconLight as ChevronCircleDownIconLightDuotone, ChevronCircleDownIconRegular as ChevronCircleDownIconRegularDuotone, ChevronCircleDownIconThin as ChevronCircleDownIconThinDuotone } from "../static/duotone/c.js";
import { ChevronCircleDownIconLight as ChevronCircleDownIconLightSharp, ChevronCircleDownIconRegular as ChevronCircleDownIconRegularSharp, ChevronCircleDownIconSolid as ChevronCircleDownIconSolidSharp, ChevronCircleDownIconThin as ChevronCircleDownIconThinSharp } from "../static/sharp/c.js";
import { ChevronCircleDownIconLight as ChevronCircleDownIconLightSharpDuotone, ChevronCircleDownIconRegular as ChevronCircleDownIconRegularSharpDuotone, ChevronCircleDownIconSolid as ChevronCircleDownIconSolidSharpDuotone, ChevronCircleDownIconThin as ChevronCircleDownIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChevronCircleDownIconLightClassic,
    "regular": ChevronCircleDownIconRegularClassic,
    "solid": ChevronCircleDownIconSolidClassic,
    "thin": ChevronCircleDownIconThinClassic,
  },
  "duotone": {
    "default": ChevronCircleDownIconDefaultDuotone,
    "light": ChevronCircleDownIconLightDuotone,
    "regular": ChevronCircleDownIconRegularDuotone,
    "thin": ChevronCircleDownIconThinDuotone,
  },
  "sharp": {
    "light": ChevronCircleDownIconLightSharp,
    "regular": ChevronCircleDownIconRegularSharp,
    "solid": ChevronCircleDownIconSolidSharp,
    "thin": ChevronCircleDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChevronCircleDownIconLightSharpDuotone,
    "regular": ChevronCircleDownIconRegularSharpDuotone,
    "solid": ChevronCircleDownIconSolidSharpDuotone,
    "thin": ChevronCircleDownIconThinSharpDuotone,
  },
};

export const ChevronCircleDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
