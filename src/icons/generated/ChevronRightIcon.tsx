import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChevronRightIconLight as ChevronRightIconLightClassic, ChevronRightIconRegular as ChevronRightIconRegularClassic, ChevronRightIconSolid as ChevronRightIconSolidClassic, ChevronRightIconThin as ChevronRightIconThinClassic } from "../static/classic/c.js";
import { ChevronRightIconLight as ChevronRightIconLightDuotone, ChevronRightIconRegular as ChevronRightIconRegularDuotone, ChevronRightIconThin as ChevronRightIconThinDuotone } from "../static/duotone/c.js";
import { ChevronRightIconLight as ChevronRightIconLightSharp, ChevronRightIconRegular as ChevronRightIconRegularSharp, ChevronRightIconSolid as ChevronRightIconSolidSharp, ChevronRightIconThin as ChevronRightIconThinSharp } from "../static/sharp/c.js";
import { ChevronRightIconLight as ChevronRightIconLightSharpDuotone, ChevronRightIconRegular as ChevronRightIconRegularSharpDuotone, ChevronRightIconThin as ChevronRightIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChevronRightIconLightClassic,
    "regular": ChevronRightIconRegularClassic,
    "solid": ChevronRightIconSolidClassic,
    "thin": ChevronRightIconThinClassic,
  },
  "duotone": {
    "light": ChevronRightIconLightDuotone,
    "regular": ChevronRightIconRegularDuotone,
    "thin": ChevronRightIconThinDuotone,
  },
  "sharp": {
    "light": ChevronRightIconLightSharp,
    "regular": ChevronRightIconRegularSharp,
    "solid": ChevronRightIconSolidSharp,
    "thin": ChevronRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChevronRightIconLightSharpDuotone,
    "regular": ChevronRightIconRegularSharpDuotone,
    "thin": ChevronRightIconThinSharpDuotone,
  },
};

export const ChevronRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
