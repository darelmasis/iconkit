import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowLeftLongToLineIconLight as ArrowLeftLongToLineIconLightClassic, ArrowLeftLongToLineIconRegular as ArrowLeftLongToLineIconRegularClassic, ArrowLeftLongToLineIconSolid as ArrowLeftLongToLineIconSolidClassic, ArrowLeftLongToLineIconThin as ArrowLeftLongToLineIconThinClassic } from "../static/classic/a.js";
import { ArrowLeftLongToLineIconDefault as ArrowLeftLongToLineIconDefaultDuotone, ArrowLeftLongToLineIconLight as ArrowLeftLongToLineIconLightDuotone, ArrowLeftLongToLineIconRegular as ArrowLeftLongToLineIconRegularDuotone, ArrowLeftLongToLineIconThin as ArrowLeftLongToLineIconThinDuotone } from "../static/duotone/a.js";
import { ArrowLeftLongToLineIconLight as ArrowLeftLongToLineIconLightSharp, ArrowLeftLongToLineIconRegular as ArrowLeftLongToLineIconRegularSharp, ArrowLeftLongToLineIconSolid as ArrowLeftLongToLineIconSolidSharp, ArrowLeftLongToLineIconThin as ArrowLeftLongToLineIconThinSharp } from "../static/sharp/a.js";
import { ArrowLeftLongToLineIconLight as ArrowLeftLongToLineIconLightSharpDuotone, ArrowLeftLongToLineIconRegular as ArrowLeftLongToLineIconRegularSharpDuotone, ArrowLeftLongToLineIconSolid as ArrowLeftLongToLineIconSolidSharpDuotone, ArrowLeftLongToLineIconThin as ArrowLeftLongToLineIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowLeftLongToLineIconLightClassic,
    "regular": ArrowLeftLongToLineIconRegularClassic,
    "solid": ArrowLeftLongToLineIconSolidClassic,
    "thin": ArrowLeftLongToLineIconThinClassic,
  },
  "duotone": {
    "default": ArrowLeftLongToLineIconDefaultDuotone,
    "light": ArrowLeftLongToLineIconLightDuotone,
    "regular": ArrowLeftLongToLineIconRegularDuotone,
    "thin": ArrowLeftLongToLineIconThinDuotone,
  },
  "sharp": {
    "light": ArrowLeftLongToLineIconLightSharp,
    "regular": ArrowLeftLongToLineIconRegularSharp,
    "solid": ArrowLeftLongToLineIconSolidSharp,
    "thin": ArrowLeftLongToLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowLeftLongToLineIconLightSharpDuotone,
    "regular": ArrowLeftLongToLineIconRegularSharpDuotone,
    "solid": ArrowLeftLongToLineIconSolidSharpDuotone,
    "thin": ArrowLeftLongToLineIconThinSharpDuotone,
  },
};

export const ArrowLeftLongToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
