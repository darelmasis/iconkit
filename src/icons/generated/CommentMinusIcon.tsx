import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentMinusIconLight as CommentMinusIconLightClassic, CommentMinusIconRegular as CommentMinusIconRegularClassic, CommentMinusIconSolid as CommentMinusIconSolidClassic, CommentMinusIconThin as CommentMinusIconThinClassic } from "../static/classic/c.js";
import { CommentMinusIconDefault as CommentMinusIconDefaultDuotone, CommentMinusIconLight as CommentMinusIconLightDuotone, CommentMinusIconRegular as CommentMinusIconRegularDuotone, CommentMinusIconThin as CommentMinusIconThinDuotone } from "../static/duotone/c.js";
import { CommentMinusIconLight as CommentMinusIconLightSharp, CommentMinusIconRegular as CommentMinusIconRegularSharp, CommentMinusIconSolid as CommentMinusIconSolidSharp, CommentMinusIconThin as CommentMinusIconThinSharp } from "../static/sharp/c.js";
import { CommentMinusIconLight as CommentMinusIconLightSharpDuotone, CommentMinusIconRegular as CommentMinusIconRegularSharpDuotone, CommentMinusIconSolid as CommentMinusIconSolidSharpDuotone, CommentMinusIconThin as CommentMinusIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentMinusIconLightClassic,
    "regular": CommentMinusIconRegularClassic,
    "solid": CommentMinusIconSolidClassic,
    "thin": CommentMinusIconThinClassic,
  },
  "duotone": {
    "default": CommentMinusIconDefaultDuotone,
    "light": CommentMinusIconLightDuotone,
    "regular": CommentMinusIconRegularDuotone,
    "thin": CommentMinusIconThinDuotone,
  },
  "sharp": {
    "light": CommentMinusIconLightSharp,
    "regular": CommentMinusIconRegularSharp,
    "solid": CommentMinusIconSolidSharp,
    "thin": CommentMinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentMinusIconLightSharpDuotone,
    "regular": CommentMinusIconRegularSharpDuotone,
    "solid": CommentMinusIconSolidSharpDuotone,
    "thin": CommentMinusIconThinSharpDuotone,
  },
};

export const CommentMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
