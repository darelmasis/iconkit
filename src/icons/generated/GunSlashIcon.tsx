import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GunSlashIconLight as GunSlashIconLightClassic, GunSlashIconRegular as GunSlashIconRegularClassic, GunSlashIconSolid as GunSlashIconSolidClassic, GunSlashIconThin as GunSlashIconThinClassic } from "../static/classic/g.js";
import { GunSlashIconDefault as GunSlashIconDefaultDuotone, GunSlashIconLight as GunSlashIconLightDuotone, GunSlashIconRegular as GunSlashIconRegularDuotone, GunSlashIconThin as GunSlashIconThinDuotone } from "../static/duotone/g.js";
import { GunSlashIconLight as GunSlashIconLightSharp, GunSlashIconRegular as GunSlashIconRegularSharp, GunSlashIconSolid as GunSlashIconSolidSharp, GunSlashIconThin as GunSlashIconThinSharp } from "../static/sharp/g.js";
import { GunSlashIconLight as GunSlashIconLightSharpDuotone, GunSlashIconRegular as GunSlashIconRegularSharpDuotone, GunSlashIconSolid as GunSlashIconSolidSharpDuotone, GunSlashIconThin as GunSlashIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GunSlashIconLightClassic,
    "regular": GunSlashIconRegularClassic,
    "solid": GunSlashIconSolidClassic,
    "thin": GunSlashIconThinClassic,
  },
  "duotone": {
    "default": GunSlashIconDefaultDuotone,
    "light": GunSlashIconLightDuotone,
    "regular": GunSlashIconRegularDuotone,
    "thin": GunSlashIconThinDuotone,
  },
  "sharp": {
    "light": GunSlashIconLightSharp,
    "regular": GunSlashIconRegularSharp,
    "solid": GunSlashIconSolidSharp,
    "thin": GunSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": GunSlashIconLightSharpDuotone,
    "regular": GunSlashIconRegularSharpDuotone,
    "solid": GunSlashIconSolidSharpDuotone,
    "thin": GunSlashIconThinSharpDuotone,
  },
};

export const GunSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
