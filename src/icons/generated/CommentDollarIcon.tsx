import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentDollarIconLight as CommentDollarIconLightClassic, CommentDollarIconRegular as CommentDollarIconRegularClassic, CommentDollarIconSolid as CommentDollarIconSolidClassic, CommentDollarIconThin as CommentDollarIconThinClassic } from "../static/classic/c.js";
import { CommentDollarIconDefault as CommentDollarIconDefaultDuotone, CommentDollarIconLight as CommentDollarIconLightDuotone, CommentDollarIconRegular as CommentDollarIconRegularDuotone, CommentDollarIconThin as CommentDollarIconThinDuotone } from "../static/duotone/c.js";
import { CommentDollarIconLight as CommentDollarIconLightSharp, CommentDollarIconRegular as CommentDollarIconRegularSharp, CommentDollarIconSolid as CommentDollarIconSolidSharp, CommentDollarIconThin as CommentDollarIconThinSharp } from "../static/sharp/c.js";
import { CommentDollarIconLight as CommentDollarIconLightSharpDuotone, CommentDollarIconRegular as CommentDollarIconRegularSharpDuotone, CommentDollarIconSolid as CommentDollarIconSolidSharpDuotone, CommentDollarIconThin as CommentDollarIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentDollarIconLightClassic,
    "regular": CommentDollarIconRegularClassic,
    "solid": CommentDollarIconSolidClassic,
    "thin": CommentDollarIconThinClassic,
  },
  "duotone": {
    "default": CommentDollarIconDefaultDuotone,
    "light": CommentDollarIconLightDuotone,
    "regular": CommentDollarIconRegularDuotone,
    "thin": CommentDollarIconThinDuotone,
  },
  "sharp": {
    "light": CommentDollarIconLightSharp,
    "regular": CommentDollarIconRegularSharp,
    "solid": CommentDollarIconSolidSharp,
    "thin": CommentDollarIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentDollarIconLightSharpDuotone,
    "regular": CommentDollarIconRegularSharpDuotone,
    "solid": CommentDollarIconSolidSharpDuotone,
    "thin": CommentDollarIconThinSharpDuotone,
  },
};

export const CommentDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
