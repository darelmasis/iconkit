import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentImageIconLight as CommentImageIconLightClassic, CommentImageIconRegular as CommentImageIconRegularClassic, CommentImageIconSolid as CommentImageIconSolidClassic, CommentImageIconThin as CommentImageIconThinClassic } from "../static/classic/c.js";
import { CommentImageIconDefault as CommentImageIconDefaultDuotone, CommentImageIconLight as CommentImageIconLightDuotone, CommentImageIconRegular as CommentImageIconRegularDuotone, CommentImageIconThin as CommentImageIconThinDuotone } from "../static/duotone/c.js";
import { CommentImageIconLight as CommentImageIconLightSharp, CommentImageIconRegular as CommentImageIconRegularSharp, CommentImageIconSolid as CommentImageIconSolidSharp, CommentImageIconThin as CommentImageIconThinSharp } from "../static/sharp/c.js";
import { CommentImageIconLight as CommentImageIconLightSharpDuotone, CommentImageIconRegular as CommentImageIconRegularSharpDuotone, CommentImageIconSolid as CommentImageIconSolidSharpDuotone, CommentImageIconThin as CommentImageIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentImageIconLightClassic,
    "regular": CommentImageIconRegularClassic,
    "solid": CommentImageIconSolidClassic,
    "thin": CommentImageIconThinClassic,
  },
  "duotone": {
    "default": CommentImageIconDefaultDuotone,
    "light": CommentImageIconLightDuotone,
    "regular": CommentImageIconRegularDuotone,
    "thin": CommentImageIconThinDuotone,
  },
  "sharp": {
    "light": CommentImageIconLightSharp,
    "regular": CommentImageIconRegularSharp,
    "solid": CommentImageIconSolidSharp,
    "thin": CommentImageIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentImageIconLightSharpDuotone,
    "regular": CommentImageIconRegularSharpDuotone,
    "solid": CommentImageIconSolidSharpDuotone,
    "thin": CommentImageIconThinSharpDuotone,
  },
};

export const CommentImageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
