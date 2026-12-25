import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowDownUpAcrossLineIconLight as ArrowDownUpAcrossLineIconLightClassic, ArrowDownUpAcrossLineIconRegular as ArrowDownUpAcrossLineIconRegularClassic, ArrowDownUpAcrossLineIconSolid as ArrowDownUpAcrossLineIconSolidClassic, ArrowDownUpAcrossLineIconThin as ArrowDownUpAcrossLineIconThinClassic } from "../static/classic/a.js";
import { ArrowDownUpAcrossLineIconDefault as ArrowDownUpAcrossLineIconDefaultDuotone, ArrowDownUpAcrossLineIconLight as ArrowDownUpAcrossLineIconLightDuotone, ArrowDownUpAcrossLineIconRegular as ArrowDownUpAcrossLineIconRegularDuotone, ArrowDownUpAcrossLineIconThin as ArrowDownUpAcrossLineIconThinDuotone } from "../static/duotone/a.js";
import { ArrowDownUpAcrossLineIconLight as ArrowDownUpAcrossLineIconLightSharp, ArrowDownUpAcrossLineIconRegular as ArrowDownUpAcrossLineIconRegularSharp, ArrowDownUpAcrossLineIconSolid as ArrowDownUpAcrossLineIconSolidSharp, ArrowDownUpAcrossLineIconThin as ArrowDownUpAcrossLineIconThinSharp } from "../static/sharp/a.js";
import { ArrowDownUpAcrossLineIconLight as ArrowDownUpAcrossLineIconLightSharpDuotone, ArrowDownUpAcrossLineIconRegular as ArrowDownUpAcrossLineIconRegularSharpDuotone, ArrowDownUpAcrossLineIconSolid as ArrowDownUpAcrossLineIconSolidSharpDuotone, ArrowDownUpAcrossLineIconThin as ArrowDownUpAcrossLineIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowDownUpAcrossLineIconLightClassic,
    "regular": ArrowDownUpAcrossLineIconRegularClassic,
    "solid": ArrowDownUpAcrossLineIconSolidClassic,
    "thin": ArrowDownUpAcrossLineIconThinClassic,
  },
  "duotone": {
    "default": ArrowDownUpAcrossLineIconDefaultDuotone,
    "light": ArrowDownUpAcrossLineIconLightDuotone,
    "regular": ArrowDownUpAcrossLineIconRegularDuotone,
    "thin": ArrowDownUpAcrossLineIconThinDuotone,
  },
  "sharp": {
    "light": ArrowDownUpAcrossLineIconLightSharp,
    "regular": ArrowDownUpAcrossLineIconRegularSharp,
    "solid": ArrowDownUpAcrossLineIconSolidSharp,
    "thin": ArrowDownUpAcrossLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowDownUpAcrossLineIconLightSharpDuotone,
    "regular": ArrowDownUpAcrossLineIconRegularSharpDuotone,
    "solid": ArrowDownUpAcrossLineIconSolidSharpDuotone,
    "thin": ArrowDownUpAcrossLineIconThinSharpDuotone,
  },
};

export const ArrowDownUpAcrossLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
