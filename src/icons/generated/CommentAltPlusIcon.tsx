import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentAltPlusIconLight as CommentAltPlusIconLightClassic, CommentAltPlusIconRegular as CommentAltPlusIconRegularClassic, CommentAltPlusIconSolid as CommentAltPlusIconSolidClassic, CommentAltPlusIconThin as CommentAltPlusIconThinClassic } from "../static/classic/c.js";
import { CommentAltPlusIconDefault as CommentAltPlusIconDefaultDuotone, CommentAltPlusIconLight as CommentAltPlusIconLightDuotone, CommentAltPlusIconRegular as CommentAltPlusIconRegularDuotone, CommentAltPlusIconThin as CommentAltPlusIconThinDuotone } from "../static/duotone/c.js";
import { CommentAltPlusIconLight as CommentAltPlusIconLightSharp, CommentAltPlusIconRegular as CommentAltPlusIconRegularSharp, CommentAltPlusIconSolid as CommentAltPlusIconSolidSharp, CommentAltPlusIconThin as CommentAltPlusIconThinSharp } from "../static/sharp/c.js";
import { CommentAltPlusIconLight as CommentAltPlusIconLightSharpDuotone, CommentAltPlusIconRegular as CommentAltPlusIconRegularSharpDuotone, CommentAltPlusIconSolid as CommentAltPlusIconSolidSharpDuotone, CommentAltPlusIconThin as CommentAltPlusIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentAltPlusIconLightClassic,
    "regular": CommentAltPlusIconRegularClassic,
    "solid": CommentAltPlusIconSolidClassic,
    "thin": CommentAltPlusIconThinClassic,
  },
  "duotone": {
    "default": CommentAltPlusIconDefaultDuotone,
    "light": CommentAltPlusIconLightDuotone,
    "regular": CommentAltPlusIconRegularDuotone,
    "thin": CommentAltPlusIconThinDuotone,
  },
  "sharp": {
    "light": CommentAltPlusIconLightSharp,
    "regular": CommentAltPlusIconRegularSharp,
    "solid": CommentAltPlusIconSolidSharp,
    "thin": CommentAltPlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentAltPlusIconLightSharpDuotone,
    "regular": CommentAltPlusIconRegularSharpDuotone,
    "solid": CommentAltPlusIconSolidSharpDuotone,
    "thin": CommentAltPlusIconThinSharpDuotone,
  },
};

export const CommentAltPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
