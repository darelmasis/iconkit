import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MobileSlashIconLight as MobileSlashIconLightClassic, MobileSlashIconRegular as MobileSlashIconRegularClassic, MobileSlashIconSolid as MobileSlashIconSolidClassic, MobileSlashIconThin as MobileSlashIconThinClassic } from "../static/classic/m.js";
import { MobileSlashIconDefault as MobileSlashIconDefaultDuotone, MobileSlashIconLight as MobileSlashIconLightDuotone, MobileSlashIconRegular as MobileSlashIconRegularDuotone, MobileSlashIconThin as MobileSlashIconThinDuotone } from "../static/duotone/m.js";
import { MobileSlashIconLight as MobileSlashIconLightSharp, MobileSlashIconRegular as MobileSlashIconRegularSharp, MobileSlashIconSolid as MobileSlashIconSolidSharp, MobileSlashIconThin as MobileSlashIconThinSharp } from "../static/sharp/m.js";
import { MobileSlashIconLight as MobileSlashIconLightSharpDuotone, MobileSlashIconRegular as MobileSlashIconRegularSharpDuotone, MobileSlashIconSolid as MobileSlashIconSolidSharpDuotone, MobileSlashIconThin as MobileSlashIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MobileSlashIconLightClassic,
    "regular": MobileSlashIconRegularClassic,
    "solid": MobileSlashIconSolidClassic,
    "thin": MobileSlashIconThinClassic,
  },
  "duotone": {
    "default": MobileSlashIconDefaultDuotone,
    "light": MobileSlashIconLightDuotone,
    "regular": MobileSlashIconRegularDuotone,
    "thin": MobileSlashIconThinDuotone,
  },
  "sharp": {
    "light": MobileSlashIconLightSharp,
    "regular": MobileSlashIconRegularSharp,
    "solid": MobileSlashIconSolidSharp,
    "thin": MobileSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": MobileSlashIconLightSharpDuotone,
    "regular": MobileSlashIconRegularSharpDuotone,
    "solid": MobileSlashIconSolidSharpDuotone,
    "thin": MobileSlashIconThinSharpDuotone,
  },
};

export const MobileSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
