import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentTimesIconLight as CommentTimesIconLightClassic, CommentTimesIconRegular as CommentTimesIconRegularClassic, CommentTimesIconSolid as CommentTimesIconSolidClassic, CommentTimesIconThin as CommentTimesIconThinClassic } from "../static/classic/c.js";
import { CommentTimesIconDefault as CommentTimesIconDefaultDuotone, CommentTimesIconLight as CommentTimesIconLightDuotone, CommentTimesIconRegular as CommentTimesIconRegularDuotone, CommentTimesIconThin as CommentTimesIconThinDuotone } from "../static/duotone/c.js";
import { CommentTimesIconLight as CommentTimesIconLightSharp, CommentTimesIconRegular as CommentTimesIconRegularSharp, CommentTimesIconSolid as CommentTimesIconSolidSharp, CommentTimesIconThin as CommentTimesIconThinSharp } from "../static/sharp/c.js";
import { CommentTimesIconLight as CommentTimesIconLightSharpDuotone, CommentTimesIconRegular as CommentTimesIconRegularSharpDuotone, CommentTimesIconSolid as CommentTimesIconSolidSharpDuotone, CommentTimesIconThin as CommentTimesIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentTimesIconLightClassic,
    "regular": CommentTimesIconRegularClassic,
    "solid": CommentTimesIconSolidClassic,
    "thin": CommentTimesIconThinClassic,
  },
  "duotone": {
    "default": CommentTimesIconDefaultDuotone,
    "light": CommentTimesIconLightDuotone,
    "regular": CommentTimesIconRegularDuotone,
    "thin": CommentTimesIconThinDuotone,
  },
  "sharp": {
    "light": CommentTimesIconLightSharp,
    "regular": CommentTimesIconRegularSharp,
    "solid": CommentTimesIconSolidSharp,
    "thin": CommentTimesIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentTimesIconLightSharpDuotone,
    "regular": CommentTimesIconRegularSharpDuotone,
    "solid": CommentTimesIconSolidSharpDuotone,
    "thin": CommentTimesIconThinSharpDuotone,
  },
};

export const CommentTimesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
