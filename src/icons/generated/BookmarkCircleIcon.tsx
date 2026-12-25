import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BookmarkCircleIconLight as BookmarkCircleIconLightClassic, BookmarkCircleIconRegular as BookmarkCircleIconRegularClassic, BookmarkCircleIconSolid as BookmarkCircleIconSolidClassic, BookmarkCircleIconThin as BookmarkCircleIconThinClassic } from "../static/classic/b.js";
import { BookmarkCircleIconDefault as BookmarkCircleIconDefaultDuotone, BookmarkCircleIconLight as BookmarkCircleIconLightDuotone, BookmarkCircleIconRegular as BookmarkCircleIconRegularDuotone, BookmarkCircleIconThin as BookmarkCircleIconThinDuotone } from "../static/duotone/b.js";
import { BookmarkCircleIconLight as BookmarkCircleIconLightSharp, BookmarkCircleIconRegular as BookmarkCircleIconRegularSharp, BookmarkCircleIconSolid as BookmarkCircleIconSolidSharp, BookmarkCircleIconThin as BookmarkCircleIconThinSharp } from "../static/sharp/b.js";
import { BookmarkCircleIconLight as BookmarkCircleIconLightSharpDuotone, BookmarkCircleIconRegular as BookmarkCircleIconRegularSharpDuotone, BookmarkCircleIconSolid as BookmarkCircleIconSolidSharpDuotone, BookmarkCircleIconThin as BookmarkCircleIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BookmarkCircleIconLightClassic,
    "regular": BookmarkCircleIconRegularClassic,
    "solid": BookmarkCircleIconSolidClassic,
    "thin": BookmarkCircleIconThinClassic,
  },
  "duotone": {
    "default": BookmarkCircleIconDefaultDuotone,
    "light": BookmarkCircleIconLightDuotone,
    "regular": BookmarkCircleIconRegularDuotone,
    "thin": BookmarkCircleIconThinDuotone,
  },
  "sharp": {
    "light": BookmarkCircleIconLightSharp,
    "regular": BookmarkCircleIconRegularSharp,
    "solid": BookmarkCircleIconSolidSharp,
    "thin": BookmarkCircleIconThinSharp,
  },
  "sharp-duotone": {
    "light": BookmarkCircleIconLightSharpDuotone,
    "regular": BookmarkCircleIconRegularSharpDuotone,
    "solid": BookmarkCircleIconSolidSharpDuotone,
    "thin": BookmarkCircleIconThinSharpDuotone,
  },
};

export const BookmarkCircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
