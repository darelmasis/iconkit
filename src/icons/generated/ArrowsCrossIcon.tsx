import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsCrossIconLight as ArrowsCrossIconLightClassic, ArrowsCrossIconRegular as ArrowsCrossIconRegularClassic, ArrowsCrossIconSolid as ArrowsCrossIconSolidClassic, ArrowsCrossIconThin as ArrowsCrossIconThinClassic } from "../static/classic/a.js";
import { ArrowsCrossIconDefault as ArrowsCrossIconDefaultDuotone, ArrowsCrossIconLight as ArrowsCrossIconLightDuotone, ArrowsCrossIconRegular as ArrowsCrossIconRegularDuotone, ArrowsCrossIconThin as ArrowsCrossIconThinDuotone } from "../static/duotone/a.js";
import { ArrowsCrossIconLight as ArrowsCrossIconLightSharp, ArrowsCrossIconRegular as ArrowsCrossIconRegularSharp, ArrowsCrossIconSolid as ArrowsCrossIconSolidSharp, ArrowsCrossIconThin as ArrowsCrossIconThinSharp } from "../static/sharp/a.js";
import { ArrowsCrossIconLight as ArrowsCrossIconLightSharpDuotone, ArrowsCrossIconRegular as ArrowsCrossIconRegularSharpDuotone, ArrowsCrossIconSolid as ArrowsCrossIconSolidSharpDuotone, ArrowsCrossIconThin as ArrowsCrossIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowsCrossIconLightClassic,
    "regular": ArrowsCrossIconRegularClassic,
    "solid": ArrowsCrossIconSolidClassic,
    "thin": ArrowsCrossIconThinClassic,
  },
  "duotone": {
    "default": ArrowsCrossIconDefaultDuotone,
    "light": ArrowsCrossIconLightDuotone,
    "regular": ArrowsCrossIconRegularDuotone,
    "thin": ArrowsCrossIconThinDuotone,
  },
  "sharp": {
    "light": ArrowsCrossIconLightSharp,
    "regular": ArrowsCrossIconRegularSharp,
    "solid": ArrowsCrossIconSolidSharp,
    "thin": ArrowsCrossIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsCrossIconLightSharpDuotone,
    "regular": ArrowsCrossIconRegularSharpDuotone,
    "solid": ArrowsCrossIconSolidSharpDuotone,
    "thin": ArrowsCrossIconThinSharpDuotone,
  },
};

export const ArrowsCrossIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
