import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentMiddleTopAltIconLight as CommentMiddleTopAltIconLightClassic, CommentMiddleTopAltIconRegular as CommentMiddleTopAltIconRegularClassic, CommentMiddleTopAltIconSolid as CommentMiddleTopAltIconSolidClassic, CommentMiddleTopAltIconThin as CommentMiddleTopAltIconThinClassic } from "../static/classic/c.js";
import { CommentMiddleTopAltIconLight as CommentMiddleTopAltIconLightDuotone, CommentMiddleTopAltIconRegular as CommentMiddleTopAltIconRegularDuotone, CommentMiddleTopAltIconThin as CommentMiddleTopAltIconThinDuotone } from "../static/duotone/c.js";
import { CommentMiddleTopAltIconLight as CommentMiddleTopAltIconLightSharp, CommentMiddleTopAltIconRegular as CommentMiddleTopAltIconRegularSharp, CommentMiddleTopAltIconSolid as CommentMiddleTopAltIconSolidSharp, CommentMiddleTopAltIconThin as CommentMiddleTopAltIconThinSharp } from "../static/sharp/c.js";
import { CommentMiddleTopAltIconLight as CommentMiddleTopAltIconLightSharpDuotone, CommentMiddleTopAltIconRegular as CommentMiddleTopAltIconRegularSharpDuotone, CommentMiddleTopAltIconThin as CommentMiddleTopAltIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentMiddleTopAltIconLightClassic,
    "regular": CommentMiddleTopAltIconRegularClassic,
    "solid": CommentMiddleTopAltIconSolidClassic,
    "thin": CommentMiddleTopAltIconThinClassic,
  },
  "duotone": {
    "light": CommentMiddleTopAltIconLightDuotone,
    "regular": CommentMiddleTopAltIconRegularDuotone,
    "thin": CommentMiddleTopAltIconThinDuotone,
  },
  "sharp": {
    "light": CommentMiddleTopAltIconLightSharp,
    "regular": CommentMiddleTopAltIconRegularSharp,
    "solid": CommentMiddleTopAltIconSolidSharp,
    "thin": CommentMiddleTopAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentMiddleTopAltIconLightSharpDuotone,
    "regular": CommentMiddleTopAltIconRegularSharpDuotone,
    "thin": CommentMiddleTopAltIconThinSharpDuotone,
  },
};

export const CommentMiddleTopAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
