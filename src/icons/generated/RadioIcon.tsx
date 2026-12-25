import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RadioIconLight as RadioIconLightClassic, RadioIconRegular as RadioIconRegularClassic, RadioIconSolid as RadioIconSolidClassic, RadioIconThin as RadioIconThinClassic } from "../static/classic/r.js";
import { RadioIconDefault as RadioIconDefaultDuotone, RadioIconLight as RadioIconLightDuotone, RadioIconRegular as RadioIconRegularDuotone, RadioIconThin as RadioIconThinDuotone } from "../static/duotone/r.js";
import { RadioIconLight as RadioIconLightSharp, RadioIconRegular as RadioIconRegularSharp, RadioIconSolid as RadioIconSolidSharp, RadioIconThin as RadioIconThinSharp } from "../static/sharp/r.js";
import { RadioIconLight as RadioIconLightSharpDuotone, RadioIconRegular as RadioIconRegularSharpDuotone, RadioIconSolid as RadioIconSolidSharpDuotone, RadioIconThin as RadioIconThinSharpDuotone } from "../static/sharp-duotone/r.js";
import { RadioIconDuoSemibold as RadioIconDuoSemiboldUtility, RadioIconFillSemibold as RadioIconFillSemiboldUtility, RadioIconSemibold as RadioIconSemiboldUtility } from "../static/utility/r.js";
import { RadioIconSemibold as RadioIconSemiboldWhiteboard } from "../static/whiteboard/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RadioIconLightClassic,
    "regular": RadioIconRegularClassic,
    "solid": RadioIconSolidClassic,
    "thin": RadioIconThinClassic,
  },
  "duotone": {
    "default": RadioIconDefaultDuotone,
    "light": RadioIconLightDuotone,
    "regular": RadioIconRegularDuotone,
    "thin": RadioIconThinDuotone,
  },
  "sharp": {
    "light": RadioIconLightSharp,
    "regular": RadioIconRegularSharp,
    "solid": RadioIconSolidSharp,
    "thin": RadioIconThinSharp,
  },
  "sharp-duotone": {
    "light": RadioIconLightSharpDuotone,
    "regular": RadioIconRegularSharpDuotone,
    "solid": RadioIconSolidSharpDuotone,
    "thin": RadioIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": RadioIconDuoSemiboldUtility,
    "fill-semibold": RadioIconFillSemiboldUtility,
    "semibold": RadioIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": RadioIconSemiboldWhiteboard,
  },
};

export const RadioIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
