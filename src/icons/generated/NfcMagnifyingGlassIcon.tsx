import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NfcMagnifyingGlassIconLight as NfcMagnifyingGlassIconLightClassic, NfcMagnifyingGlassIconRegular as NfcMagnifyingGlassIconRegularClassic, NfcMagnifyingGlassIconSolid as NfcMagnifyingGlassIconSolidClassic, NfcMagnifyingGlassIconThin as NfcMagnifyingGlassIconThinClassic } from "../static/classic/n.js";
import { NfcMagnifyingGlassIconDefault as NfcMagnifyingGlassIconDefaultDuotone, NfcMagnifyingGlassIconLight as NfcMagnifyingGlassIconLightDuotone, NfcMagnifyingGlassIconRegular as NfcMagnifyingGlassIconRegularDuotone, NfcMagnifyingGlassIconThin as NfcMagnifyingGlassIconThinDuotone } from "../static/duotone/n.js";
import { NfcMagnifyingGlassIconLight as NfcMagnifyingGlassIconLightSharp, NfcMagnifyingGlassIconRegular as NfcMagnifyingGlassIconRegularSharp, NfcMagnifyingGlassIconSolid as NfcMagnifyingGlassIconSolidSharp, NfcMagnifyingGlassIconThin as NfcMagnifyingGlassIconThinSharp } from "../static/sharp/n.js";
import { NfcMagnifyingGlassIconLight as NfcMagnifyingGlassIconLightSharpDuotone, NfcMagnifyingGlassIconRegular as NfcMagnifyingGlassIconRegularSharpDuotone, NfcMagnifyingGlassIconSolid as NfcMagnifyingGlassIconSolidSharpDuotone, NfcMagnifyingGlassIconThin as NfcMagnifyingGlassIconThinSharpDuotone } from "../static/sharp-duotone/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": NfcMagnifyingGlassIconLightClassic,
    "regular": NfcMagnifyingGlassIconRegularClassic,
    "solid": NfcMagnifyingGlassIconSolidClassic,
    "thin": NfcMagnifyingGlassIconThinClassic,
  },
  "duotone": {
    "default": NfcMagnifyingGlassIconDefaultDuotone,
    "light": NfcMagnifyingGlassIconLightDuotone,
    "regular": NfcMagnifyingGlassIconRegularDuotone,
    "thin": NfcMagnifyingGlassIconThinDuotone,
  },
  "sharp": {
    "light": NfcMagnifyingGlassIconLightSharp,
    "regular": NfcMagnifyingGlassIconRegularSharp,
    "solid": NfcMagnifyingGlassIconSolidSharp,
    "thin": NfcMagnifyingGlassIconThinSharp,
  },
  "sharp-duotone": {
    "light": NfcMagnifyingGlassIconLightSharpDuotone,
    "regular": NfcMagnifyingGlassIconRegularSharpDuotone,
    "solid": NfcMagnifyingGlassIconSolidSharpDuotone,
    "thin": NfcMagnifyingGlassIconThinSharpDuotone,
  },
};

export const NfcMagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
