import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BookmarkSlashIconLight as BookmarkSlashIconLightClassic, BookmarkSlashIconRegular as BookmarkSlashIconRegularClassic, BookmarkSlashIconSolid as BookmarkSlashIconSolidClassic, BookmarkSlashIconThin as BookmarkSlashIconThinClassic } from "../static/classic/b.js";
import { BookmarkSlashIconDefault as BookmarkSlashIconDefaultDuotone, BookmarkSlashIconLight as BookmarkSlashIconLightDuotone, BookmarkSlashIconRegular as BookmarkSlashIconRegularDuotone, BookmarkSlashIconThin as BookmarkSlashIconThinDuotone } from "../static/duotone/b.js";
import { BookmarkSlashIconLight as BookmarkSlashIconLightSharp, BookmarkSlashIconRegular as BookmarkSlashIconRegularSharp, BookmarkSlashIconSolid as BookmarkSlashIconSolidSharp, BookmarkSlashIconThin as BookmarkSlashIconThinSharp } from "../static/sharp/b.js";
import { BookmarkSlashIconLight as BookmarkSlashIconLightSharpDuotone, BookmarkSlashIconRegular as BookmarkSlashIconRegularSharpDuotone, BookmarkSlashIconSolid as BookmarkSlashIconSolidSharpDuotone, BookmarkSlashIconThin as BookmarkSlashIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BookmarkSlashIconLightClassic,
    "regular": BookmarkSlashIconRegularClassic,
    "solid": BookmarkSlashIconSolidClassic,
    "thin": BookmarkSlashIconThinClassic,
  },
  "duotone": {
    "default": BookmarkSlashIconDefaultDuotone,
    "light": BookmarkSlashIconLightDuotone,
    "regular": BookmarkSlashIconRegularDuotone,
    "thin": BookmarkSlashIconThinDuotone,
  },
  "sharp": {
    "light": BookmarkSlashIconLightSharp,
    "regular": BookmarkSlashIconRegularSharp,
    "solid": BookmarkSlashIconSolidSharp,
    "thin": BookmarkSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": BookmarkSlashIconLightSharpDuotone,
    "regular": BookmarkSlashIconRegularSharpDuotone,
    "solid": BookmarkSlashIconSolidSharpDuotone,
    "thin": BookmarkSlashIconThinSharpDuotone,
  },
};

export const BookmarkSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
