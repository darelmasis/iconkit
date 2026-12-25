import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentAltDollarIconLight as CommentAltDollarIconLightClassic, CommentAltDollarIconRegular as CommentAltDollarIconRegularClassic, CommentAltDollarIconSolid as CommentAltDollarIconSolidClassic, CommentAltDollarIconThin as CommentAltDollarIconThinClassic } from "../static/classic/c.js";
import { CommentAltDollarIconDefault as CommentAltDollarIconDefaultDuotone, CommentAltDollarIconLight as CommentAltDollarIconLightDuotone, CommentAltDollarIconRegular as CommentAltDollarIconRegularDuotone, CommentAltDollarIconThin as CommentAltDollarIconThinDuotone } from "../static/duotone/c.js";
import { CommentAltDollarIconLight as CommentAltDollarIconLightSharp, CommentAltDollarIconRegular as CommentAltDollarIconRegularSharp, CommentAltDollarIconSolid as CommentAltDollarIconSolidSharp, CommentAltDollarIconThin as CommentAltDollarIconThinSharp } from "../static/sharp/c.js";
import { CommentAltDollarIconLight as CommentAltDollarIconLightSharpDuotone, CommentAltDollarIconRegular as CommentAltDollarIconRegularSharpDuotone, CommentAltDollarIconSolid as CommentAltDollarIconSolidSharpDuotone, CommentAltDollarIconThin as CommentAltDollarIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentAltDollarIconLightClassic,
    "regular": CommentAltDollarIconRegularClassic,
    "solid": CommentAltDollarIconSolidClassic,
    "thin": CommentAltDollarIconThinClassic,
  },
  "duotone": {
    "default": CommentAltDollarIconDefaultDuotone,
    "light": CommentAltDollarIconLightDuotone,
    "regular": CommentAltDollarIconRegularDuotone,
    "thin": CommentAltDollarIconThinDuotone,
  },
  "sharp": {
    "light": CommentAltDollarIconLightSharp,
    "regular": CommentAltDollarIconRegularSharp,
    "solid": CommentAltDollarIconSolidSharp,
    "thin": CommentAltDollarIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentAltDollarIconLightSharpDuotone,
    "regular": CommentAltDollarIconRegularSharpDuotone,
    "solid": CommentAltDollarIconSolidSharpDuotone,
    "thin": CommentAltDollarIconThinSharpDuotone,
  },
};

export const CommentAltDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
