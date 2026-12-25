import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PinballIconLight as PinballIconLightClassic, PinballIconRegular as PinballIconRegularClassic, PinballIconSolid as PinballIconSolidClassic, PinballIconThin as PinballIconThinClassic } from "../static/classic/p.js";
import { PinballIconDefault as PinballIconDefaultDuotone, PinballIconLight as PinballIconLightDuotone, PinballIconRegular as PinballIconRegularDuotone, PinballIconThin as PinballIconThinDuotone } from "../static/duotone/p.js";
import { PinballIconLight as PinballIconLightSharp, PinballIconRegular as PinballIconRegularSharp, PinballIconSolid as PinballIconSolidSharp, PinballIconThin as PinballIconThinSharp } from "../static/sharp/p.js";
import { PinballIconLight as PinballIconLightSharpDuotone, PinballIconRegular as PinballIconRegularSharpDuotone, PinballIconSolid as PinballIconSolidSharpDuotone, PinballIconThin as PinballIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PinballIconLightClassic,
    "regular": PinballIconRegularClassic,
    "solid": PinballIconSolidClassic,
    "thin": PinballIconThinClassic,
  },
  "duotone": {
    "default": PinballIconDefaultDuotone,
    "light": PinballIconLightDuotone,
    "regular": PinballIconRegularDuotone,
    "thin": PinballIconThinDuotone,
  },
  "sharp": {
    "light": PinballIconLightSharp,
    "regular": PinballIconRegularSharp,
    "solid": PinballIconSolidSharp,
    "thin": PinballIconThinSharp,
  },
  "sharp-duotone": {
    "light": PinballIconLightSharpDuotone,
    "regular": PinballIconRegularSharpDuotone,
    "solid": PinballIconSolidSharpDuotone,
    "thin": PinballIconThinSharpDuotone,
  },
};

export const PinballIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
