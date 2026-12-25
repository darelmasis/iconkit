import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BookOpenReaderIconLight as BookOpenReaderIconLightClassic, BookOpenReaderIconRegular as BookOpenReaderIconRegularClassic, BookOpenReaderIconSolid as BookOpenReaderIconSolidClassic, BookOpenReaderIconThin as BookOpenReaderIconThinClassic } from "../static/classic/b.js";
import { BookOpenReaderIconDefault as BookOpenReaderIconDefaultDuotone, BookOpenReaderIconLight as BookOpenReaderIconLightDuotone, BookOpenReaderIconRegular as BookOpenReaderIconRegularDuotone, BookOpenReaderIconThin as BookOpenReaderIconThinDuotone } from "../static/duotone/b.js";
import { BookOpenReaderIconLight as BookOpenReaderIconLightSharp, BookOpenReaderIconRegular as BookOpenReaderIconRegularSharp, BookOpenReaderIconSolid as BookOpenReaderIconSolidSharp, BookOpenReaderIconThin as BookOpenReaderIconThinSharp } from "../static/sharp/b.js";
import { BookOpenReaderIconLight as BookOpenReaderIconLightSharpDuotone, BookOpenReaderIconRegular as BookOpenReaderIconRegularSharpDuotone, BookOpenReaderIconSolid as BookOpenReaderIconSolidSharpDuotone, BookOpenReaderIconThin as BookOpenReaderIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BookOpenReaderIconLightClassic,
    "regular": BookOpenReaderIconRegularClassic,
    "solid": BookOpenReaderIconSolidClassic,
    "thin": BookOpenReaderIconThinClassic,
  },
  "duotone": {
    "default": BookOpenReaderIconDefaultDuotone,
    "light": BookOpenReaderIconLightDuotone,
    "regular": BookOpenReaderIconRegularDuotone,
    "thin": BookOpenReaderIconThinDuotone,
  },
  "sharp": {
    "light": BookOpenReaderIconLightSharp,
    "regular": BookOpenReaderIconRegularSharp,
    "solid": BookOpenReaderIconSolidSharp,
    "thin": BookOpenReaderIconThinSharp,
  },
  "sharp-duotone": {
    "light": BookOpenReaderIconLightSharpDuotone,
    "regular": BookOpenReaderIconRegularSharpDuotone,
    "solid": BookOpenReaderIconSolidSharpDuotone,
    "thin": BookOpenReaderIconThinSharpDuotone,
  },
};

export const BookOpenReaderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
