import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowDownLongToLineIconLight as ArrowDownLongToLineIconLightClassic, ArrowDownLongToLineIconRegular as ArrowDownLongToLineIconRegularClassic, ArrowDownLongToLineIconSolid as ArrowDownLongToLineIconSolidClassic, ArrowDownLongToLineIconThin as ArrowDownLongToLineIconThinClassic } from "../static/classic/a.js";
import { ArrowDownLongToLineIconDefault as ArrowDownLongToLineIconDefaultDuotone, ArrowDownLongToLineIconLight as ArrowDownLongToLineIconLightDuotone, ArrowDownLongToLineIconRegular as ArrowDownLongToLineIconRegularDuotone, ArrowDownLongToLineIconThin as ArrowDownLongToLineIconThinDuotone } from "../static/duotone/a.js";
import { ArrowDownLongToLineIconLight as ArrowDownLongToLineIconLightSharp, ArrowDownLongToLineIconRegular as ArrowDownLongToLineIconRegularSharp, ArrowDownLongToLineIconSolid as ArrowDownLongToLineIconSolidSharp, ArrowDownLongToLineIconThin as ArrowDownLongToLineIconThinSharp } from "../static/sharp/a.js";
import { ArrowDownLongToLineIconLight as ArrowDownLongToLineIconLightSharpDuotone, ArrowDownLongToLineIconRegular as ArrowDownLongToLineIconRegularSharpDuotone, ArrowDownLongToLineIconSolid as ArrowDownLongToLineIconSolidSharpDuotone, ArrowDownLongToLineIconThin as ArrowDownLongToLineIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowDownLongToLineIconLightClassic,
    "regular": ArrowDownLongToLineIconRegularClassic,
    "solid": ArrowDownLongToLineIconSolidClassic,
    "thin": ArrowDownLongToLineIconThinClassic,
  },
  "duotone": {
    "default": ArrowDownLongToLineIconDefaultDuotone,
    "light": ArrowDownLongToLineIconLightDuotone,
    "regular": ArrowDownLongToLineIconRegularDuotone,
    "thin": ArrowDownLongToLineIconThinDuotone,
  },
  "sharp": {
    "light": ArrowDownLongToLineIconLightSharp,
    "regular": ArrowDownLongToLineIconRegularSharp,
    "solid": ArrowDownLongToLineIconSolidSharp,
    "thin": ArrowDownLongToLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowDownLongToLineIconLightSharpDuotone,
    "regular": ArrowDownLongToLineIconRegularSharpDuotone,
    "solid": ArrowDownLongToLineIconSolidSharpDuotone,
    "thin": ArrowDownLongToLineIconThinSharpDuotone,
  },
};

export const ArrowDownLongToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
