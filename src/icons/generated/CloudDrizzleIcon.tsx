import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudDrizzleIconLight as CloudDrizzleIconLightClassic, CloudDrizzleIconRegular as CloudDrizzleIconRegularClassic, CloudDrizzleIconSolid as CloudDrizzleIconSolidClassic, CloudDrizzleIconThin as CloudDrizzleIconThinClassic } from "../static/classic/c.js";
import { CloudDrizzleIconDefault as CloudDrizzleIconDefaultDuotone, CloudDrizzleIconLight as CloudDrizzleIconLightDuotone, CloudDrizzleIconRegular as CloudDrizzleIconRegularDuotone, CloudDrizzleIconThin as CloudDrizzleIconThinDuotone } from "../static/duotone/c.js";
import { CloudDrizzleIconLight as CloudDrizzleIconLightSharp, CloudDrizzleIconRegular as CloudDrizzleIconRegularSharp, CloudDrizzleIconSolid as CloudDrizzleIconSolidSharp, CloudDrizzleIconThin as CloudDrizzleIconThinSharp } from "../static/sharp/c.js";
import { CloudDrizzleIconLight as CloudDrizzleIconLightSharpDuotone, CloudDrizzleIconRegular as CloudDrizzleIconRegularSharpDuotone, CloudDrizzleIconSolid as CloudDrizzleIconSolidSharpDuotone, CloudDrizzleIconThin as CloudDrizzleIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CloudDrizzleIconDuoSemibold as CloudDrizzleIconDuoSemiboldUtility, CloudDrizzleIconFillSemibold as CloudDrizzleIconFillSemiboldUtility, CloudDrizzleIconSemibold as CloudDrizzleIconSemiboldUtility } from "../static/utility/c.js";
import { CloudDrizzleIconSemibold as CloudDrizzleIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudDrizzleIconLightClassic,
    "regular": CloudDrizzleIconRegularClassic,
    "solid": CloudDrizzleIconSolidClassic,
    "thin": CloudDrizzleIconThinClassic,
  },
  "duotone": {
    "default": CloudDrizzleIconDefaultDuotone,
    "light": CloudDrizzleIconLightDuotone,
    "regular": CloudDrizzleIconRegularDuotone,
    "thin": CloudDrizzleIconThinDuotone,
  },
  "sharp": {
    "light": CloudDrizzleIconLightSharp,
    "regular": CloudDrizzleIconRegularSharp,
    "solid": CloudDrizzleIconSolidSharp,
    "thin": CloudDrizzleIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudDrizzleIconLightSharpDuotone,
    "regular": CloudDrizzleIconRegularSharpDuotone,
    "solid": CloudDrizzleIconSolidSharpDuotone,
    "thin": CloudDrizzleIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": CloudDrizzleIconDuoSemiboldUtility,
    "fill-semibold": CloudDrizzleIconFillSemiboldUtility,
    "semibold": CloudDrizzleIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": CloudDrizzleIconSemiboldWhiteboard,
  },
};

export const CloudDrizzleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
