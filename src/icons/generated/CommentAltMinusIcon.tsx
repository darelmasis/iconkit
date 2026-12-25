import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentAltMinusIconLight as CommentAltMinusIconLightClassic, CommentAltMinusIconRegular as CommentAltMinusIconRegularClassic, CommentAltMinusIconSolid as CommentAltMinusIconSolidClassic, CommentAltMinusIconThin as CommentAltMinusIconThinClassic } from "../static/classic/c.js";
import { CommentAltMinusIconDefault as CommentAltMinusIconDefaultDuotone, CommentAltMinusIconLight as CommentAltMinusIconLightDuotone, CommentAltMinusIconRegular as CommentAltMinusIconRegularDuotone, CommentAltMinusIconThin as CommentAltMinusIconThinDuotone } from "../static/duotone/c.js";
import { CommentAltMinusIconLight as CommentAltMinusIconLightSharp, CommentAltMinusIconRegular as CommentAltMinusIconRegularSharp, CommentAltMinusIconSolid as CommentAltMinusIconSolidSharp, CommentAltMinusIconThin as CommentAltMinusIconThinSharp } from "../static/sharp/c.js";
import { CommentAltMinusIconLight as CommentAltMinusIconLightSharpDuotone, CommentAltMinusIconRegular as CommentAltMinusIconRegularSharpDuotone, CommentAltMinusIconSolid as CommentAltMinusIconSolidSharpDuotone, CommentAltMinusIconThin as CommentAltMinusIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentAltMinusIconLightClassic,
    "regular": CommentAltMinusIconRegularClassic,
    "solid": CommentAltMinusIconSolidClassic,
    "thin": CommentAltMinusIconThinClassic,
  },
  "duotone": {
    "default": CommentAltMinusIconDefaultDuotone,
    "light": CommentAltMinusIconLightDuotone,
    "regular": CommentAltMinusIconRegularDuotone,
    "thin": CommentAltMinusIconThinDuotone,
  },
  "sharp": {
    "light": CommentAltMinusIconLightSharp,
    "regular": CommentAltMinusIconRegularSharp,
    "solid": CommentAltMinusIconSolidSharp,
    "thin": CommentAltMinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentAltMinusIconLightSharpDuotone,
    "regular": CommentAltMinusIconRegularSharpDuotone,
    "solid": CommentAltMinusIconSolidSharpDuotone,
    "thin": CommentAltMinusIconThinSharpDuotone,
  },
};

export const CommentAltMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
