import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudArrowUpIconLight as CloudArrowUpIconLightClassic, CloudArrowUpIconRegular as CloudArrowUpIconRegularClassic, CloudArrowUpIconSolid as CloudArrowUpIconSolidClassic, CloudArrowUpIconThin as CloudArrowUpIconThinClassic } from "../static/classic/c.js";
import { CloudArrowUpIconDefault as CloudArrowUpIconDefaultDuotone, CloudArrowUpIconLight as CloudArrowUpIconLightDuotone, CloudArrowUpIconRegular as CloudArrowUpIconRegularDuotone, CloudArrowUpIconThin as CloudArrowUpIconThinDuotone } from "../static/duotone/c.js";
import { CloudArrowUpIconLight as CloudArrowUpIconLightSharp, CloudArrowUpIconRegular as CloudArrowUpIconRegularSharp, CloudArrowUpIconSolid as CloudArrowUpIconSolidSharp, CloudArrowUpIconThin as CloudArrowUpIconThinSharp } from "../static/sharp/c.js";
import { CloudArrowUpIconLight as CloudArrowUpIconLightSharpDuotone, CloudArrowUpIconRegular as CloudArrowUpIconRegularSharpDuotone, CloudArrowUpIconSolid as CloudArrowUpIconSolidSharpDuotone, CloudArrowUpIconThin as CloudArrowUpIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CloudArrowUpIconDuoSemibold as CloudArrowUpIconDuoSemiboldUtility, CloudArrowUpIconFillSemibold as CloudArrowUpIconFillSemiboldUtility, CloudArrowUpIconSemibold as CloudArrowUpIconSemiboldUtility } from "../static/utility/c.js";
import { CloudArrowUpIconSolid as CloudArrowUpIconSolidVellum } from "../static/vellum/c.js";
import { CloudArrowUpIconSemibold as CloudArrowUpIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudArrowUpIconLightClassic,
    "regular": CloudArrowUpIconRegularClassic,
    "solid": CloudArrowUpIconSolidClassic,
    "thin": CloudArrowUpIconThinClassic,
  },
  "duotone": {
    "default": CloudArrowUpIconDefaultDuotone,
    "light": CloudArrowUpIconLightDuotone,
    "regular": CloudArrowUpIconRegularDuotone,
    "thin": CloudArrowUpIconThinDuotone,
  },
  "sharp": {
    "light": CloudArrowUpIconLightSharp,
    "regular": CloudArrowUpIconRegularSharp,
    "solid": CloudArrowUpIconSolidSharp,
    "thin": CloudArrowUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudArrowUpIconLightSharpDuotone,
    "regular": CloudArrowUpIconRegularSharpDuotone,
    "solid": CloudArrowUpIconSolidSharpDuotone,
    "thin": CloudArrowUpIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": CloudArrowUpIconDuoSemiboldUtility,
    "fill-semibold": CloudArrowUpIconFillSemiboldUtility,
    "semibold": CloudArrowUpIconSemiboldUtility,
  },
  "vellum": {
    "solid": CloudArrowUpIconSolidVellum,
  },
  "whiteboard": {
    "semibold": CloudArrowUpIconSemiboldWhiteboard,
  },
};

export const CloudArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
