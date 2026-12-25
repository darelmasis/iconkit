import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleEnvelopeIconLight as CircleEnvelopeIconLightClassic, CircleEnvelopeIconRegular as CircleEnvelopeIconRegularClassic, CircleEnvelopeIconSolid as CircleEnvelopeIconSolidClassic, CircleEnvelopeIconThin as CircleEnvelopeIconThinClassic } from "../static/classic/c.js";
import { CircleEnvelopeIconDefault as CircleEnvelopeIconDefaultDuotone, CircleEnvelopeIconLight as CircleEnvelopeIconLightDuotone, CircleEnvelopeIconRegular as CircleEnvelopeIconRegularDuotone, CircleEnvelopeIconThin as CircleEnvelopeIconThinDuotone } from "../static/duotone/c.js";
import { CircleEnvelopeIconLight as CircleEnvelopeIconLightSharp, CircleEnvelopeIconRegular as CircleEnvelopeIconRegularSharp, CircleEnvelopeIconSolid as CircleEnvelopeIconSolidSharp, CircleEnvelopeIconThin as CircleEnvelopeIconThinSharp } from "../static/sharp/c.js";
import { CircleEnvelopeIconLight as CircleEnvelopeIconLightSharpDuotone, CircleEnvelopeIconRegular as CircleEnvelopeIconRegularSharpDuotone, CircleEnvelopeIconSolid as CircleEnvelopeIconSolidSharpDuotone, CircleEnvelopeIconThin as CircleEnvelopeIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleEnvelopeIconLightClassic,
    "regular": CircleEnvelopeIconRegularClassic,
    "solid": CircleEnvelopeIconSolidClassic,
    "thin": CircleEnvelopeIconThinClassic,
  },
  "duotone": {
    "default": CircleEnvelopeIconDefaultDuotone,
    "light": CircleEnvelopeIconLightDuotone,
    "regular": CircleEnvelopeIconRegularDuotone,
    "thin": CircleEnvelopeIconThinDuotone,
  },
  "sharp": {
    "light": CircleEnvelopeIconLightSharp,
    "regular": CircleEnvelopeIconRegularSharp,
    "solid": CircleEnvelopeIconSolidSharp,
    "thin": CircleEnvelopeIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleEnvelopeIconLightSharpDuotone,
    "regular": CircleEnvelopeIconRegularSharpDuotone,
    "solid": CircleEnvelopeIconSolidSharpDuotone,
    "thin": CircleEnvelopeIconThinSharpDuotone,
  },
};

export const CircleEnvelopeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
