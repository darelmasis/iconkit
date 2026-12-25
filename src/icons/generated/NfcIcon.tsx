import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NfcIconLight as NfcIconLightClassic, NfcIconRegular as NfcIconRegularClassic, NfcIconSolid as NfcIconSolidClassic, NfcIconThin as NfcIconThinClassic } from "../static/classic/n.js";
import { NfcIconDefault as NfcIconDefaultDuotone, NfcIconLight as NfcIconLightDuotone, NfcIconRegular as NfcIconRegularDuotone, NfcIconThin as NfcIconThinDuotone } from "../static/duotone/n.js";
import { NfcIconLight as NfcIconLightSharp, NfcIconRegular as NfcIconRegularSharp, NfcIconSolid as NfcIconSolidSharp, NfcIconThin as NfcIconThinSharp } from "../static/sharp/n.js";
import { NfcIconLight as NfcIconLightSharpDuotone, NfcIconRegular as NfcIconRegularSharpDuotone, NfcIconSolid as NfcIconSolidSharpDuotone, NfcIconThin as NfcIconThinSharpDuotone } from "../static/sharp-duotone/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": NfcIconLightClassic,
    "regular": NfcIconRegularClassic,
    "solid": NfcIconSolidClassic,
    "thin": NfcIconThinClassic,
  },
  "duotone": {
    "default": NfcIconDefaultDuotone,
    "light": NfcIconLightDuotone,
    "regular": NfcIconRegularDuotone,
    "thin": NfcIconThinDuotone,
  },
  "sharp": {
    "light": NfcIconLightSharp,
    "regular": NfcIconRegularSharp,
    "solid": NfcIconSolidSharp,
    "thin": NfcIconThinSharp,
  },
  "sharp-duotone": {
    "light": NfcIconLightSharpDuotone,
    "regular": NfcIconRegularSharpDuotone,
    "solid": NfcIconSolidSharpDuotone,
    "thin": NfcIconThinSharpDuotone,
  },
};

export const NfcIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
