import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UsersMedicalIconLight as UsersMedicalIconLightClassic, UsersMedicalIconRegular as UsersMedicalIconRegularClassic, UsersMedicalIconSolid as UsersMedicalIconSolidClassic, UsersMedicalIconThin as UsersMedicalIconThinClassic } from "../static/classic/u.js";
import { UsersMedicalIconDefault as UsersMedicalIconDefaultDuotone, UsersMedicalIconLight as UsersMedicalIconLightDuotone, UsersMedicalIconRegular as UsersMedicalIconRegularDuotone, UsersMedicalIconThin as UsersMedicalIconThinDuotone } from "../static/duotone/u.js";
import { UsersMedicalIconLight as UsersMedicalIconLightSharp, UsersMedicalIconRegular as UsersMedicalIconRegularSharp, UsersMedicalIconSolid as UsersMedicalIconSolidSharp, UsersMedicalIconThin as UsersMedicalIconThinSharp } from "../static/sharp/u.js";
import { UsersMedicalIconLight as UsersMedicalIconLightSharpDuotone, UsersMedicalIconRegular as UsersMedicalIconRegularSharpDuotone, UsersMedicalIconSolid as UsersMedicalIconSolidSharpDuotone, UsersMedicalIconThin as UsersMedicalIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UsersMedicalIconLightClassic,
    "regular": UsersMedicalIconRegularClassic,
    "solid": UsersMedicalIconSolidClassic,
    "thin": UsersMedicalIconThinClassic,
  },
  "duotone": {
    "default": UsersMedicalIconDefaultDuotone,
    "light": UsersMedicalIconLightDuotone,
    "regular": UsersMedicalIconRegularDuotone,
    "thin": UsersMedicalIconThinDuotone,
  },
  "sharp": {
    "light": UsersMedicalIconLightSharp,
    "regular": UsersMedicalIconRegularSharp,
    "solid": UsersMedicalIconSolidSharp,
    "thin": UsersMedicalIconThinSharp,
  },
  "sharp-duotone": {
    "light": UsersMedicalIconLightSharpDuotone,
    "regular": UsersMedicalIconRegularSharpDuotone,
    "solid": UsersMedicalIconSolidSharpDuotone,
    "thin": UsersMedicalIconThinSharpDuotone,
  },
};

export const UsersMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
