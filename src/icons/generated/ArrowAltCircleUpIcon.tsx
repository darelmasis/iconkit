import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowAltCircleUpIconLight as ArrowAltCircleUpIconLightClassic, ArrowAltCircleUpIconRegular as ArrowAltCircleUpIconRegularClassic, ArrowAltCircleUpIconSolid as ArrowAltCircleUpIconSolidClassic, ArrowAltCircleUpIconThin as ArrowAltCircleUpIconThinClassic } from "../static/classic/a.js";
import { ArrowAltCircleUpIconDefault as ArrowAltCircleUpIconDefaultDuotone, ArrowAltCircleUpIconLight as ArrowAltCircleUpIconLightDuotone, ArrowAltCircleUpIconRegular as ArrowAltCircleUpIconRegularDuotone, ArrowAltCircleUpIconThin as ArrowAltCircleUpIconThinDuotone } from "../static/duotone/a.js";
import { ArrowAltCircleUpIconLight as ArrowAltCircleUpIconLightSharp, ArrowAltCircleUpIconRegular as ArrowAltCircleUpIconRegularSharp, ArrowAltCircleUpIconSolid as ArrowAltCircleUpIconSolidSharp, ArrowAltCircleUpIconThin as ArrowAltCircleUpIconThinSharp } from "../static/sharp/a.js";
import { ArrowAltCircleUpIconLight as ArrowAltCircleUpIconLightSharpDuotone, ArrowAltCircleUpIconRegular as ArrowAltCircleUpIconRegularSharpDuotone, ArrowAltCircleUpIconSolid as ArrowAltCircleUpIconSolidSharpDuotone, ArrowAltCircleUpIconThin as ArrowAltCircleUpIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowAltCircleUpIconLightClassic,
    "regular": ArrowAltCircleUpIconRegularClassic,
    "solid": ArrowAltCircleUpIconSolidClassic,
    "thin": ArrowAltCircleUpIconThinClassic,
  },
  "duotone": {
    "default": ArrowAltCircleUpIconDefaultDuotone,
    "light": ArrowAltCircleUpIconLightDuotone,
    "regular": ArrowAltCircleUpIconRegularDuotone,
    "thin": ArrowAltCircleUpIconThinDuotone,
  },
  "sharp": {
    "light": ArrowAltCircleUpIconLightSharp,
    "regular": ArrowAltCircleUpIconRegularSharp,
    "solid": ArrowAltCircleUpIconSolidSharp,
    "thin": ArrowAltCircleUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowAltCircleUpIconLightSharpDuotone,
    "regular": ArrowAltCircleUpIconRegularSharpDuotone,
    "solid": ArrowAltCircleUpIconSolidSharpDuotone,
    "thin": ArrowAltCircleUpIconThinSharpDuotone,
  },
};

export const ArrowAltCircleUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
