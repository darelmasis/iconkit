import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowAltToRightIconLight as ArrowAltToRightIconLightClassic, ArrowAltToRightIconRegular as ArrowAltToRightIconRegularClassic, ArrowAltToRightIconSolid as ArrowAltToRightIconSolidClassic, ArrowAltToRightIconThin as ArrowAltToRightIconThinClassic } from "../static/classic/a.js";
import { ArrowAltToRightIconDefault as ArrowAltToRightIconDefaultDuotone, ArrowAltToRightIconLight as ArrowAltToRightIconLightDuotone, ArrowAltToRightIconRegular as ArrowAltToRightIconRegularDuotone, ArrowAltToRightIconThin as ArrowAltToRightIconThinDuotone } from "../static/duotone/a.js";
import { ArrowAltToRightIconLight as ArrowAltToRightIconLightSharp, ArrowAltToRightIconRegular as ArrowAltToRightIconRegularSharp, ArrowAltToRightIconSolid as ArrowAltToRightIconSolidSharp, ArrowAltToRightIconThin as ArrowAltToRightIconThinSharp } from "../static/sharp/a.js";
import { ArrowAltToRightIconLight as ArrowAltToRightIconLightSharpDuotone, ArrowAltToRightIconRegular as ArrowAltToRightIconRegularSharpDuotone, ArrowAltToRightIconSolid as ArrowAltToRightIconSolidSharpDuotone, ArrowAltToRightIconThin as ArrowAltToRightIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowAltToRightIconLightClassic,
    "regular": ArrowAltToRightIconRegularClassic,
    "solid": ArrowAltToRightIconSolidClassic,
    "thin": ArrowAltToRightIconThinClassic,
  },
  "duotone": {
    "default": ArrowAltToRightIconDefaultDuotone,
    "light": ArrowAltToRightIconLightDuotone,
    "regular": ArrowAltToRightIconRegularDuotone,
    "thin": ArrowAltToRightIconThinDuotone,
  },
  "sharp": {
    "light": ArrowAltToRightIconLightSharp,
    "regular": ArrowAltToRightIconRegularSharp,
    "solid": ArrowAltToRightIconSolidSharp,
    "thin": ArrowAltToRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowAltToRightIconLightSharpDuotone,
    "regular": ArrowAltToRightIconRegularSharpDuotone,
    "solid": ArrowAltToRightIconSolidSharpDuotone,
    "thin": ArrowAltToRightIconThinSharpDuotone,
  },
};

export const ArrowAltToRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
