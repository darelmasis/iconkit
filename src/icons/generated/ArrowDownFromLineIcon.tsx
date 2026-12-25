import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowDownFromLineIconLight as ArrowDownFromLineIconLightClassic, ArrowDownFromLineIconRegular as ArrowDownFromLineIconRegularClassic, ArrowDownFromLineIconSolid as ArrowDownFromLineIconSolidClassic, ArrowDownFromLineIconThin as ArrowDownFromLineIconThinClassic } from "../static/classic/a.js";
import { ArrowDownFromLineIconDefault as ArrowDownFromLineIconDefaultDuotone, ArrowDownFromLineIconLight as ArrowDownFromLineIconLightDuotone, ArrowDownFromLineIconRegular as ArrowDownFromLineIconRegularDuotone, ArrowDownFromLineIconThin as ArrowDownFromLineIconThinDuotone } from "../static/duotone/a.js";
import { ArrowDownFromLineIconLight as ArrowDownFromLineIconLightSharp, ArrowDownFromLineIconRegular as ArrowDownFromLineIconRegularSharp, ArrowDownFromLineIconSolid as ArrowDownFromLineIconSolidSharp, ArrowDownFromLineIconThin as ArrowDownFromLineIconThinSharp } from "../static/sharp/a.js";
import { ArrowDownFromLineIconLight as ArrowDownFromLineIconLightSharpDuotone, ArrowDownFromLineIconRegular as ArrowDownFromLineIconRegularSharpDuotone, ArrowDownFromLineIconSolid as ArrowDownFromLineIconSolidSharpDuotone, ArrowDownFromLineIconThin as ArrowDownFromLineIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowDownFromLineIconLightClassic,
    "regular": ArrowDownFromLineIconRegularClassic,
    "solid": ArrowDownFromLineIconSolidClassic,
    "thin": ArrowDownFromLineIconThinClassic,
  },
  "duotone": {
    "default": ArrowDownFromLineIconDefaultDuotone,
    "light": ArrowDownFromLineIconLightDuotone,
    "regular": ArrowDownFromLineIconRegularDuotone,
    "thin": ArrowDownFromLineIconThinDuotone,
  },
  "sharp": {
    "light": ArrowDownFromLineIconLightSharp,
    "regular": ArrowDownFromLineIconRegularSharp,
    "solid": ArrowDownFromLineIconSolidSharp,
    "thin": ArrowDownFromLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowDownFromLineIconLightSharpDuotone,
    "regular": ArrowDownFromLineIconRegularSharpDuotone,
    "solid": ArrowDownFromLineIconSolidSharpDuotone,
    "thin": ArrowDownFromLineIconThinSharpDuotone,
  },
};

export const ArrowDownFromLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
