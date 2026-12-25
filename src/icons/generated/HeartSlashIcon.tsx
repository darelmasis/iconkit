import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeartSlashIconLight as HeartSlashIconLightClassic, HeartSlashIconRegular as HeartSlashIconRegularClassic, HeartSlashIconSolid as HeartSlashIconSolidClassic, HeartSlashIconThin as HeartSlashIconThinClassic } from "../static/classic/h.js";
import { HeartSlashIconDefault as HeartSlashIconDefaultDuotone, HeartSlashIconLight as HeartSlashIconLightDuotone, HeartSlashIconRegular as HeartSlashIconRegularDuotone, HeartSlashIconThin as HeartSlashIconThinDuotone } from "../static/duotone/h.js";
import { HeartSlashIconLight as HeartSlashIconLightSharp, HeartSlashIconRegular as HeartSlashIconRegularSharp, HeartSlashIconSolid as HeartSlashIconSolidSharp, HeartSlashIconThin as HeartSlashIconThinSharp } from "../static/sharp/h.js";
import { HeartSlashIconLight as HeartSlashIconLightSharpDuotone, HeartSlashIconRegular as HeartSlashIconRegularSharpDuotone, HeartSlashIconSolid as HeartSlashIconSolidSharpDuotone, HeartSlashIconThin as HeartSlashIconThinSharpDuotone } from "../static/sharp-duotone/h.js";
import { HeartSlashIconDuoSemibold as HeartSlashIconDuoSemiboldUtility, HeartSlashIconFillSemibold as HeartSlashIconFillSemiboldUtility, HeartSlashIconSemibold as HeartSlashIconSemiboldUtility } from "../static/utility/h.js";
import { HeartSlashIconSemibold as HeartSlashIconSemiboldWhiteboard } from "../static/whiteboard/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeartSlashIconLightClassic,
    "regular": HeartSlashIconRegularClassic,
    "solid": HeartSlashIconSolidClassic,
    "thin": HeartSlashIconThinClassic,
  },
  "duotone": {
    "default": HeartSlashIconDefaultDuotone,
    "light": HeartSlashIconLightDuotone,
    "regular": HeartSlashIconRegularDuotone,
    "thin": HeartSlashIconThinDuotone,
  },
  "sharp": {
    "light": HeartSlashIconLightSharp,
    "regular": HeartSlashIconRegularSharp,
    "solid": HeartSlashIconSolidSharp,
    "thin": HeartSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeartSlashIconLightSharpDuotone,
    "regular": HeartSlashIconRegularSharpDuotone,
    "solid": HeartSlashIconSolidSharpDuotone,
    "thin": HeartSlashIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": HeartSlashIconDuoSemiboldUtility,
    "fill-semibold": HeartSlashIconFillSemiboldUtility,
    "semibold": HeartSlashIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": HeartSlashIconSemiboldWhiteboard,
  },
};

export const HeartSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
