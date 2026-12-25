import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MobileAndroidAltIconLight as MobileAndroidAltIconLightClassic, MobileAndroidAltIconRegular as MobileAndroidAltIconRegularClassic, MobileAndroidAltIconSolid as MobileAndroidAltIconSolidClassic, MobileAndroidAltIconThin as MobileAndroidAltIconThinClassic } from "../static/classic/m.js";
import { MobileAndroidAltIconDefault as MobileAndroidAltIconDefaultDuotone, MobileAndroidAltIconLight as MobileAndroidAltIconLightDuotone, MobileAndroidAltIconRegular as MobileAndroidAltIconRegularDuotone, MobileAndroidAltIconThin as MobileAndroidAltIconThinDuotone } from "../static/duotone/m.js";
import { MobileAndroidAltIconLight as MobileAndroidAltIconLightSharp, MobileAndroidAltIconRegular as MobileAndroidAltIconRegularSharp, MobileAndroidAltIconSolid as MobileAndroidAltIconSolidSharp, MobileAndroidAltIconThin as MobileAndroidAltIconThinSharp } from "../static/sharp/m.js";
import { MobileAndroidAltIconLight as MobileAndroidAltIconLightSharpDuotone, MobileAndroidAltIconRegular as MobileAndroidAltIconRegularSharpDuotone, MobileAndroidAltIconSolid as MobileAndroidAltIconSolidSharpDuotone, MobileAndroidAltIconThin as MobileAndroidAltIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MobileAndroidAltIconLightClassic,
    "regular": MobileAndroidAltIconRegularClassic,
    "solid": MobileAndroidAltIconSolidClassic,
    "thin": MobileAndroidAltIconThinClassic,
  },
  "duotone": {
    "default": MobileAndroidAltIconDefaultDuotone,
    "light": MobileAndroidAltIconLightDuotone,
    "regular": MobileAndroidAltIconRegularDuotone,
    "thin": MobileAndroidAltIconThinDuotone,
  },
  "sharp": {
    "light": MobileAndroidAltIconLightSharp,
    "regular": MobileAndroidAltIconRegularSharp,
    "solid": MobileAndroidAltIconSolidSharp,
    "thin": MobileAndroidAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": MobileAndroidAltIconLightSharpDuotone,
    "regular": MobileAndroidAltIconRegularSharpDuotone,
    "solid": MobileAndroidAltIconSolidSharpDuotone,
    "thin": MobileAndroidAltIconThinSharpDuotone,
  },
};

export const MobileAndroidAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
