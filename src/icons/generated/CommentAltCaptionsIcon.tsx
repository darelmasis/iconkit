import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentAltCaptionsIconLight as CommentAltCaptionsIconLightClassic, CommentAltCaptionsIconRegular as CommentAltCaptionsIconRegularClassic, CommentAltCaptionsIconSolid as CommentAltCaptionsIconSolidClassic, CommentAltCaptionsIconThin as CommentAltCaptionsIconThinClassic } from "../static/classic/c.js";
import { CommentAltCaptionsIconDefault as CommentAltCaptionsIconDefaultDuotone, CommentAltCaptionsIconLight as CommentAltCaptionsIconLightDuotone, CommentAltCaptionsIconRegular as CommentAltCaptionsIconRegularDuotone, CommentAltCaptionsIconThin as CommentAltCaptionsIconThinDuotone } from "../static/duotone/c.js";
import { CommentAltCaptionsIconLight as CommentAltCaptionsIconLightSharp, CommentAltCaptionsIconRegular as CommentAltCaptionsIconRegularSharp, CommentAltCaptionsIconSolid as CommentAltCaptionsIconSolidSharp, CommentAltCaptionsIconThin as CommentAltCaptionsIconThinSharp } from "../static/sharp/c.js";
import { CommentAltCaptionsIconLight as CommentAltCaptionsIconLightSharpDuotone, CommentAltCaptionsIconRegular as CommentAltCaptionsIconRegularSharpDuotone, CommentAltCaptionsIconSolid as CommentAltCaptionsIconSolidSharpDuotone, CommentAltCaptionsIconThin as CommentAltCaptionsIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentAltCaptionsIconLightClassic,
    "regular": CommentAltCaptionsIconRegularClassic,
    "solid": CommentAltCaptionsIconSolidClassic,
    "thin": CommentAltCaptionsIconThinClassic,
  },
  "duotone": {
    "default": CommentAltCaptionsIconDefaultDuotone,
    "light": CommentAltCaptionsIconLightDuotone,
    "regular": CommentAltCaptionsIconRegularDuotone,
    "thin": CommentAltCaptionsIconThinDuotone,
  },
  "sharp": {
    "light": CommentAltCaptionsIconLightSharp,
    "regular": CommentAltCaptionsIconRegularSharp,
    "solid": CommentAltCaptionsIconSolidSharp,
    "thin": CommentAltCaptionsIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentAltCaptionsIconLightSharpDuotone,
    "regular": CommentAltCaptionsIconRegularSharpDuotone,
    "solid": CommentAltCaptionsIconSolidSharpDuotone,
    "thin": CommentAltCaptionsIconThinSharpDuotone,
  },
};

export const CommentAltCaptionsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
