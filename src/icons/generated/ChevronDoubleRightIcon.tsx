import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChevronDoubleRightIconLight as ChevronDoubleRightIconLightClassic, ChevronDoubleRightIconRegular as ChevronDoubleRightIconRegularClassic, ChevronDoubleRightIconSolid as ChevronDoubleRightIconSolidClassic, ChevronDoubleRightIconThin as ChevronDoubleRightIconThinClassic } from "../static/classic/c.js";
import { ChevronDoubleRightIconDefault as ChevronDoubleRightIconDefaultDuotone, ChevronDoubleRightIconLight as ChevronDoubleRightIconLightDuotone, ChevronDoubleRightIconRegular as ChevronDoubleRightIconRegularDuotone, ChevronDoubleRightIconThin as ChevronDoubleRightIconThinDuotone } from "../static/duotone/c.js";
import { ChevronDoubleRightIconLight as ChevronDoubleRightIconLightSharp, ChevronDoubleRightIconRegular as ChevronDoubleRightIconRegularSharp, ChevronDoubleRightIconSolid as ChevronDoubleRightIconSolidSharp, ChevronDoubleRightIconThin as ChevronDoubleRightIconThinSharp } from "../static/sharp/c.js";
import { ChevronDoubleRightIconLight as ChevronDoubleRightIconLightSharpDuotone, ChevronDoubleRightIconRegular as ChevronDoubleRightIconRegularSharpDuotone, ChevronDoubleRightIconSolid as ChevronDoubleRightIconSolidSharpDuotone, ChevronDoubleRightIconThin as ChevronDoubleRightIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChevronDoubleRightIconLightClassic,
    "regular": ChevronDoubleRightIconRegularClassic,
    "solid": ChevronDoubleRightIconSolidClassic,
    "thin": ChevronDoubleRightIconThinClassic,
  },
  "duotone": {
    "default": ChevronDoubleRightIconDefaultDuotone,
    "light": ChevronDoubleRightIconLightDuotone,
    "regular": ChevronDoubleRightIconRegularDuotone,
    "thin": ChevronDoubleRightIconThinDuotone,
  },
  "sharp": {
    "light": ChevronDoubleRightIconLightSharp,
    "regular": ChevronDoubleRightIconRegularSharp,
    "solid": ChevronDoubleRightIconSolidSharp,
    "thin": ChevronDoubleRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChevronDoubleRightIconLightSharpDuotone,
    "regular": ChevronDoubleRightIconRegularSharpDuotone,
    "solid": ChevronDoubleRightIconSolidSharpDuotone,
    "thin": ChevronDoubleRightIconThinSharpDuotone,
  },
};

export const ChevronDoubleRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
