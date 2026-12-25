import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentPlusIconLight as CommentPlusIconLightClassic, CommentPlusIconRegular as CommentPlusIconRegularClassic, CommentPlusIconSolid as CommentPlusIconSolidClassic, CommentPlusIconThin as CommentPlusIconThinClassic } from "../static/classic/c.js";
import { CommentPlusIconDefault as CommentPlusIconDefaultDuotone, CommentPlusIconLight as CommentPlusIconLightDuotone, CommentPlusIconRegular as CommentPlusIconRegularDuotone, CommentPlusIconThin as CommentPlusIconThinDuotone } from "../static/duotone/c.js";
import { CommentPlusIconLight as CommentPlusIconLightSharp, CommentPlusIconRegular as CommentPlusIconRegularSharp, CommentPlusIconSolid as CommentPlusIconSolidSharp, CommentPlusIconThin as CommentPlusIconThinSharp } from "../static/sharp/c.js";
import { CommentPlusIconLight as CommentPlusIconLightSharpDuotone, CommentPlusIconRegular as CommentPlusIconRegularSharpDuotone, CommentPlusIconSolid as CommentPlusIconSolidSharpDuotone, CommentPlusIconThin as CommentPlusIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentPlusIconLightClassic,
    "regular": CommentPlusIconRegularClassic,
    "solid": CommentPlusIconSolidClassic,
    "thin": CommentPlusIconThinClassic,
  },
  "duotone": {
    "default": CommentPlusIconDefaultDuotone,
    "light": CommentPlusIconLightDuotone,
    "regular": CommentPlusIconRegularDuotone,
    "thin": CommentPlusIconThinDuotone,
  },
  "sharp": {
    "light": CommentPlusIconLightSharp,
    "regular": CommentPlusIconRegularSharp,
    "solid": CommentPlusIconSolidSharp,
    "thin": CommentPlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentPlusIconLightSharpDuotone,
    "regular": CommentPlusIconRegularSharpDuotone,
    "solid": CommentPlusIconSolidSharpDuotone,
    "thin": CommentPlusIconThinSharpDuotone,
  },
};

export const CommentPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
