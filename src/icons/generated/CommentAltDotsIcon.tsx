import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentAltDotsIconLight as CommentAltDotsIconLightClassic, CommentAltDotsIconRegular as CommentAltDotsIconRegularClassic, CommentAltDotsIconSolid as CommentAltDotsIconSolidClassic, CommentAltDotsIconThin as CommentAltDotsIconThinClassic } from "../static/classic/c.js";
import { CommentAltDotsIconDefault as CommentAltDotsIconDefaultDuotone, CommentAltDotsIconLight as CommentAltDotsIconLightDuotone, CommentAltDotsIconRegular as CommentAltDotsIconRegularDuotone, CommentAltDotsIconThin as CommentAltDotsIconThinDuotone } from "../static/duotone/c.js";
import { CommentAltDotsIconLight as CommentAltDotsIconLightSharp, CommentAltDotsIconRegular as CommentAltDotsIconRegularSharp, CommentAltDotsIconSolid as CommentAltDotsIconSolidSharp, CommentAltDotsIconThin as CommentAltDotsIconThinSharp } from "../static/sharp/c.js";
import { CommentAltDotsIconLight as CommentAltDotsIconLightSharpDuotone, CommentAltDotsIconRegular as CommentAltDotsIconRegularSharpDuotone, CommentAltDotsIconSolid as CommentAltDotsIconSolidSharpDuotone, CommentAltDotsIconThin as CommentAltDotsIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentAltDotsIconLightClassic,
    "regular": CommentAltDotsIconRegularClassic,
    "solid": CommentAltDotsIconSolidClassic,
    "thin": CommentAltDotsIconThinClassic,
  },
  "duotone": {
    "default": CommentAltDotsIconDefaultDuotone,
    "light": CommentAltDotsIconLightDuotone,
    "regular": CommentAltDotsIconRegularDuotone,
    "thin": CommentAltDotsIconThinDuotone,
  },
  "sharp": {
    "light": CommentAltDotsIconLightSharp,
    "regular": CommentAltDotsIconRegularSharp,
    "solid": CommentAltDotsIconSolidSharp,
    "thin": CommentAltDotsIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentAltDotsIconLightSharpDuotone,
    "regular": CommentAltDotsIconRegularSharpDuotone,
    "solid": CommentAltDotsIconSolidSharpDuotone,
    "thin": CommentAltDotsIconThinSharpDuotone,
  },
};

export const CommentAltDotsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
