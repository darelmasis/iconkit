import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentAltMusicIconLight as CommentAltMusicIconLightClassic, CommentAltMusicIconRegular as CommentAltMusicIconRegularClassic, CommentAltMusicIconSolid as CommentAltMusicIconSolidClassic, CommentAltMusicIconThin as CommentAltMusicIconThinClassic } from "../static/classic/c.js";
import { CommentAltMusicIconDefault as CommentAltMusicIconDefaultDuotone, CommentAltMusicIconLight as CommentAltMusicIconLightDuotone, CommentAltMusicIconRegular as CommentAltMusicIconRegularDuotone, CommentAltMusicIconThin as CommentAltMusicIconThinDuotone } from "../static/duotone/c.js";
import { CommentAltMusicIconLight as CommentAltMusicIconLightSharp, CommentAltMusicIconRegular as CommentAltMusicIconRegularSharp, CommentAltMusicIconSolid as CommentAltMusicIconSolidSharp, CommentAltMusicIconThin as CommentAltMusicIconThinSharp } from "../static/sharp/c.js";
import { CommentAltMusicIconLight as CommentAltMusicIconLightSharpDuotone, CommentAltMusicIconRegular as CommentAltMusicIconRegularSharpDuotone, CommentAltMusicIconSolid as CommentAltMusicIconSolidSharpDuotone, CommentAltMusicIconThin as CommentAltMusicIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentAltMusicIconLightClassic,
    "regular": CommentAltMusicIconRegularClassic,
    "solid": CommentAltMusicIconSolidClassic,
    "thin": CommentAltMusicIconThinClassic,
  },
  "duotone": {
    "default": CommentAltMusicIconDefaultDuotone,
    "light": CommentAltMusicIconLightDuotone,
    "regular": CommentAltMusicIconRegularDuotone,
    "thin": CommentAltMusicIconThinDuotone,
  },
  "sharp": {
    "light": CommentAltMusicIconLightSharp,
    "regular": CommentAltMusicIconRegularSharp,
    "solid": CommentAltMusicIconSolidSharp,
    "thin": CommentAltMusicIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentAltMusicIconLightSharpDuotone,
    "regular": CommentAltMusicIconRegularSharpDuotone,
    "solid": CommentAltMusicIconSolidSharpDuotone,
    "thin": CommentAltMusicIconThinSharpDuotone,
  },
};

export const CommentAltMusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
