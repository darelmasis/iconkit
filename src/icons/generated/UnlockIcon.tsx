import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UnlockIconLight as UnlockIconLightClassic, UnlockIconRegular as UnlockIconRegularClassic, UnlockIconSolid as UnlockIconSolidClassic, UnlockIconThin as UnlockIconThinClassic } from "../static/classic/u.js";
import { UnlockIconDefault as UnlockIconDefaultDuotone, UnlockIconLight as UnlockIconLightDuotone, UnlockIconRegular as UnlockIconRegularDuotone, UnlockIconThin as UnlockIconThinDuotone } from "../static/duotone/u.js";
import { UnlockIconLight as UnlockIconLightSharp, UnlockIconRegular as UnlockIconRegularSharp, UnlockIconSolid as UnlockIconSolidSharp, UnlockIconThin as UnlockIconThinSharp } from "../static/sharp/u.js";
import { UnlockIconLight as UnlockIconLightSharpDuotone, UnlockIconRegular as UnlockIconRegularSharpDuotone, UnlockIconSolid as UnlockIconSolidSharpDuotone, UnlockIconThin as UnlockIconThinSharpDuotone } from "../static/sharp-duotone/u.js";
import { UnlockIconDuoSemibold as UnlockIconDuoSemiboldUtility, UnlockIconFillSemibold as UnlockIconFillSemiboldUtility, UnlockIconSemibold as UnlockIconSemiboldUtility } from "../static/utility/u.js";
import { UnlockIconSemibold as UnlockIconSemiboldWhiteboard } from "../static/whiteboard/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UnlockIconLightClassic,
    "regular": UnlockIconRegularClassic,
    "solid": UnlockIconSolidClassic,
    "thin": UnlockIconThinClassic,
  },
  "duotone": {
    "default": UnlockIconDefaultDuotone,
    "light": UnlockIconLightDuotone,
    "regular": UnlockIconRegularDuotone,
    "thin": UnlockIconThinDuotone,
  },
  "sharp": {
    "light": UnlockIconLightSharp,
    "regular": UnlockIconRegularSharp,
    "solid": UnlockIconSolidSharp,
    "thin": UnlockIconThinSharp,
  },
  "sharp-duotone": {
    "light": UnlockIconLightSharpDuotone,
    "regular": UnlockIconRegularSharpDuotone,
    "solid": UnlockIconSolidSharpDuotone,
    "thin": UnlockIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": UnlockIconDuoSemiboldUtility,
    "fill-semibold": UnlockIconFillSemiboldUtility,
    "semibold": UnlockIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": UnlockIconSemiboldWhiteboard,
  },
};

export const UnlockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
