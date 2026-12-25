import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ThumbtackAngleSlashIconLight as ThumbtackAngleSlashIconLightClassic, ThumbtackAngleSlashIconRegular as ThumbtackAngleSlashIconRegularClassic, ThumbtackAngleSlashIconSolid as ThumbtackAngleSlashIconSolidClassic, ThumbtackAngleSlashIconThin as ThumbtackAngleSlashIconThinClassic } from "../static/classic/t.js";
import { ThumbtackAngleSlashIconDefault as ThumbtackAngleSlashIconDefaultDuotone, ThumbtackAngleSlashIconLight as ThumbtackAngleSlashIconLightDuotone, ThumbtackAngleSlashIconRegular as ThumbtackAngleSlashIconRegularDuotone, ThumbtackAngleSlashIconThin as ThumbtackAngleSlashIconThinDuotone } from "../static/duotone/t.js";
import { ThumbtackAngleSlashIconLight as ThumbtackAngleSlashIconLightSharp, ThumbtackAngleSlashIconRegular as ThumbtackAngleSlashIconRegularSharp, ThumbtackAngleSlashIconSolid as ThumbtackAngleSlashIconSolidSharp, ThumbtackAngleSlashIconThin as ThumbtackAngleSlashIconThinSharp } from "../static/sharp/t.js";
import { ThumbtackAngleSlashIconLight as ThumbtackAngleSlashIconLightSharpDuotone, ThumbtackAngleSlashIconRegular as ThumbtackAngleSlashIconRegularSharpDuotone, ThumbtackAngleSlashIconSolid as ThumbtackAngleSlashIconSolidSharpDuotone, ThumbtackAngleSlashIconThin as ThumbtackAngleSlashIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ThumbtackAngleSlashIconLightClassic,
    "regular": ThumbtackAngleSlashIconRegularClassic,
    "solid": ThumbtackAngleSlashIconSolidClassic,
    "thin": ThumbtackAngleSlashIconThinClassic,
  },
  "duotone": {
    "default": ThumbtackAngleSlashIconDefaultDuotone,
    "light": ThumbtackAngleSlashIconLightDuotone,
    "regular": ThumbtackAngleSlashIconRegularDuotone,
    "thin": ThumbtackAngleSlashIconThinDuotone,
  },
  "sharp": {
    "light": ThumbtackAngleSlashIconLightSharp,
    "regular": ThumbtackAngleSlashIconRegularSharp,
    "solid": ThumbtackAngleSlashIconSolidSharp,
    "thin": ThumbtackAngleSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": ThumbtackAngleSlashIconLightSharpDuotone,
    "regular": ThumbtackAngleSlashIconRegularSharpDuotone,
    "solid": ThumbtackAngleSlashIconSolidSharpDuotone,
    "thin": ThumbtackAngleSlashIconThinSharpDuotone,
  },
};

export const ThumbtackAngleSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
