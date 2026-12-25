import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowAltFromBottomIconLight as ArrowAltFromBottomIconLightClassic, ArrowAltFromBottomIconRegular as ArrowAltFromBottomIconRegularClassic, ArrowAltFromBottomIconSolid as ArrowAltFromBottomIconSolidClassic, ArrowAltFromBottomIconThin as ArrowAltFromBottomIconThinClassic } from "../static/classic/a.js";
import { ArrowAltFromBottomIconDefault as ArrowAltFromBottomIconDefaultDuotone, ArrowAltFromBottomIconLight as ArrowAltFromBottomIconLightDuotone, ArrowAltFromBottomIconRegular as ArrowAltFromBottomIconRegularDuotone, ArrowAltFromBottomIconThin as ArrowAltFromBottomIconThinDuotone } from "../static/duotone/a.js";
import { ArrowAltFromBottomIconLight as ArrowAltFromBottomIconLightSharp, ArrowAltFromBottomIconRegular as ArrowAltFromBottomIconRegularSharp, ArrowAltFromBottomIconSolid as ArrowAltFromBottomIconSolidSharp, ArrowAltFromBottomIconThin as ArrowAltFromBottomIconThinSharp } from "../static/sharp/a.js";
import { ArrowAltFromBottomIconLight as ArrowAltFromBottomIconLightSharpDuotone, ArrowAltFromBottomIconRegular as ArrowAltFromBottomIconRegularSharpDuotone, ArrowAltFromBottomIconSolid as ArrowAltFromBottomIconSolidSharpDuotone, ArrowAltFromBottomIconThin as ArrowAltFromBottomIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowAltFromBottomIconLightClassic,
    "regular": ArrowAltFromBottomIconRegularClassic,
    "solid": ArrowAltFromBottomIconSolidClassic,
    "thin": ArrowAltFromBottomIconThinClassic,
  },
  "duotone": {
    "default": ArrowAltFromBottomIconDefaultDuotone,
    "light": ArrowAltFromBottomIconLightDuotone,
    "regular": ArrowAltFromBottomIconRegularDuotone,
    "thin": ArrowAltFromBottomIconThinDuotone,
  },
  "sharp": {
    "light": ArrowAltFromBottomIconLightSharp,
    "regular": ArrowAltFromBottomIconRegularSharp,
    "solid": ArrowAltFromBottomIconSolidSharp,
    "thin": ArrowAltFromBottomIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowAltFromBottomIconLightSharpDuotone,
    "regular": ArrowAltFromBottomIconRegularSharpDuotone,
    "solid": ArrowAltFromBottomIconSolidSharpDuotone,
    "thin": ArrowAltFromBottomIconThinSharpDuotone,
  },
};

export const ArrowAltFromBottomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
