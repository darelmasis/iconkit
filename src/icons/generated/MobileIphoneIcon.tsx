import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MobileIphoneIconLight as MobileIphoneIconLightClassic, MobileIphoneIconRegular as MobileIphoneIconRegularClassic, MobileIphoneIconSolid as MobileIphoneIconSolidClassic, MobileIphoneIconThin as MobileIphoneIconThinClassic } from "../static/classic/m.js";
import { MobileIphoneIconDefault as MobileIphoneIconDefaultDuotone, MobileIphoneIconLight as MobileIphoneIconLightDuotone, MobileIphoneIconRegular as MobileIphoneIconRegularDuotone, MobileIphoneIconThin as MobileIphoneIconThinDuotone } from "../static/duotone/m.js";
import { MobileIphoneIconLight as MobileIphoneIconLightSharp, MobileIphoneIconRegular as MobileIphoneIconRegularSharp, MobileIphoneIconSolid as MobileIphoneIconSolidSharp, MobileIphoneIconThin as MobileIphoneIconThinSharp } from "../static/sharp/m.js";
import { MobileIphoneIconLight as MobileIphoneIconLightSharpDuotone, MobileIphoneIconRegular as MobileIphoneIconRegularSharpDuotone, MobileIphoneIconSolid as MobileIphoneIconSolidSharpDuotone, MobileIphoneIconThin as MobileIphoneIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MobileIphoneIconLightClassic,
    "regular": MobileIphoneIconRegularClassic,
    "solid": MobileIphoneIconSolidClassic,
    "thin": MobileIphoneIconThinClassic,
  },
  "duotone": {
    "default": MobileIphoneIconDefaultDuotone,
    "light": MobileIphoneIconLightDuotone,
    "regular": MobileIphoneIconRegularDuotone,
    "thin": MobileIphoneIconThinDuotone,
  },
  "sharp": {
    "light": MobileIphoneIconLightSharp,
    "regular": MobileIphoneIconRegularSharp,
    "solid": MobileIphoneIconSolidSharp,
    "thin": MobileIphoneIconThinSharp,
  },
  "sharp-duotone": {
    "light": MobileIphoneIconLightSharpDuotone,
    "regular": MobileIphoneIconRegularSharpDuotone,
    "solid": MobileIphoneIconSolidSharpDuotone,
    "thin": MobileIphoneIconThinSharpDuotone,
  },
};

export const MobileIphoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
