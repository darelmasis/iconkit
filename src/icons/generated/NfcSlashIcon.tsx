import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NfcSlashIconLight as NfcSlashIconLightClassic, NfcSlashIconRegular as NfcSlashIconRegularClassic, NfcSlashIconSolid as NfcSlashIconSolidClassic, NfcSlashIconThin as NfcSlashIconThinClassic } from "../static/classic/n.js";
import { NfcSlashIconDefault as NfcSlashIconDefaultDuotone, NfcSlashIconLight as NfcSlashIconLightDuotone, NfcSlashIconRegular as NfcSlashIconRegularDuotone, NfcSlashIconThin as NfcSlashIconThinDuotone } from "../static/duotone/n.js";
import { NfcSlashIconLight as NfcSlashIconLightSharp, NfcSlashIconRegular as NfcSlashIconRegularSharp, NfcSlashIconSolid as NfcSlashIconSolidSharp, NfcSlashIconThin as NfcSlashIconThinSharp } from "../static/sharp/n.js";
import { NfcSlashIconLight as NfcSlashIconLightSharpDuotone, NfcSlashIconRegular as NfcSlashIconRegularSharpDuotone, NfcSlashIconSolid as NfcSlashIconSolidSharpDuotone, NfcSlashIconThin as NfcSlashIconThinSharpDuotone } from "../static/sharp-duotone/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": NfcSlashIconLightClassic,
    "regular": NfcSlashIconRegularClassic,
    "solid": NfcSlashIconSolidClassic,
    "thin": NfcSlashIconThinClassic,
  },
  "duotone": {
    "default": NfcSlashIconDefaultDuotone,
    "light": NfcSlashIconLightDuotone,
    "regular": NfcSlashIconRegularDuotone,
    "thin": NfcSlashIconThinDuotone,
  },
  "sharp": {
    "light": NfcSlashIconLightSharp,
    "regular": NfcSlashIconRegularSharp,
    "solid": NfcSlashIconSolidSharp,
    "thin": NfcSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": NfcSlashIconLightSharpDuotone,
    "regular": NfcSlashIconRegularSharpDuotone,
    "solid": NfcSlashIconSolidSharpDuotone,
    "thin": NfcSlashIconThinSharpDuotone,
  },
};

export const NfcSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
