import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowLeftToLineIconLight as ArrowLeftToLineIconLightClassic, ArrowLeftToLineIconRegular as ArrowLeftToLineIconRegularClassic, ArrowLeftToLineIconSolid as ArrowLeftToLineIconSolidClassic, ArrowLeftToLineIconThin as ArrowLeftToLineIconThinClassic } from "../static/classic/a.js";
import { ArrowLeftToLineIconDefault as ArrowLeftToLineIconDefaultDuotone, ArrowLeftToLineIconLight as ArrowLeftToLineIconLightDuotone, ArrowLeftToLineIconRegular as ArrowLeftToLineIconRegularDuotone, ArrowLeftToLineIconThin as ArrowLeftToLineIconThinDuotone } from "../static/duotone/a.js";
import { ArrowLeftToLineIconLight as ArrowLeftToLineIconLightSharp, ArrowLeftToLineIconRegular as ArrowLeftToLineIconRegularSharp, ArrowLeftToLineIconSolid as ArrowLeftToLineIconSolidSharp, ArrowLeftToLineIconThin as ArrowLeftToLineIconThinSharp } from "../static/sharp/a.js";
import { ArrowLeftToLineIconLight as ArrowLeftToLineIconLightSharpDuotone, ArrowLeftToLineIconRegular as ArrowLeftToLineIconRegularSharpDuotone, ArrowLeftToLineIconSolid as ArrowLeftToLineIconSolidSharpDuotone, ArrowLeftToLineIconThin as ArrowLeftToLineIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowLeftToLineIconLightClassic,
    "regular": ArrowLeftToLineIconRegularClassic,
    "solid": ArrowLeftToLineIconSolidClassic,
    "thin": ArrowLeftToLineIconThinClassic,
  },
  "duotone": {
    "default": ArrowLeftToLineIconDefaultDuotone,
    "light": ArrowLeftToLineIconLightDuotone,
    "regular": ArrowLeftToLineIconRegularDuotone,
    "thin": ArrowLeftToLineIconThinDuotone,
  },
  "sharp": {
    "light": ArrowLeftToLineIconLightSharp,
    "regular": ArrowLeftToLineIconRegularSharp,
    "solid": ArrowLeftToLineIconSolidSharp,
    "thin": ArrowLeftToLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowLeftToLineIconLightSharpDuotone,
    "regular": ArrowLeftToLineIconRegularSharpDuotone,
    "solid": ArrowLeftToLineIconSolidSharpDuotone,
    "thin": ArrowLeftToLineIconThinSharpDuotone,
  },
};

export const ArrowLeftToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
