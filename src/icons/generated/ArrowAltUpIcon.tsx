import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowAltUpIconLight as ArrowAltUpIconLightClassic, ArrowAltUpIconRegular as ArrowAltUpIconRegularClassic, ArrowAltUpIconSolid as ArrowAltUpIconSolidClassic, ArrowAltUpIconThin as ArrowAltUpIconThinClassic } from "../static/classic/a.js";
import { ArrowAltUpIconDefault as ArrowAltUpIconDefaultDuotone, ArrowAltUpIconLight as ArrowAltUpIconLightDuotone, ArrowAltUpIconRegular as ArrowAltUpIconRegularDuotone, ArrowAltUpIconThin as ArrowAltUpIconThinDuotone } from "../static/duotone/a.js";
import { ArrowAltUpIconLight as ArrowAltUpIconLightSharp, ArrowAltUpIconRegular as ArrowAltUpIconRegularSharp, ArrowAltUpIconSolid as ArrowAltUpIconSolidSharp, ArrowAltUpIconThin as ArrowAltUpIconThinSharp } from "../static/sharp/a.js";
import { ArrowAltUpIconLight as ArrowAltUpIconLightSharpDuotone, ArrowAltUpIconRegular as ArrowAltUpIconRegularSharpDuotone, ArrowAltUpIconSolid as ArrowAltUpIconSolidSharpDuotone, ArrowAltUpIconThin as ArrowAltUpIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowAltUpIconLightClassic,
    "regular": ArrowAltUpIconRegularClassic,
    "solid": ArrowAltUpIconSolidClassic,
    "thin": ArrowAltUpIconThinClassic,
  },
  "duotone": {
    "default": ArrowAltUpIconDefaultDuotone,
    "light": ArrowAltUpIconLightDuotone,
    "regular": ArrowAltUpIconRegularDuotone,
    "thin": ArrowAltUpIconThinDuotone,
  },
  "sharp": {
    "light": ArrowAltUpIconLightSharp,
    "regular": ArrowAltUpIconRegularSharp,
    "solid": ArrowAltUpIconSolidSharp,
    "thin": ArrowAltUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowAltUpIconLightSharpDuotone,
    "regular": ArrowAltUpIconRegularSharpDuotone,
    "solid": ArrowAltUpIconSolidSharpDuotone,
    "thin": ArrowAltUpIconThinSharpDuotone,
  },
};

export const ArrowAltUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
