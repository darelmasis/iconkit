import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentLinesIconLight as CommentLinesIconLightClassic, CommentLinesIconRegular as CommentLinesIconRegularClassic, CommentLinesIconSolid as CommentLinesIconSolidClassic, CommentLinesIconThin as CommentLinesIconThinClassic } from "../static/classic/c.js";
import { CommentLinesIconDefault as CommentLinesIconDefaultDuotone, CommentLinesIconLight as CommentLinesIconLightDuotone, CommentLinesIconRegular as CommentLinesIconRegularDuotone, CommentLinesIconThin as CommentLinesIconThinDuotone } from "../static/duotone/c.js";
import { CommentLinesIconLight as CommentLinesIconLightSharp, CommentLinesIconRegular as CommentLinesIconRegularSharp, CommentLinesIconSolid as CommentLinesIconSolidSharp, CommentLinesIconThin as CommentLinesIconThinSharp } from "../static/sharp/c.js";
import { CommentLinesIconLight as CommentLinesIconLightSharpDuotone, CommentLinesIconRegular as CommentLinesIconRegularSharpDuotone, CommentLinesIconSolid as CommentLinesIconSolidSharpDuotone, CommentLinesIconThin as CommentLinesIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentLinesIconLightClassic,
    "regular": CommentLinesIconRegularClassic,
    "solid": CommentLinesIconSolidClassic,
    "thin": CommentLinesIconThinClassic,
  },
  "duotone": {
    "default": CommentLinesIconDefaultDuotone,
    "light": CommentLinesIconLightDuotone,
    "regular": CommentLinesIconRegularDuotone,
    "thin": CommentLinesIconThinDuotone,
  },
  "sharp": {
    "light": CommentLinesIconLightSharp,
    "regular": CommentLinesIconRegularSharp,
    "solid": CommentLinesIconSolidSharp,
    "thin": CommentLinesIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentLinesIconLightSharpDuotone,
    "regular": CommentLinesIconRegularSharpDuotone,
    "solid": CommentLinesIconSolidSharpDuotone,
    "thin": CommentLinesIconThinSharpDuotone,
  },
};

export const CommentLinesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
