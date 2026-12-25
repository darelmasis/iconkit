import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentDotIconLight as CommentDotIconLightClassic, CommentDotIconRegular as CommentDotIconRegularClassic, CommentDotIconSolid as CommentDotIconSolidClassic, CommentDotIconThin as CommentDotIconThinClassic } from "../static/classic/c.js";
import { CommentDotIconDefault as CommentDotIconDefaultDuotone, CommentDotIconLight as CommentDotIconLightDuotone, CommentDotIconRegular as CommentDotIconRegularDuotone, CommentDotIconThin as CommentDotIconThinDuotone } from "../static/duotone/c.js";
import { CommentDotIconLight as CommentDotIconLightSharp, CommentDotIconRegular as CommentDotIconRegularSharp, CommentDotIconSolid as CommentDotIconSolidSharp, CommentDotIconThin as CommentDotIconThinSharp } from "../static/sharp/c.js";
import { CommentDotIconLight as CommentDotIconLightSharpDuotone, CommentDotIconRegular as CommentDotIconRegularSharpDuotone, CommentDotIconSolid as CommentDotIconSolidSharpDuotone, CommentDotIconThin as CommentDotIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentDotIconLightClassic,
    "regular": CommentDotIconRegularClassic,
    "solid": CommentDotIconSolidClassic,
    "thin": CommentDotIconThinClassic,
  },
  "duotone": {
    "default": CommentDotIconDefaultDuotone,
    "light": CommentDotIconLightDuotone,
    "regular": CommentDotIconRegularDuotone,
    "thin": CommentDotIconThinDuotone,
  },
  "sharp": {
    "light": CommentDotIconLightSharp,
    "regular": CommentDotIconRegularSharp,
    "solid": CommentDotIconSolidSharp,
    "thin": CommentDotIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentDotIconLightSharpDuotone,
    "regular": CommentDotIconRegularSharpDuotone,
    "solid": CommentDotIconSolidSharpDuotone,
    "thin": CommentDotIconThinSharpDuotone,
  },
};

export const CommentDotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
