import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentAltExclamationIconLight as CommentAltExclamationIconLightClassic, CommentAltExclamationIconRegular as CommentAltExclamationIconRegularClassic, CommentAltExclamationIconSolid as CommentAltExclamationIconSolidClassic, CommentAltExclamationIconThin as CommentAltExclamationIconThinClassic } from "../static/classic/c.js";
import { CommentAltExclamationIconDefault as CommentAltExclamationIconDefaultDuotone, CommentAltExclamationIconLight as CommentAltExclamationIconLightDuotone, CommentAltExclamationIconRegular as CommentAltExclamationIconRegularDuotone, CommentAltExclamationIconThin as CommentAltExclamationIconThinDuotone } from "../static/duotone/c.js";
import { CommentAltExclamationIconLight as CommentAltExclamationIconLightSharp, CommentAltExclamationIconRegular as CommentAltExclamationIconRegularSharp, CommentAltExclamationIconSolid as CommentAltExclamationIconSolidSharp, CommentAltExclamationIconThin as CommentAltExclamationIconThinSharp } from "../static/sharp/c.js";
import { CommentAltExclamationIconLight as CommentAltExclamationIconLightSharpDuotone, CommentAltExclamationIconRegular as CommentAltExclamationIconRegularSharpDuotone, CommentAltExclamationIconSolid as CommentAltExclamationIconSolidSharpDuotone, CommentAltExclamationIconThin as CommentAltExclamationIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentAltExclamationIconLightClassic,
    "regular": CommentAltExclamationIconRegularClassic,
    "solid": CommentAltExclamationIconSolidClassic,
    "thin": CommentAltExclamationIconThinClassic,
  },
  "duotone": {
    "default": CommentAltExclamationIconDefaultDuotone,
    "light": CommentAltExclamationIconLightDuotone,
    "regular": CommentAltExclamationIconRegularDuotone,
    "thin": CommentAltExclamationIconThinDuotone,
  },
  "sharp": {
    "light": CommentAltExclamationIconLightSharp,
    "regular": CommentAltExclamationIconRegularSharp,
    "solid": CommentAltExclamationIconSolidSharp,
    "thin": CommentAltExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentAltExclamationIconLightSharpDuotone,
    "regular": CommentAltExclamationIconRegularSharpDuotone,
    "solid": CommentAltExclamationIconSolidSharpDuotone,
    "thin": CommentAltExclamationIconThinSharpDuotone,
  },
};

export const CommentAltExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
