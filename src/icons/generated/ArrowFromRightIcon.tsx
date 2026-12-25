import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowFromRightIconLight as ArrowFromRightIconLightClassic, ArrowFromRightIconRegular as ArrowFromRightIconRegularClassic, ArrowFromRightIconSolid as ArrowFromRightIconSolidClassic, ArrowFromRightIconThin as ArrowFromRightIconThinClassic } from "../static/classic/a.js";
import { ArrowFromRightIconDefault as ArrowFromRightIconDefaultDuotone, ArrowFromRightIconLight as ArrowFromRightIconLightDuotone, ArrowFromRightIconRegular as ArrowFromRightIconRegularDuotone, ArrowFromRightIconThin as ArrowFromRightIconThinDuotone } from "../static/duotone/a.js";
import { ArrowFromRightIconLight as ArrowFromRightIconLightSharp, ArrowFromRightIconRegular as ArrowFromRightIconRegularSharp, ArrowFromRightIconSolid as ArrowFromRightIconSolidSharp, ArrowFromRightIconThin as ArrowFromRightIconThinSharp } from "../static/sharp/a.js";
import { ArrowFromRightIconLight as ArrowFromRightIconLightSharpDuotone, ArrowFromRightIconRegular as ArrowFromRightIconRegularSharpDuotone, ArrowFromRightIconSolid as ArrowFromRightIconSolidSharpDuotone, ArrowFromRightIconThin as ArrowFromRightIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowFromRightIconLightClassic,
    "regular": ArrowFromRightIconRegularClassic,
    "solid": ArrowFromRightIconSolidClassic,
    "thin": ArrowFromRightIconThinClassic,
  },
  "duotone": {
    "default": ArrowFromRightIconDefaultDuotone,
    "light": ArrowFromRightIconLightDuotone,
    "regular": ArrowFromRightIconRegularDuotone,
    "thin": ArrowFromRightIconThinDuotone,
  },
  "sharp": {
    "light": ArrowFromRightIconLightSharp,
    "regular": ArrowFromRightIconRegularSharp,
    "solid": ArrowFromRightIconSolidSharp,
    "thin": ArrowFromRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowFromRightIconLightSharpDuotone,
    "regular": ArrowFromRightIconRegularSharpDuotone,
    "solid": ArrowFromRightIconSolidSharpDuotone,
    "thin": ArrowFromRightIconThinSharpDuotone,
  },
};

export const ArrowFromRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
