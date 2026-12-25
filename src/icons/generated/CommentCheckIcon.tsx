import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentCheckIconLight as CommentCheckIconLightClassic, CommentCheckIconRegular as CommentCheckIconRegularClassic, CommentCheckIconSolid as CommentCheckIconSolidClassic, CommentCheckIconThin as CommentCheckIconThinClassic } from "../static/classic/c.js";
import { CommentCheckIconDefault as CommentCheckIconDefaultDuotone, CommentCheckIconLight as CommentCheckIconLightDuotone, CommentCheckIconRegular as CommentCheckIconRegularDuotone, CommentCheckIconThin as CommentCheckIconThinDuotone } from "../static/duotone/c.js";
import { CommentCheckIconLight as CommentCheckIconLightSharp, CommentCheckIconRegular as CommentCheckIconRegularSharp, CommentCheckIconSolid as CommentCheckIconSolidSharp, CommentCheckIconThin as CommentCheckIconThinSharp } from "../static/sharp/c.js";
import { CommentCheckIconLight as CommentCheckIconLightSharpDuotone, CommentCheckIconRegular as CommentCheckIconRegularSharpDuotone, CommentCheckIconSolid as CommentCheckIconSolidSharpDuotone, CommentCheckIconThin as CommentCheckIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentCheckIconLightClassic,
    "regular": CommentCheckIconRegularClassic,
    "solid": CommentCheckIconSolidClassic,
    "thin": CommentCheckIconThinClassic,
  },
  "duotone": {
    "default": CommentCheckIconDefaultDuotone,
    "light": CommentCheckIconLightDuotone,
    "regular": CommentCheckIconRegularDuotone,
    "thin": CommentCheckIconThinDuotone,
  },
  "sharp": {
    "light": CommentCheckIconLightSharp,
    "regular": CommentCheckIconRegularSharp,
    "solid": CommentCheckIconSolidSharp,
    "thin": CommentCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentCheckIconLightSharpDuotone,
    "regular": CommentCheckIconRegularSharpDuotone,
    "solid": CommentCheckIconSolidSharpDuotone,
    "thin": CommentCheckIconThinSharpDuotone,
  },
};

export const CommentCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
