import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BookMedicalIconLight as BookMedicalIconLightClassic, BookMedicalIconRegular as BookMedicalIconRegularClassic, BookMedicalIconSolid as BookMedicalIconSolidClassic, BookMedicalIconThin as BookMedicalIconThinClassic } from "../static/classic/b.js";
import { BookMedicalIconDefault as BookMedicalIconDefaultDuotone, BookMedicalIconLight as BookMedicalIconLightDuotone, BookMedicalIconRegular as BookMedicalIconRegularDuotone, BookMedicalIconThin as BookMedicalIconThinDuotone } from "../static/duotone/b.js";
import { BookMedicalIconLight as BookMedicalIconLightSharp, BookMedicalIconRegular as BookMedicalIconRegularSharp, BookMedicalIconSolid as BookMedicalIconSolidSharp, BookMedicalIconThin as BookMedicalIconThinSharp } from "../static/sharp/b.js";
import { BookMedicalIconLight as BookMedicalIconLightSharpDuotone, BookMedicalIconRegular as BookMedicalIconRegularSharpDuotone, BookMedicalIconSolid as BookMedicalIconSolidSharpDuotone, BookMedicalIconThin as BookMedicalIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BookMedicalIconLightClassic,
    "regular": BookMedicalIconRegularClassic,
    "solid": BookMedicalIconSolidClassic,
    "thin": BookMedicalIconThinClassic,
  },
  "duotone": {
    "default": BookMedicalIconDefaultDuotone,
    "light": BookMedicalIconLightDuotone,
    "regular": BookMedicalIconRegularDuotone,
    "thin": BookMedicalIconThinDuotone,
  },
  "sharp": {
    "light": BookMedicalIconLightSharp,
    "regular": BookMedicalIconRegularSharp,
    "solid": BookMedicalIconSolidSharp,
    "thin": BookMedicalIconThinSharp,
  },
  "sharp-duotone": {
    "light": BookMedicalIconLightSharpDuotone,
    "regular": BookMedicalIconRegularSharpDuotone,
    "solid": BookMedicalIconSolidSharpDuotone,
    "thin": BookMedicalIconThinSharpDuotone,
  },
};

export const BookMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
