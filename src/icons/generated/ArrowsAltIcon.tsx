import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsAltIconLight as ArrowsAltIconLightClassic, ArrowsAltIconRegular as ArrowsAltIconRegularClassic, ArrowsAltIconSolid as ArrowsAltIconSolidClassic, ArrowsAltIconThin as ArrowsAltIconThinClassic } from "../static/classic/a.js";
import { ArrowsAltIconDefault as ArrowsAltIconDefaultDuotone, ArrowsAltIconLight as ArrowsAltIconLightDuotone, ArrowsAltIconRegular as ArrowsAltIconRegularDuotone, ArrowsAltIconThin as ArrowsAltIconThinDuotone } from "../static/duotone/a.js";
import { ArrowsAltIconLight as ArrowsAltIconLightSharp, ArrowsAltIconRegular as ArrowsAltIconRegularSharp, ArrowsAltIconSolid as ArrowsAltIconSolidSharp, ArrowsAltIconThin as ArrowsAltIconThinSharp } from "../static/sharp/a.js";
import { ArrowsAltIconLight as ArrowsAltIconLightSharpDuotone, ArrowsAltIconRegular as ArrowsAltIconRegularSharpDuotone, ArrowsAltIconSolid as ArrowsAltIconSolidSharpDuotone, ArrowsAltIconThin as ArrowsAltIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowsAltIconLightClassic,
    "regular": ArrowsAltIconRegularClassic,
    "solid": ArrowsAltIconSolidClassic,
    "thin": ArrowsAltIconThinClassic,
  },
  "duotone": {
    "default": ArrowsAltIconDefaultDuotone,
    "light": ArrowsAltIconLightDuotone,
    "regular": ArrowsAltIconRegularDuotone,
    "thin": ArrowsAltIconThinDuotone,
  },
  "sharp": {
    "light": ArrowsAltIconLightSharp,
    "regular": ArrowsAltIconRegularSharp,
    "solid": ArrowsAltIconSolidSharp,
    "thin": ArrowsAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsAltIconLightSharpDuotone,
    "regular": ArrowsAltIconRegularSharpDuotone,
    "solid": ArrowsAltIconSolidSharpDuotone,
    "thin": ArrowsAltIconThinSharpDuotone,
  },
};

export const ArrowsAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
