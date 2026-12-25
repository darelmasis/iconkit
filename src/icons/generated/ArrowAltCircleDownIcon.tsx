import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowAltCircleDownIconLight as ArrowAltCircleDownIconLightClassic, ArrowAltCircleDownIconRegular as ArrowAltCircleDownIconRegularClassic, ArrowAltCircleDownIconSolid as ArrowAltCircleDownIconSolidClassic, ArrowAltCircleDownIconThin as ArrowAltCircleDownIconThinClassic } from "../static/classic/a.js";
import { ArrowAltCircleDownIconDefault as ArrowAltCircleDownIconDefaultDuotone, ArrowAltCircleDownIconLight as ArrowAltCircleDownIconLightDuotone, ArrowAltCircleDownIconRegular as ArrowAltCircleDownIconRegularDuotone, ArrowAltCircleDownIconThin as ArrowAltCircleDownIconThinDuotone } from "../static/duotone/a.js";
import { ArrowAltCircleDownIconLight as ArrowAltCircleDownIconLightSharp, ArrowAltCircleDownIconRegular as ArrowAltCircleDownIconRegularSharp, ArrowAltCircleDownIconSolid as ArrowAltCircleDownIconSolidSharp, ArrowAltCircleDownIconThin as ArrowAltCircleDownIconThinSharp } from "../static/sharp/a.js";
import { ArrowAltCircleDownIconLight as ArrowAltCircleDownIconLightSharpDuotone, ArrowAltCircleDownIconRegular as ArrowAltCircleDownIconRegularSharpDuotone, ArrowAltCircleDownIconSolid as ArrowAltCircleDownIconSolidSharpDuotone, ArrowAltCircleDownIconThin as ArrowAltCircleDownIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowAltCircleDownIconLightClassic,
    "regular": ArrowAltCircleDownIconRegularClassic,
    "solid": ArrowAltCircleDownIconSolidClassic,
    "thin": ArrowAltCircleDownIconThinClassic,
  },
  "duotone": {
    "default": ArrowAltCircleDownIconDefaultDuotone,
    "light": ArrowAltCircleDownIconLightDuotone,
    "regular": ArrowAltCircleDownIconRegularDuotone,
    "thin": ArrowAltCircleDownIconThinDuotone,
  },
  "sharp": {
    "light": ArrowAltCircleDownIconLightSharp,
    "regular": ArrowAltCircleDownIconRegularSharp,
    "solid": ArrowAltCircleDownIconSolidSharp,
    "thin": ArrowAltCircleDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowAltCircleDownIconLightSharpDuotone,
    "regular": ArrowAltCircleDownIconRegularSharpDuotone,
    "solid": ArrowAltCircleDownIconSolidSharpDuotone,
    "thin": ArrowAltCircleDownIconThinSharpDuotone,
  },
};

export const ArrowAltCircleDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
