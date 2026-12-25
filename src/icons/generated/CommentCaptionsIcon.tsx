import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentCaptionsIconLight as CommentCaptionsIconLightClassic, CommentCaptionsIconRegular as CommentCaptionsIconRegularClassic, CommentCaptionsIconSolid as CommentCaptionsIconSolidClassic, CommentCaptionsIconThin as CommentCaptionsIconThinClassic } from "../static/classic/c.js";
import { CommentCaptionsIconDefault as CommentCaptionsIconDefaultDuotone, CommentCaptionsIconLight as CommentCaptionsIconLightDuotone, CommentCaptionsIconRegular as CommentCaptionsIconRegularDuotone, CommentCaptionsIconThin as CommentCaptionsIconThinDuotone } from "../static/duotone/c.js";
import { CommentCaptionsIconLight as CommentCaptionsIconLightSharp, CommentCaptionsIconRegular as CommentCaptionsIconRegularSharp, CommentCaptionsIconSolid as CommentCaptionsIconSolidSharp, CommentCaptionsIconThin as CommentCaptionsIconThinSharp } from "../static/sharp/c.js";
import { CommentCaptionsIconLight as CommentCaptionsIconLightSharpDuotone, CommentCaptionsIconRegular as CommentCaptionsIconRegularSharpDuotone, CommentCaptionsIconSolid as CommentCaptionsIconSolidSharpDuotone, CommentCaptionsIconThin as CommentCaptionsIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentCaptionsIconLightClassic,
    "regular": CommentCaptionsIconRegularClassic,
    "solid": CommentCaptionsIconSolidClassic,
    "thin": CommentCaptionsIconThinClassic,
  },
  "duotone": {
    "default": CommentCaptionsIconDefaultDuotone,
    "light": CommentCaptionsIconLightDuotone,
    "regular": CommentCaptionsIconRegularDuotone,
    "thin": CommentCaptionsIconThinDuotone,
  },
  "sharp": {
    "light": CommentCaptionsIconLightSharp,
    "regular": CommentCaptionsIconRegularSharp,
    "solid": CommentCaptionsIconSolidSharp,
    "thin": CommentCaptionsIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentCaptionsIconLightSharpDuotone,
    "regular": CommentCaptionsIconRegularSharpDuotone,
    "solid": CommentCaptionsIconSolidSharpDuotone,
    "thin": CommentCaptionsIconThinSharpDuotone,
  },
};

export const CommentCaptionsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
