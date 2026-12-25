import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StoreIconLight as StoreIconLightClassic, StoreIconRegular as StoreIconRegularClassic, StoreIconSolid as StoreIconSolidClassic, StoreIconThin as StoreIconThinClassic } from "../static/classic/s.js";
import { StoreIconDefault as StoreIconDefaultDuotone, StoreIconLight as StoreIconLightDuotone, StoreIconRegular as StoreIconRegularDuotone, StoreIconThin as StoreIconThinDuotone } from "../static/duotone/s.js";
import { StoreIconLight as StoreIconLightSharp, StoreIconRegular as StoreIconRegularSharp, StoreIconSolid as StoreIconSolidSharp, StoreIconThin as StoreIconThinSharp } from "../static/sharp/s.js";
import { StoreIconLight as StoreIconLightSharpDuotone, StoreIconRegular as StoreIconRegularSharpDuotone, StoreIconSolid as StoreIconSolidSharpDuotone, StoreIconThin as StoreIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { StoreIconDuoSemibold as StoreIconDuoSemiboldUtility, StoreIconFillSemibold as StoreIconFillSemiboldUtility, StoreIconSemibold as StoreIconSemiboldUtility } from "../static/utility/s.js";
import { StoreIconSemibold as StoreIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StoreIconLightClassic,
    "regular": StoreIconRegularClassic,
    "solid": StoreIconSolidClassic,
    "thin": StoreIconThinClassic,
  },
  "duotone": {
    "default": StoreIconDefaultDuotone,
    "light": StoreIconLightDuotone,
    "regular": StoreIconRegularDuotone,
    "thin": StoreIconThinDuotone,
  },
  "sharp": {
    "light": StoreIconLightSharp,
    "regular": StoreIconRegularSharp,
    "solid": StoreIconSolidSharp,
    "thin": StoreIconThinSharp,
  },
  "sharp-duotone": {
    "light": StoreIconLightSharpDuotone,
    "regular": StoreIconRegularSharpDuotone,
    "solid": StoreIconSolidSharpDuotone,
    "thin": StoreIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": StoreIconDuoSemiboldUtility,
    "fill-semibold": StoreIconFillSemiboldUtility,
    "semibold": StoreIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": StoreIconSemiboldWhiteboard,
  },
};

export const StoreIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
