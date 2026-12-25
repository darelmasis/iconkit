import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentAltImageIconLight as CommentAltImageIconLightClassic, CommentAltImageIconRegular as CommentAltImageIconRegularClassic, CommentAltImageIconSolid as CommentAltImageIconSolidClassic, CommentAltImageIconThin as CommentAltImageIconThinClassic } from "../static/classic/c.js";
import { CommentAltImageIconDefault as CommentAltImageIconDefaultDuotone, CommentAltImageIconLight as CommentAltImageIconLightDuotone, CommentAltImageIconRegular as CommentAltImageIconRegularDuotone, CommentAltImageIconThin as CommentAltImageIconThinDuotone } from "../static/duotone/c.js";
import { CommentAltImageIconLight as CommentAltImageIconLightSharp, CommentAltImageIconRegular as CommentAltImageIconRegularSharp, CommentAltImageIconSolid as CommentAltImageIconSolidSharp, CommentAltImageIconThin as CommentAltImageIconThinSharp } from "../static/sharp/c.js";
import { CommentAltImageIconLight as CommentAltImageIconLightSharpDuotone, CommentAltImageIconRegular as CommentAltImageIconRegularSharpDuotone, CommentAltImageIconSolid as CommentAltImageIconSolidSharpDuotone, CommentAltImageIconThin as CommentAltImageIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentAltImageIconLightClassic,
    "regular": CommentAltImageIconRegularClassic,
    "solid": CommentAltImageIconSolidClassic,
    "thin": CommentAltImageIconThinClassic,
  },
  "duotone": {
    "default": CommentAltImageIconDefaultDuotone,
    "light": CommentAltImageIconLightDuotone,
    "regular": CommentAltImageIconRegularDuotone,
    "thin": CommentAltImageIconThinDuotone,
  },
  "sharp": {
    "light": CommentAltImageIconLightSharp,
    "regular": CommentAltImageIconRegularSharp,
    "solid": CommentAltImageIconSolidSharp,
    "thin": CommentAltImageIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentAltImageIconLightSharpDuotone,
    "regular": CommentAltImageIconRegularSharpDuotone,
    "solid": CommentAltImageIconSolidSharpDuotone,
    "thin": CommentAltImageIconThinSharpDuotone,
  },
};

export const CommentAltImageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
