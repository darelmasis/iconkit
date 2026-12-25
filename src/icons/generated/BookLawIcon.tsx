import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BookLawIconLight as BookLawIconLightClassic, BookLawIconRegular as BookLawIconRegularClassic, BookLawIconSolid as BookLawIconSolidClassic, BookLawIconThin as BookLawIconThinClassic } from "../static/classic/b.js";
import { BookLawIconDefault as BookLawIconDefaultDuotone, BookLawIconLight as BookLawIconLightDuotone, BookLawIconRegular as BookLawIconRegularDuotone, BookLawIconThin as BookLawIconThinDuotone } from "../static/duotone/b.js";
import { BookLawIconLight as BookLawIconLightSharp, BookLawIconRegular as BookLawIconRegularSharp, BookLawIconSolid as BookLawIconSolidSharp, BookLawIconThin as BookLawIconThinSharp } from "../static/sharp/b.js";
import { BookLawIconLight as BookLawIconLightSharpDuotone, BookLawIconRegular as BookLawIconRegularSharpDuotone, BookLawIconSolid as BookLawIconSolidSharpDuotone, BookLawIconThin as BookLawIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BookLawIconLightClassic,
    "regular": BookLawIconRegularClassic,
    "solid": BookLawIconSolidClassic,
    "thin": BookLawIconThinClassic,
  },
  "duotone": {
    "default": BookLawIconDefaultDuotone,
    "light": BookLawIconLightDuotone,
    "regular": BookLawIconRegularDuotone,
    "thin": BookLawIconThinDuotone,
  },
  "sharp": {
    "light": BookLawIconLightSharp,
    "regular": BookLawIconRegularSharp,
    "solid": BookLawIconSolidSharp,
    "thin": BookLawIconThinSharp,
  },
  "sharp-duotone": {
    "light": BookLawIconLightSharpDuotone,
    "regular": BookLawIconRegularSharpDuotone,
    "solid": BookLawIconSolidSharpDuotone,
    "thin": BookLawIconThinSharpDuotone,
  },
};

export const BookLawIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
