import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EnvelopeSquareIconLight as EnvelopeSquareIconLightClassic, EnvelopeSquareIconRegular as EnvelopeSquareIconRegularClassic, EnvelopeSquareIconSolid as EnvelopeSquareIconSolidClassic, EnvelopeSquareIconThin as EnvelopeSquareIconThinClassic } from "../static/classic/e.js";
import { EnvelopeSquareIconDefault as EnvelopeSquareIconDefaultDuotone, EnvelopeSquareIconLight as EnvelopeSquareIconLightDuotone, EnvelopeSquareIconRegular as EnvelopeSquareIconRegularDuotone, EnvelopeSquareIconThin as EnvelopeSquareIconThinDuotone } from "../static/duotone/e.js";
import { EnvelopeSquareIconLight as EnvelopeSquareIconLightSharp, EnvelopeSquareIconRegular as EnvelopeSquareIconRegularSharp, EnvelopeSquareIconSolid as EnvelopeSquareIconSolidSharp, EnvelopeSquareIconThin as EnvelopeSquareIconThinSharp } from "../static/sharp/e.js";
import { EnvelopeSquareIconLight as EnvelopeSquareIconLightSharpDuotone, EnvelopeSquareIconRegular as EnvelopeSquareIconRegularSharpDuotone, EnvelopeSquareIconSolid as EnvelopeSquareIconSolidSharpDuotone, EnvelopeSquareIconThin as EnvelopeSquareIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EnvelopeSquareIconLightClassic,
    "regular": EnvelopeSquareIconRegularClassic,
    "solid": EnvelopeSquareIconSolidClassic,
    "thin": EnvelopeSquareIconThinClassic,
  },
  "duotone": {
    "default": EnvelopeSquareIconDefaultDuotone,
    "light": EnvelopeSquareIconLightDuotone,
    "regular": EnvelopeSquareIconRegularDuotone,
    "thin": EnvelopeSquareIconThinDuotone,
  },
  "sharp": {
    "light": EnvelopeSquareIconLightSharp,
    "regular": EnvelopeSquareIconRegularSharp,
    "solid": EnvelopeSquareIconSolidSharp,
    "thin": EnvelopeSquareIconThinSharp,
  },
  "sharp-duotone": {
    "light": EnvelopeSquareIconLightSharpDuotone,
    "regular": EnvelopeSquareIconRegularSharpDuotone,
    "solid": EnvelopeSquareIconSolidSharpDuotone,
    "thin": EnvelopeSquareIconThinSharpDuotone,
  },
};

export const EnvelopeSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
