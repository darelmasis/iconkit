import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentAltTimesIconLight as CommentAltTimesIconLightClassic, CommentAltTimesIconRegular as CommentAltTimesIconRegularClassic, CommentAltTimesIconSolid as CommentAltTimesIconSolidClassic, CommentAltTimesIconThin as CommentAltTimesIconThinClassic } from "../static/classic/c.js";
import { CommentAltTimesIconDefault as CommentAltTimesIconDefaultDuotone, CommentAltTimesIconLight as CommentAltTimesIconLightDuotone, CommentAltTimesIconRegular as CommentAltTimesIconRegularDuotone, CommentAltTimesIconThin as CommentAltTimesIconThinDuotone } from "../static/duotone/c.js";
import { CommentAltTimesIconLight as CommentAltTimesIconLightSharp, CommentAltTimesIconRegular as CommentAltTimesIconRegularSharp, CommentAltTimesIconSolid as CommentAltTimesIconSolidSharp, CommentAltTimesIconThin as CommentAltTimesIconThinSharp } from "../static/sharp/c.js";
import { CommentAltTimesIconLight as CommentAltTimesIconLightSharpDuotone, CommentAltTimesIconRegular as CommentAltTimesIconRegularSharpDuotone, CommentAltTimesIconSolid as CommentAltTimesIconSolidSharpDuotone, CommentAltTimesIconThin as CommentAltTimesIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentAltTimesIconLightClassic,
    "regular": CommentAltTimesIconRegularClassic,
    "solid": CommentAltTimesIconSolidClassic,
    "thin": CommentAltTimesIconThinClassic,
  },
  "duotone": {
    "default": CommentAltTimesIconDefaultDuotone,
    "light": CommentAltTimesIconLightDuotone,
    "regular": CommentAltTimesIconRegularDuotone,
    "thin": CommentAltTimesIconThinDuotone,
  },
  "sharp": {
    "light": CommentAltTimesIconLightSharp,
    "regular": CommentAltTimesIconRegularSharp,
    "solid": CommentAltTimesIconSolidSharp,
    "thin": CommentAltTimesIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentAltTimesIconLightSharpDuotone,
    "regular": CommentAltTimesIconRegularSharpDuotone,
    "solid": CommentAltTimesIconSolidSharpDuotone,
    "thin": CommentAltTimesIconThinSharpDuotone,
  },
};

export const CommentAltTimesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
