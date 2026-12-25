import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowAltRightIconLight as ArrowAltRightIconLightClassic, ArrowAltRightIconRegular as ArrowAltRightIconRegularClassic, ArrowAltRightIconSolid as ArrowAltRightIconSolidClassic, ArrowAltRightIconThin as ArrowAltRightIconThinClassic } from "../static/classic/a.js";
import { ArrowAltRightIconDefault as ArrowAltRightIconDefaultDuotone, ArrowAltRightIconLight as ArrowAltRightIconLightDuotone, ArrowAltRightIconRegular as ArrowAltRightIconRegularDuotone, ArrowAltRightIconThin as ArrowAltRightIconThinDuotone } from "../static/duotone/a.js";
import { ArrowAltRightIconLight as ArrowAltRightIconLightSharp, ArrowAltRightIconRegular as ArrowAltRightIconRegularSharp, ArrowAltRightIconSolid as ArrowAltRightIconSolidSharp, ArrowAltRightIconThin as ArrowAltRightIconThinSharp } from "../static/sharp/a.js";
import { ArrowAltRightIconLight as ArrowAltRightIconLightSharpDuotone, ArrowAltRightIconRegular as ArrowAltRightIconRegularSharpDuotone, ArrowAltRightIconSolid as ArrowAltRightIconSolidSharpDuotone, ArrowAltRightIconThin as ArrowAltRightIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowAltRightIconLightClassic,
    "regular": ArrowAltRightIconRegularClassic,
    "solid": ArrowAltRightIconSolidClassic,
    "thin": ArrowAltRightIconThinClassic,
  },
  "duotone": {
    "default": ArrowAltRightIconDefaultDuotone,
    "light": ArrowAltRightIconLightDuotone,
    "regular": ArrowAltRightIconRegularDuotone,
    "thin": ArrowAltRightIconThinDuotone,
  },
  "sharp": {
    "light": ArrowAltRightIconLightSharp,
    "regular": ArrowAltRightIconRegularSharp,
    "solid": ArrowAltRightIconSolidSharp,
    "thin": ArrowAltRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowAltRightIconLightSharpDuotone,
    "regular": ArrowAltRightIconRegularSharpDuotone,
    "solid": ArrowAltRightIconSolidSharpDuotone,
    "thin": ArrowAltRightIconThinSharpDuotone,
  },
};

export const ArrowAltRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
