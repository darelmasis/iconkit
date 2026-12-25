import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentHeartIconLight as CommentHeartIconLightClassic, CommentHeartIconRegular as CommentHeartIconRegularClassic, CommentHeartIconSolid as CommentHeartIconSolidClassic, CommentHeartIconThin as CommentHeartIconThinClassic } from "../static/classic/c.js";
import { CommentHeartIconDefault as CommentHeartIconDefaultDuotone, CommentHeartIconLight as CommentHeartIconLightDuotone, CommentHeartIconRegular as CommentHeartIconRegularDuotone, CommentHeartIconThin as CommentHeartIconThinDuotone } from "../static/duotone/c.js";
import { CommentHeartIconLight as CommentHeartIconLightSharp, CommentHeartIconRegular as CommentHeartIconRegularSharp, CommentHeartIconSolid as CommentHeartIconSolidSharp, CommentHeartIconThin as CommentHeartIconThinSharp } from "../static/sharp/c.js";
import { CommentHeartIconLight as CommentHeartIconLightSharpDuotone, CommentHeartIconRegular as CommentHeartIconRegularSharpDuotone, CommentHeartIconSolid as CommentHeartIconSolidSharpDuotone, CommentHeartIconThin as CommentHeartIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentHeartIconLightClassic,
    "regular": CommentHeartIconRegularClassic,
    "solid": CommentHeartIconSolidClassic,
    "thin": CommentHeartIconThinClassic,
  },
  "duotone": {
    "default": CommentHeartIconDefaultDuotone,
    "light": CommentHeartIconLightDuotone,
    "regular": CommentHeartIconRegularDuotone,
    "thin": CommentHeartIconThinDuotone,
  },
  "sharp": {
    "light": CommentHeartIconLightSharp,
    "regular": CommentHeartIconRegularSharp,
    "solid": CommentHeartIconSolidSharp,
    "thin": CommentHeartIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentHeartIconLightSharpDuotone,
    "regular": CommentHeartIconRegularSharpDuotone,
    "solid": CommentHeartIconSolidSharpDuotone,
    "thin": CommentHeartIconThinSharpDuotone,
  },
};

export const CommentHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
