import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SwapIconLight as SwapIconLightClassic, SwapIconRegular as SwapIconRegularClassic, SwapIconSolid as SwapIconSolidClassic, SwapIconThin as SwapIconThinClassic } from "../static/classic/s.js";
import { SwapIconDefault as SwapIconDefaultDuotone, SwapIconLight as SwapIconLightDuotone, SwapIconRegular as SwapIconRegularDuotone, SwapIconThin as SwapIconThinDuotone } from "../static/duotone/s.js";
import { SwapIconLight as SwapIconLightSharp, SwapIconRegular as SwapIconRegularSharp, SwapIconSolid as SwapIconSolidSharp, SwapIconThin as SwapIconThinSharp } from "../static/sharp/s.js";
import { SwapIconLight as SwapIconLightSharpDuotone, SwapIconRegular as SwapIconRegularSharpDuotone, SwapIconSolid as SwapIconSolidSharpDuotone, SwapIconThin as SwapIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SwapIconLightClassic,
    "regular": SwapIconRegularClassic,
    "solid": SwapIconSolidClassic,
    "thin": SwapIconThinClassic,
  },
  "duotone": {
    "default": SwapIconDefaultDuotone,
    "light": SwapIconLightDuotone,
    "regular": SwapIconRegularDuotone,
    "thin": SwapIconThinDuotone,
  },
  "sharp": {
    "light": SwapIconLightSharp,
    "regular": SwapIconRegularSharp,
    "solid": SwapIconSolidSharp,
    "thin": SwapIconThinSharp,
  },
  "sharp-duotone": {
    "light": SwapIconLightSharpDuotone,
    "regular": SwapIconRegularSharpDuotone,
    "solid": SwapIconSolidSharpDuotone,
    "thin": SwapIconThinSharpDuotone,
  },
};

export const SwapIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
