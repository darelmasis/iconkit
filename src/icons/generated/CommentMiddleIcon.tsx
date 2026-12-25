import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentMiddleIconLight as CommentMiddleIconLightClassic, CommentMiddleIconRegular as CommentMiddleIconRegularClassic, CommentMiddleIconSolid as CommentMiddleIconSolidClassic, CommentMiddleIconThin as CommentMiddleIconThinClassic } from "../static/classic/c.js";
import { CommentMiddleIconLight as CommentMiddleIconLightDuotone, CommentMiddleIconRegular as CommentMiddleIconRegularDuotone, CommentMiddleIconThin as CommentMiddleIconThinDuotone } from "../static/duotone/c.js";
import { CommentMiddleIconLight as CommentMiddleIconLightSharp, CommentMiddleIconRegular as CommentMiddleIconRegularSharp, CommentMiddleIconSolid as CommentMiddleIconSolidSharp, CommentMiddleIconThin as CommentMiddleIconThinSharp } from "../static/sharp/c.js";
import { CommentMiddleIconLight as CommentMiddleIconLightSharpDuotone, CommentMiddleIconRegular as CommentMiddleIconRegularSharpDuotone, CommentMiddleIconThin as CommentMiddleIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentMiddleIconLightClassic,
    "regular": CommentMiddleIconRegularClassic,
    "solid": CommentMiddleIconSolidClassic,
    "thin": CommentMiddleIconThinClassic,
  },
  "duotone": {
    "light": CommentMiddleIconLightDuotone,
    "regular": CommentMiddleIconRegularDuotone,
    "thin": CommentMiddleIconThinDuotone,
  },
  "sharp": {
    "light": CommentMiddleIconLightSharp,
    "regular": CommentMiddleIconRegularSharp,
    "solid": CommentMiddleIconSolidSharp,
    "thin": CommentMiddleIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentMiddleIconLightSharpDuotone,
    "regular": CommentMiddleIconRegularSharpDuotone,
    "thin": CommentMiddleIconThinSharpDuotone,
  },
};

export const CommentMiddleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
