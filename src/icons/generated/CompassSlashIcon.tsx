import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CompassSlashIconLight as CompassSlashIconLightClassic, CompassSlashIconRegular as CompassSlashIconRegularClassic, CompassSlashIconSolid as CompassSlashIconSolidClassic, CompassSlashIconThin as CompassSlashIconThinClassic } from "../static/classic/c.js";
import { CompassSlashIconDefault as CompassSlashIconDefaultDuotone, CompassSlashIconLight as CompassSlashIconLightDuotone, CompassSlashIconRegular as CompassSlashIconRegularDuotone, CompassSlashIconThin as CompassSlashIconThinDuotone } from "../static/duotone/c.js";
import { CompassSlashIconLight as CompassSlashIconLightSharp, CompassSlashIconRegular as CompassSlashIconRegularSharp, CompassSlashIconSolid as CompassSlashIconSolidSharp, CompassSlashIconThin as CompassSlashIconThinSharp } from "../static/sharp/c.js";
import { CompassSlashIconLight as CompassSlashIconLightSharpDuotone, CompassSlashIconRegular as CompassSlashIconRegularSharpDuotone, CompassSlashIconSolid as CompassSlashIconSolidSharpDuotone, CompassSlashIconThin as CompassSlashIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CompassSlashIconLightClassic,
    "regular": CompassSlashIconRegularClassic,
    "solid": CompassSlashIconSolidClassic,
    "thin": CompassSlashIconThinClassic,
  },
  "duotone": {
    "default": CompassSlashIconDefaultDuotone,
    "light": CompassSlashIconLightDuotone,
    "regular": CompassSlashIconRegularDuotone,
    "thin": CompassSlashIconThinDuotone,
  },
  "sharp": {
    "light": CompassSlashIconLightSharp,
    "regular": CompassSlashIconRegularSharp,
    "solid": CompassSlashIconSolidSharp,
    "thin": CompassSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": CompassSlashIconLightSharpDuotone,
    "regular": CompassSlashIconRegularSharpDuotone,
    "solid": CompassSlashIconSolidSharpDuotone,
    "thin": CompassSlashIconThinSharpDuotone,
  },
};

export const CompassSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
