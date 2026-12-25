import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowLeftArrowRightIconLight as ArrowLeftArrowRightIconLightClassic, ArrowLeftArrowRightIconRegular as ArrowLeftArrowRightIconRegularClassic, ArrowLeftArrowRightIconSolid as ArrowLeftArrowRightIconSolidClassic, ArrowLeftArrowRightIconThin as ArrowLeftArrowRightIconThinClassic } from "../static/classic/a.js";
import { ArrowLeftArrowRightIconDefault as ArrowLeftArrowRightIconDefaultDuotone, ArrowLeftArrowRightIconLight as ArrowLeftArrowRightIconLightDuotone, ArrowLeftArrowRightIconRegular as ArrowLeftArrowRightIconRegularDuotone, ArrowLeftArrowRightIconThin as ArrowLeftArrowRightIconThinDuotone } from "../static/duotone/a.js";
import { ArrowLeftArrowRightIconLight as ArrowLeftArrowRightIconLightSharp, ArrowLeftArrowRightIconRegular as ArrowLeftArrowRightIconRegularSharp, ArrowLeftArrowRightIconSolid as ArrowLeftArrowRightIconSolidSharp, ArrowLeftArrowRightIconThin as ArrowLeftArrowRightIconThinSharp } from "../static/sharp/a.js";
import { ArrowLeftArrowRightIconLight as ArrowLeftArrowRightIconLightSharpDuotone, ArrowLeftArrowRightIconRegular as ArrowLeftArrowRightIconRegularSharpDuotone, ArrowLeftArrowRightIconSolid as ArrowLeftArrowRightIconSolidSharpDuotone, ArrowLeftArrowRightIconThin as ArrowLeftArrowRightIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowLeftArrowRightIconLightClassic,
    "regular": ArrowLeftArrowRightIconRegularClassic,
    "solid": ArrowLeftArrowRightIconSolidClassic,
    "thin": ArrowLeftArrowRightIconThinClassic,
  },
  "duotone": {
    "default": ArrowLeftArrowRightIconDefaultDuotone,
    "light": ArrowLeftArrowRightIconLightDuotone,
    "regular": ArrowLeftArrowRightIconRegularDuotone,
    "thin": ArrowLeftArrowRightIconThinDuotone,
  },
  "sharp": {
    "light": ArrowLeftArrowRightIconLightSharp,
    "regular": ArrowLeftArrowRightIconRegularSharp,
    "solid": ArrowLeftArrowRightIconSolidSharp,
    "thin": ArrowLeftArrowRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowLeftArrowRightIconLightSharpDuotone,
    "regular": ArrowLeftArrowRightIconRegularSharpDuotone,
    "solid": ArrowLeftArrowRightIconSolidSharpDuotone,
    "thin": ArrowLeftArrowRightIconThinSharpDuotone,
  },
};

export const ArrowLeftArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
