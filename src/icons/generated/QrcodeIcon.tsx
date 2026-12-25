import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { QrcodeIconLight as QrcodeIconLightClassic, QrcodeIconRegular as QrcodeIconRegularClassic, QrcodeIconSolid as QrcodeIconSolidClassic, QrcodeIconThin as QrcodeIconThinClassic } from "../static/classic/q.js";
import { QrcodeIconDefault as QrcodeIconDefaultDuotone, QrcodeIconLight as QrcodeIconLightDuotone, QrcodeIconRegular as QrcodeIconRegularDuotone, QrcodeIconThin as QrcodeIconThinDuotone } from "../static/duotone/q.js";
import { QrcodeIconLight as QrcodeIconLightSharp, QrcodeIconRegular as QrcodeIconRegularSharp, QrcodeIconSolid as QrcodeIconSolidSharp, QrcodeIconThin as QrcodeIconThinSharp } from "../static/sharp/q.js";
import { QrcodeIconLight as QrcodeIconLightSharpDuotone, QrcodeIconRegular as QrcodeIconRegularSharpDuotone, QrcodeIconSolid as QrcodeIconSolidSharpDuotone, QrcodeIconThin as QrcodeIconThinSharpDuotone } from "../static/sharp-duotone/q.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": QrcodeIconLightClassic,
    "regular": QrcodeIconRegularClassic,
    "solid": QrcodeIconSolidClassic,
    "thin": QrcodeIconThinClassic,
  },
  "duotone": {
    "default": QrcodeIconDefaultDuotone,
    "light": QrcodeIconLightDuotone,
    "regular": QrcodeIconRegularDuotone,
    "thin": QrcodeIconThinDuotone,
  },
  "sharp": {
    "light": QrcodeIconLightSharp,
    "regular": QrcodeIconRegularSharp,
    "solid": QrcodeIconSolidSharp,
    "thin": QrcodeIconThinSharp,
  },
  "sharp-duotone": {
    "light": QrcodeIconLightSharpDuotone,
    "regular": QrcodeIconRegularSharpDuotone,
    "solid": QrcodeIconSolidSharpDuotone,
    "thin": QrcodeIconThinSharpDuotone,
  },
};

export const QrcodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
