import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowRightLongToLineIconLight as ArrowRightLongToLineIconLightClassic, ArrowRightLongToLineIconRegular as ArrowRightLongToLineIconRegularClassic, ArrowRightLongToLineIconSolid as ArrowRightLongToLineIconSolidClassic, ArrowRightLongToLineIconThin as ArrowRightLongToLineIconThinClassic } from "../static/classic/a.js";
import { ArrowRightLongToLineIconDefault as ArrowRightLongToLineIconDefaultDuotone, ArrowRightLongToLineIconLight as ArrowRightLongToLineIconLightDuotone, ArrowRightLongToLineIconRegular as ArrowRightLongToLineIconRegularDuotone, ArrowRightLongToLineIconThin as ArrowRightLongToLineIconThinDuotone } from "../static/duotone/a.js";
import { ArrowRightLongToLineIconLight as ArrowRightLongToLineIconLightSharp, ArrowRightLongToLineIconRegular as ArrowRightLongToLineIconRegularSharp, ArrowRightLongToLineIconSolid as ArrowRightLongToLineIconSolidSharp, ArrowRightLongToLineIconThin as ArrowRightLongToLineIconThinSharp } from "../static/sharp/a.js";
import { ArrowRightLongToLineIconLight as ArrowRightLongToLineIconLightSharpDuotone, ArrowRightLongToLineIconRegular as ArrowRightLongToLineIconRegularSharpDuotone, ArrowRightLongToLineIconSolid as ArrowRightLongToLineIconSolidSharpDuotone, ArrowRightLongToLineIconThin as ArrowRightLongToLineIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowRightLongToLineIconLightClassic,
    "regular": ArrowRightLongToLineIconRegularClassic,
    "solid": ArrowRightLongToLineIconSolidClassic,
    "thin": ArrowRightLongToLineIconThinClassic,
  },
  "duotone": {
    "default": ArrowRightLongToLineIconDefaultDuotone,
    "light": ArrowRightLongToLineIconLightDuotone,
    "regular": ArrowRightLongToLineIconRegularDuotone,
    "thin": ArrowRightLongToLineIconThinDuotone,
  },
  "sharp": {
    "light": ArrowRightLongToLineIconLightSharp,
    "regular": ArrowRightLongToLineIconRegularSharp,
    "solid": ArrowRightLongToLineIconSolidSharp,
    "thin": ArrowRightLongToLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowRightLongToLineIconLightSharpDuotone,
    "regular": ArrowRightLongToLineIconRegularSharpDuotone,
    "solid": ArrowRightLongToLineIconSolidSharpDuotone,
    "thin": ArrowRightLongToLineIconThinSharpDuotone,
  },
};

export const ArrowRightLongToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
