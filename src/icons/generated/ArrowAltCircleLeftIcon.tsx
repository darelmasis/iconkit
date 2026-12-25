import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowAltCircleLeftIconLight as ArrowAltCircleLeftIconLightClassic, ArrowAltCircleLeftIconRegular as ArrowAltCircleLeftIconRegularClassic, ArrowAltCircleLeftIconSolid as ArrowAltCircleLeftIconSolidClassic, ArrowAltCircleLeftIconThin as ArrowAltCircleLeftIconThinClassic } from "../static/classic/a.js";
import { ArrowAltCircleLeftIconDefault as ArrowAltCircleLeftIconDefaultDuotone, ArrowAltCircleLeftIconLight as ArrowAltCircleLeftIconLightDuotone, ArrowAltCircleLeftIconRegular as ArrowAltCircleLeftIconRegularDuotone, ArrowAltCircleLeftIconThin as ArrowAltCircleLeftIconThinDuotone } from "../static/duotone/a.js";
import { ArrowAltCircleLeftIconLight as ArrowAltCircleLeftIconLightSharp, ArrowAltCircleLeftIconRegular as ArrowAltCircleLeftIconRegularSharp, ArrowAltCircleLeftIconSolid as ArrowAltCircleLeftIconSolidSharp, ArrowAltCircleLeftIconThin as ArrowAltCircleLeftIconThinSharp } from "../static/sharp/a.js";
import { ArrowAltCircleLeftIconLight as ArrowAltCircleLeftIconLightSharpDuotone, ArrowAltCircleLeftIconRegular as ArrowAltCircleLeftIconRegularSharpDuotone, ArrowAltCircleLeftIconSolid as ArrowAltCircleLeftIconSolidSharpDuotone, ArrowAltCircleLeftIconThin as ArrowAltCircleLeftIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowAltCircleLeftIconLightClassic,
    "regular": ArrowAltCircleLeftIconRegularClassic,
    "solid": ArrowAltCircleLeftIconSolidClassic,
    "thin": ArrowAltCircleLeftIconThinClassic,
  },
  "duotone": {
    "default": ArrowAltCircleLeftIconDefaultDuotone,
    "light": ArrowAltCircleLeftIconLightDuotone,
    "regular": ArrowAltCircleLeftIconRegularDuotone,
    "thin": ArrowAltCircleLeftIconThinDuotone,
  },
  "sharp": {
    "light": ArrowAltCircleLeftIconLightSharp,
    "regular": ArrowAltCircleLeftIconRegularSharp,
    "solid": ArrowAltCircleLeftIconSolidSharp,
    "thin": ArrowAltCircleLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowAltCircleLeftIconLightSharpDuotone,
    "regular": ArrowAltCircleLeftIconRegularSharpDuotone,
    "solid": ArrowAltCircleLeftIconSolidSharpDuotone,
    "thin": ArrowAltCircleLeftIconThinSharpDuotone,
  },
};

export const ArrowAltCircleLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
