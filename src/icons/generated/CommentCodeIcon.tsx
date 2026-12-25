import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentCodeIconLight as CommentCodeIconLightClassic, CommentCodeIconRegular as CommentCodeIconRegularClassic, CommentCodeIconSolid as CommentCodeIconSolidClassic, CommentCodeIconThin as CommentCodeIconThinClassic } from "../static/classic/c.js";
import { CommentCodeIconDefault as CommentCodeIconDefaultDuotone, CommentCodeIconLight as CommentCodeIconLightDuotone, CommentCodeIconRegular as CommentCodeIconRegularDuotone, CommentCodeIconThin as CommentCodeIconThinDuotone } from "../static/duotone/c.js";
import { CommentCodeIconLight as CommentCodeIconLightSharp, CommentCodeIconRegular as CommentCodeIconRegularSharp, CommentCodeIconSolid as CommentCodeIconSolidSharp, CommentCodeIconThin as CommentCodeIconThinSharp } from "../static/sharp/c.js";
import { CommentCodeIconLight as CommentCodeIconLightSharpDuotone, CommentCodeIconRegular as CommentCodeIconRegularSharpDuotone, CommentCodeIconSolid as CommentCodeIconSolidSharpDuotone, CommentCodeIconThin as CommentCodeIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentCodeIconLightClassic,
    "regular": CommentCodeIconRegularClassic,
    "solid": CommentCodeIconSolidClassic,
    "thin": CommentCodeIconThinClassic,
  },
  "duotone": {
    "default": CommentCodeIconDefaultDuotone,
    "light": CommentCodeIconLightDuotone,
    "regular": CommentCodeIconRegularDuotone,
    "thin": CommentCodeIconThinDuotone,
  },
  "sharp": {
    "light": CommentCodeIconLightSharp,
    "regular": CommentCodeIconRegularSharp,
    "solid": CommentCodeIconSolidSharp,
    "thin": CommentCodeIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentCodeIconLightSharpDuotone,
    "regular": CommentCodeIconRegularSharpDuotone,
    "solid": CommentCodeIconSolidSharpDuotone,
    "thin": CommentCodeIconThinSharpDuotone,
  },
};

export const CommentCodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
