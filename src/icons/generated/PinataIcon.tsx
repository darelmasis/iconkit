import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PinataIconLight as PinataIconLightClassic, PinataIconRegular as PinataIconRegularClassic, PinataIconSolid as PinataIconSolidClassic, PinataIconThin as PinataIconThinClassic } from "../static/classic/p.js";
import { PinataIconDefault as PinataIconDefaultDuotone, PinataIconLight as PinataIconLightDuotone, PinataIconRegular as PinataIconRegularDuotone, PinataIconThin as PinataIconThinDuotone } from "../static/duotone/p.js";
import { PinataIconLight as PinataIconLightSharp, PinataIconRegular as PinataIconRegularSharp, PinataIconSolid as PinataIconSolidSharp, PinataIconThin as PinataIconThinSharp } from "../static/sharp/p.js";
import { PinataIconLight as PinataIconLightSharpDuotone, PinataIconRegular as PinataIconRegularSharpDuotone, PinataIconSolid as PinataIconSolidSharpDuotone, PinataIconThin as PinataIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PinataIconLightClassic,
    "regular": PinataIconRegularClassic,
    "solid": PinataIconSolidClassic,
    "thin": PinataIconThinClassic,
  },
  "duotone": {
    "default": PinataIconDefaultDuotone,
    "light": PinataIconLightDuotone,
    "regular": PinataIconRegularDuotone,
    "thin": PinataIconThinDuotone,
  },
  "sharp": {
    "light": PinataIconLightSharp,
    "regular": PinataIconRegularSharp,
    "solid": PinataIconSolidSharp,
    "thin": PinataIconThinSharp,
  },
  "sharp-duotone": {
    "light": PinataIconLightSharpDuotone,
    "regular": PinataIconRegularSharpDuotone,
    "solid": PinataIconSolidSharpDuotone,
    "thin": PinataIconThinSharpDuotone,
  },
};

export const PinataIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
