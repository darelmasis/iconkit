import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VoicemailIconLight as VoicemailIconLightClassic, VoicemailIconRegular as VoicemailIconRegularClassic, VoicemailIconSolid as VoicemailIconSolidClassic, VoicemailIconThin as VoicemailIconThinClassic } from "../static/classic/v.js";
import { VoicemailIconDefault as VoicemailIconDefaultDuotone, VoicemailIconLight as VoicemailIconLightDuotone, VoicemailIconRegular as VoicemailIconRegularDuotone, VoicemailIconThin as VoicemailIconThinDuotone } from "../static/duotone/v.js";
import { VoicemailIconLight as VoicemailIconLightSharp, VoicemailIconRegular as VoicemailIconRegularSharp, VoicemailIconSolid as VoicemailIconSolidSharp, VoicemailIconThin as VoicemailIconThinSharp } from "../static/sharp/v.js";
import { VoicemailIconLight as VoicemailIconLightSharpDuotone, VoicemailIconRegular as VoicemailIconRegularSharpDuotone, VoicemailIconSolid as VoicemailIconSolidSharpDuotone, VoicemailIconThin as VoicemailIconThinSharpDuotone } from "../static/sharp-duotone/v.js";
import { VoicemailIconDuoSemibold as VoicemailIconDuoSemiboldUtility, VoicemailIconFillSemibold as VoicemailIconFillSemiboldUtility, VoicemailIconSemibold as VoicemailIconSemiboldUtility } from "../static/utility/v.js";
import { VoicemailIconSemibold as VoicemailIconSemiboldWhiteboard } from "../static/whiteboard/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VoicemailIconLightClassic,
    "regular": VoicemailIconRegularClassic,
    "solid": VoicemailIconSolidClassic,
    "thin": VoicemailIconThinClassic,
  },
  "duotone": {
    "default": VoicemailIconDefaultDuotone,
    "light": VoicemailIconLightDuotone,
    "regular": VoicemailIconRegularDuotone,
    "thin": VoicemailIconThinDuotone,
  },
  "sharp": {
    "light": VoicemailIconLightSharp,
    "regular": VoicemailIconRegularSharp,
    "solid": VoicemailIconSolidSharp,
    "thin": VoicemailIconThinSharp,
  },
  "sharp-duotone": {
    "light": VoicemailIconLightSharpDuotone,
    "regular": VoicemailIconRegularSharpDuotone,
    "solid": VoicemailIconSolidSharpDuotone,
    "thin": VoicemailIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": VoicemailIconDuoSemiboldUtility,
    "fill-semibold": VoicemailIconFillSemiboldUtility,
    "semibold": VoicemailIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": VoicemailIconSemiboldWhiteboard,
  },
};

export const VoicemailIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
