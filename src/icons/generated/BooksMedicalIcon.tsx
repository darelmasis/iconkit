import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BooksMedicalIconLight as BooksMedicalIconLightClassic, BooksMedicalIconRegular as BooksMedicalIconRegularClassic, BooksMedicalIconSolid as BooksMedicalIconSolidClassic, BooksMedicalIconThin as BooksMedicalIconThinClassic } from "../static/classic/b.js";
import { BooksMedicalIconDefault as BooksMedicalIconDefaultDuotone, BooksMedicalIconLight as BooksMedicalIconLightDuotone, BooksMedicalIconRegular as BooksMedicalIconRegularDuotone, BooksMedicalIconThin as BooksMedicalIconThinDuotone } from "../static/duotone/b.js";
import { BooksMedicalIconLight as BooksMedicalIconLightSharp, BooksMedicalIconRegular as BooksMedicalIconRegularSharp, BooksMedicalIconSolid as BooksMedicalIconSolidSharp, BooksMedicalIconThin as BooksMedicalIconThinSharp } from "../static/sharp/b.js";
import { BooksMedicalIconLight as BooksMedicalIconLightSharpDuotone, BooksMedicalIconRegular as BooksMedicalIconRegularSharpDuotone, BooksMedicalIconSolid as BooksMedicalIconSolidSharpDuotone, BooksMedicalIconThin as BooksMedicalIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BooksMedicalIconLightClassic,
    "regular": BooksMedicalIconRegularClassic,
    "solid": BooksMedicalIconSolidClassic,
    "thin": BooksMedicalIconThinClassic,
  },
  "duotone": {
    "default": BooksMedicalIconDefaultDuotone,
    "light": BooksMedicalIconLightDuotone,
    "regular": BooksMedicalIconRegularDuotone,
    "thin": BooksMedicalIconThinDuotone,
  },
  "sharp": {
    "light": BooksMedicalIconLightSharp,
    "regular": BooksMedicalIconRegularSharp,
    "solid": BooksMedicalIconSolidSharp,
    "thin": BooksMedicalIconThinSharp,
  },
  "sharp-duotone": {
    "light": BooksMedicalIconLightSharpDuotone,
    "regular": BooksMedicalIconRegularSharpDuotone,
    "solid": BooksMedicalIconSolidSharpDuotone,
    "thin": BooksMedicalIconThinSharpDuotone,
  },
};

export const BooksMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
