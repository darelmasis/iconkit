import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoldIconRegular as BoldIconRegularChisel } from "../static/chisel/b.js";
import { BoldIconLight as BoldIconLightClassic, BoldIconRegular as BoldIconRegularClassic, BoldIconSolid as BoldIconSolidClassic, BoldIconThin as BoldIconThinClassic } from "../static/classic/b.js";
import { BoldIconLight as BoldIconLightDuotone, BoldIconRegular as BoldIconRegularDuotone, BoldIconThin as BoldIconThinDuotone } from "../static/duotone/b.js";
import { BoldIconDuoRegular as BoldIconDuoRegularJelly, BoldIconFillRegular as BoldIconFillRegularJelly, BoldIconRegular as BoldIconRegularJelly } from "../static/jelly/b.js";
import { BoldIconLight as BoldIconLightSharp, BoldIconRegular as BoldIconRegularSharp, BoldIconSolid as BoldIconSolidSharp, BoldIconThin as BoldIconThinSharp } from "../static/sharp/b.js";
import { BoldIconLight as BoldIconLightSharpDuotone, BoldIconRegular as BoldIconRegularSharpDuotone, BoldIconThin as BoldIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BoldIconDuoSemibold as BoldIconDuoSemiboldUtility, BoldIconFillSemibold as BoldIconFillSemiboldUtility, BoldIconSemibold as BoldIconSemiboldUtility } from "../static/utility/b.js";
import { BoldIconSemibold as BoldIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": BoldIconRegularChisel,
  },
  "classic": {
    "light": BoldIconLightClassic,
    "regular": BoldIconRegularClassic,
    "solid": BoldIconSolidClassic,
    "thin": BoldIconThinClassic,
  },
  "duotone": {
    "light": BoldIconLightDuotone,
    "regular": BoldIconRegularDuotone,
    "thin": BoldIconThinDuotone,
  },
  "jelly": {
    "duo-regular": BoldIconDuoRegularJelly,
    "fill-regular": BoldIconFillRegularJelly,
    "regular": BoldIconRegularJelly,
  },
  "sharp": {
    "light": BoldIconLightSharp,
    "regular": BoldIconRegularSharp,
    "solid": BoldIconSolidSharp,
    "thin": BoldIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoldIconLightSharpDuotone,
    "regular": BoldIconRegularSharpDuotone,
    "thin": BoldIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": BoldIconDuoSemiboldUtility,
    "fill-semibold": BoldIconFillSemiboldUtility,
    "semibold": BoldIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": BoldIconSemiboldWhiteboard,
  },
};

export const BoldIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
