import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsToCircleIconLight as ArrowsToCircleIconLightClassic, ArrowsToCircleIconRegular as ArrowsToCircleIconRegularClassic, ArrowsToCircleIconSolid as ArrowsToCircleIconSolidClassic, ArrowsToCircleIconThin as ArrowsToCircleIconThinClassic } from "../static/classic/a.js";
import { ArrowsToCircleIconDefault as ArrowsToCircleIconDefaultDuotone, ArrowsToCircleIconLight as ArrowsToCircleIconLightDuotone, ArrowsToCircleIconRegular as ArrowsToCircleIconRegularDuotone, ArrowsToCircleIconThin as ArrowsToCircleIconThinDuotone } from "../static/duotone/a.js";
import { ArrowsToCircleIconLight as ArrowsToCircleIconLightSharp, ArrowsToCircleIconRegular as ArrowsToCircleIconRegularSharp, ArrowsToCircleIconSolid as ArrowsToCircleIconSolidSharp, ArrowsToCircleIconThin as ArrowsToCircleIconThinSharp } from "../static/sharp/a.js";
import { ArrowsToCircleIconLight as ArrowsToCircleIconLightSharpDuotone, ArrowsToCircleIconRegular as ArrowsToCircleIconRegularSharpDuotone, ArrowsToCircleIconSolid as ArrowsToCircleIconSolidSharpDuotone, ArrowsToCircleIconThin as ArrowsToCircleIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowsToCircleIconLightClassic,
    "regular": ArrowsToCircleIconRegularClassic,
    "solid": ArrowsToCircleIconSolidClassic,
    "thin": ArrowsToCircleIconThinClassic,
  },
  "duotone": {
    "default": ArrowsToCircleIconDefaultDuotone,
    "light": ArrowsToCircleIconLightDuotone,
    "regular": ArrowsToCircleIconRegularDuotone,
    "thin": ArrowsToCircleIconThinDuotone,
  },
  "sharp": {
    "light": ArrowsToCircleIconLightSharp,
    "regular": ArrowsToCircleIconRegularSharp,
    "solid": ArrowsToCircleIconSolidSharp,
    "thin": ArrowsToCircleIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsToCircleIconLightSharpDuotone,
    "regular": ArrowsToCircleIconRegularSharpDuotone,
    "solid": ArrowsToCircleIconSolidSharpDuotone,
    "thin": ArrowsToCircleIconThinSharpDuotone,
  },
};

export const ArrowsToCircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
