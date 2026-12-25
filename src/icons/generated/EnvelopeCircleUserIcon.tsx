import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EnvelopeCircleUserIconLight as EnvelopeCircleUserIconLightClassic, EnvelopeCircleUserIconRegular as EnvelopeCircleUserIconRegularClassic, EnvelopeCircleUserIconSolid as EnvelopeCircleUserIconSolidClassic, EnvelopeCircleUserIconThin as EnvelopeCircleUserIconThinClassic } from "../static/classic/e.js";
import { EnvelopeCircleUserIconDefault as EnvelopeCircleUserIconDefaultDuotone, EnvelopeCircleUserIconLight as EnvelopeCircleUserIconLightDuotone, EnvelopeCircleUserIconRegular as EnvelopeCircleUserIconRegularDuotone, EnvelopeCircleUserIconThin as EnvelopeCircleUserIconThinDuotone } from "../static/duotone/e.js";
import { EnvelopeCircleUserIconLight as EnvelopeCircleUserIconLightSharp, EnvelopeCircleUserIconRegular as EnvelopeCircleUserIconRegularSharp, EnvelopeCircleUserIconSolid as EnvelopeCircleUserIconSolidSharp, EnvelopeCircleUserIconThin as EnvelopeCircleUserIconThinSharp } from "../static/sharp/e.js";
import { EnvelopeCircleUserIconLight as EnvelopeCircleUserIconLightSharpDuotone, EnvelopeCircleUserIconRegular as EnvelopeCircleUserIconRegularSharpDuotone, EnvelopeCircleUserIconSolid as EnvelopeCircleUserIconSolidSharpDuotone, EnvelopeCircleUserIconThin as EnvelopeCircleUserIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EnvelopeCircleUserIconLightClassic,
    "regular": EnvelopeCircleUserIconRegularClassic,
    "solid": EnvelopeCircleUserIconSolidClassic,
    "thin": EnvelopeCircleUserIconThinClassic,
  },
  "duotone": {
    "default": EnvelopeCircleUserIconDefaultDuotone,
    "light": EnvelopeCircleUserIconLightDuotone,
    "regular": EnvelopeCircleUserIconRegularDuotone,
    "thin": EnvelopeCircleUserIconThinDuotone,
  },
  "sharp": {
    "light": EnvelopeCircleUserIconLightSharp,
    "regular": EnvelopeCircleUserIconRegularSharp,
    "solid": EnvelopeCircleUserIconSolidSharp,
    "thin": EnvelopeCircleUserIconThinSharp,
  },
  "sharp-duotone": {
    "light": EnvelopeCircleUserIconLightSharpDuotone,
    "regular": EnvelopeCircleUserIconRegularSharpDuotone,
    "solid": EnvelopeCircleUserIconSolidSharpDuotone,
    "thin": EnvelopeCircleUserIconThinSharpDuotone,
  },
};

export const EnvelopeCircleUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
