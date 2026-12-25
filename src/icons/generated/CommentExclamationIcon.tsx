import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentExclamationIconLight as CommentExclamationIconLightClassic, CommentExclamationIconRegular as CommentExclamationIconRegularClassic, CommentExclamationIconSolid as CommentExclamationIconSolidClassic, CommentExclamationIconThin as CommentExclamationIconThinClassic } from "../static/classic/c.js";
import { CommentExclamationIconDefault as CommentExclamationIconDefaultDuotone, CommentExclamationIconLight as CommentExclamationIconLightDuotone, CommentExclamationIconRegular as CommentExclamationIconRegularDuotone, CommentExclamationIconThin as CommentExclamationIconThinDuotone } from "../static/duotone/c.js";
import { CommentExclamationIconLight as CommentExclamationIconLightSharp, CommentExclamationIconRegular as CommentExclamationIconRegularSharp, CommentExclamationIconSolid as CommentExclamationIconSolidSharp, CommentExclamationIconThin as CommentExclamationIconThinSharp } from "../static/sharp/c.js";
import { CommentExclamationIconLight as CommentExclamationIconLightSharpDuotone, CommentExclamationIconRegular as CommentExclamationIconRegularSharpDuotone, CommentExclamationIconSolid as CommentExclamationIconSolidSharpDuotone, CommentExclamationIconThin as CommentExclamationIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentExclamationIconLightClassic,
    "regular": CommentExclamationIconRegularClassic,
    "solid": CommentExclamationIconSolidClassic,
    "thin": CommentExclamationIconThinClassic,
  },
  "duotone": {
    "default": CommentExclamationIconDefaultDuotone,
    "light": CommentExclamationIconLightDuotone,
    "regular": CommentExclamationIconRegularDuotone,
    "thin": CommentExclamationIconThinDuotone,
  },
  "sharp": {
    "light": CommentExclamationIconLightSharp,
    "regular": CommentExclamationIconRegularSharp,
    "solid": CommentExclamationIconSolidSharp,
    "thin": CommentExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentExclamationIconLightSharpDuotone,
    "regular": CommentExclamationIconRegularSharpDuotone,
    "solid": CommentExclamationIconSolidSharpDuotone,
    "thin": CommentExclamationIconThinSharpDuotone,
  },
};

export const CommentExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
