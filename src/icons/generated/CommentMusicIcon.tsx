import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentMusicIconLight as CommentMusicIconLightClassic, CommentMusicIconRegular as CommentMusicIconRegularClassic, CommentMusicIconSolid as CommentMusicIconSolidClassic, CommentMusicIconThin as CommentMusicIconThinClassic } from "../static/classic/c.js";
import { CommentMusicIconDefault as CommentMusicIconDefaultDuotone, CommentMusicIconLight as CommentMusicIconLightDuotone, CommentMusicIconRegular as CommentMusicIconRegularDuotone, CommentMusicIconThin as CommentMusicIconThinDuotone } from "../static/duotone/c.js";
import { CommentMusicIconLight as CommentMusicIconLightSharp, CommentMusicIconRegular as CommentMusicIconRegularSharp, CommentMusicIconSolid as CommentMusicIconSolidSharp, CommentMusicIconThin as CommentMusicIconThinSharp } from "../static/sharp/c.js";
import { CommentMusicIconLight as CommentMusicIconLightSharpDuotone, CommentMusicIconRegular as CommentMusicIconRegularSharpDuotone, CommentMusicIconSolid as CommentMusicIconSolidSharpDuotone, CommentMusicIconThin as CommentMusicIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentMusicIconLightClassic,
    "regular": CommentMusicIconRegularClassic,
    "solid": CommentMusicIconSolidClassic,
    "thin": CommentMusicIconThinClassic,
  },
  "duotone": {
    "default": CommentMusicIconDefaultDuotone,
    "light": CommentMusicIconLightDuotone,
    "regular": CommentMusicIconRegularDuotone,
    "thin": CommentMusicIconThinDuotone,
  },
  "sharp": {
    "light": CommentMusicIconLightSharp,
    "regular": CommentMusicIconRegularSharp,
    "solid": CommentMusicIconSolidSharp,
    "thin": CommentMusicIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentMusicIconLightSharpDuotone,
    "regular": CommentMusicIconRegularSharpDuotone,
    "solid": CommentMusicIconSolidSharpDuotone,
    "thin": CommentMusicIconThinSharpDuotone,
  },
};

export const CommentMusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
