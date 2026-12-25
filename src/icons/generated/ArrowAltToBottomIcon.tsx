import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowAltToBottomIconLight as ArrowAltToBottomIconLightClassic, ArrowAltToBottomIconRegular as ArrowAltToBottomIconRegularClassic, ArrowAltToBottomIconSolid as ArrowAltToBottomIconSolidClassic, ArrowAltToBottomIconThin as ArrowAltToBottomIconThinClassic } from "../static/classic/a.js";
import { ArrowAltToBottomIconDefault as ArrowAltToBottomIconDefaultDuotone, ArrowAltToBottomIconLight as ArrowAltToBottomIconLightDuotone, ArrowAltToBottomIconRegular as ArrowAltToBottomIconRegularDuotone, ArrowAltToBottomIconThin as ArrowAltToBottomIconThinDuotone } from "../static/duotone/a.js";
import { ArrowAltToBottomIconLight as ArrowAltToBottomIconLightSharp, ArrowAltToBottomIconRegular as ArrowAltToBottomIconRegularSharp, ArrowAltToBottomIconSolid as ArrowAltToBottomIconSolidSharp, ArrowAltToBottomIconThin as ArrowAltToBottomIconThinSharp } from "../static/sharp/a.js";
import { ArrowAltToBottomIconLight as ArrowAltToBottomIconLightSharpDuotone, ArrowAltToBottomIconRegular as ArrowAltToBottomIconRegularSharpDuotone, ArrowAltToBottomIconSolid as ArrowAltToBottomIconSolidSharpDuotone, ArrowAltToBottomIconThin as ArrowAltToBottomIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowAltToBottomIconLightClassic,
    "regular": ArrowAltToBottomIconRegularClassic,
    "solid": ArrowAltToBottomIconSolidClassic,
    "thin": ArrowAltToBottomIconThinClassic,
  },
  "duotone": {
    "default": ArrowAltToBottomIconDefaultDuotone,
    "light": ArrowAltToBottomIconLightDuotone,
    "regular": ArrowAltToBottomIconRegularDuotone,
    "thin": ArrowAltToBottomIconThinDuotone,
  },
  "sharp": {
    "light": ArrowAltToBottomIconLightSharp,
    "regular": ArrowAltToBottomIconRegularSharp,
    "solid": ArrowAltToBottomIconSolidSharp,
    "thin": ArrowAltToBottomIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowAltToBottomIconLightSharpDuotone,
    "regular": ArrowAltToBottomIconRegularSharpDuotone,
    "solid": ArrowAltToBottomIconSolidSharpDuotone,
    "thin": ArrowAltToBottomIconThinSharpDuotone,
  },
};

export const ArrowAltToBottomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
