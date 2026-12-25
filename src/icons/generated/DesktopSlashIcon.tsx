import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DesktopSlashIconLight as DesktopSlashIconLightClassic, DesktopSlashIconRegular as DesktopSlashIconRegularClassic, DesktopSlashIconSolid as DesktopSlashIconSolidClassic, DesktopSlashIconThin as DesktopSlashIconThinClassic } from "../static/classic/d.js";
import { DesktopSlashIconDefault as DesktopSlashIconDefaultDuotone, DesktopSlashIconLight as DesktopSlashIconLightDuotone, DesktopSlashIconRegular as DesktopSlashIconRegularDuotone, DesktopSlashIconThin as DesktopSlashIconThinDuotone } from "../static/duotone/d.js";
import { DesktopSlashIconLight as DesktopSlashIconLightSharp, DesktopSlashIconRegular as DesktopSlashIconRegularSharp, DesktopSlashIconSolid as DesktopSlashIconSolidSharp, DesktopSlashIconThin as DesktopSlashIconThinSharp } from "../static/sharp/d.js";
import { DesktopSlashIconLight as DesktopSlashIconLightSharpDuotone, DesktopSlashIconRegular as DesktopSlashIconRegularSharpDuotone, DesktopSlashIconSolid as DesktopSlashIconSolidSharpDuotone, DesktopSlashIconThin as DesktopSlashIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DesktopSlashIconLightClassic,
    "regular": DesktopSlashIconRegularClassic,
    "solid": DesktopSlashIconSolidClassic,
    "thin": DesktopSlashIconThinClassic,
  },
  "duotone": {
    "default": DesktopSlashIconDefaultDuotone,
    "light": DesktopSlashIconLightDuotone,
    "regular": DesktopSlashIconRegularDuotone,
    "thin": DesktopSlashIconThinDuotone,
  },
  "sharp": {
    "light": DesktopSlashIconLightSharp,
    "regular": DesktopSlashIconRegularSharp,
    "solid": DesktopSlashIconSolidSharp,
    "thin": DesktopSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": DesktopSlashIconLightSharpDuotone,
    "regular": DesktopSlashIconRegularSharpDuotone,
    "solid": DesktopSlashIconSolidSharpDuotone,
    "thin": DesktopSlashIconThinSharpDuotone,
  },
};

export const DesktopSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
