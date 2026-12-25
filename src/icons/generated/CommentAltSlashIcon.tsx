import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentAltSlashIconLight as CommentAltSlashIconLightClassic, CommentAltSlashIconRegular as CommentAltSlashIconRegularClassic, CommentAltSlashIconSolid as CommentAltSlashIconSolidClassic, CommentAltSlashIconThin as CommentAltSlashIconThinClassic } from "../static/classic/c.js";
import { CommentAltSlashIconDefault as CommentAltSlashIconDefaultDuotone, CommentAltSlashIconLight as CommentAltSlashIconLightDuotone, CommentAltSlashIconRegular as CommentAltSlashIconRegularDuotone, CommentAltSlashIconThin as CommentAltSlashIconThinDuotone } from "../static/duotone/c.js";
import { CommentAltSlashIconLight as CommentAltSlashIconLightSharp, CommentAltSlashIconRegular as CommentAltSlashIconRegularSharp, CommentAltSlashIconSolid as CommentAltSlashIconSolidSharp, CommentAltSlashIconThin as CommentAltSlashIconThinSharp } from "../static/sharp/c.js";
import { CommentAltSlashIconLight as CommentAltSlashIconLightSharpDuotone, CommentAltSlashIconRegular as CommentAltSlashIconRegularSharpDuotone, CommentAltSlashIconSolid as CommentAltSlashIconSolidSharpDuotone, CommentAltSlashIconThin as CommentAltSlashIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentAltSlashIconLightClassic,
    "regular": CommentAltSlashIconRegularClassic,
    "solid": CommentAltSlashIconSolidClassic,
    "thin": CommentAltSlashIconThinClassic,
  },
  "duotone": {
    "default": CommentAltSlashIconDefaultDuotone,
    "light": CommentAltSlashIconLightDuotone,
    "regular": CommentAltSlashIconRegularDuotone,
    "thin": CommentAltSlashIconThinDuotone,
  },
  "sharp": {
    "light": CommentAltSlashIconLightSharp,
    "regular": CommentAltSlashIconRegularSharp,
    "solid": CommentAltSlashIconSolidSharp,
    "thin": CommentAltSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentAltSlashIconLightSharpDuotone,
    "regular": CommentAltSlashIconRegularSharpDuotone,
    "solid": CommentAltSlashIconSolidSharpDuotone,
    "thin": CommentAltSlashIconThinSharpDuotone,
  },
};

export const CommentAltSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
