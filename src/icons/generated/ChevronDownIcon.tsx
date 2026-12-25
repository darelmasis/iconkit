import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChevronDownIconLight as ChevronDownIconLightClassic, ChevronDownIconRegular as ChevronDownIconRegularClassic, ChevronDownIconSolid as ChevronDownIconSolidClassic, ChevronDownIconThin as ChevronDownIconThinClassic } from "../static/classic/c.js";
import { ChevronDownIconLight as ChevronDownIconLightDuotone, ChevronDownIconRegular as ChevronDownIconRegularDuotone, ChevronDownIconThin as ChevronDownIconThinDuotone } from "../static/duotone/c.js";
import { ChevronDownIconLight as ChevronDownIconLightSharp, ChevronDownIconRegular as ChevronDownIconRegularSharp, ChevronDownIconSolid as ChevronDownIconSolidSharp, ChevronDownIconThin as ChevronDownIconThinSharp } from "../static/sharp/c.js";
import { ChevronDownIconLight as ChevronDownIconLightSharpDuotone, ChevronDownIconRegular as ChevronDownIconRegularSharpDuotone, ChevronDownIconThin as ChevronDownIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChevronDownIconLightClassic,
    "regular": ChevronDownIconRegularClassic,
    "solid": ChevronDownIconSolidClassic,
    "thin": ChevronDownIconThinClassic,
  },
  "duotone": {
    "light": ChevronDownIconLightDuotone,
    "regular": ChevronDownIconRegularDuotone,
    "thin": ChevronDownIconThinDuotone,
  },
  "sharp": {
    "light": ChevronDownIconLightSharp,
    "regular": ChevronDownIconRegularSharp,
    "solid": ChevronDownIconSolidSharp,
    "thin": ChevronDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChevronDownIconLightSharpDuotone,
    "regular": ChevronDownIconRegularSharpDuotone,
    "thin": ChevronDownIconThinSharpDuotone,
  },
};

export const ChevronDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
