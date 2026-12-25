import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UtensilsSlashIconLight as UtensilsSlashIconLightClassic, UtensilsSlashIconRegular as UtensilsSlashIconRegularClassic, UtensilsSlashIconSolid as UtensilsSlashIconSolidClassic, UtensilsSlashIconThin as UtensilsSlashIconThinClassic } from "../static/classic/u.js";
import { UtensilsSlashIconDefault as UtensilsSlashIconDefaultDuotone, UtensilsSlashIconLight as UtensilsSlashIconLightDuotone, UtensilsSlashIconRegular as UtensilsSlashIconRegularDuotone, UtensilsSlashIconThin as UtensilsSlashIconThinDuotone } from "../static/duotone/u.js";
import { UtensilsSlashIconLight as UtensilsSlashIconLightSharp, UtensilsSlashIconRegular as UtensilsSlashIconRegularSharp, UtensilsSlashIconSolid as UtensilsSlashIconSolidSharp, UtensilsSlashIconThin as UtensilsSlashIconThinSharp } from "../static/sharp/u.js";
import { UtensilsSlashIconLight as UtensilsSlashIconLightSharpDuotone, UtensilsSlashIconRegular as UtensilsSlashIconRegularSharpDuotone, UtensilsSlashIconSolid as UtensilsSlashIconSolidSharpDuotone, UtensilsSlashIconThin as UtensilsSlashIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UtensilsSlashIconLightClassic,
    "regular": UtensilsSlashIconRegularClassic,
    "solid": UtensilsSlashIconSolidClassic,
    "thin": UtensilsSlashIconThinClassic,
  },
  "duotone": {
    "default": UtensilsSlashIconDefaultDuotone,
    "light": UtensilsSlashIconLightDuotone,
    "regular": UtensilsSlashIconRegularDuotone,
    "thin": UtensilsSlashIconThinDuotone,
  },
  "sharp": {
    "light": UtensilsSlashIconLightSharp,
    "regular": UtensilsSlashIconRegularSharp,
    "solid": UtensilsSlashIconSolidSharp,
    "thin": UtensilsSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": UtensilsSlashIconLightSharpDuotone,
    "regular": UtensilsSlashIconRegularSharpDuotone,
    "solid": UtensilsSlashIconSolidSharpDuotone,
    "thin": UtensilsSlashIconThinSharpDuotone,
  },
};

export const UtensilsSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
