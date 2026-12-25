import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsFromLineIconLight as ArrowsFromLineIconLightClassic, ArrowsFromLineIconRegular as ArrowsFromLineIconRegularClassic, ArrowsFromLineIconSolid as ArrowsFromLineIconSolidClassic, ArrowsFromLineIconThin as ArrowsFromLineIconThinClassic } from "../static/classic/a.js";
import { ArrowsFromLineIconDefault as ArrowsFromLineIconDefaultDuotone, ArrowsFromLineIconLight as ArrowsFromLineIconLightDuotone, ArrowsFromLineIconRegular as ArrowsFromLineIconRegularDuotone, ArrowsFromLineIconThin as ArrowsFromLineIconThinDuotone } from "../static/duotone/a.js";
import { ArrowsFromLineIconLight as ArrowsFromLineIconLightSharp, ArrowsFromLineIconRegular as ArrowsFromLineIconRegularSharp, ArrowsFromLineIconSolid as ArrowsFromLineIconSolidSharp, ArrowsFromLineIconThin as ArrowsFromLineIconThinSharp } from "../static/sharp/a.js";
import { ArrowsFromLineIconLight as ArrowsFromLineIconLightSharpDuotone, ArrowsFromLineIconRegular as ArrowsFromLineIconRegularSharpDuotone, ArrowsFromLineIconSolid as ArrowsFromLineIconSolidSharpDuotone, ArrowsFromLineIconThin as ArrowsFromLineIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowsFromLineIconLightClassic,
    "regular": ArrowsFromLineIconRegularClassic,
    "solid": ArrowsFromLineIconSolidClassic,
    "thin": ArrowsFromLineIconThinClassic,
  },
  "duotone": {
    "default": ArrowsFromLineIconDefaultDuotone,
    "light": ArrowsFromLineIconLightDuotone,
    "regular": ArrowsFromLineIconRegularDuotone,
    "thin": ArrowsFromLineIconThinDuotone,
  },
  "sharp": {
    "light": ArrowsFromLineIconLightSharp,
    "regular": ArrowsFromLineIconRegularSharp,
    "solid": ArrowsFromLineIconSolidSharp,
    "thin": ArrowsFromLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsFromLineIconLightSharpDuotone,
    "regular": ArrowsFromLineIconRegularSharpDuotone,
    "solid": ArrowsFromLineIconSolidSharpDuotone,
    "thin": ArrowsFromLineIconThinSharpDuotone,
  },
};

export const ArrowsFromLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
