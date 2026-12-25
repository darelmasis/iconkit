import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RaindropsIconLight as RaindropsIconLightClassic, RaindropsIconRegular as RaindropsIconRegularClassic, RaindropsIconSolid as RaindropsIconSolidClassic, RaindropsIconThin as RaindropsIconThinClassic } from "../static/classic/r.js";
import { RaindropsIconDefault as RaindropsIconDefaultDuotone, RaindropsIconLight as RaindropsIconLightDuotone, RaindropsIconRegular as RaindropsIconRegularDuotone, RaindropsIconThin as RaindropsIconThinDuotone } from "../static/duotone/r.js";
import { RaindropsIconLight as RaindropsIconLightSharp, RaindropsIconRegular as RaindropsIconRegularSharp, RaindropsIconSolid as RaindropsIconSolidSharp, RaindropsIconThin as RaindropsIconThinSharp } from "../static/sharp/r.js";
import { RaindropsIconLight as RaindropsIconLightSharpDuotone, RaindropsIconRegular as RaindropsIconRegularSharpDuotone, RaindropsIconSolid as RaindropsIconSolidSharpDuotone, RaindropsIconThin as RaindropsIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RaindropsIconLightClassic,
    "regular": RaindropsIconRegularClassic,
    "solid": RaindropsIconSolidClassic,
    "thin": RaindropsIconThinClassic,
  },
  "duotone": {
    "default": RaindropsIconDefaultDuotone,
    "light": RaindropsIconLightDuotone,
    "regular": RaindropsIconRegularDuotone,
    "thin": RaindropsIconThinDuotone,
  },
  "sharp": {
    "light": RaindropsIconLightSharp,
    "regular": RaindropsIconRegularSharp,
    "solid": RaindropsIconSolidSharp,
    "thin": RaindropsIconThinSharp,
  },
  "sharp-duotone": {
    "light": RaindropsIconLightSharpDuotone,
    "regular": RaindropsIconRegularSharpDuotone,
    "solid": RaindropsIconSolidSharpDuotone,
    "thin": RaindropsIconThinSharpDuotone,
  },
};

export const RaindropsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
