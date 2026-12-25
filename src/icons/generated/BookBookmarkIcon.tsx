import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BookBookmarkIconLight as BookBookmarkIconLightClassic, BookBookmarkIconRegular as BookBookmarkIconRegularClassic, BookBookmarkIconSolid as BookBookmarkIconSolidClassic, BookBookmarkIconThin as BookBookmarkIconThinClassic } from "../static/classic/b.js";
import { BookBookmarkIconDefault as BookBookmarkIconDefaultDuotone, BookBookmarkIconLight as BookBookmarkIconLightDuotone, BookBookmarkIconRegular as BookBookmarkIconRegularDuotone, BookBookmarkIconThin as BookBookmarkIconThinDuotone } from "../static/duotone/b.js";
import { BookBookmarkIconLight as BookBookmarkIconLightSharp, BookBookmarkIconRegular as BookBookmarkIconRegularSharp, BookBookmarkIconSolid as BookBookmarkIconSolidSharp, BookBookmarkIconThin as BookBookmarkIconThinSharp } from "../static/sharp/b.js";
import { BookBookmarkIconLight as BookBookmarkIconLightSharpDuotone, BookBookmarkIconRegular as BookBookmarkIconRegularSharpDuotone, BookBookmarkIconSolid as BookBookmarkIconSolidSharpDuotone, BookBookmarkIconThin as BookBookmarkIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BookBookmarkIconLightClassic,
    "regular": BookBookmarkIconRegularClassic,
    "solid": BookBookmarkIconSolidClassic,
    "thin": BookBookmarkIconThinClassic,
  },
  "duotone": {
    "default": BookBookmarkIconDefaultDuotone,
    "light": BookBookmarkIconLightDuotone,
    "regular": BookBookmarkIconRegularDuotone,
    "thin": BookBookmarkIconThinDuotone,
  },
  "sharp": {
    "light": BookBookmarkIconLightSharp,
    "regular": BookBookmarkIconRegularSharp,
    "solid": BookBookmarkIconSolidSharp,
    "thin": BookBookmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": BookBookmarkIconLightSharpDuotone,
    "regular": BookBookmarkIconRegularSharpDuotone,
    "solid": BookBookmarkIconSolidSharpDuotone,
    "thin": BookBookmarkIconThinSharpDuotone,
  },
};

export const BookBookmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
