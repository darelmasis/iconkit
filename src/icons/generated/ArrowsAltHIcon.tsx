import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsAltHIconLight as ArrowsAltHIconLightClassic, ArrowsAltHIconRegular as ArrowsAltHIconRegularClassic, ArrowsAltHIconSolid as ArrowsAltHIconSolidClassic, ArrowsAltHIconThin as ArrowsAltHIconThinClassic } from "../static/classic/a.js";
import { ArrowsAltHIconDefault as ArrowsAltHIconDefaultDuotone, ArrowsAltHIconLight as ArrowsAltHIconLightDuotone, ArrowsAltHIconRegular as ArrowsAltHIconRegularDuotone, ArrowsAltHIconThin as ArrowsAltHIconThinDuotone } from "../static/duotone/a.js";
import { ArrowsAltHIconLight as ArrowsAltHIconLightSharp, ArrowsAltHIconRegular as ArrowsAltHIconRegularSharp, ArrowsAltHIconSolid as ArrowsAltHIconSolidSharp, ArrowsAltHIconThin as ArrowsAltHIconThinSharp } from "../static/sharp/a.js";
import { ArrowsAltHIconLight as ArrowsAltHIconLightSharpDuotone, ArrowsAltHIconRegular as ArrowsAltHIconRegularSharpDuotone, ArrowsAltHIconSolid as ArrowsAltHIconSolidSharpDuotone, ArrowsAltHIconThin as ArrowsAltHIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowsAltHIconLightClassic,
    "regular": ArrowsAltHIconRegularClassic,
    "solid": ArrowsAltHIconSolidClassic,
    "thin": ArrowsAltHIconThinClassic,
  },
  "duotone": {
    "default": ArrowsAltHIconDefaultDuotone,
    "light": ArrowsAltHIconLightDuotone,
    "regular": ArrowsAltHIconRegularDuotone,
    "thin": ArrowsAltHIconThinDuotone,
  },
  "sharp": {
    "light": ArrowsAltHIconLightSharp,
    "regular": ArrowsAltHIconRegularSharp,
    "solid": ArrowsAltHIconSolidSharp,
    "thin": ArrowsAltHIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsAltHIconLightSharpDuotone,
    "regular": ArrowsAltHIconRegularSharpDuotone,
    "solid": ArrowsAltHIconSolidSharpDuotone,
    "thin": ArrowsAltHIconThinSharpDuotone,
  },
};

export const ArrowsAltHIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
