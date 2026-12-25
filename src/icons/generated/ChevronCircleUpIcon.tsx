import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChevronCircleUpIconLight as ChevronCircleUpIconLightClassic, ChevronCircleUpIconRegular as ChevronCircleUpIconRegularClassic, ChevronCircleUpIconSolid as ChevronCircleUpIconSolidClassic, ChevronCircleUpIconThin as ChevronCircleUpIconThinClassic } from "../static/classic/c.js";
import { ChevronCircleUpIconDefault as ChevronCircleUpIconDefaultDuotone, ChevronCircleUpIconLight as ChevronCircleUpIconLightDuotone, ChevronCircleUpIconRegular as ChevronCircleUpIconRegularDuotone, ChevronCircleUpIconThin as ChevronCircleUpIconThinDuotone } from "../static/duotone/c.js";
import { ChevronCircleUpIconLight as ChevronCircleUpIconLightSharp, ChevronCircleUpIconRegular as ChevronCircleUpIconRegularSharp, ChevronCircleUpIconSolid as ChevronCircleUpIconSolidSharp, ChevronCircleUpIconThin as ChevronCircleUpIconThinSharp } from "../static/sharp/c.js";
import { ChevronCircleUpIconLight as ChevronCircleUpIconLightSharpDuotone, ChevronCircleUpIconRegular as ChevronCircleUpIconRegularSharpDuotone, ChevronCircleUpIconSolid as ChevronCircleUpIconSolidSharpDuotone, ChevronCircleUpIconThin as ChevronCircleUpIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChevronCircleUpIconLightClassic,
    "regular": ChevronCircleUpIconRegularClassic,
    "solid": ChevronCircleUpIconSolidClassic,
    "thin": ChevronCircleUpIconThinClassic,
  },
  "duotone": {
    "default": ChevronCircleUpIconDefaultDuotone,
    "light": ChevronCircleUpIconLightDuotone,
    "regular": ChevronCircleUpIconRegularDuotone,
    "thin": ChevronCircleUpIconThinDuotone,
  },
  "sharp": {
    "light": ChevronCircleUpIconLightSharp,
    "regular": ChevronCircleUpIconRegularSharp,
    "solid": ChevronCircleUpIconSolidSharp,
    "thin": ChevronCircleUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChevronCircleUpIconLightSharpDuotone,
    "regular": ChevronCircleUpIconRegularSharpDuotone,
    "solid": ChevronCircleUpIconSolidSharpDuotone,
    "thin": ChevronCircleUpIconThinSharpDuotone,
  },
};

export const ChevronCircleUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
