import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUpLongToLineIconLight as ArrowUpLongToLineIconLightClassic, ArrowUpLongToLineIconRegular as ArrowUpLongToLineIconRegularClassic, ArrowUpLongToLineIconSolid as ArrowUpLongToLineIconSolidClassic, ArrowUpLongToLineIconThin as ArrowUpLongToLineIconThinClassic } from "../static/classic/a.js";
import { ArrowUpLongToLineIconDefault as ArrowUpLongToLineIconDefaultDuotone, ArrowUpLongToLineIconLight as ArrowUpLongToLineIconLightDuotone, ArrowUpLongToLineIconRegular as ArrowUpLongToLineIconRegularDuotone, ArrowUpLongToLineIconThin as ArrowUpLongToLineIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUpLongToLineIconLight as ArrowUpLongToLineIconLightSharp, ArrowUpLongToLineIconRegular as ArrowUpLongToLineIconRegularSharp, ArrowUpLongToLineIconSolid as ArrowUpLongToLineIconSolidSharp, ArrowUpLongToLineIconThin as ArrowUpLongToLineIconThinSharp } from "../static/sharp/a.js";
import { ArrowUpLongToLineIconLight as ArrowUpLongToLineIconLightSharpDuotone, ArrowUpLongToLineIconRegular as ArrowUpLongToLineIconRegularSharpDuotone, ArrowUpLongToLineIconSolid as ArrowUpLongToLineIconSolidSharpDuotone, ArrowUpLongToLineIconThin as ArrowUpLongToLineIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUpLongToLineIconLightClassic,
    "regular": ArrowUpLongToLineIconRegularClassic,
    "solid": ArrowUpLongToLineIconSolidClassic,
    "thin": ArrowUpLongToLineIconThinClassic,
  },
  "duotone": {
    "default": ArrowUpLongToLineIconDefaultDuotone,
    "light": ArrowUpLongToLineIconLightDuotone,
    "regular": ArrowUpLongToLineIconRegularDuotone,
    "thin": ArrowUpLongToLineIconThinDuotone,
  },
  "sharp": {
    "light": ArrowUpLongToLineIconLightSharp,
    "regular": ArrowUpLongToLineIconRegularSharp,
    "solid": ArrowUpLongToLineIconSolidSharp,
    "thin": ArrowUpLongToLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUpLongToLineIconLightSharpDuotone,
    "regular": ArrowUpLongToLineIconRegularSharpDuotone,
    "solid": ArrowUpLongToLineIconSolidSharpDuotone,
    "thin": ArrowUpLongToLineIconThinSharpDuotone,
  },
};

export const ArrowUpLongToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
