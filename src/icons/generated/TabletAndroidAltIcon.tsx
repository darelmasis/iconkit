import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TabletAndroidAltIconLight as TabletAndroidAltIconLightClassic, TabletAndroidAltIconRegular as TabletAndroidAltIconRegularClassic, TabletAndroidAltIconSolid as TabletAndroidAltIconSolidClassic, TabletAndroidAltIconThin as TabletAndroidAltIconThinClassic } from "../static/classic/t.js";
import { TabletAndroidAltIconDefault as TabletAndroidAltIconDefaultDuotone, TabletAndroidAltIconLight as TabletAndroidAltIconLightDuotone, TabletAndroidAltIconRegular as TabletAndroidAltIconRegularDuotone, TabletAndroidAltIconThin as TabletAndroidAltIconThinDuotone } from "../static/duotone/t.js";
import { TabletAndroidAltIconLight as TabletAndroidAltIconLightSharp, TabletAndroidAltIconRegular as TabletAndroidAltIconRegularSharp, TabletAndroidAltIconSolid as TabletAndroidAltIconSolidSharp, TabletAndroidAltIconThin as TabletAndroidAltIconThinSharp } from "../static/sharp/t.js";
import { TabletAndroidAltIconLight as TabletAndroidAltIconLightSharpDuotone, TabletAndroidAltIconRegular as TabletAndroidAltIconRegularSharpDuotone, TabletAndroidAltIconSolid as TabletAndroidAltIconSolidSharpDuotone, TabletAndroidAltIconThin as TabletAndroidAltIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TabletAndroidAltIconLightClassic,
    "regular": TabletAndroidAltIconRegularClassic,
    "solid": TabletAndroidAltIconSolidClassic,
    "thin": TabletAndroidAltIconThinClassic,
  },
  "duotone": {
    "default": TabletAndroidAltIconDefaultDuotone,
    "light": TabletAndroidAltIconLightDuotone,
    "regular": TabletAndroidAltIconRegularDuotone,
    "thin": TabletAndroidAltIconThinDuotone,
  },
  "sharp": {
    "light": TabletAndroidAltIconLightSharp,
    "regular": TabletAndroidAltIconRegularSharp,
    "solid": TabletAndroidAltIconSolidSharp,
    "thin": TabletAndroidAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": TabletAndroidAltIconLightSharpDuotone,
    "regular": TabletAndroidAltIconRegularSharpDuotone,
    "solid": TabletAndroidAltIconSolidSharpDuotone,
    "thin": TabletAndroidAltIconThinSharpDuotone,
  },
};

export const TabletAndroidAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
