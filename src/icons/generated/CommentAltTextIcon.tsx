import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentAltTextIconLight as CommentAltTextIconLightClassic, CommentAltTextIconRegular as CommentAltTextIconRegularClassic, CommentAltTextIconSolid as CommentAltTextIconSolidClassic, CommentAltTextIconThin as CommentAltTextIconThinClassic } from "../static/classic/c.js";
import { CommentAltTextIconDefault as CommentAltTextIconDefaultDuotone, CommentAltTextIconLight as CommentAltTextIconLightDuotone, CommentAltTextIconRegular as CommentAltTextIconRegularDuotone, CommentAltTextIconThin as CommentAltTextIconThinDuotone } from "../static/duotone/c.js";
import { CommentAltTextIconLight as CommentAltTextIconLightSharp, CommentAltTextIconRegular as CommentAltTextIconRegularSharp, CommentAltTextIconSolid as CommentAltTextIconSolidSharp, CommentAltTextIconThin as CommentAltTextIconThinSharp } from "../static/sharp/c.js";
import { CommentAltTextIconLight as CommentAltTextIconLightSharpDuotone, CommentAltTextIconRegular as CommentAltTextIconRegularSharpDuotone, CommentAltTextIconSolid as CommentAltTextIconSolidSharpDuotone, CommentAltTextIconThin as CommentAltTextIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentAltTextIconLightClassic,
    "regular": CommentAltTextIconRegularClassic,
    "solid": CommentAltTextIconSolidClassic,
    "thin": CommentAltTextIconThinClassic,
  },
  "duotone": {
    "default": CommentAltTextIconDefaultDuotone,
    "light": CommentAltTextIconLightDuotone,
    "regular": CommentAltTextIconRegularDuotone,
    "thin": CommentAltTextIconThinDuotone,
  },
  "sharp": {
    "light": CommentAltTextIconLightSharp,
    "regular": CommentAltTextIconRegularSharp,
    "solid": CommentAltTextIconSolidSharp,
    "thin": CommentAltTextIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentAltTextIconLightSharpDuotone,
    "regular": CommentAltTextIconRegularSharpDuotone,
    "solid": CommentAltTextIconSolidSharpDuotone,
    "thin": CommentAltTextIconThinSharpDuotone,
  },
};

export const CommentAltTextIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
