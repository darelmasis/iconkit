import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UnderlineIconLight as UnderlineIconLightClassic, UnderlineIconRegular as UnderlineIconRegularClassic, UnderlineIconSolid as UnderlineIconSolidClassic, UnderlineIconThin as UnderlineIconThinClassic } from "../static/classic/u.js";
import { UnderlineIconDefault as UnderlineIconDefaultDuotone, UnderlineIconLight as UnderlineIconLightDuotone, UnderlineIconRegular as UnderlineIconRegularDuotone, UnderlineIconThin as UnderlineIconThinDuotone } from "../static/duotone/u.js";
import { UnderlineIconLight as UnderlineIconLightSharp, UnderlineIconRegular as UnderlineIconRegularSharp, UnderlineIconSolid as UnderlineIconSolidSharp, UnderlineIconThin as UnderlineIconThinSharp } from "../static/sharp/u.js";
import { UnderlineIconLight as UnderlineIconLightSharpDuotone, UnderlineIconRegular as UnderlineIconRegularSharpDuotone, UnderlineIconSolid as UnderlineIconSolidSharpDuotone, UnderlineIconThin as UnderlineIconThinSharpDuotone } from "../static/sharp-duotone/u.js";
import { UnderlineIconDuoSemibold as UnderlineIconDuoSemiboldUtility, UnderlineIconFillSemibold as UnderlineIconFillSemiboldUtility, UnderlineIconSemibold as UnderlineIconSemiboldUtility } from "../static/utility/u.js";
import { UnderlineIconSemibold as UnderlineIconSemiboldWhiteboard } from "../static/whiteboard/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UnderlineIconLightClassic,
    "regular": UnderlineIconRegularClassic,
    "solid": UnderlineIconSolidClassic,
    "thin": UnderlineIconThinClassic,
  },
  "duotone": {
    "default": UnderlineIconDefaultDuotone,
    "light": UnderlineIconLightDuotone,
    "regular": UnderlineIconRegularDuotone,
    "thin": UnderlineIconThinDuotone,
  },
  "sharp": {
    "light": UnderlineIconLightSharp,
    "regular": UnderlineIconRegularSharp,
    "solid": UnderlineIconSolidSharp,
    "thin": UnderlineIconThinSharp,
  },
  "sharp-duotone": {
    "light": UnderlineIconLightSharpDuotone,
    "regular": UnderlineIconRegularSharpDuotone,
    "solid": UnderlineIconSolidSharpDuotone,
    "thin": UnderlineIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": UnderlineIconDuoSemiboldUtility,
    "fill-semibold": UnderlineIconFillSemiboldUtility,
    "semibold": UnderlineIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": UnderlineIconSemiboldWhiteboard,
  },
};

export const UnderlineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
