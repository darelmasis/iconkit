import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DesktopMedicalIconLight as DesktopMedicalIconLightClassic, DesktopMedicalIconRegular as DesktopMedicalIconRegularClassic, DesktopMedicalIconSolid as DesktopMedicalIconSolidClassic, DesktopMedicalIconThin as DesktopMedicalIconThinClassic } from "../static/classic/d.js";
import { DesktopMedicalIconDefault as DesktopMedicalIconDefaultDuotone, DesktopMedicalIconLight as DesktopMedicalIconLightDuotone, DesktopMedicalIconRegular as DesktopMedicalIconRegularDuotone, DesktopMedicalIconThin as DesktopMedicalIconThinDuotone } from "../static/duotone/d.js";
import { DesktopMedicalIconLight as DesktopMedicalIconLightSharp, DesktopMedicalIconRegular as DesktopMedicalIconRegularSharp, DesktopMedicalIconSolid as DesktopMedicalIconSolidSharp, DesktopMedicalIconThin as DesktopMedicalIconThinSharp } from "../static/sharp/d.js";
import { DesktopMedicalIconLight as DesktopMedicalIconLightSharpDuotone, DesktopMedicalIconRegular as DesktopMedicalIconRegularSharpDuotone, DesktopMedicalIconSolid as DesktopMedicalIconSolidSharpDuotone, DesktopMedicalIconThin as DesktopMedicalIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DesktopMedicalIconLightClassic,
    "regular": DesktopMedicalIconRegularClassic,
    "solid": DesktopMedicalIconSolidClassic,
    "thin": DesktopMedicalIconThinClassic,
  },
  "duotone": {
    "default": DesktopMedicalIconDefaultDuotone,
    "light": DesktopMedicalIconLightDuotone,
    "regular": DesktopMedicalIconRegularDuotone,
    "thin": DesktopMedicalIconThinDuotone,
  },
  "sharp": {
    "light": DesktopMedicalIconLightSharp,
    "regular": DesktopMedicalIconRegularSharp,
    "solid": DesktopMedicalIconSolidSharp,
    "thin": DesktopMedicalIconThinSharp,
  },
  "sharp-duotone": {
    "light": DesktopMedicalIconLightSharpDuotone,
    "regular": DesktopMedicalIconRegularSharpDuotone,
    "solid": DesktopMedicalIconSolidSharpDuotone,
    "thin": DesktopMedicalIconThinSharpDuotone,
  },
};

export const DesktopMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
