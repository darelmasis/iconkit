import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LightbulbSlashIconLight as LightbulbSlashIconLightClassic, LightbulbSlashIconRegular as LightbulbSlashIconRegularClassic, LightbulbSlashIconSolid as LightbulbSlashIconSolidClassic, LightbulbSlashIconThin as LightbulbSlashIconThinClassic } from "../static/classic/l.js";
import { LightbulbSlashIconDefault as LightbulbSlashIconDefaultDuotone, LightbulbSlashIconLight as LightbulbSlashIconLightDuotone, LightbulbSlashIconRegular as LightbulbSlashIconRegularDuotone, LightbulbSlashIconThin as LightbulbSlashIconThinDuotone } from "../static/duotone/l.js";
import { LightbulbSlashIconLight as LightbulbSlashIconLightSharp, LightbulbSlashIconRegular as LightbulbSlashIconRegularSharp, LightbulbSlashIconSolid as LightbulbSlashIconSolidSharp, LightbulbSlashIconThin as LightbulbSlashIconThinSharp } from "../static/sharp/l.js";
import { LightbulbSlashIconLight as LightbulbSlashIconLightSharpDuotone, LightbulbSlashIconRegular as LightbulbSlashIconRegularSharpDuotone, LightbulbSlashIconSolid as LightbulbSlashIconSolidSharpDuotone, LightbulbSlashIconThin as LightbulbSlashIconThinSharpDuotone } from "../static/sharp-duotone/l.js";
import { LightbulbSlashIconDuoSemibold as LightbulbSlashIconDuoSemiboldUtility, LightbulbSlashIconFillSemibold as LightbulbSlashIconFillSemiboldUtility, LightbulbSlashIconSemibold as LightbulbSlashIconSemiboldUtility } from "../static/utility/l.js";
import { LightbulbSlashIconSemibold as LightbulbSlashIconSemiboldWhiteboard } from "../static/whiteboard/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LightbulbSlashIconLightClassic,
    "regular": LightbulbSlashIconRegularClassic,
    "solid": LightbulbSlashIconSolidClassic,
    "thin": LightbulbSlashIconThinClassic,
  },
  "duotone": {
    "default": LightbulbSlashIconDefaultDuotone,
    "light": LightbulbSlashIconLightDuotone,
    "regular": LightbulbSlashIconRegularDuotone,
    "thin": LightbulbSlashIconThinDuotone,
  },
  "sharp": {
    "light": LightbulbSlashIconLightSharp,
    "regular": LightbulbSlashIconRegularSharp,
    "solid": LightbulbSlashIconSolidSharp,
    "thin": LightbulbSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": LightbulbSlashIconLightSharpDuotone,
    "regular": LightbulbSlashIconRegularSharpDuotone,
    "solid": LightbulbSlashIconSolidSharpDuotone,
    "thin": LightbulbSlashIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": LightbulbSlashIconDuoSemiboldUtility,
    "fill-semibold": LightbulbSlashIconFillSemiboldUtility,
    "semibold": LightbulbSlashIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": LightbulbSlashIconSemiboldWhiteboard,
  },
};

export const LightbulbSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
