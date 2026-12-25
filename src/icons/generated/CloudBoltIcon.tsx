import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudBoltIconLight as CloudBoltIconLightClassic, CloudBoltIconRegular as CloudBoltIconRegularClassic, CloudBoltIconSolid as CloudBoltIconSolidClassic, CloudBoltIconThin as CloudBoltIconThinClassic } from "../static/classic/c.js";
import { CloudBoltIconDefault as CloudBoltIconDefaultDuotone, CloudBoltIconLight as CloudBoltIconLightDuotone, CloudBoltIconRegular as CloudBoltIconRegularDuotone, CloudBoltIconThin as CloudBoltIconThinDuotone } from "../static/duotone/c.js";
import { CloudBoltIconLight as CloudBoltIconLightSharp, CloudBoltIconRegular as CloudBoltIconRegularSharp, CloudBoltIconSolid as CloudBoltIconSolidSharp, CloudBoltIconThin as CloudBoltIconThinSharp } from "../static/sharp/c.js";
import { CloudBoltIconLight as CloudBoltIconLightSharpDuotone, CloudBoltIconRegular as CloudBoltIconRegularSharpDuotone, CloudBoltIconSolid as CloudBoltIconSolidSharpDuotone, CloudBoltIconThin as CloudBoltIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CloudBoltIconDuoSemibold as CloudBoltIconDuoSemiboldUtility, CloudBoltIconFillSemibold as CloudBoltIconFillSemiboldUtility, CloudBoltIconSemibold as CloudBoltIconSemiboldUtility } from "../static/utility/c.js";
import { CloudBoltIconSemibold as CloudBoltIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudBoltIconLightClassic,
    "regular": CloudBoltIconRegularClassic,
    "solid": CloudBoltIconSolidClassic,
    "thin": CloudBoltIconThinClassic,
  },
  "duotone": {
    "default": CloudBoltIconDefaultDuotone,
    "light": CloudBoltIconLightDuotone,
    "regular": CloudBoltIconRegularDuotone,
    "thin": CloudBoltIconThinDuotone,
  },
  "sharp": {
    "light": CloudBoltIconLightSharp,
    "regular": CloudBoltIconRegularSharp,
    "solid": CloudBoltIconSolidSharp,
    "thin": CloudBoltIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudBoltIconLightSharpDuotone,
    "regular": CloudBoltIconRegularSharpDuotone,
    "solid": CloudBoltIconSolidSharpDuotone,
    "thin": CloudBoltIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": CloudBoltIconDuoSemiboldUtility,
    "fill-semibold": CloudBoltIconFillSemiboldUtility,
    "semibold": CloudBoltIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": CloudBoltIconSemiboldWhiteboard,
  },
};

export const CloudBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
