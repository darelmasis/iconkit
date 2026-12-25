import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PenAltSlashIconLight as PenAltSlashIconLightClassic, PenAltSlashIconRegular as PenAltSlashIconRegularClassic, PenAltSlashIconSolid as PenAltSlashIconSolidClassic, PenAltSlashIconThin as PenAltSlashIconThinClassic } from "../static/classic/p.js";
import { PenAltSlashIconDefault as PenAltSlashIconDefaultDuotone, PenAltSlashIconLight as PenAltSlashIconLightDuotone, PenAltSlashIconRegular as PenAltSlashIconRegularDuotone, PenAltSlashIconThin as PenAltSlashIconThinDuotone } from "../static/duotone/p.js";
import { PenAltSlashIconLight as PenAltSlashIconLightSharp, PenAltSlashIconRegular as PenAltSlashIconRegularSharp, PenAltSlashIconSolid as PenAltSlashIconSolidSharp, PenAltSlashIconThin as PenAltSlashIconThinSharp } from "../static/sharp/p.js";
import { PenAltSlashIconLight as PenAltSlashIconLightSharpDuotone, PenAltSlashIconRegular as PenAltSlashIconRegularSharpDuotone, PenAltSlashIconSolid as PenAltSlashIconSolidSharpDuotone, PenAltSlashIconThin as PenAltSlashIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PenAltSlashIconLightClassic,
    "regular": PenAltSlashIconRegularClassic,
    "solid": PenAltSlashIconSolidClassic,
    "thin": PenAltSlashIconThinClassic,
  },
  "duotone": {
    "default": PenAltSlashIconDefaultDuotone,
    "light": PenAltSlashIconLightDuotone,
    "regular": PenAltSlashIconRegularDuotone,
    "thin": PenAltSlashIconThinDuotone,
  },
  "sharp": {
    "light": PenAltSlashIconLightSharp,
    "regular": PenAltSlashIconRegularSharp,
    "solid": PenAltSlashIconSolidSharp,
    "thin": PenAltSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": PenAltSlashIconLightSharpDuotone,
    "regular": PenAltSlashIconRegularSharpDuotone,
    "solid": PenAltSlashIconSolidSharpDuotone,
    "thin": PenAltSlashIconThinSharpDuotone,
  },
};

export const PenAltSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
