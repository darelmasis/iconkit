import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentSmileIconLight as CommentSmileIconLightClassic, CommentSmileIconRegular as CommentSmileIconRegularClassic, CommentSmileIconSolid as CommentSmileIconSolidClassic, CommentSmileIconThin as CommentSmileIconThinClassic } from "../static/classic/c.js";
import { CommentSmileIconDefault as CommentSmileIconDefaultDuotone, CommentSmileIconLight as CommentSmileIconLightDuotone, CommentSmileIconRegular as CommentSmileIconRegularDuotone, CommentSmileIconThin as CommentSmileIconThinDuotone } from "../static/duotone/c.js";
import { CommentSmileIconLight as CommentSmileIconLightSharp, CommentSmileIconRegular as CommentSmileIconRegularSharp, CommentSmileIconSolid as CommentSmileIconSolidSharp, CommentSmileIconThin as CommentSmileIconThinSharp } from "../static/sharp/c.js";
import { CommentSmileIconLight as CommentSmileIconLightSharpDuotone, CommentSmileIconRegular as CommentSmileIconRegularSharpDuotone, CommentSmileIconSolid as CommentSmileIconSolidSharpDuotone, CommentSmileIconThin as CommentSmileIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentSmileIconLightClassic,
    "regular": CommentSmileIconRegularClassic,
    "solid": CommentSmileIconSolidClassic,
    "thin": CommentSmileIconThinClassic,
  },
  "duotone": {
    "default": CommentSmileIconDefaultDuotone,
    "light": CommentSmileIconLightDuotone,
    "regular": CommentSmileIconRegularDuotone,
    "thin": CommentSmileIconThinDuotone,
  },
  "sharp": {
    "light": CommentSmileIconLightSharp,
    "regular": CommentSmileIconRegularSharp,
    "solid": CommentSmileIconSolidSharp,
    "thin": CommentSmileIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentSmileIconLightSharpDuotone,
    "regular": CommentSmileIconRegularSharpDuotone,
    "solid": CommentSmileIconSolidSharpDuotone,
    "thin": CommentSmileIconThinSharpDuotone,
  },
};

export const CommentSmileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
