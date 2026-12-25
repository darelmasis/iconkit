import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentAltLinesIconLight as CommentAltLinesIconLightClassic, CommentAltLinesIconRegular as CommentAltLinesIconRegularClassic, CommentAltLinesIconSolid as CommentAltLinesIconSolidClassic, CommentAltLinesIconThin as CommentAltLinesIconThinClassic } from "../static/classic/c.js";
import { CommentAltLinesIconDefault as CommentAltLinesIconDefaultDuotone, CommentAltLinesIconLight as CommentAltLinesIconLightDuotone, CommentAltLinesIconRegular as CommentAltLinesIconRegularDuotone, CommentAltLinesIconThin as CommentAltLinesIconThinDuotone } from "../static/duotone/c.js";
import { CommentAltLinesIconLight as CommentAltLinesIconLightSharp, CommentAltLinesIconRegular as CommentAltLinesIconRegularSharp, CommentAltLinesIconSolid as CommentAltLinesIconSolidSharp, CommentAltLinesIconThin as CommentAltLinesIconThinSharp } from "../static/sharp/c.js";
import { CommentAltLinesIconLight as CommentAltLinesIconLightSharpDuotone, CommentAltLinesIconRegular as CommentAltLinesIconRegularSharpDuotone, CommentAltLinesIconSolid as CommentAltLinesIconSolidSharpDuotone, CommentAltLinesIconThin as CommentAltLinesIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentAltLinesIconLightClassic,
    "regular": CommentAltLinesIconRegularClassic,
    "solid": CommentAltLinesIconSolidClassic,
    "thin": CommentAltLinesIconThinClassic,
  },
  "duotone": {
    "default": CommentAltLinesIconDefaultDuotone,
    "light": CommentAltLinesIconLightDuotone,
    "regular": CommentAltLinesIconRegularDuotone,
    "thin": CommentAltLinesIconThinDuotone,
  },
  "sharp": {
    "light": CommentAltLinesIconLightSharp,
    "regular": CommentAltLinesIconRegularSharp,
    "solid": CommentAltLinesIconSolidSharp,
    "thin": CommentAltLinesIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentAltLinesIconLightSharpDuotone,
    "regular": CommentAltLinesIconRegularSharpDuotone,
    "solid": CommentAltLinesIconSolidSharpDuotone,
    "thin": CommentAltLinesIconThinSharpDuotone,
  },
};

export const CommentAltLinesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
