import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentArrowUpIconLight as CommentArrowUpIconLightClassic, CommentArrowUpIconRegular as CommentArrowUpIconRegularClassic, CommentArrowUpIconSolid as CommentArrowUpIconSolidClassic, CommentArrowUpIconThin as CommentArrowUpIconThinClassic } from "../static/classic/c.js";
import { CommentArrowUpIconDefault as CommentArrowUpIconDefaultDuotone, CommentArrowUpIconLight as CommentArrowUpIconLightDuotone, CommentArrowUpIconRegular as CommentArrowUpIconRegularDuotone, CommentArrowUpIconThin as CommentArrowUpIconThinDuotone } from "../static/duotone/c.js";
import { CommentArrowUpIconLight as CommentArrowUpIconLightSharp, CommentArrowUpIconRegular as CommentArrowUpIconRegularSharp, CommentArrowUpIconSolid as CommentArrowUpIconSolidSharp, CommentArrowUpIconThin as CommentArrowUpIconThinSharp } from "../static/sharp/c.js";
import { CommentArrowUpIconLight as CommentArrowUpIconLightSharpDuotone, CommentArrowUpIconRegular as CommentArrowUpIconRegularSharpDuotone, CommentArrowUpIconSolid as CommentArrowUpIconSolidSharpDuotone, CommentArrowUpIconThin as CommentArrowUpIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentArrowUpIconLightClassic,
    "regular": CommentArrowUpIconRegularClassic,
    "solid": CommentArrowUpIconSolidClassic,
    "thin": CommentArrowUpIconThinClassic,
  },
  "duotone": {
    "default": CommentArrowUpIconDefaultDuotone,
    "light": CommentArrowUpIconLightDuotone,
    "regular": CommentArrowUpIconRegularDuotone,
    "thin": CommentArrowUpIconThinDuotone,
  },
  "sharp": {
    "light": CommentArrowUpIconLightSharp,
    "regular": CommentArrowUpIconRegularSharp,
    "solid": CommentArrowUpIconSolidSharp,
    "thin": CommentArrowUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentArrowUpIconLightSharpDuotone,
    "regular": CommentArrowUpIconRegularSharpDuotone,
    "solid": CommentArrowUpIconSolidSharpDuotone,
    "thin": CommentArrowUpIconThinSharpDuotone,
  },
};

export const CommentArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
