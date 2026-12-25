import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TextIconLight as TextIconLightClassic, TextIconRegular as TextIconRegularClassic, TextIconSolid as TextIconSolidClassic, TextIconThin as TextIconThinClassic } from "../static/classic/t.js";
import { TextIconLight as TextIconLightDuotone, TextIconRegular as TextIconRegularDuotone, TextIconThin as TextIconThinDuotone } from "../static/duotone/t.js";
import { TextIconThin as TextIconThinGraphite } from "../static/graphite/t.js";
import { TextIconLight as TextIconLightSharp, TextIconRegular as TextIconRegularSharp, TextIconSolid as TextIconSolidSharp, TextIconThin as TextIconThinSharp } from "../static/sharp/t.js";
import { TextIconLight as TextIconLightSharpDuotone, TextIconRegular as TextIconRegularSharpDuotone, TextIconThin as TextIconThinSharpDuotone } from "../static/sharp-duotone/t.js";
import { TextIconDuoSemibold as TextIconDuoSemiboldUtility, TextIconFillSemibold as TextIconFillSemiboldUtility, TextIconSemibold as TextIconSemiboldUtility } from "../static/utility/t.js";
import { TextIconSemibold as TextIconSemiboldWhiteboard } from "../static/whiteboard/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TextIconLightClassic,
    "regular": TextIconRegularClassic,
    "solid": TextIconSolidClassic,
    "thin": TextIconThinClassic,
  },
  "duotone": {
    "light": TextIconLightDuotone,
    "regular": TextIconRegularDuotone,
    "thin": TextIconThinDuotone,
  },
  "graphite": {
    "thin": TextIconThinGraphite,
  },
  "sharp": {
    "light": TextIconLightSharp,
    "regular": TextIconRegularSharp,
    "solid": TextIconSolidSharp,
    "thin": TextIconThinSharp,
  },
  "sharp-duotone": {
    "light": TextIconLightSharpDuotone,
    "regular": TextIconRegularSharpDuotone,
    "thin": TextIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": TextIconDuoSemiboldUtility,
    "fill-semibold": TextIconFillSemiboldUtility,
    "semibold": TextIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": TextIconSemiboldWhiteboard,
  },
};

export const TextIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
