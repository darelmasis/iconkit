import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsToLineIconLight as ArrowsToLineIconLightClassic, ArrowsToLineIconRegular as ArrowsToLineIconRegularClassic, ArrowsToLineIconSolid as ArrowsToLineIconSolidClassic, ArrowsToLineIconThin as ArrowsToLineIconThinClassic } from "../static/classic/a.js";
import { ArrowsToLineIconDefault as ArrowsToLineIconDefaultDuotone, ArrowsToLineIconLight as ArrowsToLineIconLightDuotone, ArrowsToLineIconRegular as ArrowsToLineIconRegularDuotone, ArrowsToLineIconThin as ArrowsToLineIconThinDuotone } from "../static/duotone/a.js";
import { ArrowsToLineIconLight as ArrowsToLineIconLightSharp, ArrowsToLineIconRegular as ArrowsToLineIconRegularSharp, ArrowsToLineIconSolid as ArrowsToLineIconSolidSharp, ArrowsToLineIconThin as ArrowsToLineIconThinSharp } from "../static/sharp/a.js";
import { ArrowsToLineIconLight as ArrowsToLineIconLightSharpDuotone, ArrowsToLineIconRegular as ArrowsToLineIconRegularSharpDuotone, ArrowsToLineIconSolid as ArrowsToLineIconSolidSharpDuotone, ArrowsToLineIconThin as ArrowsToLineIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowsToLineIconLightClassic,
    "regular": ArrowsToLineIconRegularClassic,
    "solid": ArrowsToLineIconSolidClassic,
    "thin": ArrowsToLineIconThinClassic,
  },
  "duotone": {
    "default": ArrowsToLineIconDefaultDuotone,
    "light": ArrowsToLineIconLightDuotone,
    "regular": ArrowsToLineIconRegularDuotone,
    "thin": ArrowsToLineIconThinDuotone,
  },
  "sharp": {
    "light": ArrowsToLineIconLightSharp,
    "regular": ArrowsToLineIconRegularSharp,
    "solid": ArrowsToLineIconSolidSharp,
    "thin": ArrowsToLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsToLineIconLightSharpDuotone,
    "regular": ArrowsToLineIconRegularSharpDuotone,
    "solid": ArrowsToLineIconSolidSharpDuotone,
    "thin": ArrowsToLineIconThinSharpDuotone,
  },
};

export const ArrowsToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
