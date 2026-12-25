import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChevronDoubleUpIconLight as ChevronDoubleUpIconLightClassic, ChevronDoubleUpIconRegular as ChevronDoubleUpIconRegularClassic, ChevronDoubleUpIconSolid as ChevronDoubleUpIconSolidClassic, ChevronDoubleUpIconThin as ChevronDoubleUpIconThinClassic } from "../static/classic/c.js";
import { ChevronDoubleUpIconDefault as ChevronDoubleUpIconDefaultDuotone, ChevronDoubleUpIconLight as ChevronDoubleUpIconLightDuotone, ChevronDoubleUpIconRegular as ChevronDoubleUpIconRegularDuotone, ChevronDoubleUpIconThin as ChevronDoubleUpIconThinDuotone } from "../static/duotone/c.js";
import { ChevronDoubleUpIconLight as ChevronDoubleUpIconLightSharp, ChevronDoubleUpIconRegular as ChevronDoubleUpIconRegularSharp, ChevronDoubleUpIconSolid as ChevronDoubleUpIconSolidSharp, ChevronDoubleUpIconThin as ChevronDoubleUpIconThinSharp } from "../static/sharp/c.js";
import { ChevronDoubleUpIconLight as ChevronDoubleUpIconLightSharpDuotone, ChevronDoubleUpIconRegular as ChevronDoubleUpIconRegularSharpDuotone, ChevronDoubleUpIconSolid as ChevronDoubleUpIconSolidSharpDuotone, ChevronDoubleUpIconThin as ChevronDoubleUpIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChevronDoubleUpIconLightClassic,
    "regular": ChevronDoubleUpIconRegularClassic,
    "solid": ChevronDoubleUpIconSolidClassic,
    "thin": ChevronDoubleUpIconThinClassic,
  },
  "duotone": {
    "default": ChevronDoubleUpIconDefaultDuotone,
    "light": ChevronDoubleUpIconLightDuotone,
    "regular": ChevronDoubleUpIconRegularDuotone,
    "thin": ChevronDoubleUpIconThinDuotone,
  },
  "sharp": {
    "light": ChevronDoubleUpIconLightSharp,
    "regular": ChevronDoubleUpIconRegularSharp,
    "solid": ChevronDoubleUpIconSolidSharp,
    "thin": ChevronDoubleUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChevronDoubleUpIconLightSharpDuotone,
    "regular": ChevronDoubleUpIconRegularSharpDuotone,
    "solid": ChevronDoubleUpIconSolidSharpDuotone,
    "thin": ChevronDoubleUpIconThinSharpDuotone,
  },
};

export const ChevronDoubleUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
