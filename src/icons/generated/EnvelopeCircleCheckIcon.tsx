import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EnvelopeCircleCheckIconLight as EnvelopeCircleCheckIconLightClassic, EnvelopeCircleCheckIconRegular as EnvelopeCircleCheckIconRegularClassic, EnvelopeCircleCheckIconSolid as EnvelopeCircleCheckIconSolidClassic, EnvelopeCircleCheckIconThin as EnvelopeCircleCheckIconThinClassic } from "../static/classic/e.js";
import { EnvelopeCircleCheckIconDefault as EnvelopeCircleCheckIconDefaultDuotone, EnvelopeCircleCheckIconLight as EnvelopeCircleCheckIconLightDuotone, EnvelopeCircleCheckIconRegular as EnvelopeCircleCheckIconRegularDuotone, EnvelopeCircleCheckIconThin as EnvelopeCircleCheckIconThinDuotone } from "../static/duotone/e.js";
import { EnvelopeCircleCheckIconLight as EnvelopeCircleCheckIconLightSharp, EnvelopeCircleCheckIconRegular as EnvelopeCircleCheckIconRegularSharp, EnvelopeCircleCheckIconSolid as EnvelopeCircleCheckIconSolidSharp, EnvelopeCircleCheckIconThin as EnvelopeCircleCheckIconThinSharp } from "../static/sharp/e.js";
import { EnvelopeCircleCheckIconLight as EnvelopeCircleCheckIconLightSharpDuotone, EnvelopeCircleCheckIconRegular as EnvelopeCircleCheckIconRegularSharpDuotone, EnvelopeCircleCheckIconSolid as EnvelopeCircleCheckIconSolidSharpDuotone, EnvelopeCircleCheckIconThin as EnvelopeCircleCheckIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EnvelopeCircleCheckIconLightClassic,
    "regular": EnvelopeCircleCheckIconRegularClassic,
    "solid": EnvelopeCircleCheckIconSolidClassic,
    "thin": EnvelopeCircleCheckIconThinClassic,
  },
  "duotone": {
    "default": EnvelopeCircleCheckIconDefaultDuotone,
    "light": EnvelopeCircleCheckIconLightDuotone,
    "regular": EnvelopeCircleCheckIconRegularDuotone,
    "thin": EnvelopeCircleCheckIconThinDuotone,
  },
  "sharp": {
    "light": EnvelopeCircleCheckIconLightSharp,
    "regular": EnvelopeCircleCheckIconRegularSharp,
    "solid": EnvelopeCircleCheckIconSolidSharp,
    "thin": EnvelopeCircleCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": EnvelopeCircleCheckIconLightSharpDuotone,
    "regular": EnvelopeCircleCheckIconRegularSharpDuotone,
    "solid": EnvelopeCircleCheckIconSolidSharpDuotone,
    "thin": EnvelopeCircleCheckIconThinSharpDuotone,
  },
};

export const EnvelopeCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
