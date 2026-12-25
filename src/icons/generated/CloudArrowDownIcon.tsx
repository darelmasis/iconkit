import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudArrowDownIconLight as CloudArrowDownIconLightClassic, CloudArrowDownIconRegular as CloudArrowDownIconRegularClassic, CloudArrowDownIconSolid as CloudArrowDownIconSolidClassic, CloudArrowDownIconThin as CloudArrowDownIconThinClassic } from "../static/classic/c.js";
import { CloudArrowDownIconDefault as CloudArrowDownIconDefaultDuotone, CloudArrowDownIconLight as CloudArrowDownIconLightDuotone, CloudArrowDownIconRegular as CloudArrowDownIconRegularDuotone, CloudArrowDownIconThin as CloudArrowDownIconThinDuotone } from "../static/duotone/c.js";
import { CloudArrowDownIconLight as CloudArrowDownIconLightSharp, CloudArrowDownIconRegular as CloudArrowDownIconRegularSharp, CloudArrowDownIconSolid as CloudArrowDownIconSolidSharp, CloudArrowDownIconThin as CloudArrowDownIconThinSharp } from "../static/sharp/c.js";
import { CloudArrowDownIconLight as CloudArrowDownIconLightSharpDuotone, CloudArrowDownIconRegular as CloudArrowDownIconRegularSharpDuotone, CloudArrowDownIconSolid as CloudArrowDownIconSolidSharpDuotone, CloudArrowDownIconThin as CloudArrowDownIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CloudArrowDownIconDuoSemibold as CloudArrowDownIconDuoSemiboldUtility, CloudArrowDownIconFillSemibold as CloudArrowDownIconFillSemiboldUtility, CloudArrowDownIconSemibold as CloudArrowDownIconSemiboldUtility } from "../static/utility/c.js";
import { CloudArrowDownIconSolid as CloudArrowDownIconSolidVellum } from "../static/vellum/c.js";
import { CloudArrowDownIconSemibold as CloudArrowDownIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudArrowDownIconLightClassic,
    "regular": CloudArrowDownIconRegularClassic,
    "solid": CloudArrowDownIconSolidClassic,
    "thin": CloudArrowDownIconThinClassic,
  },
  "duotone": {
    "default": CloudArrowDownIconDefaultDuotone,
    "light": CloudArrowDownIconLightDuotone,
    "regular": CloudArrowDownIconRegularDuotone,
    "thin": CloudArrowDownIconThinDuotone,
  },
  "sharp": {
    "light": CloudArrowDownIconLightSharp,
    "regular": CloudArrowDownIconRegularSharp,
    "solid": CloudArrowDownIconSolidSharp,
    "thin": CloudArrowDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudArrowDownIconLightSharpDuotone,
    "regular": CloudArrowDownIconRegularSharpDuotone,
    "solid": CloudArrowDownIconSolidSharpDuotone,
    "thin": CloudArrowDownIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": CloudArrowDownIconDuoSemiboldUtility,
    "fill-semibold": CloudArrowDownIconFillSemiboldUtility,
    "semibold": CloudArrowDownIconSemiboldUtility,
  },
  "vellum": {
    "solid": CloudArrowDownIconSolidVellum,
  },
  "whiteboard": {
    "semibold": CloudArrowDownIconSemiboldWhiteboard,
  },
};

export const CloudArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
