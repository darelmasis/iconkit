import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EnvelopeOpenTextIconLight as EnvelopeOpenTextIconLightClassic, EnvelopeOpenTextIconRegular as EnvelopeOpenTextIconRegularClassic, EnvelopeOpenTextIconSolid as EnvelopeOpenTextIconSolidClassic, EnvelopeOpenTextIconThin as EnvelopeOpenTextIconThinClassic } from "../static/classic/e.js";
import { EnvelopeOpenTextIconDefault as EnvelopeOpenTextIconDefaultDuotone, EnvelopeOpenTextIconLight as EnvelopeOpenTextIconLightDuotone, EnvelopeOpenTextIconRegular as EnvelopeOpenTextIconRegularDuotone, EnvelopeOpenTextIconThin as EnvelopeOpenTextIconThinDuotone } from "../static/duotone/e.js";
import { EnvelopeOpenTextIconLight as EnvelopeOpenTextIconLightSharp, EnvelopeOpenTextIconRegular as EnvelopeOpenTextIconRegularSharp, EnvelopeOpenTextIconSolid as EnvelopeOpenTextIconSolidSharp, EnvelopeOpenTextIconThin as EnvelopeOpenTextIconThinSharp } from "../static/sharp/e.js";
import { EnvelopeOpenTextIconLight as EnvelopeOpenTextIconLightSharpDuotone, EnvelopeOpenTextIconRegular as EnvelopeOpenTextIconRegularSharpDuotone, EnvelopeOpenTextIconSolid as EnvelopeOpenTextIconSolidSharpDuotone, EnvelopeOpenTextIconThin as EnvelopeOpenTextIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EnvelopeOpenTextIconLightClassic,
    "regular": EnvelopeOpenTextIconRegularClassic,
    "solid": EnvelopeOpenTextIconSolidClassic,
    "thin": EnvelopeOpenTextIconThinClassic,
  },
  "duotone": {
    "default": EnvelopeOpenTextIconDefaultDuotone,
    "light": EnvelopeOpenTextIconLightDuotone,
    "regular": EnvelopeOpenTextIconRegularDuotone,
    "thin": EnvelopeOpenTextIconThinDuotone,
  },
  "sharp": {
    "light": EnvelopeOpenTextIconLightSharp,
    "regular": EnvelopeOpenTextIconRegularSharp,
    "solid": EnvelopeOpenTextIconSolidSharp,
    "thin": EnvelopeOpenTextIconThinSharp,
  },
  "sharp-duotone": {
    "light": EnvelopeOpenTextIconLightSharpDuotone,
    "regular": EnvelopeOpenTextIconRegularSharpDuotone,
    "solid": EnvelopeOpenTextIconSolidSharpDuotone,
    "thin": EnvelopeOpenTextIconThinSharpDuotone,
  },
};

export const EnvelopeOpenTextIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
