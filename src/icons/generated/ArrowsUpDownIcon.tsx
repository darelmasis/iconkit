import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsUpDownIconLight as ArrowsUpDownIconLightClassic, ArrowsUpDownIconRegular as ArrowsUpDownIconRegularClassic, ArrowsUpDownIconSolid as ArrowsUpDownIconSolidClassic, ArrowsUpDownIconThin as ArrowsUpDownIconThinClassic } from "../static/classic/a.js";
import { ArrowsUpDownIconDefault as ArrowsUpDownIconDefaultDuotone, ArrowsUpDownIconLight as ArrowsUpDownIconLightDuotone, ArrowsUpDownIconRegular as ArrowsUpDownIconRegularDuotone, ArrowsUpDownIconThin as ArrowsUpDownIconThinDuotone } from "../static/duotone/a.js";
import { ArrowsUpDownIconLight as ArrowsUpDownIconLightSharp, ArrowsUpDownIconRegular as ArrowsUpDownIconRegularSharp, ArrowsUpDownIconSolid as ArrowsUpDownIconSolidSharp, ArrowsUpDownIconThin as ArrowsUpDownIconThinSharp } from "../static/sharp/a.js";
import { ArrowsUpDownIconLight as ArrowsUpDownIconLightSharpDuotone, ArrowsUpDownIconRegular as ArrowsUpDownIconRegularSharpDuotone, ArrowsUpDownIconSolid as ArrowsUpDownIconSolidSharpDuotone, ArrowsUpDownIconThin as ArrowsUpDownIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowsUpDownIconLightClassic,
    "regular": ArrowsUpDownIconRegularClassic,
    "solid": ArrowsUpDownIconSolidClassic,
    "thin": ArrowsUpDownIconThinClassic,
  },
  "duotone": {
    "default": ArrowsUpDownIconDefaultDuotone,
    "light": ArrowsUpDownIconLightDuotone,
    "regular": ArrowsUpDownIconRegularDuotone,
    "thin": ArrowsUpDownIconThinDuotone,
  },
  "sharp": {
    "light": ArrowsUpDownIconLightSharp,
    "regular": ArrowsUpDownIconRegularSharp,
    "solid": ArrowsUpDownIconSolidSharp,
    "thin": ArrowsUpDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsUpDownIconLightSharpDuotone,
    "regular": ArrowsUpDownIconRegularSharpDuotone,
    "solid": ArrowsUpDownIconSolidSharpDuotone,
    "thin": ArrowsUpDownIconThinSharpDuotone,
  },
};

export const ArrowsUpDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
