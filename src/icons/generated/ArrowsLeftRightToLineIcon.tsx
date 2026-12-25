import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsLeftRightToLineIconLight as ArrowsLeftRightToLineIconLightClassic, ArrowsLeftRightToLineIconRegular as ArrowsLeftRightToLineIconRegularClassic, ArrowsLeftRightToLineIconSolid as ArrowsLeftRightToLineIconSolidClassic, ArrowsLeftRightToLineIconThin as ArrowsLeftRightToLineIconThinClassic } from "../static/classic/a.js";
import { ArrowsLeftRightToLineIconDefault as ArrowsLeftRightToLineIconDefaultDuotone, ArrowsLeftRightToLineIconLight as ArrowsLeftRightToLineIconLightDuotone, ArrowsLeftRightToLineIconRegular as ArrowsLeftRightToLineIconRegularDuotone, ArrowsLeftRightToLineIconThin as ArrowsLeftRightToLineIconThinDuotone } from "../static/duotone/a.js";
import { ArrowsLeftRightToLineIconLight as ArrowsLeftRightToLineIconLightSharp, ArrowsLeftRightToLineIconRegular as ArrowsLeftRightToLineIconRegularSharp, ArrowsLeftRightToLineIconSolid as ArrowsLeftRightToLineIconSolidSharp, ArrowsLeftRightToLineIconThin as ArrowsLeftRightToLineIconThinSharp } from "../static/sharp/a.js";
import { ArrowsLeftRightToLineIconLight as ArrowsLeftRightToLineIconLightSharpDuotone, ArrowsLeftRightToLineIconRegular as ArrowsLeftRightToLineIconRegularSharpDuotone, ArrowsLeftRightToLineIconSolid as ArrowsLeftRightToLineIconSolidSharpDuotone, ArrowsLeftRightToLineIconThin as ArrowsLeftRightToLineIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowsLeftRightToLineIconLightClassic,
    "regular": ArrowsLeftRightToLineIconRegularClassic,
    "solid": ArrowsLeftRightToLineIconSolidClassic,
    "thin": ArrowsLeftRightToLineIconThinClassic,
  },
  "duotone": {
    "default": ArrowsLeftRightToLineIconDefaultDuotone,
    "light": ArrowsLeftRightToLineIconLightDuotone,
    "regular": ArrowsLeftRightToLineIconRegularDuotone,
    "thin": ArrowsLeftRightToLineIconThinDuotone,
  },
  "sharp": {
    "light": ArrowsLeftRightToLineIconLightSharp,
    "regular": ArrowsLeftRightToLineIconRegularSharp,
    "solid": ArrowsLeftRightToLineIconSolidSharp,
    "thin": ArrowsLeftRightToLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsLeftRightToLineIconLightSharpDuotone,
    "regular": ArrowsLeftRightToLineIconRegularSharpDuotone,
    "solid": ArrowsLeftRightToLineIconSolidSharpDuotone,
    "thin": ArrowsLeftRightToLineIconThinSharpDuotone,
  },
};

export const ArrowsLeftRightToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
