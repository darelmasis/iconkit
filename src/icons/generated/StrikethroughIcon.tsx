import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StrikethroughIconRegular as StrikethroughIconRegularChisel } from "../static/chisel/s.js";
import { StrikethroughIconLight as StrikethroughIconLightClassic, StrikethroughIconRegular as StrikethroughIconRegularClassic, StrikethroughIconSolid as StrikethroughIconSolidClassic, StrikethroughIconThin as StrikethroughIconThinClassic } from "../static/classic/s.js";
import { StrikethroughIconDefault as StrikethroughIconDefaultDuotone, StrikethroughIconLight as StrikethroughIconLightDuotone, StrikethroughIconRegular as StrikethroughIconRegularDuotone, StrikethroughIconThin as StrikethroughIconThinDuotone } from "../static/duotone/s.js";
import { StrikethroughIconDuoRegular as StrikethroughIconDuoRegularJelly, StrikethroughIconFillRegular as StrikethroughIconFillRegularJelly, StrikethroughIconRegular as StrikethroughIconRegularJelly } from "../static/jelly/s.js";
import { StrikethroughIconLight as StrikethroughIconLightSharp, StrikethroughIconRegular as StrikethroughIconRegularSharp, StrikethroughIconSolid as StrikethroughIconSolidSharp, StrikethroughIconThin as StrikethroughIconThinSharp } from "../static/sharp/s.js";
import { StrikethroughIconLight as StrikethroughIconLightSharpDuotone, StrikethroughIconRegular as StrikethroughIconRegularSharpDuotone, StrikethroughIconSolid as StrikethroughIconSolidSharpDuotone, StrikethroughIconThin as StrikethroughIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { StrikethroughIconDuoSemibold as StrikethroughIconDuoSemiboldUtility, StrikethroughIconFillSemibold as StrikethroughIconFillSemiboldUtility, StrikethroughIconSemibold as StrikethroughIconSemiboldUtility } from "../static/utility/s.js";
import { StrikethroughIconSemibold as StrikethroughIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": StrikethroughIconRegularChisel,
  },
  "classic": {
    "light": StrikethroughIconLightClassic,
    "regular": StrikethroughIconRegularClassic,
    "solid": StrikethroughIconSolidClassic,
    "thin": StrikethroughIconThinClassic,
  },
  "duotone": {
    "default": StrikethroughIconDefaultDuotone,
    "light": StrikethroughIconLightDuotone,
    "regular": StrikethroughIconRegularDuotone,
    "thin": StrikethroughIconThinDuotone,
  },
  "jelly": {
    "duo-regular": StrikethroughIconDuoRegularJelly,
    "fill-regular": StrikethroughIconFillRegularJelly,
    "regular": StrikethroughIconRegularJelly,
  },
  "sharp": {
    "light": StrikethroughIconLightSharp,
    "regular": StrikethroughIconRegularSharp,
    "solid": StrikethroughIconSolidSharp,
    "thin": StrikethroughIconThinSharp,
  },
  "sharp-duotone": {
    "light": StrikethroughIconLightSharpDuotone,
    "regular": StrikethroughIconRegularSharpDuotone,
    "solid": StrikethroughIconSolidSharpDuotone,
    "thin": StrikethroughIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": StrikethroughIconDuoSemiboldUtility,
    "fill-semibold": StrikethroughIconFillSemiboldUtility,
    "semibold": StrikethroughIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": StrikethroughIconSemiboldWhiteboard,
  },
};

export const StrikethroughIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
