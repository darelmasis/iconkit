import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MobileVibrateSlashIconLight as MobileVibrateSlashIconLightClassic, MobileVibrateSlashIconRegular as MobileVibrateSlashIconRegularClassic, MobileVibrateSlashIconSolid as MobileVibrateSlashIconSolidClassic, MobileVibrateSlashIconThin as MobileVibrateSlashIconThinClassic } from "../static/classic/m.js";
import { MobileVibrateSlashIconDefault as MobileVibrateSlashIconDefaultDuotone, MobileVibrateSlashIconLight as MobileVibrateSlashIconLightDuotone, MobileVibrateSlashIconRegular as MobileVibrateSlashIconRegularDuotone, MobileVibrateSlashIconThin as MobileVibrateSlashIconThinDuotone } from "../static/duotone/m.js";
import { MobileVibrateSlashIconLight as MobileVibrateSlashIconLightSharp, MobileVibrateSlashIconRegular as MobileVibrateSlashIconRegularSharp, MobileVibrateSlashIconSolid as MobileVibrateSlashIconSolidSharp, MobileVibrateSlashIconThin as MobileVibrateSlashIconThinSharp } from "../static/sharp/m.js";
import { MobileVibrateSlashIconLight as MobileVibrateSlashIconLightSharpDuotone, MobileVibrateSlashIconRegular as MobileVibrateSlashIconRegularSharpDuotone, MobileVibrateSlashIconSolid as MobileVibrateSlashIconSolidSharpDuotone, MobileVibrateSlashIconThin as MobileVibrateSlashIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MobileVibrateSlashIconLightClassic,
    "regular": MobileVibrateSlashIconRegularClassic,
    "solid": MobileVibrateSlashIconSolidClassic,
    "thin": MobileVibrateSlashIconThinClassic,
  },
  "duotone": {
    "default": MobileVibrateSlashIconDefaultDuotone,
    "light": MobileVibrateSlashIconLightDuotone,
    "regular": MobileVibrateSlashIconRegularDuotone,
    "thin": MobileVibrateSlashIconThinDuotone,
  },
  "sharp": {
    "light": MobileVibrateSlashIconLightSharp,
    "regular": MobileVibrateSlashIconRegularSharp,
    "solid": MobileVibrateSlashIconSolidSharp,
    "thin": MobileVibrateSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": MobileVibrateSlashIconLightSharpDuotone,
    "regular": MobileVibrateSlashIconRegularSharpDuotone,
    "solid": MobileVibrateSlashIconSolidSharpDuotone,
    "thin": MobileVibrateSlashIconThinSharpDuotone,
  },
};

export const MobileVibrateSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
