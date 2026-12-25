import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BatterySlashIconLight as BatterySlashIconLightClassic, BatterySlashIconRegular as BatterySlashIconRegularClassic, BatterySlashIconSolid as BatterySlashIconSolidClassic, BatterySlashIconThin as BatterySlashIconThinClassic } from "../static/classic/b.js";
import { BatterySlashIconDefault as BatterySlashIconDefaultDuotone, BatterySlashIconLight as BatterySlashIconLightDuotone, BatterySlashIconRegular as BatterySlashIconRegularDuotone, BatterySlashIconThin as BatterySlashIconThinDuotone } from "../static/duotone/b.js";
import { BatterySlashIconLight as BatterySlashIconLightSharp, BatterySlashIconRegular as BatterySlashIconRegularSharp, BatterySlashIconSolid as BatterySlashIconSolidSharp, BatterySlashIconThin as BatterySlashIconThinSharp } from "../static/sharp/b.js";
import { BatterySlashIconLight as BatterySlashIconLightSharpDuotone, BatterySlashIconRegular as BatterySlashIconRegularSharpDuotone, BatterySlashIconSolid as BatterySlashIconSolidSharpDuotone, BatterySlashIconThin as BatterySlashIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BatterySlashIconDuoSemibold as BatterySlashIconDuoSemiboldUtility, BatterySlashIconFillSemibold as BatterySlashIconFillSemiboldUtility, BatterySlashIconSemibold as BatterySlashIconSemiboldUtility } from "../static/utility/b.js";
import { BatterySlashIconSemibold as BatterySlashIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BatterySlashIconLightClassic,
    "regular": BatterySlashIconRegularClassic,
    "solid": BatterySlashIconSolidClassic,
    "thin": BatterySlashIconThinClassic,
  },
  "duotone": {
    "default": BatterySlashIconDefaultDuotone,
    "light": BatterySlashIconLightDuotone,
    "regular": BatterySlashIconRegularDuotone,
    "thin": BatterySlashIconThinDuotone,
  },
  "sharp": {
    "light": BatterySlashIconLightSharp,
    "regular": BatterySlashIconRegularSharp,
    "solid": BatterySlashIconSolidSharp,
    "thin": BatterySlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": BatterySlashIconLightSharpDuotone,
    "regular": BatterySlashIconRegularSharpDuotone,
    "solid": BatterySlashIconSolidSharpDuotone,
    "thin": BatterySlashIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": BatterySlashIconDuoSemiboldUtility,
    "fill-semibold": BatterySlashIconFillSemiboldUtility,
    "semibold": BatterySlashIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": BatterySlashIconSemiboldWhiteboard,
  },
};

export const BatterySlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
