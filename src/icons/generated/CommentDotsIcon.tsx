import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentDotsIconLight as CommentDotsIconLightClassic, CommentDotsIconRegular as CommentDotsIconRegularClassic, CommentDotsIconSolid as CommentDotsIconSolidClassic, CommentDotsIconThin as CommentDotsIconThinClassic } from "../static/classic/c.js";
import { CommentDotsIconDefault as CommentDotsIconDefaultDuotone, CommentDotsIconLight as CommentDotsIconLightDuotone, CommentDotsIconRegular as CommentDotsIconRegularDuotone, CommentDotsIconThin as CommentDotsIconThinDuotone } from "../static/duotone/c.js";
import { CommentDotsIconDuoRegular as CommentDotsIconDuoRegularJelly, CommentDotsIconFillRegular as CommentDotsIconFillRegularJelly, CommentDotsIconRegular as CommentDotsIconRegularJelly } from "../static/jelly/c.js";
import { CommentDotsIconRegular as CommentDotsIconRegularPixel } from "../static/pixel/c.js";
import { CommentDotsIconLight as CommentDotsIconLightSharp, CommentDotsIconRegular as CommentDotsIconRegularSharp, CommentDotsIconSolid as CommentDotsIconSolidSharp, CommentDotsIconThin as CommentDotsIconThinSharp } from "../static/sharp/c.js";
import { CommentDotsIconLight as CommentDotsIconLightSharpDuotone, CommentDotsIconRegular as CommentDotsIconRegularSharpDuotone, CommentDotsIconSolid as CommentDotsIconSolidSharpDuotone, CommentDotsIconThin as CommentDotsIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentDotsIconLightClassic,
    "regular": CommentDotsIconRegularClassic,
    "solid": CommentDotsIconSolidClassic,
    "thin": CommentDotsIconThinClassic,
  },
  "duotone": {
    "default": CommentDotsIconDefaultDuotone,
    "light": CommentDotsIconLightDuotone,
    "regular": CommentDotsIconRegularDuotone,
    "thin": CommentDotsIconThinDuotone,
  },
  "jelly": {
    "duo-regular": CommentDotsIconDuoRegularJelly,
    "fill-regular": CommentDotsIconFillRegularJelly,
    "regular": CommentDotsIconRegularJelly,
  },
  "pixel": {
    "regular": CommentDotsIconRegularPixel,
  },
  "sharp": {
    "light": CommentDotsIconLightSharp,
    "regular": CommentDotsIconRegularSharp,
    "solid": CommentDotsIconSolidSharp,
    "thin": CommentDotsIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentDotsIconLightSharpDuotone,
    "regular": CommentDotsIconRegularSharpDuotone,
    "solid": CommentDotsIconSolidSharpDuotone,
    "thin": CommentDotsIconThinSharpDuotone,
  },
};

export const CommentDotsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
