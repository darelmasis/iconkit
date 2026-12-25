import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowRightToArcIconLight as ArrowRightToArcIconLightClassic, ArrowRightToArcIconRegular as ArrowRightToArcIconRegularClassic, ArrowRightToArcIconSolid as ArrowRightToArcIconSolidClassic, ArrowRightToArcIconThin as ArrowRightToArcIconThinClassic } from "../static/classic/a.js";
import { ArrowRightToArcIconDefault as ArrowRightToArcIconDefaultDuotone, ArrowRightToArcIconLight as ArrowRightToArcIconLightDuotone, ArrowRightToArcIconRegular as ArrowRightToArcIconRegularDuotone, ArrowRightToArcIconThin as ArrowRightToArcIconThinDuotone } from "../static/duotone/a.js";
import { ArrowRightToArcIconLight as ArrowRightToArcIconLightSharp, ArrowRightToArcIconRegular as ArrowRightToArcIconRegularSharp, ArrowRightToArcIconSolid as ArrowRightToArcIconSolidSharp, ArrowRightToArcIconThin as ArrowRightToArcIconThinSharp } from "../static/sharp/a.js";
import { ArrowRightToArcIconLight as ArrowRightToArcIconLightSharpDuotone, ArrowRightToArcIconRegular as ArrowRightToArcIconRegularSharpDuotone, ArrowRightToArcIconSolid as ArrowRightToArcIconSolidSharpDuotone, ArrowRightToArcIconThin as ArrowRightToArcIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowRightToArcIconLightClassic,
    "regular": ArrowRightToArcIconRegularClassic,
    "solid": ArrowRightToArcIconSolidClassic,
    "thin": ArrowRightToArcIconThinClassic,
  },
  "duotone": {
    "default": ArrowRightToArcIconDefaultDuotone,
    "light": ArrowRightToArcIconLightDuotone,
    "regular": ArrowRightToArcIconRegularDuotone,
    "thin": ArrowRightToArcIconThinDuotone,
  },
  "sharp": {
    "light": ArrowRightToArcIconLightSharp,
    "regular": ArrowRightToArcIconRegularSharp,
    "solid": ArrowRightToArcIconSolidSharp,
    "thin": ArrowRightToArcIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowRightToArcIconLightSharpDuotone,
    "regular": ArrowRightToArcIconRegularSharpDuotone,
    "solid": ArrowRightToArcIconSolidSharpDuotone,
    "thin": ArrowRightToArcIconThinSharpDuotone,
  },
};

export const ArrowRightToArcIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
