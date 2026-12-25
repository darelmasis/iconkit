import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { QrcodeReadIconLight as QrcodeReadIconLightClassic, QrcodeReadIconRegular as QrcodeReadIconRegularClassic, QrcodeReadIconSolid as QrcodeReadIconSolidClassic, QrcodeReadIconThin as QrcodeReadIconThinClassic } from "../static/classic/q.js";
import { QrcodeReadIconDefault as QrcodeReadIconDefaultDuotone, QrcodeReadIconLight as QrcodeReadIconLightDuotone, QrcodeReadIconRegular as QrcodeReadIconRegularDuotone, QrcodeReadIconThin as QrcodeReadIconThinDuotone } from "../static/duotone/q.js";
import { QrcodeReadIconLight as QrcodeReadIconLightSharp, QrcodeReadIconRegular as QrcodeReadIconRegularSharp, QrcodeReadIconSolid as QrcodeReadIconSolidSharp, QrcodeReadIconThin as QrcodeReadIconThinSharp } from "../static/sharp/q.js";
import { QrcodeReadIconLight as QrcodeReadIconLightSharpDuotone, QrcodeReadIconRegular as QrcodeReadIconRegularSharpDuotone, QrcodeReadIconSolid as QrcodeReadIconSolidSharpDuotone, QrcodeReadIconThin as QrcodeReadIconThinSharpDuotone } from "../static/sharp-duotone/q.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": QrcodeReadIconLightClassic,
    "regular": QrcodeReadIconRegularClassic,
    "solid": QrcodeReadIconSolidClassic,
    "thin": QrcodeReadIconThinClassic,
  },
  "duotone": {
    "default": QrcodeReadIconDefaultDuotone,
    "light": QrcodeReadIconLightDuotone,
    "regular": QrcodeReadIconRegularDuotone,
    "thin": QrcodeReadIconThinDuotone,
  },
  "sharp": {
    "light": QrcodeReadIconLightSharp,
    "regular": QrcodeReadIconRegularSharp,
    "solid": QrcodeReadIconSolidSharp,
    "thin": QrcodeReadIconThinSharp,
  },
  "sharp-duotone": {
    "light": QrcodeReadIconLightSharpDuotone,
    "regular": QrcodeReadIconRegularSharpDuotone,
    "solid": QrcodeReadIconSolidSharpDuotone,
    "thin": QrcodeReadIconThinSharpDuotone,
  },
};

export const QrcodeReadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
