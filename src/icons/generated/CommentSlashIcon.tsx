import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentSlashIconLight as CommentSlashIconLightClassic, CommentSlashIconRegular as CommentSlashIconRegularClassic, CommentSlashIconSolid as CommentSlashIconSolidClassic, CommentSlashIconThin as CommentSlashIconThinClassic } from "../static/classic/c.js";
import { CommentSlashIconDefault as CommentSlashIconDefaultDuotone, CommentSlashIconLight as CommentSlashIconLightDuotone, CommentSlashIconRegular as CommentSlashIconRegularDuotone, CommentSlashIconThin as CommentSlashIconThinDuotone } from "../static/duotone/c.js";
import { CommentSlashIconLight as CommentSlashIconLightSharp, CommentSlashIconRegular as CommentSlashIconRegularSharp, CommentSlashIconSolid as CommentSlashIconSolidSharp, CommentSlashIconThin as CommentSlashIconThinSharp } from "../static/sharp/c.js";
import { CommentSlashIconLight as CommentSlashIconLightSharpDuotone, CommentSlashIconRegular as CommentSlashIconRegularSharpDuotone, CommentSlashIconSolid as CommentSlashIconSolidSharpDuotone, CommentSlashIconThin as CommentSlashIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CommentSlashIconDuoSemibold as CommentSlashIconDuoSemiboldUtility, CommentSlashIconFillSemibold as CommentSlashIconFillSemiboldUtility, CommentSlashIconSemibold as CommentSlashIconSemiboldUtility } from "../static/utility/c.js";
import { CommentSlashIconSemibold as CommentSlashIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentSlashIconLightClassic,
    "regular": CommentSlashIconRegularClassic,
    "solid": CommentSlashIconSolidClassic,
    "thin": CommentSlashIconThinClassic,
  },
  "duotone": {
    "default": CommentSlashIconDefaultDuotone,
    "light": CommentSlashIconLightDuotone,
    "regular": CommentSlashIconRegularDuotone,
    "thin": CommentSlashIconThinDuotone,
  },
  "sharp": {
    "light": CommentSlashIconLightSharp,
    "regular": CommentSlashIconRegularSharp,
    "solid": CommentSlashIconSolidSharp,
    "thin": CommentSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentSlashIconLightSharpDuotone,
    "regular": CommentSlashIconRegularSharpDuotone,
    "solid": CommentSlashIconSolidSharpDuotone,
    "thin": CommentSlashIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": CommentSlashIconDuoSemiboldUtility,
    "fill-semibold": CommentSlashIconFillSemiboldUtility,
    "semibold": CommentSlashIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": CommentSlashIconSemiboldWhiteboard,
  },
};

export const CommentSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
