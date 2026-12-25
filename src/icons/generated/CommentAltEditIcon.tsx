import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentAltEditIconLight as CommentAltEditIconLightClassic, CommentAltEditIconRegular as CommentAltEditIconRegularClassic, CommentAltEditIconSolid as CommentAltEditIconSolidClassic, CommentAltEditIconThin as CommentAltEditIconThinClassic } from "../static/classic/c.js";
import { CommentAltEditIconDefault as CommentAltEditIconDefaultDuotone, CommentAltEditIconLight as CommentAltEditIconLightDuotone, CommentAltEditIconRegular as CommentAltEditIconRegularDuotone, CommentAltEditIconThin as CommentAltEditIconThinDuotone } from "../static/duotone/c.js";
import { CommentAltEditIconLight as CommentAltEditIconLightSharp, CommentAltEditIconRegular as CommentAltEditIconRegularSharp, CommentAltEditIconSolid as CommentAltEditIconSolidSharp, CommentAltEditIconThin as CommentAltEditIconThinSharp } from "../static/sharp/c.js";
import { CommentAltEditIconLight as CommentAltEditIconLightSharpDuotone, CommentAltEditIconRegular as CommentAltEditIconRegularSharpDuotone, CommentAltEditIconSolid as CommentAltEditIconSolidSharpDuotone, CommentAltEditIconThin as CommentAltEditIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentAltEditIconLightClassic,
    "regular": CommentAltEditIconRegularClassic,
    "solid": CommentAltEditIconSolidClassic,
    "thin": CommentAltEditIconThinClassic,
  },
  "duotone": {
    "default": CommentAltEditIconDefaultDuotone,
    "light": CommentAltEditIconLightDuotone,
    "regular": CommentAltEditIconRegularDuotone,
    "thin": CommentAltEditIconThinDuotone,
  },
  "sharp": {
    "light": CommentAltEditIconLightSharp,
    "regular": CommentAltEditIconRegularSharp,
    "solid": CommentAltEditIconSolidSharp,
    "thin": CommentAltEditIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentAltEditIconLightSharpDuotone,
    "regular": CommentAltEditIconRegularSharpDuotone,
    "solid": CommentAltEditIconSolidSharpDuotone,
    "thin": CommentAltEditIconThinSharpDuotone,
  },
};

export const CommentAltEditIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
