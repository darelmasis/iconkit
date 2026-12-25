import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NfcTrashIconLight as NfcTrashIconLightClassic, NfcTrashIconRegular as NfcTrashIconRegularClassic, NfcTrashIconSolid as NfcTrashIconSolidClassic, NfcTrashIconThin as NfcTrashIconThinClassic } from "../static/classic/n.js";
import { NfcTrashIconDefault as NfcTrashIconDefaultDuotone, NfcTrashIconLight as NfcTrashIconLightDuotone, NfcTrashIconRegular as NfcTrashIconRegularDuotone, NfcTrashIconThin as NfcTrashIconThinDuotone } from "../static/duotone/n.js";
import { NfcTrashIconLight as NfcTrashIconLightSharp, NfcTrashIconRegular as NfcTrashIconRegularSharp, NfcTrashIconSolid as NfcTrashIconSolidSharp, NfcTrashIconThin as NfcTrashIconThinSharp } from "../static/sharp/n.js";
import { NfcTrashIconLight as NfcTrashIconLightSharpDuotone, NfcTrashIconRegular as NfcTrashIconRegularSharpDuotone, NfcTrashIconSolid as NfcTrashIconSolidSharpDuotone, NfcTrashIconThin as NfcTrashIconThinSharpDuotone } from "../static/sharp-duotone/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": NfcTrashIconLightClassic,
    "regular": NfcTrashIconRegularClassic,
    "solid": NfcTrashIconSolidClassic,
    "thin": NfcTrashIconThinClassic,
  },
  "duotone": {
    "default": NfcTrashIconDefaultDuotone,
    "light": NfcTrashIconLightDuotone,
    "regular": NfcTrashIconRegularDuotone,
    "thin": NfcTrashIconThinDuotone,
  },
  "sharp": {
    "light": NfcTrashIconLightSharp,
    "regular": NfcTrashIconRegularSharp,
    "solid": NfcTrashIconSolidSharp,
    "thin": NfcTrashIconThinSharp,
  },
  "sharp-duotone": {
    "light": NfcTrashIconLightSharpDuotone,
    "regular": NfcTrashIconRegularSharpDuotone,
    "solid": NfcTrashIconSolidSharpDuotone,
    "thin": NfcTrashIconThinSharpDuotone,
  },
};

export const NfcTrashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
