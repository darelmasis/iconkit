import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentAltQuoteIconLight as CommentAltQuoteIconLightClassic, CommentAltQuoteIconRegular as CommentAltQuoteIconRegularClassic, CommentAltQuoteIconSolid as CommentAltQuoteIconSolidClassic, CommentAltQuoteIconThin as CommentAltQuoteIconThinClassic } from "../static/classic/c.js";
import { CommentAltQuoteIconDefault as CommentAltQuoteIconDefaultDuotone, CommentAltQuoteIconLight as CommentAltQuoteIconLightDuotone, CommentAltQuoteIconRegular as CommentAltQuoteIconRegularDuotone, CommentAltQuoteIconThin as CommentAltQuoteIconThinDuotone } from "../static/duotone/c.js";
import { CommentAltQuoteIconLight as CommentAltQuoteIconLightSharp, CommentAltQuoteIconRegular as CommentAltQuoteIconRegularSharp, CommentAltQuoteIconSolid as CommentAltQuoteIconSolidSharp, CommentAltQuoteIconThin as CommentAltQuoteIconThinSharp } from "../static/sharp/c.js";
import { CommentAltQuoteIconLight as CommentAltQuoteIconLightSharpDuotone, CommentAltQuoteIconRegular as CommentAltQuoteIconRegularSharpDuotone, CommentAltQuoteIconSolid as CommentAltQuoteIconSolidSharpDuotone, CommentAltQuoteIconThin as CommentAltQuoteIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentAltQuoteIconLightClassic,
    "regular": CommentAltQuoteIconRegularClassic,
    "solid": CommentAltQuoteIconSolidClassic,
    "thin": CommentAltQuoteIconThinClassic,
  },
  "duotone": {
    "default": CommentAltQuoteIconDefaultDuotone,
    "light": CommentAltQuoteIconLightDuotone,
    "regular": CommentAltQuoteIconRegularDuotone,
    "thin": CommentAltQuoteIconThinDuotone,
  },
  "sharp": {
    "light": CommentAltQuoteIconLightSharp,
    "regular": CommentAltQuoteIconRegularSharp,
    "solid": CommentAltQuoteIconSolidSharp,
    "thin": CommentAltQuoteIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentAltQuoteIconLightSharpDuotone,
    "regular": CommentAltQuoteIconRegularSharpDuotone,
    "solid": CommentAltQuoteIconSolidSharpDuotone,
    "thin": CommentAltQuoteIconThinSharpDuotone,
  },
};

export const CommentAltQuoteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
