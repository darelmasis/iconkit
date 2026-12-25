import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BookOpenAltIconLight as BookOpenAltIconLightClassic, BookOpenAltIconRegular as BookOpenAltIconRegularClassic, BookOpenAltIconSolid as BookOpenAltIconSolidClassic, BookOpenAltIconThin as BookOpenAltIconThinClassic } from "../static/classic/b.js";
import { BookOpenAltIconDefault as BookOpenAltIconDefaultDuotone, BookOpenAltIconLight as BookOpenAltIconLightDuotone, BookOpenAltIconRegular as BookOpenAltIconRegularDuotone, BookOpenAltIconThin as BookOpenAltIconThinDuotone } from "../static/duotone/b.js";
import { BookOpenAltIconLight as BookOpenAltIconLightSharp, BookOpenAltIconRegular as BookOpenAltIconRegularSharp, BookOpenAltIconSolid as BookOpenAltIconSolidSharp, BookOpenAltIconThin as BookOpenAltIconThinSharp } from "../static/sharp/b.js";
import { BookOpenAltIconLight as BookOpenAltIconLightSharpDuotone, BookOpenAltIconRegular as BookOpenAltIconRegularSharpDuotone, BookOpenAltIconSolid as BookOpenAltIconSolidSharpDuotone, BookOpenAltIconThin as BookOpenAltIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BookOpenAltIconLightClassic,
    "regular": BookOpenAltIconRegularClassic,
    "solid": BookOpenAltIconSolidClassic,
    "thin": BookOpenAltIconThinClassic,
  },
  "duotone": {
    "default": BookOpenAltIconDefaultDuotone,
    "light": BookOpenAltIconLightDuotone,
    "regular": BookOpenAltIconRegularDuotone,
    "thin": BookOpenAltIconThinDuotone,
  },
  "sharp": {
    "light": BookOpenAltIconLightSharp,
    "regular": BookOpenAltIconRegularSharp,
    "solid": BookOpenAltIconSolidSharp,
    "thin": BookOpenAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": BookOpenAltIconLightSharpDuotone,
    "regular": BookOpenAltIconRegularSharpDuotone,
    "solid": BookOpenAltIconSolidSharpDuotone,
    "thin": BookOpenAltIconThinSharpDuotone,
  },
};

export const BookOpenAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
