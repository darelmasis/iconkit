import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentMiddleTopIconLight as CommentMiddleTopIconLightClassic, CommentMiddleTopIconRegular as CommentMiddleTopIconRegularClassic, CommentMiddleTopIconSolid as CommentMiddleTopIconSolidClassic, CommentMiddleTopIconThin as CommentMiddleTopIconThinClassic } from "../static/classic/c.js";
import { CommentMiddleTopIconLight as CommentMiddleTopIconLightDuotone, CommentMiddleTopIconRegular as CommentMiddleTopIconRegularDuotone, CommentMiddleTopIconThin as CommentMiddleTopIconThinDuotone } from "../static/duotone/c.js";
import { CommentMiddleTopIconLight as CommentMiddleTopIconLightSharp, CommentMiddleTopIconRegular as CommentMiddleTopIconRegularSharp, CommentMiddleTopIconSolid as CommentMiddleTopIconSolidSharp, CommentMiddleTopIconThin as CommentMiddleTopIconThinSharp } from "../static/sharp/c.js";
import { CommentMiddleTopIconLight as CommentMiddleTopIconLightSharpDuotone, CommentMiddleTopIconRegular as CommentMiddleTopIconRegularSharpDuotone, CommentMiddleTopIconThin as CommentMiddleTopIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentMiddleTopIconLightClassic,
    "regular": CommentMiddleTopIconRegularClassic,
    "solid": CommentMiddleTopIconSolidClassic,
    "thin": CommentMiddleTopIconThinClassic,
  },
  "duotone": {
    "light": CommentMiddleTopIconLightDuotone,
    "regular": CommentMiddleTopIconRegularDuotone,
    "thin": CommentMiddleTopIconThinDuotone,
  },
  "sharp": {
    "light": CommentMiddleTopIconLightSharp,
    "regular": CommentMiddleTopIconRegularSharp,
    "solid": CommentMiddleTopIconSolidSharp,
    "thin": CommentMiddleTopIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentMiddleTopIconLightSharpDuotone,
    "regular": CommentMiddleTopIconRegularSharpDuotone,
    "thin": CommentMiddleTopIconThinSharpDuotone,
  },
};

export const CommentMiddleTopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
