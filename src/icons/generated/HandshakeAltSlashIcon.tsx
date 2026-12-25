import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandshakeAltSlashIconLight as HandshakeAltSlashIconLightClassic, HandshakeAltSlashIconRegular as HandshakeAltSlashIconRegularClassic, HandshakeAltSlashIconSolid as HandshakeAltSlashIconSolidClassic, HandshakeAltSlashIconThin as HandshakeAltSlashIconThinClassic } from "../static/classic/h.js";
import { HandshakeAltSlashIconDefault as HandshakeAltSlashIconDefaultDuotone, HandshakeAltSlashIconLight as HandshakeAltSlashIconLightDuotone, HandshakeAltSlashIconRegular as HandshakeAltSlashIconRegularDuotone, HandshakeAltSlashIconThin as HandshakeAltSlashIconThinDuotone } from "../static/duotone/h.js";
import { HandshakeAltSlashIconLight as HandshakeAltSlashIconLightSharp, HandshakeAltSlashIconRegular as HandshakeAltSlashIconRegularSharp, HandshakeAltSlashIconSolid as HandshakeAltSlashIconSolidSharp, HandshakeAltSlashIconThin as HandshakeAltSlashIconThinSharp } from "../static/sharp/h.js";
import { HandshakeAltSlashIconLight as HandshakeAltSlashIconLightSharpDuotone, HandshakeAltSlashIconRegular as HandshakeAltSlashIconRegularSharpDuotone, HandshakeAltSlashIconSolid as HandshakeAltSlashIconSolidSharpDuotone, HandshakeAltSlashIconThin as HandshakeAltSlashIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandshakeAltSlashIconLightClassic,
    "regular": HandshakeAltSlashIconRegularClassic,
    "solid": HandshakeAltSlashIconSolidClassic,
    "thin": HandshakeAltSlashIconThinClassic,
  },
  "duotone": {
    "default": HandshakeAltSlashIconDefaultDuotone,
    "light": HandshakeAltSlashIconLightDuotone,
    "regular": HandshakeAltSlashIconRegularDuotone,
    "thin": HandshakeAltSlashIconThinDuotone,
  },
  "sharp": {
    "light": HandshakeAltSlashIconLightSharp,
    "regular": HandshakeAltSlashIconRegularSharp,
    "solid": HandshakeAltSlashIconSolidSharp,
    "thin": HandshakeAltSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandshakeAltSlashIconLightSharpDuotone,
    "regular": HandshakeAltSlashIconRegularSharpDuotone,
    "solid": HandshakeAltSlashIconSolidSharpDuotone,
    "thin": HandshakeAltSlashIconThinSharpDuotone,
  },
};

export const HandshakeAltSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
