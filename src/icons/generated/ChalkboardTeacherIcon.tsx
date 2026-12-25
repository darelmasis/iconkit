import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChalkboardTeacherIconLight as ChalkboardTeacherIconLightClassic, ChalkboardTeacherIconRegular as ChalkboardTeacherIconRegularClassic, ChalkboardTeacherIconSolid as ChalkboardTeacherIconSolidClassic, ChalkboardTeacherIconThin as ChalkboardTeacherIconThinClassic } from "../static/classic/c.js";
import { ChalkboardTeacherIconDefault as ChalkboardTeacherIconDefaultDuotone, ChalkboardTeacherIconLight as ChalkboardTeacherIconLightDuotone, ChalkboardTeacherIconRegular as ChalkboardTeacherIconRegularDuotone, ChalkboardTeacherIconThin as ChalkboardTeacherIconThinDuotone } from "../static/duotone/c.js";
import { ChalkboardTeacherIconLight as ChalkboardTeacherIconLightSharp, ChalkboardTeacherIconRegular as ChalkboardTeacherIconRegularSharp, ChalkboardTeacherIconSolid as ChalkboardTeacherIconSolidSharp, ChalkboardTeacherIconThin as ChalkboardTeacherIconThinSharp } from "../static/sharp/c.js";
import { ChalkboardTeacherIconLight as ChalkboardTeacherIconLightSharpDuotone, ChalkboardTeacherIconRegular as ChalkboardTeacherIconRegularSharpDuotone, ChalkboardTeacherIconSolid as ChalkboardTeacherIconSolidSharpDuotone, ChalkboardTeacherIconThin as ChalkboardTeacherIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChalkboardTeacherIconLightClassic,
    "regular": ChalkboardTeacherIconRegularClassic,
    "solid": ChalkboardTeacherIconSolidClassic,
    "thin": ChalkboardTeacherIconThinClassic,
  },
  "duotone": {
    "default": ChalkboardTeacherIconDefaultDuotone,
    "light": ChalkboardTeacherIconLightDuotone,
    "regular": ChalkboardTeacherIconRegularDuotone,
    "thin": ChalkboardTeacherIconThinDuotone,
  },
  "sharp": {
    "light": ChalkboardTeacherIconLightSharp,
    "regular": ChalkboardTeacherIconRegularSharp,
    "solid": ChalkboardTeacherIconSolidSharp,
    "thin": ChalkboardTeacherIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChalkboardTeacherIconLightSharpDuotone,
    "regular": ChalkboardTeacherIconRegularSharpDuotone,
    "solid": ChalkboardTeacherIconSolidSharpDuotone,
    "thin": ChalkboardTeacherIconThinSharpDuotone,
  },
};

export const ChalkboardTeacherIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
