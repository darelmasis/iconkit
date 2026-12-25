import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowAltToTopIconLight as ArrowAltToTopIconLightClassic, ArrowAltToTopIconRegular as ArrowAltToTopIconRegularClassic, ArrowAltToTopIconSolid as ArrowAltToTopIconSolidClassic, ArrowAltToTopIconThin as ArrowAltToTopIconThinClassic } from "../static/classic/a.js";
import { ArrowAltToTopIconDefault as ArrowAltToTopIconDefaultDuotone, ArrowAltToTopIconLight as ArrowAltToTopIconLightDuotone, ArrowAltToTopIconRegular as ArrowAltToTopIconRegularDuotone, ArrowAltToTopIconThin as ArrowAltToTopIconThinDuotone } from "../static/duotone/a.js";
import { ArrowAltToTopIconLight as ArrowAltToTopIconLightSharp, ArrowAltToTopIconRegular as ArrowAltToTopIconRegularSharp, ArrowAltToTopIconSolid as ArrowAltToTopIconSolidSharp, ArrowAltToTopIconThin as ArrowAltToTopIconThinSharp } from "../static/sharp/a.js";
import { ArrowAltToTopIconLight as ArrowAltToTopIconLightSharpDuotone, ArrowAltToTopIconRegular as ArrowAltToTopIconRegularSharpDuotone, ArrowAltToTopIconSolid as ArrowAltToTopIconSolidSharpDuotone, ArrowAltToTopIconThin as ArrowAltToTopIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowAltToTopIconLightClassic,
    "regular": ArrowAltToTopIconRegularClassic,
    "solid": ArrowAltToTopIconSolidClassic,
    "thin": ArrowAltToTopIconThinClassic,
  },
  "duotone": {
    "default": ArrowAltToTopIconDefaultDuotone,
    "light": ArrowAltToTopIconLightDuotone,
    "regular": ArrowAltToTopIconRegularDuotone,
    "thin": ArrowAltToTopIconThinDuotone,
  },
  "sharp": {
    "light": ArrowAltToTopIconLightSharp,
    "regular": ArrowAltToTopIconRegularSharp,
    "solid": ArrowAltToTopIconSolidSharp,
    "thin": ArrowAltToTopIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowAltToTopIconLightSharpDuotone,
    "regular": ArrowAltToTopIconRegularSharpDuotone,
    "solid": ArrowAltToTopIconSolidSharpDuotone,
    "thin": ArrowAltToTopIconThinSharpDuotone,
  },
};

export const ArrowAltToTopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
