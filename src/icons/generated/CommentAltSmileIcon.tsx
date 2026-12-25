import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentAltSmileIconLight as CommentAltSmileIconLightClassic, CommentAltSmileIconRegular as CommentAltSmileIconRegularClassic, CommentAltSmileIconSolid as CommentAltSmileIconSolidClassic, CommentAltSmileIconThin as CommentAltSmileIconThinClassic } from "../static/classic/c.js";
import { CommentAltSmileIconDefault as CommentAltSmileIconDefaultDuotone, CommentAltSmileIconLight as CommentAltSmileIconLightDuotone, CommentAltSmileIconRegular as CommentAltSmileIconRegularDuotone, CommentAltSmileIconThin as CommentAltSmileIconThinDuotone } from "../static/duotone/c.js";
import { CommentAltSmileIconLight as CommentAltSmileIconLightSharp, CommentAltSmileIconRegular as CommentAltSmileIconRegularSharp, CommentAltSmileIconSolid as CommentAltSmileIconSolidSharp, CommentAltSmileIconThin as CommentAltSmileIconThinSharp } from "../static/sharp/c.js";
import { CommentAltSmileIconLight as CommentAltSmileIconLightSharpDuotone, CommentAltSmileIconRegular as CommentAltSmileIconRegularSharpDuotone, CommentAltSmileIconSolid as CommentAltSmileIconSolidSharpDuotone, CommentAltSmileIconThin as CommentAltSmileIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentAltSmileIconLightClassic,
    "regular": CommentAltSmileIconRegularClassic,
    "solid": CommentAltSmileIconSolidClassic,
    "thin": CommentAltSmileIconThinClassic,
  },
  "duotone": {
    "default": CommentAltSmileIconDefaultDuotone,
    "light": CommentAltSmileIconLightDuotone,
    "regular": CommentAltSmileIconRegularDuotone,
    "thin": CommentAltSmileIconThinDuotone,
  },
  "sharp": {
    "light": CommentAltSmileIconLightSharp,
    "regular": CommentAltSmileIconRegularSharp,
    "solid": CommentAltSmileIconSolidSharp,
    "thin": CommentAltSmileIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentAltSmileIconLightSharpDuotone,
    "regular": CommentAltSmileIconRegularSharpDuotone,
    "solid": CommentAltSmileIconSolidSharpDuotone,
    "thin": CommentAltSmileIconThinSharpDuotone,
  },
};

export const CommentAltSmileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
