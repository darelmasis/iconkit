import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentsDollarIconLight as CommentsDollarIconLightClassic, CommentsDollarIconRegular as CommentsDollarIconRegularClassic, CommentsDollarIconSolid as CommentsDollarIconSolidClassic, CommentsDollarIconThin as CommentsDollarIconThinClassic } from "../static/classic/c.js";
import { CommentsDollarIconDefault as CommentsDollarIconDefaultDuotone, CommentsDollarIconLight as CommentsDollarIconLightDuotone, CommentsDollarIconRegular as CommentsDollarIconRegularDuotone, CommentsDollarIconThin as CommentsDollarIconThinDuotone } from "../static/duotone/c.js";
import { CommentsDollarIconLight as CommentsDollarIconLightSharp, CommentsDollarIconRegular as CommentsDollarIconRegularSharp, CommentsDollarIconSolid as CommentsDollarIconSolidSharp, CommentsDollarIconThin as CommentsDollarIconThinSharp } from "../static/sharp/c.js";
import { CommentsDollarIconLight as CommentsDollarIconLightSharpDuotone, CommentsDollarIconRegular as CommentsDollarIconRegularSharpDuotone, CommentsDollarIconSolid as CommentsDollarIconSolidSharpDuotone, CommentsDollarIconThin as CommentsDollarIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentsDollarIconLightClassic,
    "regular": CommentsDollarIconRegularClassic,
    "solid": CommentsDollarIconSolidClassic,
    "thin": CommentsDollarIconThinClassic,
  },
  "duotone": {
    "default": CommentsDollarIconDefaultDuotone,
    "light": CommentsDollarIconLightDuotone,
    "regular": CommentsDollarIconRegularDuotone,
    "thin": CommentsDollarIconThinDuotone,
  },
  "sharp": {
    "light": CommentsDollarIconLightSharp,
    "regular": CommentsDollarIconRegularSharp,
    "solid": CommentsDollarIconSolidSharp,
    "thin": CommentsDollarIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentsDollarIconLightSharpDuotone,
    "regular": CommentsDollarIconRegularSharpDuotone,
    "solid": CommentsDollarIconSolidSharpDuotone,
    "thin": CommentsDollarIconThinSharpDuotone,
  },
};

export const CommentsDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
