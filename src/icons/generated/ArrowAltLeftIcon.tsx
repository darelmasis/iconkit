import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowAltLeftIconLight as ArrowAltLeftIconLightClassic, ArrowAltLeftIconRegular as ArrowAltLeftIconRegularClassic, ArrowAltLeftIconSolid as ArrowAltLeftIconSolidClassic, ArrowAltLeftIconThin as ArrowAltLeftIconThinClassic } from "../static/classic/a.js";
import { ArrowAltLeftIconDefault as ArrowAltLeftIconDefaultDuotone, ArrowAltLeftIconLight as ArrowAltLeftIconLightDuotone, ArrowAltLeftIconRegular as ArrowAltLeftIconRegularDuotone, ArrowAltLeftIconThin as ArrowAltLeftIconThinDuotone } from "../static/duotone/a.js";
import { ArrowAltLeftIconLight as ArrowAltLeftIconLightSharp, ArrowAltLeftIconRegular as ArrowAltLeftIconRegularSharp, ArrowAltLeftIconSolid as ArrowAltLeftIconSolidSharp, ArrowAltLeftIconThin as ArrowAltLeftIconThinSharp } from "../static/sharp/a.js";
import { ArrowAltLeftIconLight as ArrowAltLeftIconLightSharpDuotone, ArrowAltLeftIconRegular as ArrowAltLeftIconRegularSharpDuotone, ArrowAltLeftIconSolid as ArrowAltLeftIconSolidSharpDuotone, ArrowAltLeftIconThin as ArrowAltLeftIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowAltLeftIconLightClassic,
    "regular": ArrowAltLeftIconRegularClassic,
    "solid": ArrowAltLeftIconSolidClassic,
    "thin": ArrowAltLeftIconThinClassic,
  },
  "duotone": {
    "default": ArrowAltLeftIconDefaultDuotone,
    "light": ArrowAltLeftIconLightDuotone,
    "regular": ArrowAltLeftIconRegularDuotone,
    "thin": ArrowAltLeftIconThinDuotone,
  },
  "sharp": {
    "light": ArrowAltLeftIconLightSharp,
    "regular": ArrowAltLeftIconRegularSharp,
    "solid": ArrowAltLeftIconSolidSharp,
    "thin": ArrowAltLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowAltLeftIconLightSharpDuotone,
    "regular": ArrowAltLeftIconRegularSharpDuotone,
    "solid": ArrowAltLeftIconSolidSharpDuotone,
    "thin": ArrowAltLeftIconThinSharpDuotone,
  },
};

export const ArrowAltLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
