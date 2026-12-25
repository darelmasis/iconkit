import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SingleQuoteRightIconLight as SingleQuoteRightIconLightClassic, SingleQuoteRightIconRegular as SingleQuoteRightIconRegularClassic, SingleQuoteRightIconSolid as SingleQuoteRightIconSolidClassic, SingleQuoteRightIconThin as SingleQuoteRightIconThinClassic } from "../static/classic/s.js";
import { SingleQuoteRightIconLight as SingleQuoteRightIconLightDuotone, SingleQuoteRightIconRegular as SingleQuoteRightIconRegularDuotone, SingleQuoteRightIconThin as SingleQuoteRightIconThinDuotone } from "../static/duotone/s.js";
import { SingleQuoteRightIconLight as SingleQuoteRightIconLightSharp, SingleQuoteRightIconRegular as SingleQuoteRightIconRegularSharp, SingleQuoteRightIconSolid as SingleQuoteRightIconSolidSharp, SingleQuoteRightIconThin as SingleQuoteRightIconThinSharp } from "../static/sharp/s.js";
import { SingleQuoteRightIconLight as SingleQuoteRightIconLightSharpDuotone, SingleQuoteRightIconRegular as SingleQuoteRightIconRegularSharpDuotone, SingleQuoteRightIconThin as SingleQuoteRightIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SingleQuoteRightIconLightClassic,
    "regular": SingleQuoteRightIconRegularClassic,
    "solid": SingleQuoteRightIconSolidClassic,
    "thin": SingleQuoteRightIconThinClassic,
  },
  "duotone": {
    "light": SingleQuoteRightIconLightDuotone,
    "regular": SingleQuoteRightIconRegularDuotone,
    "thin": SingleQuoteRightIconThinDuotone,
  },
  "sharp": {
    "light": SingleQuoteRightIconLightSharp,
    "regular": SingleQuoteRightIconRegularSharp,
    "solid": SingleQuoteRightIconSolidSharp,
    "thin": SingleQuoteRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": SingleQuoteRightIconLightSharpDuotone,
    "regular": SingleQuoteRightIconRegularSharpDuotone,
    "thin": SingleQuoteRightIconThinSharpDuotone,
  },
};

export const SingleQuoteRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
