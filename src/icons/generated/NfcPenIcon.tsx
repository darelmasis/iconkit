import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NfcPenIconLight as NfcPenIconLightClassic, NfcPenIconRegular as NfcPenIconRegularClassic, NfcPenIconSolid as NfcPenIconSolidClassic, NfcPenIconThin as NfcPenIconThinClassic } from "../static/classic/n.js";
import { NfcPenIconDefault as NfcPenIconDefaultDuotone, NfcPenIconLight as NfcPenIconLightDuotone, NfcPenIconRegular as NfcPenIconRegularDuotone, NfcPenIconThin as NfcPenIconThinDuotone } from "../static/duotone/n.js";
import { NfcPenIconLight as NfcPenIconLightSharp, NfcPenIconRegular as NfcPenIconRegularSharp, NfcPenIconSolid as NfcPenIconSolidSharp, NfcPenIconThin as NfcPenIconThinSharp } from "../static/sharp/n.js";
import { NfcPenIconLight as NfcPenIconLightSharpDuotone, NfcPenIconRegular as NfcPenIconRegularSharpDuotone, NfcPenIconSolid as NfcPenIconSolidSharpDuotone, NfcPenIconThin as NfcPenIconThinSharpDuotone } from "../static/sharp-duotone/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": NfcPenIconLightClassic,
    "regular": NfcPenIconRegularClassic,
    "solid": NfcPenIconSolidClassic,
    "thin": NfcPenIconThinClassic,
  },
  "duotone": {
    "default": NfcPenIconDefaultDuotone,
    "light": NfcPenIconLightDuotone,
    "regular": NfcPenIconRegularDuotone,
    "thin": NfcPenIconThinDuotone,
  },
  "sharp": {
    "light": NfcPenIconLightSharp,
    "regular": NfcPenIconRegularSharp,
    "solid": NfcPenIconSolidSharp,
    "thin": NfcPenIconThinSharp,
  },
  "sharp-duotone": {
    "light": NfcPenIconLightSharpDuotone,
    "regular": NfcPenIconRegularSharpDuotone,
    "solid": NfcPenIconSolidSharpDuotone,
    "thin": NfcPenIconThinSharpDuotone,
  },
};

export const NfcPenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
