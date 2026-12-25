import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NfcLockIconLight as NfcLockIconLightClassic, NfcLockIconRegular as NfcLockIconRegularClassic, NfcLockIconSolid as NfcLockIconSolidClassic, NfcLockIconThin as NfcLockIconThinClassic } from "../static/classic/n.js";
import { NfcLockIconDefault as NfcLockIconDefaultDuotone, NfcLockIconLight as NfcLockIconLightDuotone, NfcLockIconRegular as NfcLockIconRegularDuotone, NfcLockIconThin as NfcLockIconThinDuotone } from "../static/duotone/n.js";
import { NfcLockIconLight as NfcLockIconLightSharp, NfcLockIconRegular as NfcLockIconRegularSharp, NfcLockIconSolid as NfcLockIconSolidSharp, NfcLockIconThin as NfcLockIconThinSharp } from "../static/sharp/n.js";
import { NfcLockIconLight as NfcLockIconLightSharpDuotone, NfcLockIconRegular as NfcLockIconRegularSharpDuotone, NfcLockIconSolid as NfcLockIconSolidSharpDuotone, NfcLockIconThin as NfcLockIconThinSharpDuotone } from "../static/sharp-duotone/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": NfcLockIconLightClassic,
    "regular": NfcLockIconRegularClassic,
    "solid": NfcLockIconSolidClassic,
    "thin": NfcLockIconThinClassic,
  },
  "duotone": {
    "default": NfcLockIconDefaultDuotone,
    "light": NfcLockIconLightDuotone,
    "regular": NfcLockIconRegularDuotone,
    "thin": NfcLockIconThinDuotone,
  },
  "sharp": {
    "light": NfcLockIconLightSharp,
    "regular": NfcLockIconRegularSharp,
    "solid": NfcLockIconSolidSharp,
    "thin": NfcLockIconThinSharp,
  },
  "sharp-duotone": {
    "light": NfcLockIconLightSharpDuotone,
    "regular": NfcLockIconRegularSharpDuotone,
    "solid": NfcLockIconSolidSharpDuotone,
    "thin": NfcLockIconThinSharpDuotone,
  },
};

export const NfcLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
