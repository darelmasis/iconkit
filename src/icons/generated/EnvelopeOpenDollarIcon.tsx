import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EnvelopeOpenDollarIconLight as EnvelopeOpenDollarIconLightClassic, EnvelopeOpenDollarIconRegular as EnvelopeOpenDollarIconRegularClassic, EnvelopeOpenDollarIconSolid as EnvelopeOpenDollarIconSolidClassic, EnvelopeOpenDollarIconThin as EnvelopeOpenDollarIconThinClassic } from "../static/classic/e.js";
import { EnvelopeOpenDollarIconDefault as EnvelopeOpenDollarIconDefaultDuotone, EnvelopeOpenDollarIconLight as EnvelopeOpenDollarIconLightDuotone, EnvelopeOpenDollarIconRegular as EnvelopeOpenDollarIconRegularDuotone, EnvelopeOpenDollarIconThin as EnvelopeOpenDollarIconThinDuotone } from "../static/duotone/e.js";
import { EnvelopeOpenDollarIconLight as EnvelopeOpenDollarIconLightSharp, EnvelopeOpenDollarIconRegular as EnvelopeOpenDollarIconRegularSharp, EnvelopeOpenDollarIconSolid as EnvelopeOpenDollarIconSolidSharp, EnvelopeOpenDollarIconThin as EnvelopeOpenDollarIconThinSharp } from "../static/sharp/e.js";
import { EnvelopeOpenDollarIconLight as EnvelopeOpenDollarIconLightSharpDuotone, EnvelopeOpenDollarIconRegular as EnvelopeOpenDollarIconRegularSharpDuotone, EnvelopeOpenDollarIconSolid as EnvelopeOpenDollarIconSolidSharpDuotone, EnvelopeOpenDollarIconThin as EnvelopeOpenDollarIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EnvelopeOpenDollarIconLightClassic,
    "regular": EnvelopeOpenDollarIconRegularClassic,
    "solid": EnvelopeOpenDollarIconSolidClassic,
    "thin": EnvelopeOpenDollarIconThinClassic,
  },
  "duotone": {
    "default": EnvelopeOpenDollarIconDefaultDuotone,
    "light": EnvelopeOpenDollarIconLightDuotone,
    "regular": EnvelopeOpenDollarIconRegularDuotone,
    "thin": EnvelopeOpenDollarIconThinDuotone,
  },
  "sharp": {
    "light": EnvelopeOpenDollarIconLightSharp,
    "regular": EnvelopeOpenDollarIconRegularSharp,
    "solid": EnvelopeOpenDollarIconSolidSharp,
    "thin": EnvelopeOpenDollarIconThinSharp,
  },
  "sharp-duotone": {
    "light": EnvelopeOpenDollarIconLightSharpDuotone,
    "regular": EnvelopeOpenDollarIconRegularSharpDuotone,
    "solid": EnvelopeOpenDollarIconSolidSharpDuotone,
    "thin": EnvelopeOpenDollarIconThinSharpDuotone,
  },
};

export const EnvelopeOpenDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
