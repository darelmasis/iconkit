import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentAltCheckIconLight as CommentAltCheckIconLightClassic, CommentAltCheckIconRegular as CommentAltCheckIconRegularClassic, CommentAltCheckIconSolid as CommentAltCheckIconSolidClassic, CommentAltCheckIconThin as CommentAltCheckIconThinClassic } from "../static/classic/c.js";
import { CommentAltCheckIconDefault as CommentAltCheckIconDefaultDuotone, CommentAltCheckIconLight as CommentAltCheckIconLightDuotone, CommentAltCheckIconRegular as CommentAltCheckIconRegularDuotone, CommentAltCheckIconThin as CommentAltCheckIconThinDuotone } from "../static/duotone/c.js";
import { CommentAltCheckIconLight as CommentAltCheckIconLightSharp, CommentAltCheckIconRegular as CommentAltCheckIconRegularSharp, CommentAltCheckIconSolid as CommentAltCheckIconSolidSharp, CommentAltCheckIconThin as CommentAltCheckIconThinSharp } from "../static/sharp/c.js";
import { CommentAltCheckIconLight as CommentAltCheckIconLightSharpDuotone, CommentAltCheckIconRegular as CommentAltCheckIconRegularSharpDuotone, CommentAltCheckIconSolid as CommentAltCheckIconSolidSharpDuotone, CommentAltCheckIconThin as CommentAltCheckIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentAltCheckIconLightClassic,
    "regular": CommentAltCheckIconRegularClassic,
    "solid": CommentAltCheckIconSolidClassic,
    "thin": CommentAltCheckIconThinClassic,
  },
  "duotone": {
    "default": CommentAltCheckIconDefaultDuotone,
    "light": CommentAltCheckIconLightDuotone,
    "regular": CommentAltCheckIconRegularDuotone,
    "thin": CommentAltCheckIconThinDuotone,
  },
  "sharp": {
    "light": CommentAltCheckIconLightSharp,
    "regular": CommentAltCheckIconRegularSharp,
    "solid": CommentAltCheckIconSolidSharp,
    "thin": CommentAltCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentAltCheckIconLightSharpDuotone,
    "regular": CommentAltCheckIconRegularSharpDuotone,
    "solid": CommentAltCheckIconSolidSharpDuotone,
    "thin": CommentAltCheckIconThinSharpDuotone,
  },
};

export const CommentAltCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
