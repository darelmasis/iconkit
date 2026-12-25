import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EnvelopeHeartIconLight as EnvelopeHeartIconLightClassic, EnvelopeHeartIconRegular as EnvelopeHeartIconRegularClassic, EnvelopeHeartIconSolid as EnvelopeHeartIconSolidClassic, EnvelopeHeartIconThin as EnvelopeHeartIconThinClassic } from "../static/classic/e.js";
import { EnvelopeHeartIconDefault as EnvelopeHeartIconDefaultDuotone, EnvelopeHeartIconLight as EnvelopeHeartIconLightDuotone, EnvelopeHeartIconRegular as EnvelopeHeartIconRegularDuotone, EnvelopeHeartIconThin as EnvelopeHeartIconThinDuotone } from "../static/duotone/e.js";
import { EnvelopeHeartIconSolid as EnvelopeHeartIconSolidMosaic } from "../static/mosaic/e.js";
import { EnvelopeHeartIconLight as EnvelopeHeartIconLightSharp, EnvelopeHeartIconRegular as EnvelopeHeartIconRegularSharp, EnvelopeHeartIconSolid as EnvelopeHeartIconSolidSharp, EnvelopeHeartIconThin as EnvelopeHeartIconThinSharp } from "../static/sharp/e.js";
import { EnvelopeHeartIconLight as EnvelopeHeartIconLightSharpDuotone, EnvelopeHeartIconRegular as EnvelopeHeartIconRegularSharpDuotone, EnvelopeHeartIconSolid as EnvelopeHeartIconSolidSharpDuotone, EnvelopeHeartIconThin as EnvelopeHeartIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EnvelopeHeartIconLightClassic,
    "regular": EnvelopeHeartIconRegularClassic,
    "solid": EnvelopeHeartIconSolidClassic,
    "thin": EnvelopeHeartIconThinClassic,
  },
  "duotone": {
    "default": EnvelopeHeartIconDefaultDuotone,
    "light": EnvelopeHeartIconLightDuotone,
    "regular": EnvelopeHeartIconRegularDuotone,
    "thin": EnvelopeHeartIconThinDuotone,
  },
  "mosaic": {
    "solid": EnvelopeHeartIconSolidMosaic,
  },
  "sharp": {
    "light": EnvelopeHeartIconLightSharp,
    "regular": EnvelopeHeartIconRegularSharp,
    "solid": EnvelopeHeartIconSolidSharp,
    "thin": EnvelopeHeartIconThinSharp,
  },
  "sharp-duotone": {
    "light": EnvelopeHeartIconLightSharpDuotone,
    "regular": EnvelopeHeartIconRegularSharpDuotone,
    "solid": EnvelopeHeartIconSolidSharpDuotone,
    "thin": EnvelopeHeartIconThinSharpDuotone,
  },
};

export const EnvelopeHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
