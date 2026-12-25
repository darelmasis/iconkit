import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsHIconLight as ArrowsHIconLightClassic, ArrowsHIconRegular as ArrowsHIconRegularClassic, ArrowsHIconSolid as ArrowsHIconSolidClassic, ArrowsHIconThin as ArrowsHIconThinClassic } from "../static/classic/a.js";
import { ArrowsHIconDefault as ArrowsHIconDefaultDuotone, ArrowsHIconLight as ArrowsHIconLightDuotone, ArrowsHIconRegular as ArrowsHIconRegularDuotone, ArrowsHIconThin as ArrowsHIconThinDuotone } from "../static/duotone/a.js";
import { ArrowsHIconLight as ArrowsHIconLightSharp, ArrowsHIconRegular as ArrowsHIconRegularSharp, ArrowsHIconSolid as ArrowsHIconSolidSharp, ArrowsHIconThin as ArrowsHIconThinSharp } from "../static/sharp/a.js";
import { ArrowsHIconLight as ArrowsHIconLightSharpDuotone, ArrowsHIconRegular as ArrowsHIconRegularSharpDuotone, ArrowsHIconSolid as ArrowsHIconSolidSharpDuotone, ArrowsHIconThin as ArrowsHIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowsHIconLightClassic,
    "regular": ArrowsHIconRegularClassic,
    "solid": ArrowsHIconSolidClassic,
    "thin": ArrowsHIconThinClassic,
  },
  "duotone": {
    "default": ArrowsHIconDefaultDuotone,
    "light": ArrowsHIconLightDuotone,
    "regular": ArrowsHIconRegularDuotone,
    "thin": ArrowsHIconThinDuotone,
  },
  "sharp": {
    "light": ArrowsHIconLightSharp,
    "regular": ArrowsHIconRegularSharp,
    "solid": ArrowsHIconSolidSharp,
    "thin": ArrowsHIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsHIconLightSharpDuotone,
    "regular": ArrowsHIconRegularSharpDuotone,
    "solid": ArrowsHIconSolidSharpDuotone,
    "thin": ArrowsHIconThinSharpDuotone,
  },
};

export const ArrowsHIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
