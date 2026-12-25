import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WheelchairAltIconLight as WheelchairAltIconLightClassic, WheelchairAltIconRegular as WheelchairAltIconRegularClassic, WheelchairAltIconSolid as WheelchairAltIconSolidClassic, WheelchairAltIconThin as WheelchairAltIconThinClassic } from "../static/classic/w.js";
import { WheelchairAltIconDefault as WheelchairAltIconDefaultDuotone, WheelchairAltIconLight as WheelchairAltIconLightDuotone, WheelchairAltIconRegular as WheelchairAltIconRegularDuotone, WheelchairAltIconThin as WheelchairAltIconThinDuotone } from "../static/duotone/w.js";
import { WheelchairAltIconDuoRegular as WheelchairAltIconDuoRegularJelly, WheelchairAltIconFillRegular as WheelchairAltIconFillRegularJelly, WheelchairAltIconRegular as WheelchairAltIconRegularJelly } from "../static/jelly/w.js";
import { WheelchairAltIconLight as WheelchairAltIconLightSharp, WheelchairAltIconRegular as WheelchairAltIconRegularSharp, WheelchairAltIconSolid as WheelchairAltIconSolidSharp, WheelchairAltIconThin as WheelchairAltIconThinSharp } from "../static/sharp/w.js";
import { WheelchairAltIconLight as WheelchairAltIconLightSharpDuotone, WheelchairAltIconRegular as WheelchairAltIconRegularSharpDuotone, WheelchairAltIconSolid as WheelchairAltIconSolidSharpDuotone, WheelchairAltIconThin as WheelchairAltIconThinSharpDuotone } from "../static/sharp-duotone/w.js";
import { WheelchairAltIconDuoSemibold as WheelchairAltIconDuoSemiboldUtility, WheelchairAltIconFillSemibold as WheelchairAltIconFillSemiboldUtility, WheelchairAltIconSemibold as WheelchairAltIconSemiboldUtility } from "../static/utility/w.js";
import { WheelchairAltIconSemibold as WheelchairAltIconSemiboldWhiteboard } from "../static/whiteboard/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WheelchairAltIconLightClassic,
    "regular": WheelchairAltIconRegularClassic,
    "solid": WheelchairAltIconSolidClassic,
    "thin": WheelchairAltIconThinClassic,
  },
  "duotone": {
    "default": WheelchairAltIconDefaultDuotone,
    "light": WheelchairAltIconLightDuotone,
    "regular": WheelchairAltIconRegularDuotone,
    "thin": WheelchairAltIconThinDuotone,
  },
  "jelly": {
    "duo-regular": WheelchairAltIconDuoRegularJelly,
    "fill-regular": WheelchairAltIconFillRegularJelly,
    "regular": WheelchairAltIconRegularJelly,
  },
  "sharp": {
    "light": WheelchairAltIconLightSharp,
    "regular": WheelchairAltIconRegularSharp,
    "solid": WheelchairAltIconSolidSharp,
    "thin": WheelchairAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": WheelchairAltIconLightSharpDuotone,
    "regular": WheelchairAltIconRegularSharpDuotone,
    "solid": WheelchairAltIconSolidSharpDuotone,
    "thin": WheelchairAltIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": WheelchairAltIconDuoSemiboldUtility,
    "fill-semibold": WheelchairAltIconFillSemiboldUtility,
    "semibold": WheelchairAltIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": WheelchairAltIconSemiboldWhiteboard,
  },
};

export const WheelchairAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
