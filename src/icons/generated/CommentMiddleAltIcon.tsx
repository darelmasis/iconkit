import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentMiddleAltIconLight as CommentMiddleAltIconLightClassic, CommentMiddleAltIconRegular as CommentMiddleAltIconRegularClassic, CommentMiddleAltIconSolid as CommentMiddleAltIconSolidClassic, CommentMiddleAltIconThin as CommentMiddleAltIconThinClassic } from "../static/classic/c.js";
import { CommentMiddleAltIconLight as CommentMiddleAltIconLightDuotone, CommentMiddleAltIconRegular as CommentMiddleAltIconRegularDuotone, CommentMiddleAltIconThin as CommentMiddleAltIconThinDuotone } from "../static/duotone/c.js";
import { CommentMiddleAltIconLight as CommentMiddleAltIconLightSharp, CommentMiddleAltIconRegular as CommentMiddleAltIconRegularSharp, CommentMiddleAltIconSolid as CommentMiddleAltIconSolidSharp, CommentMiddleAltIconThin as CommentMiddleAltIconThinSharp } from "../static/sharp/c.js";
import { CommentMiddleAltIconLight as CommentMiddleAltIconLightSharpDuotone, CommentMiddleAltIconRegular as CommentMiddleAltIconRegularSharpDuotone, CommentMiddleAltIconThin as CommentMiddleAltIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentMiddleAltIconLightClassic,
    "regular": CommentMiddleAltIconRegularClassic,
    "solid": CommentMiddleAltIconSolidClassic,
    "thin": CommentMiddleAltIconThinClassic,
  },
  "duotone": {
    "light": CommentMiddleAltIconLightDuotone,
    "regular": CommentMiddleAltIconRegularDuotone,
    "thin": CommentMiddleAltIconThinDuotone,
  },
  "sharp": {
    "light": CommentMiddleAltIconLightSharp,
    "regular": CommentMiddleAltIconRegularSharp,
    "solid": CommentMiddleAltIconSolidSharp,
    "thin": CommentMiddleAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentMiddleAltIconLightSharpDuotone,
    "regular": CommentMiddleAltIconRegularSharpDuotone,
    "thin": CommentMiddleAltIconThinSharpDuotone,
  },
};

export const CommentMiddleAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
