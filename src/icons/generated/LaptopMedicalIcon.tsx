import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LaptopMedicalIconLight as LaptopMedicalIconLightClassic, LaptopMedicalIconRegular as LaptopMedicalIconRegularClassic, LaptopMedicalIconSolid as LaptopMedicalIconSolidClassic, LaptopMedicalIconThin as LaptopMedicalIconThinClassic } from "../static/classic/l.js";
import { LaptopMedicalIconDefault as LaptopMedicalIconDefaultDuotone, LaptopMedicalIconLight as LaptopMedicalIconLightDuotone, LaptopMedicalIconRegular as LaptopMedicalIconRegularDuotone, LaptopMedicalIconThin as LaptopMedicalIconThinDuotone } from "../static/duotone/l.js";
import { LaptopMedicalIconLight as LaptopMedicalIconLightSharp, LaptopMedicalIconRegular as LaptopMedicalIconRegularSharp, LaptopMedicalIconSolid as LaptopMedicalIconSolidSharp, LaptopMedicalIconThin as LaptopMedicalIconThinSharp } from "../static/sharp/l.js";
import { LaptopMedicalIconLight as LaptopMedicalIconLightSharpDuotone, LaptopMedicalIconRegular as LaptopMedicalIconRegularSharpDuotone, LaptopMedicalIconSolid as LaptopMedicalIconSolidSharpDuotone, LaptopMedicalIconThin as LaptopMedicalIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LaptopMedicalIconLightClassic,
    "regular": LaptopMedicalIconRegularClassic,
    "solid": LaptopMedicalIconSolidClassic,
    "thin": LaptopMedicalIconThinClassic,
  },
  "duotone": {
    "default": LaptopMedicalIconDefaultDuotone,
    "light": LaptopMedicalIconLightDuotone,
    "regular": LaptopMedicalIconRegularDuotone,
    "thin": LaptopMedicalIconThinDuotone,
  },
  "sharp": {
    "light": LaptopMedicalIconLightSharp,
    "regular": LaptopMedicalIconRegularSharp,
    "solid": LaptopMedicalIconSolidSharp,
    "thin": LaptopMedicalIconThinSharp,
  },
  "sharp-duotone": {
    "light": LaptopMedicalIconLightSharpDuotone,
    "regular": LaptopMedicalIconRegularSharpDuotone,
    "solid": LaptopMedicalIconSolidSharpDuotone,
    "thin": LaptopMedicalIconThinSharpDuotone,
  },
};

export const LaptopMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
