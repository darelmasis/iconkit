import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BellRingIconLight as BellRingIconLightClassic, BellRingIconRegular as BellRingIconRegularClassic, BellRingIconSolid as BellRingIconSolidClassic, BellRingIconThin as BellRingIconThinClassic } from "../static/classic/b.js";
import { BellRingIconDefault as BellRingIconDefaultDuotone, BellRingIconLight as BellRingIconLightDuotone, BellRingIconRegular as BellRingIconRegularDuotone, BellRingIconThin as BellRingIconThinDuotone } from "../static/duotone/b.js";
import { BellRingIconLight as BellRingIconLightSharp, BellRingIconRegular as BellRingIconRegularSharp, BellRingIconSolid as BellRingIconSolidSharp, BellRingIconThin as BellRingIconThinSharp } from "../static/sharp/b.js";
import { BellRingIconLight as BellRingIconLightSharpDuotone, BellRingIconRegular as BellRingIconRegularSharpDuotone, BellRingIconSolid as BellRingIconSolidSharpDuotone, BellRingIconThin as BellRingIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BellRingIconDuoSemibold as BellRingIconDuoSemiboldUtility, BellRingIconFillSemibold as BellRingIconFillSemiboldUtility, BellRingIconSemibold as BellRingIconSemiboldUtility } from "../static/utility/b.js";
import { BellRingIconSemibold as BellRingIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BellRingIconLightClassic,
    "regular": BellRingIconRegularClassic,
    "solid": BellRingIconSolidClassic,
    "thin": BellRingIconThinClassic,
  },
  "duotone": {
    "default": BellRingIconDefaultDuotone,
    "light": BellRingIconLightDuotone,
    "regular": BellRingIconRegularDuotone,
    "thin": BellRingIconThinDuotone,
  },
  "sharp": {
    "light": BellRingIconLightSharp,
    "regular": BellRingIconRegularSharp,
    "solid": BellRingIconSolidSharp,
    "thin": BellRingIconThinSharp,
  },
  "sharp-duotone": {
    "light": BellRingIconLightSharpDuotone,
    "regular": BellRingIconRegularSharpDuotone,
    "solid": BellRingIconSolidSharpDuotone,
    "thin": BellRingIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": BellRingIconDuoSemiboldUtility,
    "fill-semibold": BellRingIconFillSemiboldUtility,
    "semibold": BellRingIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": BellRingIconSemiboldWhiteboard,
  },
};

export const BellRingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
