import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudSlashIconLight as CloudSlashIconLightClassic, CloudSlashIconRegular as CloudSlashIconRegularClassic, CloudSlashIconSolid as CloudSlashIconSolidClassic, CloudSlashIconThin as CloudSlashIconThinClassic } from "../static/classic/c.js";
import { CloudSlashIconDefault as CloudSlashIconDefaultDuotone, CloudSlashIconLight as CloudSlashIconLightDuotone, CloudSlashIconRegular as CloudSlashIconRegularDuotone, CloudSlashIconThin as CloudSlashIconThinDuotone } from "../static/duotone/c.js";
import { CloudSlashIconLight as CloudSlashIconLightSharp, CloudSlashIconRegular as CloudSlashIconRegularSharp, CloudSlashIconSolid as CloudSlashIconSolidSharp, CloudSlashIconThin as CloudSlashIconThinSharp } from "../static/sharp/c.js";
import { CloudSlashIconLight as CloudSlashIconLightSharpDuotone, CloudSlashIconRegular as CloudSlashIconRegularSharpDuotone, CloudSlashIconSolid as CloudSlashIconSolidSharpDuotone, CloudSlashIconThin as CloudSlashIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CloudSlashIconDuoSemibold as CloudSlashIconDuoSemiboldUtility, CloudSlashIconFillSemibold as CloudSlashIconFillSemiboldUtility, CloudSlashIconSemibold as CloudSlashIconSemiboldUtility } from "../static/utility/c.js";
import { CloudSlashIconSemibold as CloudSlashIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudSlashIconLightClassic,
    "regular": CloudSlashIconRegularClassic,
    "solid": CloudSlashIconSolidClassic,
    "thin": CloudSlashIconThinClassic,
  },
  "duotone": {
    "default": CloudSlashIconDefaultDuotone,
    "light": CloudSlashIconLightDuotone,
    "regular": CloudSlashIconRegularDuotone,
    "thin": CloudSlashIconThinDuotone,
  },
  "sharp": {
    "light": CloudSlashIconLightSharp,
    "regular": CloudSlashIconRegularSharp,
    "solid": CloudSlashIconSolidSharp,
    "thin": CloudSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudSlashIconLightSharpDuotone,
    "regular": CloudSlashIconRegularSharpDuotone,
    "solid": CloudSlashIconSolidSharpDuotone,
    "thin": CloudSlashIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": CloudSlashIconDuoSemiboldUtility,
    "fill-semibold": CloudSlashIconFillSemiboldUtility,
    "semibold": CloudSlashIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": CloudSlashIconSemiboldWhiteboard,
  },
};

export const CloudSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
