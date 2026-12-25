import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EllipsisIconLight as EllipsisIconLightClassic, EllipsisIconRegular as EllipsisIconRegularClassic, EllipsisIconSolid as EllipsisIconSolidClassic, EllipsisIconThin as EllipsisIconThinClassic } from "../static/classic/e.js";
import { EllipsisIconDefault as EllipsisIconDefaultDuotone, EllipsisIconLight as EllipsisIconLightDuotone, EllipsisIconRegular as EllipsisIconRegularDuotone, EllipsisIconThin as EllipsisIconThinDuotone } from "../static/duotone/e.js";
import { EllipsisIconDuoRegular as EllipsisIconDuoRegularJelly, EllipsisIconFillRegular as EllipsisIconFillRegularJelly, EllipsisIconRegular as EllipsisIconRegularJelly } from "../static/jelly/e.js";
import { EllipsisIconLight as EllipsisIconLightSharp, EllipsisIconRegular as EllipsisIconRegularSharp, EllipsisIconSolid as EllipsisIconSolidSharp, EllipsisIconThin as EllipsisIconThinSharp } from "../static/sharp/e.js";
import { EllipsisIconLight as EllipsisIconLightSharpDuotone, EllipsisIconRegular as EllipsisIconRegularSharpDuotone, EllipsisIconSolid as EllipsisIconSolidSharpDuotone, EllipsisIconThin as EllipsisIconThinSharpDuotone } from "../static/sharp-duotone/e.js";
import { EllipsisIconDuoSemibold as EllipsisIconDuoSemiboldUtility, EllipsisIconFillSemibold as EllipsisIconFillSemiboldUtility, EllipsisIconSemibold as EllipsisIconSemiboldUtility } from "../static/utility/e.js";
import { EllipsisIconSemibold as EllipsisIconSemiboldWhiteboard } from "../static/whiteboard/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EllipsisIconLightClassic,
    "regular": EllipsisIconRegularClassic,
    "solid": EllipsisIconSolidClassic,
    "thin": EllipsisIconThinClassic,
  },
  "duotone": {
    "default": EllipsisIconDefaultDuotone,
    "light": EllipsisIconLightDuotone,
    "regular": EllipsisIconRegularDuotone,
    "thin": EllipsisIconThinDuotone,
  },
  "jelly": {
    "duo-regular": EllipsisIconDuoRegularJelly,
    "fill-regular": EllipsisIconFillRegularJelly,
    "regular": EllipsisIconRegularJelly,
  },
  "sharp": {
    "light": EllipsisIconLightSharp,
    "regular": EllipsisIconRegularSharp,
    "solid": EllipsisIconSolidSharp,
    "thin": EllipsisIconThinSharp,
  },
  "sharp-duotone": {
    "light": EllipsisIconLightSharpDuotone,
    "regular": EllipsisIconRegularSharpDuotone,
    "solid": EllipsisIconSolidSharpDuotone,
    "thin": EllipsisIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": EllipsisIconDuoSemiboldUtility,
    "fill-semibold": EllipsisIconFillSemiboldUtility,
    "semibold": EllipsisIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": EllipsisIconSemiboldWhiteboard,
  },
};

export const EllipsisIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
