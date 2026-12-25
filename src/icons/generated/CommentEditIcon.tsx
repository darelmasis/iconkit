import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentEditIconLight as CommentEditIconLightClassic, CommentEditIconRegular as CommentEditIconRegularClassic, CommentEditIconSolid as CommentEditIconSolidClassic, CommentEditIconThin as CommentEditIconThinClassic } from "../static/classic/c.js";
import { CommentEditIconDefault as CommentEditIconDefaultDuotone, CommentEditIconLight as CommentEditIconLightDuotone, CommentEditIconRegular as CommentEditIconRegularDuotone, CommentEditIconThin as CommentEditIconThinDuotone } from "../static/duotone/c.js";
import { CommentEditIconLight as CommentEditIconLightSharp, CommentEditIconRegular as CommentEditIconRegularSharp, CommentEditIconSolid as CommentEditIconSolidSharp, CommentEditIconThin as CommentEditIconThinSharp } from "../static/sharp/c.js";
import { CommentEditIconLight as CommentEditIconLightSharpDuotone, CommentEditIconRegular as CommentEditIconRegularSharpDuotone, CommentEditIconSolid as CommentEditIconSolidSharpDuotone, CommentEditIconThin as CommentEditIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentEditIconLightClassic,
    "regular": CommentEditIconRegularClassic,
    "solid": CommentEditIconSolidClassic,
    "thin": CommentEditIconThinClassic,
  },
  "duotone": {
    "default": CommentEditIconDefaultDuotone,
    "light": CommentEditIconLightDuotone,
    "regular": CommentEditIconRegularDuotone,
    "thin": CommentEditIconThinDuotone,
  },
  "sharp": {
    "light": CommentEditIconLightSharp,
    "regular": CommentEditIconRegularSharp,
    "solid": CommentEditIconSolidSharp,
    "thin": CommentEditIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentEditIconLightSharpDuotone,
    "regular": CommentEditIconRegularSharpDuotone,
    "solid": CommentEditIconSolidSharpDuotone,
    "thin": CommentEditIconThinSharpDuotone,
  },
};

export const CommentEditIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
