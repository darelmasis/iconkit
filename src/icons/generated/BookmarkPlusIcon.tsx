import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BookmarkPlusIconLight as BookmarkPlusIconLightClassic, BookmarkPlusIconRegular as BookmarkPlusIconRegularClassic, BookmarkPlusIconSolid as BookmarkPlusIconSolidClassic, BookmarkPlusIconThin as BookmarkPlusIconThinClassic } from "../static/classic/b.js";
import { BookmarkPlusIconDefault as BookmarkPlusIconDefaultDuotone, BookmarkPlusIconLight as BookmarkPlusIconLightDuotone, BookmarkPlusIconRegular as BookmarkPlusIconRegularDuotone, BookmarkPlusIconThin as BookmarkPlusIconThinDuotone } from "../static/duotone/b.js";
import { BookmarkPlusIconLight as BookmarkPlusIconLightSharp, BookmarkPlusIconRegular as BookmarkPlusIconRegularSharp, BookmarkPlusIconSolid as BookmarkPlusIconSolidSharp, BookmarkPlusIconThin as BookmarkPlusIconThinSharp } from "../static/sharp/b.js";
import { BookmarkPlusIconLight as BookmarkPlusIconLightSharpDuotone, BookmarkPlusIconRegular as BookmarkPlusIconRegularSharpDuotone, BookmarkPlusIconSolid as BookmarkPlusIconSolidSharpDuotone, BookmarkPlusIconThin as BookmarkPlusIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BookmarkPlusIconLightClassic,
    "regular": BookmarkPlusIconRegularClassic,
    "solid": BookmarkPlusIconSolidClassic,
    "thin": BookmarkPlusIconThinClassic,
  },
  "duotone": {
    "default": BookmarkPlusIconDefaultDuotone,
    "light": BookmarkPlusIconLightDuotone,
    "regular": BookmarkPlusIconRegularDuotone,
    "thin": BookmarkPlusIconThinDuotone,
  },
  "sharp": {
    "light": BookmarkPlusIconLightSharp,
    "regular": BookmarkPlusIconRegularSharp,
    "solid": BookmarkPlusIconSolidSharp,
    "thin": BookmarkPlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": BookmarkPlusIconLightSharpDuotone,
    "regular": BookmarkPlusIconRegularSharpDuotone,
    "solid": BookmarkPlusIconSolidSharpDuotone,
    "thin": BookmarkPlusIconThinSharpDuotone,
  },
};

export const BookmarkPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
