import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PenFancySlashIconLight as PenFancySlashIconLightClassic, PenFancySlashIconRegular as PenFancySlashIconRegularClassic, PenFancySlashIconSolid as PenFancySlashIconSolidClassic, PenFancySlashIconThin as PenFancySlashIconThinClassic } from "../static/classic/p.js";
import { PenFancySlashIconDefault as PenFancySlashIconDefaultDuotone, PenFancySlashIconLight as PenFancySlashIconLightDuotone, PenFancySlashIconRegular as PenFancySlashIconRegularDuotone, PenFancySlashIconThin as PenFancySlashIconThinDuotone } from "../static/duotone/p.js";
import { PenFancySlashIconLight as PenFancySlashIconLightSharp, PenFancySlashIconRegular as PenFancySlashIconRegularSharp, PenFancySlashIconSolid as PenFancySlashIconSolidSharp, PenFancySlashIconThin as PenFancySlashIconThinSharp } from "../static/sharp/p.js";
import { PenFancySlashIconLight as PenFancySlashIconLightSharpDuotone, PenFancySlashIconRegular as PenFancySlashIconRegularSharpDuotone, PenFancySlashIconSolid as PenFancySlashIconSolidSharpDuotone, PenFancySlashIconThin as PenFancySlashIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PenFancySlashIconLightClassic,
    "regular": PenFancySlashIconRegularClassic,
    "solid": PenFancySlashIconSolidClassic,
    "thin": PenFancySlashIconThinClassic,
  },
  "duotone": {
    "default": PenFancySlashIconDefaultDuotone,
    "light": PenFancySlashIconLightDuotone,
    "regular": PenFancySlashIconRegularDuotone,
    "thin": PenFancySlashIconThinDuotone,
  },
  "sharp": {
    "light": PenFancySlashIconLightSharp,
    "regular": PenFancySlashIconRegularSharp,
    "solid": PenFancySlashIconSolidSharp,
    "thin": PenFancySlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": PenFancySlashIconLightSharpDuotone,
    "regular": PenFancySlashIconRegularSharpDuotone,
    "solid": PenFancySlashIconSolidSharpDuotone,
    "thin": PenFancySlashIconThinSharpDuotone,
  },
};

export const PenFancySlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
