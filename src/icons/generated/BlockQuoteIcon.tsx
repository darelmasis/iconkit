import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BlockQuoteIconLight as BlockQuoteIconLightClassic, BlockQuoteIconRegular as BlockQuoteIconRegularClassic, BlockQuoteIconSolid as BlockQuoteIconSolidClassic, BlockQuoteIconThin as BlockQuoteIconThinClassic } from "../static/classic/b.js";
import { BlockQuoteIconDefault as BlockQuoteIconDefaultDuotone, BlockQuoteIconLight as BlockQuoteIconLightDuotone, BlockQuoteIconRegular as BlockQuoteIconRegularDuotone, BlockQuoteIconThin as BlockQuoteIconThinDuotone } from "../static/duotone/b.js";
import { BlockQuoteIconDuoRegular as BlockQuoteIconDuoRegularJelly, BlockQuoteIconFillRegular as BlockQuoteIconFillRegularJelly, BlockQuoteIconRegular as BlockQuoteIconRegularJelly } from "../static/jelly/b.js";
import { BlockQuoteIconLight as BlockQuoteIconLightSharp, BlockQuoteIconRegular as BlockQuoteIconRegularSharp, BlockQuoteIconSolid as BlockQuoteIconSolidSharp, BlockQuoteIconThin as BlockQuoteIconThinSharp } from "../static/sharp/b.js";
import { BlockQuoteIconLight as BlockQuoteIconLightSharpDuotone, BlockQuoteIconRegular as BlockQuoteIconRegularSharpDuotone, BlockQuoteIconSolid as BlockQuoteIconSolidSharpDuotone, BlockQuoteIconThin as BlockQuoteIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BlockQuoteIconDuoSemibold as BlockQuoteIconDuoSemiboldUtility, BlockQuoteIconFillSemibold as BlockQuoteIconFillSemiboldUtility, BlockQuoteIconSemibold as BlockQuoteIconSemiboldUtility } from "../static/utility/b.js";
import { BlockQuoteIconSemibold as BlockQuoteIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BlockQuoteIconLightClassic,
    "regular": BlockQuoteIconRegularClassic,
    "solid": BlockQuoteIconSolidClassic,
    "thin": BlockQuoteIconThinClassic,
  },
  "duotone": {
    "default": BlockQuoteIconDefaultDuotone,
    "light": BlockQuoteIconLightDuotone,
    "regular": BlockQuoteIconRegularDuotone,
    "thin": BlockQuoteIconThinDuotone,
  },
  "jelly": {
    "duo-regular": BlockQuoteIconDuoRegularJelly,
    "fill-regular": BlockQuoteIconFillRegularJelly,
    "regular": BlockQuoteIconRegularJelly,
  },
  "sharp": {
    "light": BlockQuoteIconLightSharp,
    "regular": BlockQuoteIconRegularSharp,
    "solid": BlockQuoteIconSolidSharp,
    "thin": BlockQuoteIconThinSharp,
  },
  "sharp-duotone": {
    "light": BlockQuoteIconLightSharpDuotone,
    "regular": BlockQuoteIconRegularSharpDuotone,
    "solid": BlockQuoteIconSolidSharpDuotone,
    "thin": BlockQuoteIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": BlockQuoteIconDuoSemiboldUtility,
    "fill-semibold": BlockQuoteIconFillSemiboldUtility,
    "semibold": BlockQuoteIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": BlockQuoteIconSemiboldWhiteboard,
  },
};

export const BlockQuoteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
