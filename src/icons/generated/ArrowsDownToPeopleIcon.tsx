import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsDownToPeopleIconLight as ArrowsDownToPeopleIconLightClassic, ArrowsDownToPeopleIconRegular as ArrowsDownToPeopleIconRegularClassic, ArrowsDownToPeopleIconSolid as ArrowsDownToPeopleIconSolidClassic, ArrowsDownToPeopleIconThin as ArrowsDownToPeopleIconThinClassic } from "../static/classic/a.js";
import { ArrowsDownToPeopleIconDefault as ArrowsDownToPeopleIconDefaultDuotone, ArrowsDownToPeopleIconLight as ArrowsDownToPeopleIconLightDuotone, ArrowsDownToPeopleIconRegular as ArrowsDownToPeopleIconRegularDuotone, ArrowsDownToPeopleIconThin as ArrowsDownToPeopleIconThinDuotone } from "../static/duotone/a.js";
import { ArrowsDownToPeopleIconLight as ArrowsDownToPeopleIconLightSharp, ArrowsDownToPeopleIconRegular as ArrowsDownToPeopleIconRegularSharp, ArrowsDownToPeopleIconSolid as ArrowsDownToPeopleIconSolidSharp, ArrowsDownToPeopleIconThin as ArrowsDownToPeopleIconThinSharp } from "../static/sharp/a.js";
import { ArrowsDownToPeopleIconLight as ArrowsDownToPeopleIconLightSharpDuotone, ArrowsDownToPeopleIconRegular as ArrowsDownToPeopleIconRegularSharpDuotone, ArrowsDownToPeopleIconSolid as ArrowsDownToPeopleIconSolidSharpDuotone, ArrowsDownToPeopleIconThin as ArrowsDownToPeopleIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowsDownToPeopleIconLightClassic,
    "regular": ArrowsDownToPeopleIconRegularClassic,
    "solid": ArrowsDownToPeopleIconSolidClassic,
    "thin": ArrowsDownToPeopleIconThinClassic,
  },
  "duotone": {
    "default": ArrowsDownToPeopleIconDefaultDuotone,
    "light": ArrowsDownToPeopleIconLightDuotone,
    "regular": ArrowsDownToPeopleIconRegularDuotone,
    "thin": ArrowsDownToPeopleIconThinDuotone,
  },
  "sharp": {
    "light": ArrowsDownToPeopleIconLightSharp,
    "regular": ArrowsDownToPeopleIconRegularSharp,
    "solid": ArrowsDownToPeopleIconSolidSharp,
    "thin": ArrowsDownToPeopleIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsDownToPeopleIconLightSharpDuotone,
    "regular": ArrowsDownToPeopleIconRegularSharpDuotone,
    "solid": ArrowsDownToPeopleIconSolidSharpDuotone,
    "thin": ArrowsDownToPeopleIconThinSharpDuotone,
  },
};

export const ArrowsDownToPeopleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
