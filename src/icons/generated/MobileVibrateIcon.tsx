import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MobileVibrateIconLight as MobileVibrateIconLightClassic, MobileVibrateIconRegular as MobileVibrateIconRegularClassic, MobileVibrateIconSolid as MobileVibrateIconSolidClassic, MobileVibrateIconThin as MobileVibrateIconThinClassic } from "../static/classic/m.js";
import { MobileVibrateIconDefault as MobileVibrateIconDefaultDuotone, MobileVibrateIconLight as MobileVibrateIconLightDuotone, MobileVibrateIconRegular as MobileVibrateIconRegularDuotone, MobileVibrateIconThin as MobileVibrateIconThinDuotone } from "../static/duotone/m.js";
import { MobileVibrateIconLight as MobileVibrateIconLightSharp, MobileVibrateIconRegular as MobileVibrateIconRegularSharp, MobileVibrateIconSolid as MobileVibrateIconSolidSharp, MobileVibrateIconThin as MobileVibrateIconThinSharp } from "../static/sharp/m.js";
import { MobileVibrateIconLight as MobileVibrateIconLightSharpDuotone, MobileVibrateIconRegular as MobileVibrateIconRegularSharpDuotone, MobileVibrateIconSolid as MobileVibrateIconSolidSharpDuotone, MobileVibrateIconThin as MobileVibrateIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MobileVibrateIconLightClassic,
    "regular": MobileVibrateIconRegularClassic,
    "solid": MobileVibrateIconSolidClassic,
    "thin": MobileVibrateIconThinClassic,
  },
  "duotone": {
    "default": MobileVibrateIconDefaultDuotone,
    "light": MobileVibrateIconLightDuotone,
    "regular": MobileVibrateIconRegularDuotone,
    "thin": MobileVibrateIconThinDuotone,
  },
  "sharp": {
    "light": MobileVibrateIconLightSharp,
    "regular": MobileVibrateIconRegularSharp,
    "solid": MobileVibrateIconSolidSharp,
    "thin": MobileVibrateIconThinSharp,
  },
  "sharp-duotone": {
    "light": MobileVibrateIconLightSharpDuotone,
    "regular": MobileVibrateIconRegularSharpDuotone,
    "solid": MobileVibrateIconSolidSharpDuotone,
    "thin": MobileVibrateIconThinSharpDuotone,
  },
};

export const MobileVibrateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
