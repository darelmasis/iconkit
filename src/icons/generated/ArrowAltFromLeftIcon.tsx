import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowAltFromLeftIconLight as ArrowAltFromLeftIconLightClassic, ArrowAltFromLeftIconRegular as ArrowAltFromLeftIconRegularClassic, ArrowAltFromLeftIconSolid as ArrowAltFromLeftIconSolidClassic, ArrowAltFromLeftIconThin as ArrowAltFromLeftIconThinClassic } from "../static/classic/a.js";
import { ArrowAltFromLeftIconDefault as ArrowAltFromLeftIconDefaultDuotone, ArrowAltFromLeftIconLight as ArrowAltFromLeftIconLightDuotone, ArrowAltFromLeftIconRegular as ArrowAltFromLeftIconRegularDuotone, ArrowAltFromLeftIconThin as ArrowAltFromLeftIconThinDuotone } from "../static/duotone/a.js";
import { ArrowAltFromLeftIconLight as ArrowAltFromLeftIconLightSharp, ArrowAltFromLeftIconRegular as ArrowAltFromLeftIconRegularSharp, ArrowAltFromLeftIconSolid as ArrowAltFromLeftIconSolidSharp, ArrowAltFromLeftIconThin as ArrowAltFromLeftIconThinSharp } from "../static/sharp/a.js";
import { ArrowAltFromLeftIconLight as ArrowAltFromLeftIconLightSharpDuotone, ArrowAltFromLeftIconRegular as ArrowAltFromLeftIconRegularSharpDuotone, ArrowAltFromLeftIconSolid as ArrowAltFromLeftIconSolidSharpDuotone, ArrowAltFromLeftIconThin as ArrowAltFromLeftIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowAltFromLeftIconLightClassic,
    "regular": ArrowAltFromLeftIconRegularClassic,
    "solid": ArrowAltFromLeftIconSolidClassic,
    "thin": ArrowAltFromLeftIconThinClassic,
  },
  "duotone": {
    "default": ArrowAltFromLeftIconDefaultDuotone,
    "light": ArrowAltFromLeftIconLightDuotone,
    "regular": ArrowAltFromLeftIconRegularDuotone,
    "thin": ArrowAltFromLeftIconThinDuotone,
  },
  "sharp": {
    "light": ArrowAltFromLeftIconLightSharp,
    "regular": ArrowAltFromLeftIconRegularSharp,
    "solid": ArrowAltFromLeftIconSolidSharp,
    "thin": ArrowAltFromLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowAltFromLeftIconLightSharpDuotone,
    "regular": ArrowAltFromLeftIconRegularSharpDuotone,
    "solid": ArrowAltFromLeftIconSolidSharpDuotone,
    "thin": ArrowAltFromLeftIconThinSharpDuotone,
  },
};

export const ArrowAltFromLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
