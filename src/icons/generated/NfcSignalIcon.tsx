import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NfcSignalIconLight as NfcSignalIconLightClassic, NfcSignalIconRegular as NfcSignalIconRegularClassic, NfcSignalIconSolid as NfcSignalIconSolidClassic, NfcSignalIconThin as NfcSignalIconThinClassic } from "../static/classic/n.js";
import { NfcSignalIconDefault as NfcSignalIconDefaultDuotone, NfcSignalIconLight as NfcSignalIconLightDuotone, NfcSignalIconRegular as NfcSignalIconRegularDuotone, NfcSignalIconThin as NfcSignalIconThinDuotone } from "../static/duotone/n.js";
import { NfcSignalIconLight as NfcSignalIconLightSharp, NfcSignalIconRegular as NfcSignalIconRegularSharp, NfcSignalIconSolid as NfcSignalIconSolidSharp, NfcSignalIconThin as NfcSignalIconThinSharp } from "../static/sharp/n.js";
import { NfcSignalIconLight as NfcSignalIconLightSharpDuotone, NfcSignalIconRegular as NfcSignalIconRegularSharpDuotone, NfcSignalIconSolid as NfcSignalIconSolidSharpDuotone, NfcSignalIconThin as NfcSignalIconThinSharpDuotone } from "../static/sharp-duotone/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": NfcSignalIconLightClassic,
    "regular": NfcSignalIconRegularClassic,
    "solid": NfcSignalIconSolidClassic,
    "thin": NfcSignalIconThinClassic,
  },
  "duotone": {
    "default": NfcSignalIconDefaultDuotone,
    "light": NfcSignalIconLightDuotone,
    "regular": NfcSignalIconRegularDuotone,
    "thin": NfcSignalIconThinDuotone,
  },
  "sharp": {
    "light": NfcSignalIconLightSharp,
    "regular": NfcSignalIconRegularSharp,
    "solid": NfcSignalIconSolidSharp,
    "thin": NfcSignalIconThinSharp,
  },
  "sharp-duotone": {
    "light": NfcSignalIconLightSharpDuotone,
    "regular": NfcSignalIconRegularSharpDuotone,
    "solid": NfcSignalIconSolidSharpDuotone,
    "thin": NfcSignalIconThinSharpDuotone,
  },
};

export const NfcSignalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
