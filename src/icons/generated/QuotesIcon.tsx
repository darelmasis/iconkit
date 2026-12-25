import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { QuotesIconLight as QuotesIconLightClassic, QuotesIconRegular as QuotesIconRegularClassic, QuotesIconSolid as QuotesIconSolidClassic, QuotesIconThin as QuotesIconThinClassic } from "../static/classic/q.js";
import { QuotesIconDefault as QuotesIconDefaultDuotone, QuotesIconLight as QuotesIconLightDuotone, QuotesIconRegular as QuotesIconRegularDuotone, QuotesIconThin as QuotesIconThinDuotone } from "../static/duotone/q.js";
import { QuotesIconThin as QuotesIconThinGraphite } from "../static/graphite/q.js";
import { QuotesIconLight as QuotesIconLightSharp, QuotesIconRegular as QuotesIconRegularSharp, QuotesIconSolid as QuotesIconSolidSharp, QuotesIconThin as QuotesIconThinSharp } from "../static/sharp/q.js";
import { QuotesIconLight as QuotesIconLightSharpDuotone, QuotesIconRegular as QuotesIconRegularSharpDuotone, QuotesIconSolid as QuotesIconSolidSharpDuotone, QuotesIconThin as QuotesIconThinSharpDuotone } from "../static/sharp-duotone/q.js";
import { QuotesIconDuoSemibold as QuotesIconDuoSemiboldUtility, QuotesIconFillSemibold as QuotesIconFillSemiboldUtility, QuotesIconSemibold as QuotesIconSemiboldUtility } from "../static/utility/q.js";
import { QuotesIconSolid as QuotesIconSolidVellum } from "../static/vellum/q.js";
import { QuotesIconSemibold as QuotesIconSemiboldWhiteboard } from "../static/whiteboard/q.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": QuotesIconLightClassic,
    "regular": QuotesIconRegularClassic,
    "solid": QuotesIconSolidClassic,
    "thin": QuotesIconThinClassic,
  },
  "duotone": {
    "default": QuotesIconDefaultDuotone,
    "light": QuotesIconLightDuotone,
    "regular": QuotesIconRegularDuotone,
    "thin": QuotesIconThinDuotone,
  },
  "graphite": {
    "thin": QuotesIconThinGraphite,
  },
  "sharp": {
    "light": QuotesIconLightSharp,
    "regular": QuotesIconRegularSharp,
    "solid": QuotesIconSolidSharp,
    "thin": QuotesIconThinSharp,
  },
  "sharp-duotone": {
    "light": QuotesIconLightSharpDuotone,
    "regular": QuotesIconRegularSharpDuotone,
    "solid": QuotesIconSolidSharpDuotone,
    "thin": QuotesIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": QuotesIconDuoSemiboldUtility,
    "fill-semibold": QuotesIconFillSemiboldUtility,
    "semibold": QuotesIconSemiboldUtility,
  },
  "vellum": {
    "solid": QuotesIconSolidVellum,
  },
  "whiteboard": {
    "semibold": QuotesIconSemiboldWhiteboard,
  },
};

export const QuotesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
