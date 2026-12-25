import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentTextIconLight as CommentTextIconLightClassic, CommentTextIconRegular as CommentTextIconRegularClassic, CommentTextIconSolid as CommentTextIconSolidClassic, CommentTextIconThin as CommentTextIconThinClassic } from "../static/classic/c.js";
import { CommentTextIconDefault as CommentTextIconDefaultDuotone, CommentTextIconLight as CommentTextIconLightDuotone, CommentTextIconRegular as CommentTextIconRegularDuotone, CommentTextIconThin as CommentTextIconThinDuotone } from "../static/duotone/c.js";
import { CommentTextIconLight as CommentTextIconLightSharp, CommentTextIconRegular as CommentTextIconRegularSharp, CommentTextIconSolid as CommentTextIconSolidSharp, CommentTextIconThin as CommentTextIconThinSharp } from "../static/sharp/c.js";
import { CommentTextIconLight as CommentTextIconLightSharpDuotone, CommentTextIconRegular as CommentTextIconRegularSharpDuotone, CommentTextIconSolid as CommentTextIconSolidSharpDuotone, CommentTextIconThin as CommentTextIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentTextIconLightClassic,
    "regular": CommentTextIconRegularClassic,
    "solid": CommentTextIconSolidClassic,
    "thin": CommentTextIconThinClassic,
  },
  "duotone": {
    "default": CommentTextIconDefaultDuotone,
    "light": CommentTextIconLightDuotone,
    "regular": CommentTextIconRegularDuotone,
    "thin": CommentTextIconThinDuotone,
  },
  "sharp": {
    "light": CommentTextIconLightSharp,
    "regular": CommentTextIconRegularSharp,
    "solid": CommentTextIconSolidSharp,
    "thin": CommentTextIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentTextIconLightSharpDuotone,
    "regular": CommentTextIconRegularSharpDuotone,
    "solid": CommentTextIconSolidSharpDuotone,
    "thin": CommentTextIconThinSharpDuotone,
  },
};

export const CommentTextIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
