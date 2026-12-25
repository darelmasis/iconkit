import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChevronDoubleDownIconLight as ChevronDoubleDownIconLightClassic, ChevronDoubleDownIconRegular as ChevronDoubleDownIconRegularClassic, ChevronDoubleDownIconSolid as ChevronDoubleDownIconSolidClassic, ChevronDoubleDownIconThin as ChevronDoubleDownIconThinClassic } from "../static/classic/c.js";
import { ChevronDoubleDownIconDefault as ChevronDoubleDownIconDefaultDuotone, ChevronDoubleDownIconLight as ChevronDoubleDownIconLightDuotone, ChevronDoubleDownIconRegular as ChevronDoubleDownIconRegularDuotone, ChevronDoubleDownIconThin as ChevronDoubleDownIconThinDuotone } from "../static/duotone/c.js";
import { ChevronDoubleDownIconLight as ChevronDoubleDownIconLightSharp, ChevronDoubleDownIconRegular as ChevronDoubleDownIconRegularSharp, ChevronDoubleDownIconSolid as ChevronDoubleDownIconSolidSharp, ChevronDoubleDownIconThin as ChevronDoubleDownIconThinSharp } from "../static/sharp/c.js";
import { ChevronDoubleDownIconLight as ChevronDoubleDownIconLightSharpDuotone, ChevronDoubleDownIconRegular as ChevronDoubleDownIconRegularSharpDuotone, ChevronDoubleDownIconSolid as ChevronDoubleDownIconSolidSharpDuotone, ChevronDoubleDownIconThin as ChevronDoubleDownIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChevronDoubleDownIconLightClassic,
    "regular": ChevronDoubleDownIconRegularClassic,
    "solid": ChevronDoubleDownIconSolidClassic,
    "thin": ChevronDoubleDownIconThinClassic,
  },
  "duotone": {
    "default": ChevronDoubleDownIconDefaultDuotone,
    "light": ChevronDoubleDownIconLightDuotone,
    "regular": ChevronDoubleDownIconRegularDuotone,
    "thin": ChevronDoubleDownIconThinDuotone,
  },
  "sharp": {
    "light": ChevronDoubleDownIconLightSharp,
    "regular": ChevronDoubleDownIconRegularSharp,
    "solid": ChevronDoubleDownIconSolidSharp,
    "thin": ChevronDoubleDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChevronDoubleDownIconLightSharpDuotone,
    "regular": ChevronDoubleDownIconRegularSharpDuotone,
    "solid": ChevronDoubleDownIconSolidSharpDuotone,
    "thin": ChevronDoubleDownIconThinSharpDuotone,
  },
};

export const ChevronDoubleDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
