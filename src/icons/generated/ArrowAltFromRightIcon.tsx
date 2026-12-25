import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowAltFromRightIconLight as ArrowAltFromRightIconLightClassic, ArrowAltFromRightIconRegular as ArrowAltFromRightIconRegularClassic, ArrowAltFromRightIconSolid as ArrowAltFromRightIconSolidClassic, ArrowAltFromRightIconThin as ArrowAltFromRightIconThinClassic } from "../static/classic/a.js";
import { ArrowAltFromRightIconDefault as ArrowAltFromRightIconDefaultDuotone, ArrowAltFromRightIconLight as ArrowAltFromRightIconLightDuotone, ArrowAltFromRightIconRegular as ArrowAltFromRightIconRegularDuotone, ArrowAltFromRightIconThin as ArrowAltFromRightIconThinDuotone } from "../static/duotone/a.js";
import { ArrowAltFromRightIconLight as ArrowAltFromRightIconLightSharp, ArrowAltFromRightIconRegular as ArrowAltFromRightIconRegularSharp, ArrowAltFromRightIconSolid as ArrowAltFromRightIconSolidSharp, ArrowAltFromRightIconThin as ArrowAltFromRightIconThinSharp } from "../static/sharp/a.js";
import { ArrowAltFromRightIconLight as ArrowAltFromRightIconLightSharpDuotone, ArrowAltFromRightIconRegular as ArrowAltFromRightIconRegularSharpDuotone, ArrowAltFromRightIconSolid as ArrowAltFromRightIconSolidSharpDuotone, ArrowAltFromRightIconThin as ArrowAltFromRightIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowAltFromRightIconLightClassic,
    "regular": ArrowAltFromRightIconRegularClassic,
    "solid": ArrowAltFromRightIconSolidClassic,
    "thin": ArrowAltFromRightIconThinClassic,
  },
  "duotone": {
    "default": ArrowAltFromRightIconDefaultDuotone,
    "light": ArrowAltFromRightIconLightDuotone,
    "regular": ArrowAltFromRightIconRegularDuotone,
    "thin": ArrowAltFromRightIconThinDuotone,
  },
  "sharp": {
    "light": ArrowAltFromRightIconLightSharp,
    "regular": ArrowAltFromRightIconRegularSharp,
    "solid": ArrowAltFromRightIconSolidSharp,
    "thin": ArrowAltFromRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowAltFromRightIconLightSharpDuotone,
    "regular": ArrowAltFromRightIconRegularSharpDuotone,
    "solid": ArrowAltFromRightIconSolidSharpDuotone,
    "thin": ArrowAltFromRightIconThinSharpDuotone,
  },
};

export const ArrowAltFromRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
