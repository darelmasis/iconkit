import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShieldSlashIconLight as ShieldSlashIconLightClassic, ShieldSlashIconRegular as ShieldSlashIconRegularClassic, ShieldSlashIconSolid as ShieldSlashIconSolidClassic, ShieldSlashIconThin as ShieldSlashIconThinClassic } from "../static/classic/s.js";
import { ShieldSlashIconDefault as ShieldSlashIconDefaultDuotone, ShieldSlashIconLight as ShieldSlashIconLightDuotone, ShieldSlashIconRegular as ShieldSlashIconRegularDuotone, ShieldSlashIconThin as ShieldSlashIconThinDuotone } from "../static/duotone/s.js";
import { ShieldSlashIconLight as ShieldSlashIconLightSharp, ShieldSlashIconRegular as ShieldSlashIconRegularSharp, ShieldSlashIconSolid as ShieldSlashIconSolidSharp, ShieldSlashIconThin as ShieldSlashIconThinSharp } from "../static/sharp/s.js";
import { ShieldSlashIconLight as ShieldSlashIconLightSharpDuotone, ShieldSlashIconRegular as ShieldSlashIconRegularSharpDuotone, ShieldSlashIconSolid as ShieldSlashIconSolidSharpDuotone, ShieldSlashIconThin as ShieldSlashIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { ShieldSlashIconDuoSemibold as ShieldSlashIconDuoSemiboldUtility, ShieldSlashIconFillSemibold as ShieldSlashIconFillSemiboldUtility, ShieldSlashIconSemibold as ShieldSlashIconSemiboldUtility } from "../static/utility/s.js";
import { ShieldSlashIconSemibold as ShieldSlashIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShieldSlashIconLightClassic,
    "regular": ShieldSlashIconRegularClassic,
    "solid": ShieldSlashIconSolidClassic,
    "thin": ShieldSlashIconThinClassic,
  },
  "duotone": {
    "default": ShieldSlashIconDefaultDuotone,
    "light": ShieldSlashIconLightDuotone,
    "regular": ShieldSlashIconRegularDuotone,
    "thin": ShieldSlashIconThinDuotone,
  },
  "sharp": {
    "light": ShieldSlashIconLightSharp,
    "regular": ShieldSlashIconRegularSharp,
    "solid": ShieldSlashIconSolidSharp,
    "thin": ShieldSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShieldSlashIconLightSharpDuotone,
    "regular": ShieldSlashIconRegularSharpDuotone,
    "solid": ShieldSlashIconSolidSharpDuotone,
    "thin": ShieldSlashIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": ShieldSlashIconDuoSemiboldUtility,
    "fill-semibold": ShieldSlashIconFillSemiboldUtility,
    "semibold": ShieldSlashIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": ShieldSlashIconSemiboldWhiteboard,
  },
};

export const ShieldSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
