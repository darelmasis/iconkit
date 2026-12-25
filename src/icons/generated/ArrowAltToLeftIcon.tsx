import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowAltToLeftIconLight as ArrowAltToLeftIconLightClassic, ArrowAltToLeftIconRegular as ArrowAltToLeftIconRegularClassic, ArrowAltToLeftIconSolid as ArrowAltToLeftIconSolidClassic, ArrowAltToLeftIconThin as ArrowAltToLeftIconThinClassic } from "../static/classic/a.js";
import { ArrowAltToLeftIconDefault as ArrowAltToLeftIconDefaultDuotone, ArrowAltToLeftIconLight as ArrowAltToLeftIconLightDuotone, ArrowAltToLeftIconRegular as ArrowAltToLeftIconRegularDuotone, ArrowAltToLeftIconThin as ArrowAltToLeftIconThinDuotone } from "../static/duotone/a.js";
import { ArrowAltToLeftIconLight as ArrowAltToLeftIconLightSharp, ArrowAltToLeftIconRegular as ArrowAltToLeftIconRegularSharp, ArrowAltToLeftIconSolid as ArrowAltToLeftIconSolidSharp, ArrowAltToLeftIconThin as ArrowAltToLeftIconThinSharp } from "../static/sharp/a.js";
import { ArrowAltToLeftIconLight as ArrowAltToLeftIconLightSharpDuotone, ArrowAltToLeftIconRegular as ArrowAltToLeftIconRegularSharpDuotone, ArrowAltToLeftIconSolid as ArrowAltToLeftIconSolidSharpDuotone, ArrowAltToLeftIconThin as ArrowAltToLeftIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowAltToLeftIconLightClassic,
    "regular": ArrowAltToLeftIconRegularClassic,
    "solid": ArrowAltToLeftIconSolidClassic,
    "thin": ArrowAltToLeftIconThinClassic,
  },
  "duotone": {
    "default": ArrowAltToLeftIconDefaultDuotone,
    "light": ArrowAltToLeftIconLightDuotone,
    "regular": ArrowAltToLeftIconRegularDuotone,
    "thin": ArrowAltToLeftIconThinDuotone,
  },
  "sharp": {
    "light": ArrowAltToLeftIconLightSharp,
    "regular": ArrowAltToLeftIconRegularSharp,
    "solid": ArrowAltToLeftIconSolidSharp,
    "thin": ArrowAltToLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowAltToLeftIconLightSharpDuotone,
    "regular": ArrowAltToLeftIconRegularSharpDuotone,
    "solid": ArrowAltToLeftIconSolidSharpDuotone,
    "thin": ArrowAltToLeftIconThinSharpDuotone,
  },
};

export const ArrowAltToLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
