import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { QuoteRightIconLight as QuoteRightIconLightClassic, QuoteRightIconRegular as QuoteRightIconRegularClassic, QuoteRightIconSolid as QuoteRightIconSolidClassic, QuoteRightIconThin as QuoteRightIconThinClassic } from "../static/classic/q.js";
import { QuoteRightIconDefault as QuoteRightIconDefaultDuotone, QuoteRightIconLight as QuoteRightIconLightDuotone, QuoteRightIconRegular as QuoteRightIconRegularDuotone, QuoteRightIconThin as QuoteRightIconThinDuotone } from "../static/duotone/q.js";
import { QuoteRightIconLight as QuoteRightIconLightSharp, QuoteRightIconRegular as QuoteRightIconRegularSharp, QuoteRightIconSolid as QuoteRightIconSolidSharp, QuoteRightIconThin as QuoteRightIconThinSharp } from "../static/sharp/q.js";
import { QuoteRightIconLight as QuoteRightIconLightSharpDuotone, QuoteRightIconRegular as QuoteRightIconRegularSharpDuotone, QuoteRightIconSolid as QuoteRightIconSolidSharpDuotone, QuoteRightIconThin as QuoteRightIconThinSharpDuotone } from "../static/sharp-duotone/q.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": QuoteRightIconLightClassic,
    "regular": QuoteRightIconRegularClassic,
    "solid": QuoteRightIconSolidClassic,
    "thin": QuoteRightIconThinClassic,
  },
  "duotone": {
    "default": QuoteRightIconDefaultDuotone,
    "light": QuoteRightIconLightDuotone,
    "regular": QuoteRightIconRegularDuotone,
    "thin": QuoteRightIconThinDuotone,
  },
  "sharp": {
    "light": QuoteRightIconLightSharp,
    "regular": QuoteRightIconRegularSharp,
    "solid": QuoteRightIconSolidSharp,
    "thin": QuoteRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": QuoteRightIconLightSharpDuotone,
    "regular": QuoteRightIconRegularSharpDuotone,
    "solid": QuoteRightIconSolidSharpDuotone,
    "thin": QuoteRightIconThinSharpDuotone,
  },
};

export const QuoteRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
