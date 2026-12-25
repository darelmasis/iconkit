import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsAltVIconLight as ArrowsAltVIconLightClassic, ArrowsAltVIconRegular as ArrowsAltVIconRegularClassic, ArrowsAltVIconSolid as ArrowsAltVIconSolidClassic, ArrowsAltVIconThin as ArrowsAltVIconThinClassic } from "../static/classic/a.js";
import { ArrowsAltVIconDefault as ArrowsAltVIconDefaultDuotone, ArrowsAltVIconLight as ArrowsAltVIconLightDuotone, ArrowsAltVIconRegular as ArrowsAltVIconRegularDuotone, ArrowsAltVIconThin as ArrowsAltVIconThinDuotone } from "../static/duotone/a.js";
import { ArrowsAltVIconLight as ArrowsAltVIconLightSharp, ArrowsAltVIconRegular as ArrowsAltVIconRegularSharp, ArrowsAltVIconSolid as ArrowsAltVIconSolidSharp, ArrowsAltVIconThin as ArrowsAltVIconThinSharp } from "../static/sharp/a.js";
import { ArrowsAltVIconLight as ArrowsAltVIconLightSharpDuotone, ArrowsAltVIconRegular as ArrowsAltVIconRegularSharpDuotone, ArrowsAltVIconSolid as ArrowsAltVIconSolidSharpDuotone, ArrowsAltVIconThin as ArrowsAltVIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowsAltVIconLightClassic,
    "regular": ArrowsAltVIconRegularClassic,
    "solid": ArrowsAltVIconSolidClassic,
    "thin": ArrowsAltVIconThinClassic,
  },
  "duotone": {
    "default": ArrowsAltVIconDefaultDuotone,
    "light": ArrowsAltVIconLightDuotone,
    "regular": ArrowsAltVIconRegularDuotone,
    "thin": ArrowsAltVIconThinDuotone,
  },
  "sharp": {
    "light": ArrowsAltVIconLightSharp,
    "regular": ArrowsAltVIconRegularSharp,
    "solid": ArrowsAltVIconSolidSharp,
    "thin": ArrowsAltVIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsAltVIconLightSharpDuotone,
    "regular": ArrowsAltVIconRegularSharpDuotone,
    "solid": ArrowsAltVIconSolidSharpDuotone,
    "thin": ArrowsAltVIconThinSharpDuotone,
  },
};

export const ArrowsAltVIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
