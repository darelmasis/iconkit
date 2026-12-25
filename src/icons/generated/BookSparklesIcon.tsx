import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BookSparklesIconLight as BookSparklesIconLightClassic, BookSparklesIconRegular as BookSparklesIconRegularClassic, BookSparklesIconSolid as BookSparklesIconSolidClassic, BookSparklesIconThin as BookSparklesIconThinClassic } from "../static/classic/b.js";
import { BookSparklesIconDefault as BookSparklesIconDefaultDuotone, BookSparklesIconLight as BookSparklesIconLightDuotone, BookSparklesIconRegular as BookSparklesIconRegularDuotone, BookSparklesIconThin as BookSparklesIconThinDuotone } from "../static/duotone/b.js";
import { BookSparklesIconLight as BookSparklesIconLightSharp, BookSparklesIconRegular as BookSparklesIconRegularSharp, BookSparklesIconSolid as BookSparklesIconSolidSharp, BookSparklesIconThin as BookSparklesIconThinSharp } from "../static/sharp/b.js";
import { BookSparklesIconLight as BookSparklesIconLightSharpDuotone, BookSparklesIconRegular as BookSparklesIconRegularSharpDuotone, BookSparklesIconSolid as BookSparklesIconSolidSharpDuotone, BookSparklesIconThin as BookSparklesIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BookSparklesIconLightClassic,
    "regular": BookSparklesIconRegularClassic,
    "solid": BookSparklesIconSolidClassic,
    "thin": BookSparklesIconThinClassic,
  },
  "duotone": {
    "default": BookSparklesIconDefaultDuotone,
    "light": BookSparklesIconLightDuotone,
    "regular": BookSparklesIconRegularDuotone,
    "thin": BookSparklesIconThinDuotone,
  },
  "sharp": {
    "light": BookSparklesIconLightSharp,
    "regular": BookSparklesIconRegularSharp,
    "solid": BookSparklesIconSolidSharp,
    "thin": BookSparklesIconThinSharp,
  },
  "sharp-duotone": {
    "light": BookSparklesIconLightSharpDuotone,
    "regular": BookSparklesIconRegularSharpDuotone,
    "solid": BookSparklesIconSolidSharpDuotone,
    "thin": BookSparklesIconThinSharpDuotone,
  },
};

export const BookSparklesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
