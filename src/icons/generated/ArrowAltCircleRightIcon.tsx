import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowAltCircleRightIconLight as ArrowAltCircleRightIconLightClassic, ArrowAltCircleRightIconRegular as ArrowAltCircleRightIconRegularClassic, ArrowAltCircleRightIconSolid as ArrowAltCircleRightIconSolidClassic, ArrowAltCircleRightIconThin as ArrowAltCircleRightIconThinClassic } from "../static/classic/a.js";
import { ArrowAltCircleRightIconDefault as ArrowAltCircleRightIconDefaultDuotone, ArrowAltCircleRightIconLight as ArrowAltCircleRightIconLightDuotone, ArrowAltCircleRightIconRegular as ArrowAltCircleRightIconRegularDuotone, ArrowAltCircleRightIconThin as ArrowAltCircleRightIconThinDuotone } from "../static/duotone/a.js";
import { ArrowAltCircleRightIconLight as ArrowAltCircleRightIconLightSharp, ArrowAltCircleRightIconRegular as ArrowAltCircleRightIconRegularSharp, ArrowAltCircleRightIconSolid as ArrowAltCircleRightIconSolidSharp, ArrowAltCircleRightIconThin as ArrowAltCircleRightIconThinSharp } from "../static/sharp/a.js";
import { ArrowAltCircleRightIconLight as ArrowAltCircleRightIconLightSharpDuotone, ArrowAltCircleRightIconRegular as ArrowAltCircleRightIconRegularSharpDuotone, ArrowAltCircleRightIconSolid as ArrowAltCircleRightIconSolidSharpDuotone, ArrowAltCircleRightIconThin as ArrowAltCircleRightIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowAltCircleRightIconLightClassic,
    "regular": ArrowAltCircleRightIconRegularClassic,
    "solid": ArrowAltCircleRightIconSolidClassic,
    "thin": ArrowAltCircleRightIconThinClassic,
  },
  "duotone": {
    "default": ArrowAltCircleRightIconDefaultDuotone,
    "light": ArrowAltCircleRightIconLightDuotone,
    "regular": ArrowAltCircleRightIconRegularDuotone,
    "thin": ArrowAltCircleRightIconThinDuotone,
  },
  "sharp": {
    "light": ArrowAltCircleRightIconLightSharp,
    "regular": ArrowAltCircleRightIconRegularSharp,
    "solid": ArrowAltCircleRightIconSolidSharp,
    "thin": ArrowAltCircleRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowAltCircleRightIconLightSharpDuotone,
    "regular": ArrowAltCircleRightIconRegularSharpDuotone,
    "solid": ArrowAltCircleRightIconSolidSharpDuotone,
    "thin": ArrowAltCircleRightIconThinSharpDuotone,
  },
};

export const ArrowAltCircleRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
