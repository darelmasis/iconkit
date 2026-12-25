import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BookFontIconLight as BookFontIconLightClassic, BookFontIconRegular as BookFontIconRegularClassic, BookFontIconSolid as BookFontIconSolidClassic, BookFontIconThin as BookFontIconThinClassic } from "../static/classic/b.js";
import { BookFontIconDefault as BookFontIconDefaultDuotone, BookFontIconLight as BookFontIconLightDuotone, BookFontIconRegular as BookFontIconRegularDuotone, BookFontIconThin as BookFontIconThinDuotone } from "../static/duotone/b.js";
import { BookFontIconLight as BookFontIconLightSharp, BookFontIconRegular as BookFontIconRegularSharp, BookFontIconSolid as BookFontIconSolidSharp, BookFontIconThin as BookFontIconThinSharp } from "../static/sharp/b.js";
import { BookFontIconLight as BookFontIconLightSharpDuotone, BookFontIconRegular as BookFontIconRegularSharpDuotone, BookFontIconSolid as BookFontIconSolidSharpDuotone, BookFontIconThin as BookFontIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BookFontIconLightClassic,
    "regular": BookFontIconRegularClassic,
    "solid": BookFontIconSolidClassic,
    "thin": BookFontIconThinClassic,
  },
  "duotone": {
    "default": BookFontIconDefaultDuotone,
    "light": BookFontIconLightDuotone,
    "regular": BookFontIconRegularDuotone,
    "thin": BookFontIconThinDuotone,
  },
  "sharp": {
    "light": BookFontIconLightSharp,
    "regular": BookFontIconRegularSharp,
    "solid": BookFontIconSolidSharp,
    "thin": BookFontIconThinSharp,
  },
  "sharp-duotone": {
    "light": BookFontIconLightSharpDuotone,
    "regular": BookFontIconRegularSharpDuotone,
    "solid": BookFontIconSolidSharpDuotone,
    "thin": BookFontIconThinSharpDuotone,
  },
};

export const BookFontIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
