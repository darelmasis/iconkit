import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChevronCircleRightIconLight as ChevronCircleRightIconLightClassic, ChevronCircleRightIconRegular as ChevronCircleRightIconRegularClassic, ChevronCircleRightIconSolid as ChevronCircleRightIconSolidClassic, ChevronCircleRightIconThin as ChevronCircleRightIconThinClassic } from "../static/classic/c.js";
import { ChevronCircleRightIconDefault as ChevronCircleRightIconDefaultDuotone, ChevronCircleRightIconLight as ChevronCircleRightIconLightDuotone, ChevronCircleRightIconRegular as ChevronCircleRightIconRegularDuotone, ChevronCircleRightIconThin as ChevronCircleRightIconThinDuotone } from "../static/duotone/c.js";
import { ChevronCircleRightIconLight as ChevronCircleRightIconLightSharp, ChevronCircleRightIconRegular as ChevronCircleRightIconRegularSharp, ChevronCircleRightIconSolid as ChevronCircleRightIconSolidSharp, ChevronCircleRightIconThin as ChevronCircleRightIconThinSharp } from "../static/sharp/c.js";
import { ChevronCircleRightIconLight as ChevronCircleRightIconLightSharpDuotone, ChevronCircleRightIconRegular as ChevronCircleRightIconRegularSharpDuotone, ChevronCircleRightIconSolid as ChevronCircleRightIconSolidSharpDuotone, ChevronCircleRightIconThin as ChevronCircleRightIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChevronCircleRightIconLightClassic,
    "regular": ChevronCircleRightIconRegularClassic,
    "solid": ChevronCircleRightIconSolidClassic,
    "thin": ChevronCircleRightIconThinClassic,
  },
  "duotone": {
    "default": ChevronCircleRightIconDefaultDuotone,
    "light": ChevronCircleRightIconLightDuotone,
    "regular": ChevronCircleRightIconRegularDuotone,
    "thin": ChevronCircleRightIconThinDuotone,
  },
  "sharp": {
    "light": ChevronCircleRightIconLightSharp,
    "regular": ChevronCircleRightIconRegularSharp,
    "solid": ChevronCircleRightIconSolidSharp,
    "thin": ChevronCircleRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChevronCircleRightIconLightSharpDuotone,
    "regular": ChevronCircleRightIconRegularSharpDuotone,
    "solid": ChevronCircleRightIconSolidSharpDuotone,
    "thin": ChevronCircleRightIconThinSharpDuotone,
  },
};

export const ChevronCircleRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
