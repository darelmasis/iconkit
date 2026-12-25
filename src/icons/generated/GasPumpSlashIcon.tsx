import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GasPumpSlashIconLight as GasPumpSlashIconLightClassic, GasPumpSlashIconRegular as GasPumpSlashIconRegularClassic, GasPumpSlashIconSolid as GasPumpSlashIconSolidClassic, GasPumpSlashIconThin as GasPumpSlashIconThinClassic } from "../static/classic/g.js";
import { GasPumpSlashIconDefault as GasPumpSlashIconDefaultDuotone, GasPumpSlashIconLight as GasPumpSlashIconLightDuotone, GasPumpSlashIconRegular as GasPumpSlashIconRegularDuotone, GasPumpSlashIconThin as GasPumpSlashIconThinDuotone } from "../static/duotone/g.js";
import { GasPumpSlashIconLight as GasPumpSlashIconLightSharp, GasPumpSlashIconRegular as GasPumpSlashIconRegularSharp, GasPumpSlashIconSolid as GasPumpSlashIconSolidSharp, GasPumpSlashIconThin as GasPumpSlashIconThinSharp } from "../static/sharp/g.js";
import { GasPumpSlashIconLight as GasPumpSlashIconLightSharpDuotone, GasPumpSlashIconRegular as GasPumpSlashIconRegularSharpDuotone, GasPumpSlashIconSolid as GasPumpSlashIconSolidSharpDuotone, GasPumpSlashIconThin as GasPumpSlashIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GasPumpSlashIconLightClassic,
    "regular": GasPumpSlashIconRegularClassic,
    "solid": GasPumpSlashIconSolidClassic,
    "thin": GasPumpSlashIconThinClassic,
  },
  "duotone": {
    "default": GasPumpSlashIconDefaultDuotone,
    "light": GasPumpSlashIconLightDuotone,
    "regular": GasPumpSlashIconRegularDuotone,
    "thin": GasPumpSlashIconThinDuotone,
  },
  "sharp": {
    "light": GasPumpSlashIconLightSharp,
    "regular": GasPumpSlashIconRegularSharp,
    "solid": GasPumpSlashIconSolidSharp,
    "thin": GasPumpSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": GasPumpSlashIconLightSharpDuotone,
    "regular": GasPumpSlashIconRegularSharpDuotone,
    "solid": GasPumpSlashIconSolidSharpDuotone,
    "thin": GasPumpSlashIconThinSharpDuotone,
  },
};

export const GasPumpSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
