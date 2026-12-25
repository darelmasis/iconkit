import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentAltIconLight as CommentAltIconLightClassic, CommentAltIconRegular as CommentAltIconRegularClassic, CommentAltIconSolid as CommentAltIconSolidClassic, CommentAltIconThin as CommentAltIconThinClassic } from "../static/classic/c.js";
import { CommentAltIconLight as CommentAltIconLightDuotone, CommentAltIconRegular as CommentAltIconRegularDuotone, CommentAltIconThin as CommentAltIconThinDuotone } from "../static/duotone/c.js";
import { CommentAltIconLight as CommentAltIconLightSharp, CommentAltIconRegular as CommentAltIconRegularSharp, CommentAltIconSolid as CommentAltIconSolidSharp, CommentAltIconThin as CommentAltIconThinSharp } from "../static/sharp/c.js";
import { CommentAltIconLight as CommentAltIconLightSharpDuotone, CommentAltIconRegular as CommentAltIconRegularSharpDuotone, CommentAltIconThin as CommentAltIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentAltIconLightClassic,
    "regular": CommentAltIconRegularClassic,
    "solid": CommentAltIconSolidClassic,
    "thin": CommentAltIconThinClassic,
  },
  "duotone": {
    "light": CommentAltIconLightDuotone,
    "regular": CommentAltIconRegularDuotone,
    "thin": CommentAltIconThinDuotone,
  },
  "sharp": {
    "light": CommentAltIconLightSharp,
    "regular": CommentAltIconRegularSharp,
    "solid": CommentAltIconSolidSharp,
    "thin": CommentAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentAltIconLightSharpDuotone,
    "regular": CommentAltIconRegularSharpDuotone,
    "thin": CommentAltIconThinSharpDuotone,
  },
};

export const CommentAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
