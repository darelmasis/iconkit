import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EnvelopeOpenIconLight as EnvelopeOpenIconLightClassic, EnvelopeOpenIconRegular as EnvelopeOpenIconRegularClassic, EnvelopeOpenIconSolid as EnvelopeOpenIconSolidClassic, EnvelopeOpenIconThin as EnvelopeOpenIconThinClassic } from "../static/classic/e.js";
import { EnvelopeOpenIconDefault as EnvelopeOpenIconDefaultDuotone, EnvelopeOpenIconLight as EnvelopeOpenIconLightDuotone, EnvelopeOpenIconRegular as EnvelopeOpenIconRegularDuotone, EnvelopeOpenIconThin as EnvelopeOpenIconThinDuotone } from "../static/duotone/e.js";
import { EnvelopeOpenIconLight as EnvelopeOpenIconLightSharp, EnvelopeOpenIconRegular as EnvelopeOpenIconRegularSharp, EnvelopeOpenIconSolid as EnvelopeOpenIconSolidSharp, EnvelopeOpenIconThin as EnvelopeOpenIconThinSharp } from "../static/sharp/e.js";
import { EnvelopeOpenIconLight as EnvelopeOpenIconLightSharpDuotone, EnvelopeOpenIconRegular as EnvelopeOpenIconRegularSharpDuotone, EnvelopeOpenIconSolid as EnvelopeOpenIconSolidSharpDuotone, EnvelopeOpenIconThin as EnvelopeOpenIconThinSharpDuotone } from "../static/sharp-duotone/e.js";
import { EnvelopeOpenIconDuoSemibold as EnvelopeOpenIconDuoSemiboldUtility, EnvelopeOpenIconFillSemibold as EnvelopeOpenIconFillSemiboldUtility, EnvelopeOpenIconSemibold as EnvelopeOpenIconSemiboldUtility } from "../static/utility/e.js";
import { EnvelopeOpenIconSemibold as EnvelopeOpenIconSemiboldWhiteboard } from "../static/whiteboard/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EnvelopeOpenIconLightClassic,
    "regular": EnvelopeOpenIconRegularClassic,
    "solid": EnvelopeOpenIconSolidClassic,
    "thin": EnvelopeOpenIconThinClassic,
  },
  "duotone": {
    "default": EnvelopeOpenIconDefaultDuotone,
    "light": EnvelopeOpenIconLightDuotone,
    "regular": EnvelopeOpenIconRegularDuotone,
    "thin": EnvelopeOpenIconThinDuotone,
  },
  "sharp": {
    "light": EnvelopeOpenIconLightSharp,
    "regular": EnvelopeOpenIconRegularSharp,
    "solid": EnvelopeOpenIconSolidSharp,
    "thin": EnvelopeOpenIconThinSharp,
  },
  "sharp-duotone": {
    "light": EnvelopeOpenIconLightSharpDuotone,
    "regular": EnvelopeOpenIconRegularSharpDuotone,
    "solid": EnvelopeOpenIconSolidSharpDuotone,
    "thin": EnvelopeOpenIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": EnvelopeOpenIconDuoSemiboldUtility,
    "fill-semibold": EnvelopeOpenIconFillSemiboldUtility,
    "semibold": EnvelopeOpenIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": EnvelopeOpenIconSemiboldWhiteboard,
  },
};

export const EnvelopeOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
