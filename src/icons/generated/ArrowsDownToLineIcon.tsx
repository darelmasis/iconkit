import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsDownToLineIconLight as ArrowsDownToLineIconLightClassic, ArrowsDownToLineIconRegular as ArrowsDownToLineIconRegularClassic, ArrowsDownToLineIconSolid as ArrowsDownToLineIconSolidClassic, ArrowsDownToLineIconThin as ArrowsDownToLineIconThinClassic } from "../static/classic/a.js";
import { ArrowsDownToLineIconDefault as ArrowsDownToLineIconDefaultDuotone, ArrowsDownToLineIconLight as ArrowsDownToLineIconLightDuotone, ArrowsDownToLineIconRegular as ArrowsDownToLineIconRegularDuotone, ArrowsDownToLineIconThin as ArrowsDownToLineIconThinDuotone } from "../static/duotone/a.js";
import { ArrowsDownToLineIconLight as ArrowsDownToLineIconLightSharp, ArrowsDownToLineIconRegular as ArrowsDownToLineIconRegularSharp, ArrowsDownToLineIconSolid as ArrowsDownToLineIconSolidSharp, ArrowsDownToLineIconThin as ArrowsDownToLineIconThinSharp } from "../static/sharp/a.js";
import { ArrowsDownToLineIconLight as ArrowsDownToLineIconLightSharpDuotone, ArrowsDownToLineIconRegular as ArrowsDownToLineIconRegularSharpDuotone, ArrowsDownToLineIconSolid as ArrowsDownToLineIconSolidSharpDuotone, ArrowsDownToLineIconThin as ArrowsDownToLineIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowsDownToLineIconLightClassic,
    "regular": ArrowsDownToLineIconRegularClassic,
    "solid": ArrowsDownToLineIconSolidClassic,
    "thin": ArrowsDownToLineIconThinClassic,
  },
  "duotone": {
    "default": ArrowsDownToLineIconDefaultDuotone,
    "light": ArrowsDownToLineIconLightDuotone,
    "regular": ArrowsDownToLineIconRegularDuotone,
    "thin": ArrowsDownToLineIconThinDuotone,
  },
  "sharp": {
    "light": ArrowsDownToLineIconLightSharp,
    "regular": ArrowsDownToLineIconRegularSharp,
    "solid": ArrowsDownToLineIconSolidSharp,
    "thin": ArrowsDownToLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsDownToLineIconLightSharpDuotone,
    "regular": ArrowsDownToLineIconRegularSharpDuotone,
    "solid": ArrowsDownToLineIconSolidSharpDuotone,
    "thin": ArrowsDownToLineIconThinSharpDuotone,
  },
};

export const ArrowsDownToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
