import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentQuoteIconLight as CommentQuoteIconLightClassic, CommentQuoteIconRegular as CommentQuoteIconRegularClassic, CommentQuoteIconSolid as CommentQuoteIconSolidClassic, CommentQuoteIconThin as CommentQuoteIconThinClassic } from "../static/classic/c.js";
import { CommentQuoteIconDefault as CommentQuoteIconDefaultDuotone, CommentQuoteIconLight as CommentQuoteIconLightDuotone, CommentQuoteIconRegular as CommentQuoteIconRegularDuotone, CommentQuoteIconThin as CommentQuoteIconThinDuotone } from "../static/duotone/c.js";
import { CommentQuoteIconLight as CommentQuoteIconLightSharp, CommentQuoteIconRegular as CommentQuoteIconRegularSharp, CommentQuoteIconSolid as CommentQuoteIconSolidSharp, CommentQuoteIconThin as CommentQuoteIconThinSharp } from "../static/sharp/c.js";
import { CommentQuoteIconLight as CommentQuoteIconLightSharpDuotone, CommentQuoteIconRegular as CommentQuoteIconRegularSharpDuotone, CommentQuoteIconSolid as CommentQuoteIconSolidSharpDuotone, CommentQuoteIconThin as CommentQuoteIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentQuoteIconLightClassic,
    "regular": CommentQuoteIconRegularClassic,
    "solid": CommentQuoteIconSolidClassic,
    "thin": CommentQuoteIconThinClassic,
  },
  "duotone": {
    "default": CommentQuoteIconDefaultDuotone,
    "light": CommentQuoteIconLightDuotone,
    "regular": CommentQuoteIconRegularDuotone,
    "thin": CommentQuoteIconThinDuotone,
  },
  "sharp": {
    "light": CommentQuoteIconLightSharp,
    "regular": CommentQuoteIconRegularSharp,
    "solid": CommentQuoteIconSolidSharp,
    "thin": CommentQuoteIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentQuoteIconLightSharpDuotone,
    "regular": CommentQuoteIconRegularSharpDuotone,
    "solid": CommentQuoteIconSolidSharpDuotone,
    "thin": CommentQuoteIconThinSharpDuotone,
  },
};

export const CommentQuoteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
