import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentSmsIconLight as CommentSmsIconLightClassic, CommentSmsIconRegular as CommentSmsIconRegularClassic, CommentSmsIconSolid as CommentSmsIconSolidClassic, CommentSmsIconThin as CommentSmsIconThinClassic } from "../static/classic/c.js";
import { CommentSmsIconDefault as CommentSmsIconDefaultDuotone, CommentSmsIconLight as CommentSmsIconLightDuotone, CommentSmsIconRegular as CommentSmsIconRegularDuotone, CommentSmsIconThin as CommentSmsIconThinDuotone } from "../static/duotone/c.js";
import { CommentSmsIconLight as CommentSmsIconLightSharp, CommentSmsIconRegular as CommentSmsIconRegularSharp, CommentSmsIconSolid as CommentSmsIconSolidSharp, CommentSmsIconThin as CommentSmsIconThinSharp } from "../static/sharp/c.js";
import { CommentSmsIconLight as CommentSmsIconLightSharpDuotone, CommentSmsIconRegular as CommentSmsIconRegularSharpDuotone, CommentSmsIconSolid as CommentSmsIconSolidSharpDuotone, CommentSmsIconThin as CommentSmsIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentSmsIconLightClassic,
    "regular": CommentSmsIconRegularClassic,
    "solid": CommentSmsIconSolidClassic,
    "thin": CommentSmsIconThinClassic,
  },
  "duotone": {
    "default": CommentSmsIconDefaultDuotone,
    "light": CommentSmsIconLightDuotone,
    "regular": CommentSmsIconRegularDuotone,
    "thin": CommentSmsIconThinDuotone,
  },
  "sharp": {
    "light": CommentSmsIconLightSharp,
    "regular": CommentSmsIconRegularSharp,
    "solid": CommentSmsIconSolidSharp,
    "thin": CommentSmsIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentSmsIconLightSharpDuotone,
    "regular": CommentSmsIconRegularSharpDuotone,
    "solid": CommentSmsIconSolidSharpDuotone,
    "thin": CommentSmsIconThinSharpDuotone,
  },
};

export const CommentSmsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
