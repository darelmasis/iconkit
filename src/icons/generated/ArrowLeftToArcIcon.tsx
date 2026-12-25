import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowLeftToArcIconLight as ArrowLeftToArcIconLightClassic, ArrowLeftToArcIconRegular as ArrowLeftToArcIconRegularClassic, ArrowLeftToArcIconSolid as ArrowLeftToArcIconSolidClassic, ArrowLeftToArcIconThin as ArrowLeftToArcIconThinClassic } from "../static/classic/a.js";
import { ArrowLeftToArcIconDefault as ArrowLeftToArcIconDefaultDuotone, ArrowLeftToArcIconLight as ArrowLeftToArcIconLightDuotone, ArrowLeftToArcIconRegular as ArrowLeftToArcIconRegularDuotone, ArrowLeftToArcIconThin as ArrowLeftToArcIconThinDuotone } from "../static/duotone/a.js";
import { ArrowLeftToArcIconLight as ArrowLeftToArcIconLightSharp, ArrowLeftToArcIconRegular as ArrowLeftToArcIconRegularSharp, ArrowLeftToArcIconSolid as ArrowLeftToArcIconSolidSharp, ArrowLeftToArcIconThin as ArrowLeftToArcIconThinSharp } from "../static/sharp/a.js";
import { ArrowLeftToArcIconLight as ArrowLeftToArcIconLightSharpDuotone, ArrowLeftToArcIconRegular as ArrowLeftToArcIconRegularSharpDuotone, ArrowLeftToArcIconSolid as ArrowLeftToArcIconSolidSharpDuotone, ArrowLeftToArcIconThin as ArrowLeftToArcIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowLeftToArcIconLightClassic,
    "regular": ArrowLeftToArcIconRegularClassic,
    "solid": ArrowLeftToArcIconSolidClassic,
    "thin": ArrowLeftToArcIconThinClassic,
  },
  "duotone": {
    "default": ArrowLeftToArcIconDefaultDuotone,
    "light": ArrowLeftToArcIconLightDuotone,
    "regular": ArrowLeftToArcIconRegularDuotone,
    "thin": ArrowLeftToArcIconThinDuotone,
  },
  "sharp": {
    "light": ArrowLeftToArcIconLightSharp,
    "regular": ArrowLeftToArcIconRegularSharp,
    "solid": ArrowLeftToArcIconSolidSharp,
    "thin": ArrowLeftToArcIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowLeftToArcIconLightSharpDuotone,
    "regular": ArrowLeftToArcIconRegularSharpDuotone,
    "solid": ArrowLeftToArcIconSolidSharpDuotone,
    "thin": ArrowLeftToArcIconThinSharpDuotone,
  },
};

export const ArrowLeftToArcIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
