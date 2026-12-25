import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SingleQuoteLeftIconLight as SingleQuoteLeftIconLightClassic, SingleQuoteLeftIconRegular as SingleQuoteLeftIconRegularClassic, SingleQuoteLeftIconSolid as SingleQuoteLeftIconSolidClassic, SingleQuoteLeftIconThin as SingleQuoteLeftIconThinClassic } from "../static/classic/s.js";
import { SingleQuoteLeftIconLight as SingleQuoteLeftIconLightDuotone, SingleQuoteLeftIconRegular as SingleQuoteLeftIconRegularDuotone, SingleQuoteLeftIconThin as SingleQuoteLeftIconThinDuotone } from "../static/duotone/s.js";
import { SingleQuoteLeftIconLight as SingleQuoteLeftIconLightSharp, SingleQuoteLeftIconRegular as SingleQuoteLeftIconRegularSharp, SingleQuoteLeftIconSolid as SingleQuoteLeftIconSolidSharp, SingleQuoteLeftIconThin as SingleQuoteLeftIconThinSharp } from "../static/sharp/s.js";
import { SingleQuoteLeftIconLight as SingleQuoteLeftIconLightSharpDuotone, SingleQuoteLeftIconRegular as SingleQuoteLeftIconRegularSharpDuotone, SingleQuoteLeftIconThin as SingleQuoteLeftIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SingleQuoteLeftIconLightClassic,
    "regular": SingleQuoteLeftIconRegularClassic,
    "solid": SingleQuoteLeftIconSolidClassic,
    "thin": SingleQuoteLeftIconThinClassic,
  },
  "duotone": {
    "light": SingleQuoteLeftIconLightDuotone,
    "regular": SingleQuoteLeftIconRegularDuotone,
    "thin": SingleQuoteLeftIconThinDuotone,
  },
  "sharp": {
    "light": SingleQuoteLeftIconLightSharp,
    "regular": SingleQuoteLeftIconRegularSharp,
    "solid": SingleQuoteLeftIconSolidSharp,
    "thin": SingleQuoteLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": SingleQuoteLeftIconLightSharpDuotone,
    "regular": SingleQuoteLeftIconRegularSharpDuotone,
    "thin": SingleQuoteLeftIconThinSharpDuotone,
  },
};

export const SingleQuoteLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
